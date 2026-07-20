import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import * as SunCalc from 'suncalc';
import { templeInfo } from '../data/templeData';
import ayyappaImage from '../assets/ayyapan-transparent.png';

const bgAudio = '/bgaudio.mpeg';
const templeCoordinates = { latitude: 9.3, longitude: 76.7 };
const horizonAltitude = -0.833;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function toDegrees(value) {
  return Math.abs(value) <= Math.PI * 2 ? (value * 180) / Math.PI : value;
}

function azimuthFromNorth(azimuth) {
  const degrees = toDegrees(azimuth);
  return ((degrees % 360) + 360) % 360;
}

function formatAstroTime(date) {
  if (!date || Number.isNaN(date.getTime())) return '--';
  return new Intl.DateTimeFormat('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Kolkata',
  }).format(date);
}

function positionFromAltitudeAzimuth(altitude, azimuth, horizon = horizonAltitude) {
  const altitudeDeg = toDegrees(altitude);
  const azimuthDeg = azimuthFromNorth(azimuth);
  const eastToWestProgress = clamp((azimuthDeg - 66) / 228, 0, 1);
  const altitudeProgress = clamp((altitudeDeg - horizon) / 86, 0, 1);

  return {
    left: 4 + eastToWestProgress * 92,
    top: 74 - Math.sin(altitudeProgress * Math.PI * 0.5) * 59,
    altitudeDeg,
    azimuthDeg,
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

function useAstronomicalTime() {
  const [now, setNow] = useState(() => new Date());
  const [minuteStart, setMinuteStart] = useState(() => {
    const date = new Date();
    date.setSeconds(0, 0);
    return date;
  });

  useEffect(() => {
    let frameId;

    const tick = () => {
      const current = new Date();
      setNow(current);
      setMinuteStart((previous) => {
        if (
          previous.getFullYear() === current.getFullYear() &&
          previous.getMonth() === current.getMonth() &&
          previous.getDate() === current.getDate() &&
          previous.getHours() === current.getHours() &&
          previous.getMinutes() === current.getMinutes()
        ) {
          return previous;
        }

        const nextMinute = new Date(current);
        nextMinute.setSeconds(0, 0);
        return nextMinute;
      });
      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  return {
    now,
    minuteStart,
    minuteProgress: clamp((now.getTime() - minuteStart.getTime()) / 60000, 0, 1),
  };
}

function interpolateNumber(from, to, progress) {
  return from + (to - from) * progress;
}

function interpolatePosition(from, to, progress) {
  return {
    left: interpolateNumber(from.left, to.left, progress),
    top: interpolateNumber(from.top, to.top, progress),
    altitudeDeg: interpolateNumber(from.altitudeDeg, to.altitudeDeg, progress),
    azimuthDeg: interpolateNumber(from.azimuthDeg, to.azimuthDeg, progress),
    altitude: interpolateNumber(from.altitude, to.altitude, progress),
    azimuth: interpolateNumber(from.azimuth, to.azimuth, progress),
  };
}

function calculateSunSnapshot(date) {
  const position = SunCalc.getPosition(date, templeCoordinates.latitude, templeCoordinates.longitude);
  const mapped = positionFromAltitudeAzimuth(position.altitude, position.azimuth);

  return {
    ...mapped,
    altitude: position.altitude,
    azimuth: position.azimuth,
  };
}

function calculateMoonSnapshot(date) {
  const position = SunCalc.getMoonPosition(date, templeCoordinates.latitude, templeCoordinates.longitude);
  const mapped = positionFromAltitudeAzimuth(position.altitude, position.azimuth, 0);

  return {
    ...mapped,
    altitude: position.altitude,
    azimuth: position.azimuth,
    distance: position.distance,
    parallacticAngle: position.parallacticAngle,
  };
}

function useSunPosition(astroTime) {
  const minuteData = useMemo(() => {
    const nextMinute = new Date(astroTime.minuteStart.getTime() + 60000);
    const times = SunCalc.getTimes(astroTime.minuteStart, templeCoordinates.latitude, templeCoordinates.longitude);

    return {
      current: calculateSunSnapshot(astroTime.minuteStart),
      next: calculateSunSnapshot(nextMinute),
      sunrise: times.sunrise,
      solarNoon: times.solarNoon,
      sunset: times.sunset,
    };
  }, [astroTime.minuteStart]);

  const interpolated = interpolatePosition(minuteData.current, minuteData.next, astroTime.minuteProgress);
  const aboveHorizon =
    astroTime.now >= minuteData.sunrise &&
    astroTime.now <= minuteData.sunset &&
    interpolated.altitudeDeg > horizonAltitude;
  const daylightStrength = clamp((interpolated.altitudeDeg + 6) / 42, 0, 1);
  const goldenStrength = aboveHorizon ? clamp(1 - Math.abs(interpolated.altitudeDeg - 8) / 18, 0, 1) : 0;

  return {
    ...interpolated,
    aboveHorizon,
    daylightStrength,
    goldenStrength,
    sunrise: minuteData.sunrise,
    solarNoon: minuteData.solarNoon,
    sunset: minuteData.sunset,
  };
}

function useMoonPhase(astroTime) {
  return useMemo(() => {
    const illumination = SunCalc.getMoonIllumination(astroTime.minuteStart);

    return {
      fraction: illumination.fraction,
      phase: illumination.phase,
      angle: illumination.angle,
      phaseName: getPhaseName(illumination.phase),
    };
  }, [astroTime.minuteStart]);
}

function useMoonPosition(astroTime, moonPhase, sun) {
  const minuteData = useMemo(() => {
    const nextMinute = new Date(astroTime.minuteStart.getTime() + 60000);
    const times = SunCalc.getMoonTimes(astroTime.minuteStart, templeCoordinates.latitude, templeCoordinates.longitude);

    return {
      current: calculateMoonSnapshot(astroTime.minuteStart),
      next: calculateMoonSnapshot(nextMinute),
      moonrise: times.rise,
      moonset: times.set,
      alwaysUp: times.alwaysUp,
      alwaysDown: times.alwaysDown,
    };
  }, [astroTime.minuteStart]);

  const interpolated = interpolatePosition(minuteData.current, minuteData.next, astroTime.minuteProgress);
  const aboveHorizon = interpolated.altitudeDeg > 0;
  const afterMoonrise = !minuteData.moonrise || astroTime.now >= minuteData.moonrise || minuteData.alwaysUp;
  const beforeMoonset = !minuteData.moonset || astroTime.now <= minuteData.moonset || minuteData.alwaysUp;
  const visible = !sun.aboveHorizon && aboveHorizon && afterMoonrise && beforeMoonset && !minuteData.alwaysDown;

  return {
    ...interpolated,
    distance: interpolateNumber(minuteData.current.distance, minuteData.next.distance, astroTime.minuteProgress),
    parallacticAngle: interpolateNumber(minuteData.current.parallacticAngle, minuteData.next.parallacticAngle, astroTime.minuteProgress),
    aboveHorizon,
    visible,
    ...moonPhase,
    moonrise: minuteData.moonrise,
    moonset: minuteData.moonset,
    alwaysUp: minuteData.alwaysUp,
    alwaysDown: minuteData.alwaysDown,
  };
}

function useSkyGradient(sun) {
  return useMemo(() => {
    const altitude = sun.altitudeDeg;
    const night = clamp((-altitude - 4) / 16, 0, 1);
    const twilight = clamp(1 - Math.abs(altitude + 3) / 10, 0, 1);
    const golden = sun.goldenStrength;
    const day = sun.daylightStrength;

    if (night > 0.72) {
      return {
        isDay: false,
        starsOpacity: clamp((-altitude - 4) / 14, 0, 0.88),
        cloudColor: 'rgba(190, 205, 232, 0.58)',
        skyStyle: {
          background:
            'radial-gradient(circle at 20% 28%, rgba(126, 178, 255, 0.18), transparent 18%), linear-gradient(180deg, #071226 0%, #0d2a4f 46%, #06101d 100%)',
        },
        lightingStyle: {
          '--hero-light': 0.58,
          '--hero-warmth': 0,
          '--hero-night': 1,
        },
      };
    }

    if (twilight > 0.35) {
      return {
        isDay: altitude > 0,
        starsOpacity: clamp((-altitude + 2) / 13, 0, 0.78),
        cloudColor: `rgba(255, ${210 - twilight * 34}, ${168 - twilight * 55}, ${0.7 + twilight * 0.2})`,
        skyStyle: {
          background: `radial-gradient(circle at ${sun.left}% ${sun.top}%, rgba(255, 188, 86, ${0.18 + twilight * 0.32}), transparent 22%), linear-gradient(180deg, #89bddc 0%, #d9a579 45%, #5b335e 78%, #13213b 100%)`,
        },
        lightingStyle: {
          '--hero-light': 0.72,
          '--hero-warmth': 0.78,
          '--hero-night': 0.35,
        },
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
        background: `radial-gradient(circle at ${sun.left}% ${sun.top}%, rgba(255, 236, 178, ${0.2 + golden * 0.42}), transparent 16%), linear-gradient(180deg, #8fc8ee 0%, #f2d697 ${48 + golden * 10}%, #c47a44 100%)`,
      },
      lightingStyle: {
        '--hero-light': 0.82 + day * 0.3,
        '--hero-warmth': golden,
        '--hero-night': 0,
      },
    };
  }, [sun]);
}

function useStars() {
  return useMemo(
    () =>
      Array.from({ length: 58 }).map((_, index) => {
        const seed = (index + 1) * 9301 + 49297;
        const left = (seed * 37) % 100;
        const top = (seed * 53) % 64;
        const size = 1 + ((seed * 17) % 20) / 10;
        const delay = -((seed * 13) % 40) / 10;
        const duration = 2.2 + ((seed * 29) % 28) / 10;

        return {
          id: index,
          left: `${left}%`,
          top: `${top}%`,
          size: `${size}px`,
          delay: `${delay}s`,
          duration: `${duration}s`,
        };
      }),
    []
  );
}

function useParallax() {
  const reduceMotion = useReducedMotion();
  const [point, setPoint] = useState({ x: 0, y: 0 });
  const frame = useRef(null);

  useEffect(() => {
    if (reduceMotion) return undefined;

    const handleMove = (event) => {
      if (frame.current) return;
      frame.current = window.requestAnimationFrame(() => {
        setPoint({
          x: (event.clientX / window.innerWidth - 0.5) * 2,
          y: (event.clientY / window.innerHeight - 0.5) * 2,
        });
        frame.current = null;
      });
    };

    window.addEventListener('pointermove', handleMove);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      if (frame.current) window.cancelAnimationFrame(frame.current);
    };
  }, [reduceMotion]);

  return reduceMotion ? { x: 0, y: 0 } : point;
}

function useAudio(isDay) {
  const audioRef = useRef(null);
  const [muted, setMuted] = useState(false);
  const [volume] = useState(() => Number(sessionStorage.getItem('templeHeroVolume') || 0.35));
  const [, setPlaying] = useState(false);

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = volume;
    audioRef.current.muted = muted;
    audioRef.current.playbackRate = isDay ? 1 : 0.92;
    sessionStorage.setItem('templeHeroVolume', String(volume));
  }, [isDay, muted, volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    let started = false;

    const removeStartListeners = () => {
      window.removeEventListener('pointerdown', startAudio);
      window.removeEventListener('touchstart', startAudio);
      window.removeEventListener('keydown', startAudio);
      window.removeEventListener('scroll', startAudio);
    };

    const startAudio = async () => {
      if (started) return;
      try {
        audio.muted = false;
        audio.volume = volume;
        await audio.play();
        started = true;
        setMuted(false);
        setPlaying(true);
        removeStartListeners();
      } catch {
        setPlaying(false);
      }
    };

    audio.load();
    audio.addEventListener('canplay', startAudio, { once: true });
    audio.addEventListener('canplaythrough', startAudio, { once: true });
    window.addEventListener('pointerdown', startAudio, { passive: true });
    window.addEventListener('touchstart', startAudio, { passive: true });
    window.addEventListener('keydown', startAudio);
    window.addEventListener('scroll', startAudio, { passive: true });
    startAudio();

    return () => {
      audio.removeEventListener('canplay', startAudio);
      audio.removeEventListener('canplaythrough', startAudio);
      removeStartListeners();
    };
  }, [volume]);

  return { audioRef };
}

function layerStyle(parallax, depth) {
  return {
    transform: `translate3d(${parallax.x * depth}px, ${parallax.y * depth}px, 0)`,
  };
}

function CloudLayer({ parallax, cloudColor }) {
  return (
    <div className="hero-cloud-layer" style={{ ...layerStyle(parallax, 10), '--hero-cloud-color': cloudColor }}>
      {Array.from({ length: 6 }).map((_, index) => (
        <span key={index} className={`hero-cloud hero-cloud-${index + 1}`}>
          <svg viewBox="0 0 220 100" aria-hidden="true">
            <g>
              <ellipse cx="62" cy="64" rx="44" ry="25" />
              <ellipse cx="102" cy="50" rx="38" ry="32" />
              <ellipse cx="142" cy="61" rx="45" ry="24" />
              <ellipse cx="166" cy="72" rx="34" ry="17" />
              <ellipse cx="42" cy="74" rx="30" ry="15" />
            </g>
          </svg>
        </span>
      ))}
    </div>
  );
}

function Sun({ sun, parallax }) {
  if (!sun.aboveHorizon) return null;

  const glow = clamp((sun.altitudeDeg + 2) / 38, 0.25, 1);
  const warm = sun.goldenStrength;

  return (
    <div
      className="hero-sun"
      style={{
        left: `${sun.left}%`,
        top: `${sun.top}%`,
        opacity: clamp((sun.altitudeDeg + 1) / 7, 0, 1),
        '--sun-glow': glow,
        '--sun-warm': warm,
        ...layerStyle(parallax, 16),
      }}
    />
  );
}

function Moon({ moon, parallax }) {
  if (!moon.visible) return null;

  return (
    <div
      className="hero-moon-wrap"
      style={{
        left: `${moon.left}%`,
        top: `${moon.top}%`,
        opacity: clamp((moon.altitudeDeg + 1) / 8, 0, 1),
        ...layerStyle(parallax, 14),
      }}
    >
      <span className="hero-moon-glow" style={{ opacity: 0.22 + moon.fraction * 0.65 }} />
      <div className="hero-moon" style={{ transform: `rotate(${toDegrees(moon.angle)}deg)` }}>
        <span className="hero-moon-crater crater-1" />
        <span className="hero-moon-crater crater-2" />
        <span className="hero-moon-crater crater-3" />
        <span className="hero-moon-crater crater-4" />
        <span
          className="hero-moon-shadow"
          style={{
            transform: `translateX(${(moon.phase - 0.5) * 82}px)`,
            opacity: clamp(1 - moon.fraction + 0.12, 0.08, 0.92),
          }}
        />
      </div>
    </div>
  );
}

function Stars({ opacity }) {
  const stars = useStars();

  return (
    <div className="hero-stars" style={{ opacity }} aria-hidden="true">
      {stars.map((star) => (
        <span
          key={star.id}
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
        />
      ))}
    </div>
  );
}

function Birds({ isDay }) {
  if (!isDay) return null;
  return (
    <div className="hero-birds" aria-hidden="true">
      {Array.from({ length: 6 }).map((_, index) => (
        <span key={index}>⌁</span>
      ))}
    </div>
  );
}

function Petals({ isDay }) {
  if (!isDay) return null;
  return (
    <div className="hero-petals" aria-hidden="true">
      {Array.from({ length: 14 }).map((_, index) => (
        <span key={index} style={{ '--i': index }} />
      ))}
    </div>
  );
}

function Particles({ isDay }) {
  return (
    <div className={isDay ? 'hero-particles' : 'hero-fireflies'} aria-hidden="true">
      {Array.from({ length: isDay ? 28 : 34 }).map((_, index) => (
        <span key={index} style={{ '--i': index }} />
      ))}
    </div>
  );
}

function Fog({ isDay }) {
  return <div className={isDay ? 'hero-haze' : 'hero-fog'} aria-hidden="true" />;
}

function TempleSilhouette({ isDay, parallax }) {
  return (
    <div className="hero-temple" style={layerStyle(parallax, -8)} aria-hidden="true">
      <svg viewBox="0 0 900 260" role="img" aria-label="Kerala temple silhouette">
        <path className="mountains" d="M0 205 C120 110 195 180 275 115 C365 42 430 142 510 88 C620 18 695 125 770 92 C825 68 870 110 900 92 L900 260 L0 260 Z" />
        <path className="temple-fill" d="M110 218 L110 174 L150 174 L150 142 L246 78 L344 142 L344 174 L384 174 L384 218 Z" />
        <path className="temple-roof" d="M88 174 L246 58 L406 174 Z" />
        <path className="temple-roof" d="M136 142 L246 88 L356 142 Z" />
        <path className="lamp" d="M500 218 L510 218 L510 90 L520 90 L520 218 L530 218 L530 228 L500 228 Z" />
        <circle className={isDay ? 'lamp-glow day' : 'lamp-glow'} cx="515" cy="88" r="14" />
      </svg>
    </div>
  );
}

function DivineHalo() {
  return (
    <div className="hero-halo" aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  );
}

function AyyappaImage({ parallax }) {
  return (
    <motion.div
      className="hero-ayyappa"
      style={layerStyle(parallax, -14)}
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1.2, delay: 0.35 }}
      aria-label="Respectful Lord Ayyappa illustration"
    >
      <DivineHalo />
      <img src={ayyappaImage} alt="Lord Ayyappa seated in blessing posture" loading="eager" decoding="async" />
    </motion.div>
  );
}

function HeroBackground({ sun, moon, sky, parallax }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="hero-sky" style={sky.skyStyle} aria-hidden="true" />
      <Stars opacity={sky.starsOpacity} />
      <Sun sun={sun} parallax={parallax} />
      <Moon moon={moon} parallax={parallax} />
      <CloudLayer parallax={parallax} cloudColor={sky.cloudColor} />
      <Birds isDay={sky.isDay} />
      <Petals isDay={sky.isDay} />
      <Particles isDay={sky.isDay} />
      <Fog isDay={sky.isDay} />
      <TempleSilhouette isDay={sky.isDay} parallax={parallax} />
      <div className="hero-vignette" />
    </div>
  );
}

function MoonPhase({ moon }) {
  return (
    <div className="hero-moon-card">
      <div className="text-3xl">{Math.round(moon.fraction * 100)}%</div>
      <div>
        <p className="text-[10px] uppercase tracking-[0.22em] text-[#D8A43A]">Moon Phase</p>
        <p className="font-serif text-sm text-[#FAF7F0]">{moon.phaseName}</p>
        <p className="font-serif text-[11px] text-[#FAF7F0]/70">
          Rise {formatAstroTime(moon.moonrise)} · Set {formatAstroTime(moon.moonset)}
        </p>
      </div>
    </div>
  );
}

function AudioController({ audioRef }) {
  return (
    <div className="hidden">
      <audio ref={audioRef} src={bgAudio} loop preload="auto" autoPlay playsInline />
    </div>
  );
}

function HeroContent({ isDay }) {
  return (
    <div className="hero-content-shell relative z-20 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pb-20 pt-32 lg:grid lg:grid-cols-[1fr_0.9fr] lg:items-center lg:px-12">
      <div className="hero-copy max-w-3xl text-center lg:text-left">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="mb-5 flex items-center justify-center gap-4 text-[#D8A43A] lg:justify-start"
        >
          <span className="h-px w-16 bg-[#D8A43A]/60" />
          <span className="font-serif text-sm tracking-[0.25em]">സ്വാമിയേ ശരണം അയ്യപ്പാ</span>
          <span className="h-px w-16 bg-[#D8A43A]/60" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.18 }}
          className={`hero-title font-serif text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl ${isDay ? 'text-[#4A241C]' : 'text-[#F5DFC1]'}`}
        >
          {templeInfo.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.36 }}
          className={`hero-subtitle mt-6 font-serif text-lg leading-relaxed sm:text-2xl ${isDay ? 'text-[#4A241C]' : 'text-[#FFF7E8]'}`}
        >
          ആത്മീയതയുടെ അനുഭവം, അയ്യപ്പന്റെ അനുഗ്രഹം.
        </motion.p>
      </div>
    </div>
  );
}

export default function Hero() {
  const astroTime = useAstronomicalTime();
  const sun = useSunPosition(astroTime);
  const moonPhase = useMoonPhase(astroTime);
  const moon = useMoonPosition(astroTime, moonPhase, sun);
  const sky = useSkyGradient(sun);
  const parallax = useParallax();
  const audio = useAudio(sky.isDay);

  return (
    <section id="home" className={`hero-cinematic ${sky.isDay ? 'is-day' : 'is-night'}`} style={sky.lightingStyle}>
      <HeroBackground sun={sun} moon={moon} sky={sky} parallax={parallax} />
      <AyyappaImage parallax={parallax} />
      <HeroContent isDay={sky.isDay} />
      <MoonPhase moon={moon} />
      <AudioController audioRef={audio.audioRef} />

      <motion.button
        type="button"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1, repeat: Infinity, repeatType: 'reverse' }}
        className="hero-scroll-cue absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-2 text-[#FAF7F0]/80"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="font-serif text-[10px] uppercase tracking-[0.25em]">ദർശനം തുടരുക</span>
        <ChevronDown className="h-4 w-4 text-[#D8A43A]" />
      </motion.button>
    </section>
  );
}
