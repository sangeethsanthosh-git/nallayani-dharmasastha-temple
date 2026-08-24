import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import * as SunCalc from 'suncalc';
import { GRAND_TEMPLE_INFO } from '../data/grandTempleData';

const GrandCelestialContext = createContext(null);

const { lat, lng } = GRAND_TEMPLE_INFO.coordinates;
const HORIZON_ALTITUDE = -0.833;

function clamp(val, min, max) {
  return Math.min(max, Math.max(min, val));
}

function toDeg(rad) {
  return Math.abs(rad) <= Math.PI * 2 ? (rad * 180) / Math.PI : rad;
}

function azFromNorth(az) {
  const d = toDeg(az);
  return ((d % 360) + 360) % 360;
}

function posFromAltAz(alt, az) {
  const altDeg = toDeg(alt);
  const azDeg = azFromNorth(az);
  const eastToWest = clamp((azDeg - 66) / 228, 0, 1);
  const altProgress = clamp((altDeg - HORIZON_ALTITUDE) / 86, 0, 1);
  return {
    left: 4 + eastToWest * 92,
    top: 74 - Math.sin(altProgress * Math.PI * 0.5) * 59,
    altitudeDeg: altDeg,
    azimuthDeg: azDeg,
  };
}

function getPhaseNameMl(phase) {
  if (phase < 0.03 || phase > 0.97) return 'അമാവാസി (കറുത്തവാവ്)';
  if (phase < 0.22) return 'ശുക്ലപക്ഷ ചന്ദ്രക്കല';
  if (phase < 0.28) return 'പ്രഥമാഷ്ടമി';
  if (phase < 0.47) return 'ശുക്ലപക്ഷ ത്രയോദശി';
  if (phase < 0.53) return 'പൗർണ്ണമി (വെളുത്തവാവ്)';
  if (phase < 0.72) return 'കൃഷ്ണപക്ഷ ത്രയോദശി';
  if (phase < 0.78) return 'കൃഷ്ണാഷ്ടമി';
  return 'കൃഷ്ണപക്ഷ ചന്ദ്രക്കല';
}

export function GrandCelestialProvider({ children }) {
  const [simulationMode, setSimulationMode] = useState('live');
  const [simulatedHour, setSimulatedHour] = useState(null);
  const [liveNow, setLiveNow] = useState(() => new Date());

  useEffect(() => {
    let frameId;
    const tick = () => {
      setLiveNow(new Date());
      frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  const effectiveDate = useMemo(() => {
    const d = new Date(liveNow);
    if (simulationMode === 'live' && simulatedHour === null) {
      return d;
    }
    let targetHour = 12;
    if (simulationMode === 'sunrise') targetHour = 6.25;
    else if (simulationMode === 'noon') targetHour = 12.25;
    else if (simulationMode === 'sunset') targetHour = 18.4;
    else if (simulationMode === 'midnight') targetHour = 23.5;
    else if (simulatedHour !== null) targetHour = simulatedHour;

    const hours = Math.floor(targetHour);
    const minutes = Math.floor((targetHour - hours) * 60);
    d.setHours(hours, minutes, 0, 0);
    return d;
  }, [liveNow, simulationMode, simulatedHour]);

  const sunTimes = useMemo(() => SunCalc.getTimes(effectiveDate, lat, lng), [effectiveDate]);
  const sunPosition = useMemo(() => {
    const pos = SunCalc.getPosition(effectiveDate, lat, lng);
    const mapped = posFromAltAz(pos.altitude, pos.azimuth);
    return { ...mapped, altitude: pos.altitude, azimuth: pos.azimuth };
  }, [effectiveDate]);

  const sunAboveHorizon =
    effectiveDate >= sunTimes.sunrise &&
    effectiveDate <= sunTimes.sunset &&
    sunPosition.altitudeDeg > HORIZON_ALTITUDE;

  const daylightStrength = clamp((sunPosition.altitudeDeg + 6) / 42, 0, 1);
  const goldenStrength = sunAboveHorizon
    ? clamp(1 - Math.abs(sunPosition.altitudeDeg - 8) / 18, 0, 1)
    : 0;

  const moonTimes = useMemo(() => SunCalc.getMoonTimes(effectiveDate, lat, lng), [effectiveDate]);
  const moonIllum = useMemo(() => {
    const ill = SunCalc.getMoonIllumination(effectiveDate);
    return {
      fraction: ill.fraction,
      phase: ill.phase,
      angle: ill.angle,
      phaseName: getPhaseNameMl(ill.phase),
    };
  }, [effectiveDate]);

  const moonPosition = useMemo(() => {
    const pos = SunCalc.getMoonPosition(effectiveDate, lat, lng);
    const mapped = posFromAltAz(pos.altitude, pos.azimuth);
    return {
      ...mapped,
      altitude: pos.altitude,
      azimuth: pos.azimuth,
      distance: pos.distance,
      parallacticAngle: pos.parallacticAngle,
    };
  }, [effectiveDate]);

  const moonAboveHorizon = moonPosition.altitudeDeg > 0;
  const isNight = !sunAboveHorizon;

  const skyTheme = useMemo(() => {
    const alt = sunPosition.altitudeDeg;
    const night = clamp((-alt - 3) / 16, 0, 1);
    const twilight = clamp(1 - Math.abs(alt + 3) / 10, 0, 1);

    if (night > 0.65) {
      return {
        isDay: false,
        themeName: 'രാത്രി നടയടപ്പ്',
        starsOpacity: clamp((-alt - 3) / 14, 0, 0.92),
        cloudColor: 'rgba(180, 200, 235, 0.45)',
        skyGradient:
          'radial-gradient(circle at 22% 26%, rgba(120, 170, 255, 0.22), transparent 22%), linear-gradient(180deg, #050c1b 0%, #091c38 48%, #040913 100%)',
        lighting: {
          lightLevel: 0.55,
          warmth: 0,
          lampGlow: 1,
        },
      };
    }

    if (twilight > 0.3) {
      return {
        isDay: alt > 0,
        themeName: alt > 0 ? 'സന്ധ്യാ ദീപാരാധന' : 'സായംസന്ധ്യ',
        starsOpacity: clamp((-alt + 2) / 12, 0, 0.75),
        cloudColor: `rgba(255, ${205 - twilight * 30}, ${155 - twilight * 50}, 0.85)`,
        skyGradient: `radial-gradient(circle at ${sunPosition.left}% ${sunPosition.top}%, rgba(255, 180, 70, 0.35), transparent 25%), linear-gradient(180deg, #78aed4 0%, #d8966c 46%, #522955 78%, #0f1c34 100%)`,
        lighting: {
          lightLevel: 0.75,
          warmth: 0.85,
          lampGlow: 0.6,
        },
      };
    }

    return {
      isDay: true,
      themeName: goldenStrength > 0.3 ? 'പ്രഭാത സൂര്യോദയം' : 'ഉച്ചപ്പൂജ നേരം',
      starsOpacity: 0,
      cloudColor:
        goldenStrength > 0.25
          ? `rgba(255, ${235 - goldenStrength * 30}, ${195 - goldenStrength * 60}, 0.95)`
          : 'rgba(255, 255, 255, 0.92)',
      skyGradient: `radial-gradient(circle at ${sunPosition.left}% ${sunPosition.top}%, rgba(255, 230, 160, 0.45), transparent 20%), linear-gradient(180deg, #74b8e8 0%, #ecd08c ${50 + goldenStrength * 10}%, #bf713b 100%)`,
      lighting: {
        lightLevel: 0.85 + daylightStrength * 0.25,
        warmth: goldenStrength,
        lampGlow: 0.15,
      },
    };
  }, [sunPosition, goldenStrength, daylightStrength]);

  const formatAstroTime = (date) => {
    if (!date || Number.isNaN(date.getTime())) return '--';
    return new Intl.DateTimeFormat('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Kolkata',
    }).format(date);
  };

  const contextValue = {
    effectiveDate,
    simulationMode,
    setSimulationMode,
    simulatedHour,
    setSimulatedHour,
    sun: {
      ...sunPosition,
      aboveHorizon: sunAboveHorizon,
      daylightStrength,
      goldenStrength,
      sunrise: sunTimes.sunrise,
      sunset: sunTimes.sunset,
    },
    moon: {
      ...moonPosition,
      ...moonIllum,
      aboveHorizon: moonAboveHorizon,
      visible: isNight && moonAboveHorizon,
      moonrise: moonTimes.rise,
      moonset: moonTimes.set,
    },
    sky: skyTheme,
    isDay: skyTheme.isDay,
    formatAstroTime,
  };

  return (
    <GrandCelestialContext.Provider value={contextValue}>
      {children}
    </GrandCelestialContext.Provider>
  );
}

export function useGrandCelestial() {
  const context = useContext(GrandCelestialContext);
  if (!context) throw new Error('useGrandCelestial must be used inside GrandCelestialProvider');
  return context;
}

export default GrandCelestialContext;
