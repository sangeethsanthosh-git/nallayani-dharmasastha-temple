import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import * as SunCalc from 'suncalc';
import { TEMPLE_COORDINATES } from '../config/templeConfig';

/* ───────────────────────────────────────────────────────────
   Shared Time / Astronomical / Environment Context
   ─────────────────────────────────────────────────────────── */

const TimeEnvironmentContext = createContext(null);

const { latitude, longitude } = TEMPLE_COORDINATES;
const HORIZON_ALT = -0.833;

// ── Utility helpers ──────────────────────────────────────
function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v));
}

function toDeg(rad) {
  return Math.abs(rad) <= Math.PI * 2 ? (rad * 180) / Math.PI : rad;
}

function azFromNorth(az) {
  const d = toDeg(az);
  return ((d % 360) + 360) % 360;
}

function formatAstroTime(date) {
  if (!date || Number.isNaN(date.getTime())) return '--';
  return new Intl.DateTimeFormat('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Kolkata',
  }).format(date);
}

function posFromAltAz(alt, az, horizon = HORIZON_ALT) {
  const altDeg = toDeg(alt);
  const azDeg = azFromNorth(az);
  const e2w = clamp((azDeg - 66) / 228, 0, 1);
  const altP = clamp((altDeg - horizon) / 86, 0, 1);
  return {
    left: 4 + e2w * 92,
    top: 74 - Math.sin(altP * Math.PI * 0.5) * 59,
    altitudeDeg: altDeg,
    azimuthDeg: azDeg,
  };
}

function getPhaseName(phase) {
  if (phase < 0.03 || phase > 0.97) return 'New Moon';
  if (phase < 0.22) return 'Waxing Crescent';
  if (phase < 0.28) return 'First Quarter';
  if (phase < 0.47) return 'Waxing Gibbous';
  if (phase < 0.53) return 'Full Moon';
  if (phase < 0.72) return 'Waning Gibbous';
  if (phase < 0.78) return 'Last Quarter';
  return 'Waning Crescent';
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function lerpPos(from, to, t) {
  return {
    left: lerp(from.left, to.left, t),
    top: lerp(from.top, to.top, t),
    altitudeDeg: lerp(from.altitudeDeg, to.altitudeDeg, t),
    azimuthDeg: lerp(from.azimuthDeg, to.azimuthDeg, t),
    altitude: lerp(from.altitude, to.altitude, t),
    azimuth: lerp(from.azimuth, to.azimuth, t),
  };
}

function sunSnap(date) {
  const pos = SunCalc.getPosition(date, latitude, longitude);
  const mapped = posFromAltAz(pos.altitude, pos.azimuth);
  return { ...mapped, altitude: pos.altitude, azimuth: pos.azimuth };
}

function moonSnap(date) {
  const pos = SunCalc.getMoonPosition(date, latitude, longitude);
  const mapped = posFromAltAz(pos.altitude, pos.azimuth, 0);
  return {
    ...mapped,
    altitude: pos.altitude,
    azimuth: pos.azimuth,
    distance: pos.distance,
    parallacticAngle: pos.parallacticAngle,
  };
}

// ── Provider ─────────────────────────────────────────────
export function TimeEnvironmentProvider({ children }) {
  const [now, setNow] = useState(() => new Date());
  const [minuteStart, setMinuteStart] = useState(() => {
    const d = new Date();
    d.setSeconds(0, 0);
    return d;
  });

  // RAF-driven clock (smooth for Hero animation)
  useEffect(() => {
    let id;
    const tick = () => {
      const cur = new Date();
      setNow(cur);
      setMinuteStart(prev => {
        if (
          prev.getFullYear() === cur.getFullYear() &&
          prev.getMonth() === cur.getMonth() &&
          prev.getDate() === cur.getDate() &&
          prev.getHours() === cur.getHours() &&
          prev.getMinutes() === cur.getMinutes()
        ) return prev;
        const next = new Date(cur);
        next.setSeconds(0, 0);
        return next;
      });
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, []);

  const minuteProgress = clamp((now.getTime() - minuteStart.getTime()) / 60000, 0, 1);

  // ── Sun ────────────────────────────────────────────────
  const sunData = useMemo(() => {
    const nextMin = new Date(minuteStart.getTime() + 60000);
    const times = SunCalc.getTimes(minuteStart, latitude, longitude);
    return {
      current: sunSnap(minuteStart),
      next: sunSnap(nextMin),
      sunrise: times.sunrise,
      solarNoon: times.solarNoon,
      sunset: times.sunset,
      dawn: times.dawn,
      dusk: times.dusk,
    };
  }, [minuteStart]);

  const sunInterp = lerpPos(sunData.current, sunData.next, minuteProgress);
  const sunAboveHorizon =
    now >= sunData.sunrise && now <= sunData.sunset && sunInterp.altitudeDeg > HORIZON_ALT;
  const daylightStrength = clamp((sunInterp.altitudeDeg + 6) / 42, 0, 1);
  const goldenStrength = sunAboveHorizon
    ? clamp(1 - Math.abs(sunInterp.altitudeDeg - 8) / 18, 0, 1)
    : 0;

  const sun = {
    ...sunInterp,
    aboveHorizon: sunAboveHorizon,
    daylightStrength,
    goldenStrength,
    sunrise: sunData.sunrise,
    solarNoon: sunData.solarNoon,
    sunset: sunData.sunset,
    dawn: sunData.dawn,
    dusk: sunData.dusk,
  };

  // ── Moon ───────────────────────────────────────────────
  const moonIllum = useMemo(() => {
    const ill = SunCalc.getMoonIllumination(minuteStart);
    return { fraction: ill.fraction, phase: ill.phase, angle: ill.angle, phaseName: getPhaseName(ill.phase) };
  }, [minuteStart]);

  const moonData = useMemo(() => {
    const nextMin = new Date(minuteStart.getTime() + 60000);
    const times = SunCalc.getMoonTimes(minuteStart, latitude, longitude);
    return {
      current: moonSnap(minuteStart),
      next: moonSnap(nextMin),
      moonrise: times.rise,
      moonset: times.set,
      alwaysUp: times.alwaysUp,
      alwaysDown: times.alwaysDown,
    };
  }, [minuteStart]);

  const moonInterp = lerpPos(moonData.current, moonData.next, minuteProgress);
  const moonAboveHorizon = moonInterp.altitudeDeg > 0;
  const afterMoonrise = !moonData.moonrise || now >= moonData.moonrise || moonData.alwaysUp;
  const beforeMoonset = !moonData.moonset || now <= moonData.moonset || moonData.alwaysUp;
  const moonVisible =
    !sunAboveHorizon && moonAboveHorizon && afterMoonrise && beforeMoonset && !moonData.alwaysDown;

  const moon = {
    ...moonInterp,
    distance: lerp(moonData.current.distance, moonData.next.distance, minuteProgress),
    parallacticAngle: lerp(
      moonData.current.parallacticAngle,
      moonData.next.parallacticAngle,
      minuteProgress,
    ),
    aboveHorizon: moonAboveHorizon,
    visible: moonVisible,
    ...moonIllum,
    moonrise: moonData.moonrise,
    moonset: moonData.moonset,
    alwaysUp: moonData.alwaysUp,
    alwaysDown: moonData.alwaysDown,
  };

  // ── Sky Gradient ───────────────────────────────────────
  const sky = useMemo(() => {
    const alt = sunInterp.altitudeDeg;
    const night = clamp((-alt - 4) / 16, 0, 1);
    const twilight = clamp(1 - Math.abs(alt + 3) / 10, 0, 1);
    const golden = goldenStrength;
    const day = daylightStrength;

    if (night > 0.72) {
      return {
        isDay: false,
        starsOpacity: clamp((-alt - 4) / 14, 0, 0.88),
        cloudColor: 'rgba(190, 205, 232, 0.58)',
        skyStyle: {
          background:
            'radial-gradient(circle at 20% 28%, rgba(126, 178, 255, 0.18), transparent 18%), linear-gradient(180deg, #071226 0%, #0d2a4f 46%, #06101d 100%)',
        },
        lightingStyle: { '--hero-light': 0.58, '--hero-warmth': 0, '--hero-night': 1 },
      };
    }

    if (twilight > 0.35) {
      return {
        isDay: alt > 0,
        starsOpacity: clamp((-alt + 2) / 13, 0, 0.78),
        cloudColor: `rgba(255, ${210 - twilight * 34}, ${168 - twilight * 55}, ${0.7 + twilight * 0.2})`,
        skyStyle: {
          background: `radial-gradient(circle at ${sunInterp.left}% ${sunInterp.top}%, rgba(255, 188, 86, ${0.18 + twilight * 0.32}), transparent 22%), linear-gradient(180deg, #89bddc 0%, #d9a579 45%, #5b335e 78%, #13213b 100%)`,
        },
        lightingStyle: { '--hero-light': 0.72, '--hero-warmth': 0.78, '--hero-night': 0.35 },
      };
    }

    return {
      isDay: true,
      starsOpacity: 0,
      cloudColor:
        golden > 0.25
          ? `rgba(255, ${238 - golden * 36}, ${205 - golden * 72}, 0.96)`
          : 'rgba(255, 255, 255, 0.96)',
      skyStyle: {
        background: `radial-gradient(circle at ${sunInterp.left}% ${sunInterp.top}%, rgba(255, 236, 178, ${0.2 + golden * 0.42}), transparent 16%), linear-gradient(180deg, #8fc8ee 0%, #f2d697 ${48 + golden * 10}%, #c47a44 100%)`,
      },
      lightingStyle: { '--hero-light': 0.82 + day * 0.3, '--hero-warmth': golden, '--hero-night': 0 },
    };
  }, [sunInterp.altitudeDeg, sunInterp.left, sunInterp.top, goldenStrength, daylightStrength]);

  // ── Environment State ──────────────────────────────────
  const environment = useMemo(() => {
    const hour = now.getHours() + now.getMinutes() / 60;
    let musicMode = 'morning';
    if (hour >= 17.5 || hour < 5) musicMode = 'evening';

    return {
      now,
      minuteStart,
      minuteProgress,
      sun,
      moon,
      sky,
      musicMode,
      isDay: sky.isDay,
      formatAstroTime,
    };
  }, [now, minuteStart, minuteProgress, sun, moon, sky]);

  return (
    <TimeEnvironmentContext.Provider value={environment}>
      {children}
    </TimeEnvironmentContext.Provider>
  );
}

export function useTimeEnvironment() {
  const ctx = useContext(TimeEnvironmentContext);
  if (!ctx) throw new Error('useTimeEnvironment must be used inside TimeEnvironmentProvider');
  return ctx;
}

export default TimeEnvironmentContext;
