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
  const d = toDeg(az) + 180;
  return ((d % 360) + 360) % 360;
}

function posFromAltAz(alt, az) {
  const altDeg = toDeg(alt);
  const azDeg = azFromNorth(az);
  const eastToWest = clamp((azDeg - 66) / 228, 0, 1);
  const altProgress = clamp((altDeg - HORIZON_ALTITUDE) / 86, 0, 1);
  return {
    left: 10 + eastToWest * 80,
    top: 52 - Math.sin(altProgress * Math.PI * 0.5) * 38,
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
    const id = setInterval(() => {
      setLiveNow(new Date());
    }, 10000);
    return () => clearInterval(id);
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
    const isMorning = effectiveDate.getHours() < 12;
    const night = clamp((-alt - 3) / 16, 0, 1);
    const twilight = clamp(1 - Math.abs(alt + 3) / 10, 0, 1);

    if (night > 0.65) {
      return {
        isDay: false,
        isMorning,
        phaseKey: 'night',
        themeName: 'രാത്രി നടയടപ്പ്',
        starsOpacity: clamp((-alt - 3) / 14, 0, 0.92),
        cloudColor: 'rgba(180, 200, 235, 0.45)',
        skyGradient:
          'radial-gradient(circle at 22% 26%, rgba(120, 170, 255, 0.22), transparent 22%), linear-gradient(180deg, #050c1b 0%, #091c38 48%, #040913 100%)',
        heroTint: {
          ambientWash: 'rgba(35, 78, 160, 0.20)',
          horizonTint: 'rgba(10, 24, 58, 0.42)',
          haloColor: 'rgba(165, 205, 255, 0.36)',
          deityFilter: 'brightness(0.92) contrast(1.08) saturate(0.94)',
          cardBg: 'rgba(8, 14, 28, 0.86)',
        },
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
        isMorning,
        phaseKey: isMorning ? 'sunrise' : 'evening',
        themeName: isMorning ? 'പ്രഭാത സന്ധ്യ' : alt > 0 ? 'സന്ധ്യാ ദീപാരാധന' : 'സായംസന്ധ്യ',
        starsOpacity: clamp((-alt + 2) / 12, 0, 0.75),
        cloudColor: `rgba(255, ${205 - twilight * 30}, ${155 - twilight * 50}, 0.85)`,
        skyGradient: `radial-gradient(circle at ${sunPosition.left}% ${sunPosition.top}%, rgba(255, 180, 70, 0.35), transparent 25%), linear-gradient(180deg, #78aed4 0%, #d8966c 46%, #522955 78%, #0f1c34 100%)`,
        heroTint: isMorning
          ? {
              ambientWash: 'rgba(255, 175, 110, 0.24)',
              horizonTint: 'rgba(245, 145, 92, 0.26)',
              haloColor: 'rgba(255, 204, 120, 0.48)',
              deityFilter: 'sepia(0.08) saturate(1.12) brightness(1.03)',
              cardBg: 'rgba(34, 16, 10, 0.82)',
            }
          : {
              ambientWash: 'rgba(232, 105, 62, 0.26)',
              horizonTint: 'rgba(175, 62, 92, 0.28)',
              haloColor: 'rgba(255, 152, 82, 0.46)',
              deityFilter: 'sepia(0.12) saturate(1.15) brightness(0.98)',
              cardBg: 'rgba(34, 12, 18, 0.84)',
            },
        lighting: {
          lightLevel: 0.75,
          warmth: 0.85,
          lampGlow: 0.6,
        },
      };
    }

    const isGolden = goldenStrength > 0.3;
    return {
      isDay: true,
      isMorning,
      phaseKey: isGolden ? (isMorning ? 'sunrise' : 'evening') : 'noon',
      themeName: isGolden
        ? isMorning
          ? 'പ്രഭാത സൂര്യോദയം'
          : 'സായാഹ്ന സന്ധ്യ'
        : 'ഉച്ചപ്പൂജ നേരം',
      starsOpacity: 0,
      cloudColor:
        goldenStrength > 0.25
          ? `rgba(255, ${235 - goldenStrength * 30}, ${195 - goldenStrength * 60}, 0.95)`
          : 'rgba(255, 255, 255, 0.92)',
      skyGradient: `radial-gradient(circle at ${sunPosition.left}% ${sunPosition.top}%, rgba(255, 230, 160, 0.45), transparent 20%), linear-gradient(180deg, #74b8e8 0%, #ecd08c ${50 + goldenStrength * 10}%, #bf713b 100%)`,
      heroTint: isGolden
        ? isMorning
          ? {
              ambientWash: 'rgba(255, 188, 120, 0.22)',
              horizonTint: 'rgba(245, 160, 95, 0.22)',
              haloColor: 'rgba(255, 212, 125, 0.50)',
              deityFilter: 'sepia(0.06) saturate(1.10) brightness(1.04)',
              cardBg: 'rgba(32, 16, 10, 0.80)',
            }
          : {
              ambientWash: 'rgba(240, 128, 72, 0.24)',
              horizonTint: 'rgba(205, 85, 65, 0.24)',
              haloColor: 'rgba(255, 168, 88, 0.48)',
              deityFilter: 'sepia(0.10) saturate(1.14) brightness(1.00)',
              cardBg: 'rgba(32, 14, 14, 0.82)',
            }
        : {
            ambientWash: 'rgba(255, 240, 195, 0.10)',
            horizonTint: 'rgba(110, 185, 238, 0.12)',
            haloColor: 'rgba(255, 232, 138, 0.52)',
            deityFilter: 'brightness(1.07) contrast(1.04)',
            cardBg: 'rgba(20, 14, 10, 0.78)',
          },
      lighting: {
        lightLevel: 0.85 + daylightStrength * 0.25,
        warmth: goldenStrength,
        lampGlow: 0.15,
      },
    };
  }, [effectiveDate, sunPosition, goldenStrength, daylightStrength]);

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
      left: !moonAboveHorizon && simulationMode === 'midnight' ? 72 : moonPosition.left,
      top: !moonAboveHorizon && simulationMode === 'midnight' ? 20 : moonPosition.top,
      ...moonIllum,
      aboveHorizon: moonAboveHorizon,
      visible: moonAboveHorizon || simulationMode === 'midnight',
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
