import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useTimeEnvironment } from '../context/TimeEnvironmentContext';
import { TEMPLE_NAME_ML, TEMPLE_TAGLINE_ML, DARSHAN_TIMINGS, TEMPLE_ADDRESS_EN, TEMPLE_PHONE, TEMPLE_TAGLINE_EN } from '../config/templeConfig';
import ayyappaImage from '../assets/ayyapan-transparent.png';
import westernGhatsDay from '../assets/western-ghats-day.jpg';
import westernGhatsNight from '../assets/western-ghats-night.jpg';
import MusicPlayer from './hero/MusicPlayer';
import EnvironmentCard from './hero/EnvironmentCard';

/* ── Tiny utilities ─────────────────────────────────────── */
function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v));
}

function toDeg(v) {
  return Math.abs(v) <= Math.PI * 2 ? (v * 180) / Math.PI : v;
}

/* ── Precise Lunar Phase Shape Generator ────────────────── */
function getMoonPhasePath(phase) {
  const p = ((phase % 1) + 1) % 1;
  const r = 44;
  const cx = 50;
  const cy = 50;

  if (p < 0.02 || p > 0.98) {
    return null; // New Moon: completely dark
  }
  if (Math.abs(p - 0.5) < 0.02) {
    // Full Moon: full round disk
    return `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx} ${cy + r} A ${r} ${r} 0 1 1 ${cx} ${cy - r} Z`;
  }

  if (p < 0.25) {
    // Waxing Crescent: illuminated right crescent
    const rx = Math.max(0.1, r * (1 - 4 * p));
    return `M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx} ${cy + r} A ${rx} ${r} 0 0 0 ${cx} ${cy - r} Z`;
  } else if (p < 0.5) {
    // Waxing Gibbous: illuminated right side + bulging left
    const rx = Math.max(0.1, r * (4 * (p - 0.25)));
    return `M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx} ${cy + r} A ${rx} ${r} 0 0 1 ${cx} ${cy - r} Z`;
  } else if (p < 0.75) {
    // Waning Gibbous: illuminated left side + bulging right
    const rx = Math.max(0.1, r * (1 - 4 * (p - 0.5)));
    return `M ${cx} ${cy - r} A ${r} ${r} 0 0 0 ${cx} ${cy + r} A ${rx} ${r} 0 0 0 ${cx} ${cy - r} Z`;
  } else {
    // Waning Crescent: illuminated left crescent
    const rx = Math.max(0.1, r * (4 * (p - 0.75)));
    return `M ${cx} ${cy - r} A ${r} ${r} 0 0 0 ${cx} ${cy + r} A ${rx} ${r} 0 0 1 ${cx} ${cy - r} Z`;
  }
}

/* ── Parallax hook ──────────────────────────────────────── */
function useParallax() {
  const reduceMotion = useReducedMotion();
  const [point, setPoint] = useState({ x: 0, y: 0 });
  const frame = useRef(null);

  useEffect(() => {
    if (reduceMotion) return;
    const handleMove = (e) => {
      if (frame.current) return;
      frame.current = requestAnimationFrame(() => {
        setPoint({
          x: (e.clientX / window.innerWidth - 0.5) * 2,
          y: (e.clientY / window.innerHeight - 0.5) * 2,
        });
        frame.current = null;
      });
    };
    window.addEventListener('pointermove', handleMove);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, [reduceMotion]);

  return reduceMotion ? { x: 0, y: 0 } : point;
}

/* ── Audio hook ─────────────────────────────────────────── */
function useAudio(isDay) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [userInteracted, setUserInteracted] = useState(false);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    } else {
      audio.pause();
      setPlaying(false);
    }
    sessionStorage.setItem('templeAudioPaused', audio.paused ? '1' : '0');
  }, []);

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = 0.35;
    audioRef.current.playbackRate = isDay ? 1 : 0.92;
  }, [isDay]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    let started = false;
    const wasPaused = sessionStorage.getItem('templeAudioPaused') === '1';

    const startAudio = async () => {
      if (started) return;
      setUserInteracted(true);
      if (wasPaused) { started = true; return; }
      try {
        audio.volume = 0.35;
        await audio.play();
        started = true;
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    };

    const events = ['pointerdown', 'touchstart', 'keydown', 'scroll'];
    events.forEach(e => window.addEventListener(e, startAudio, { passive: true, once: true }));
    startAudio();

    return () => events.forEach(e => window.removeEventListener(e, startAudio));
  }, []);

  return { audioRef, playing, togglePlay, userInteracted };
}

/* ── Star field ─────────────────────────────────────────── */
function useStars() {
  return useMemo(
    () =>
      Array.from({ length: 64 }).map((_, i) => {
        const s = (i + 1) * 9301 + 49297;
        return {
          id: i,
          left: `${(s * 37) % 100}%`,
          top: `${(s * 53) % 65}%`,
          size: `${1 + ((s * 17) % 20) / 10}px`,
          delay: `${-((s * 13) % 40) / 10}s`,
          duration: `${2.2 + ((s * 29) % 28) / 10}s`,
        };
      }),
    []
  );
}

/* ── Layer style helper ─────────────────────────────────── */
function ls(p, d) {
  return { transform: `translate3d(${p.x * d}px, ${p.y * d}px, 0)` };
}

/* ── Clouds ─────────────────────────────────────────────── */
function CloudLayer({ parallax, cloudColor }) {
  return (
    <div className="hero-cloud-layer" style={{ ...ls(parallax, 8), '--hero-cloud-color': cloudColor }}>
      {Array.from({ length: 6 }).map((_, i) => (
        <span key={i} className={`hero-cloud hero-cloud-${i + 1}`}>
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

/* ── Sun (Real-time dynamic celestial body) ─────────────── */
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
        ...ls(parallax, 14),
      }}
      title={`Sun (Altitude: ${sun.altitudeDeg.toFixed(1)}°, Azimuth: ${sun.azimuthDeg.toFixed(1)}°)`}
    >
      <div className="hero-sun-rays" />
      <div className="hero-sun-core" />
    </div>
  );
}

/* ── Moon (Real-time dynamic lunar body with exact date phase) ─ */
function Moon({ moon, parallax }) {
  if (!moon.visible) return null;
  const phasePath = getMoonPhasePath(moon.phase);

  return (
    <div
      className="hero-moon-wrap"
      style={{
        left: `${moon.left}%`,
        top: `${moon.top}%`,
        opacity: clamp((moon.altitudeDeg + 1) / 8, 0, 1),
        ...ls(parallax, 12),
      }}
      title={`Moon (Phase: ${moon.phaseName}, Illumination: ${(moon.fraction * 100).toFixed(0)}%, Altitude: ${moon.altitudeDeg.toFixed(1)}°)`}
    >
      <span className="hero-moon-glow" style={{ opacity: 0.28 + moon.fraction * 0.72 }} />
      <svg viewBox="0 0 100 100" className="hero-moon-svg w-full h-full drop-shadow-[0_0_24px_rgba(215,235,255,0.85)]">
        {/* Dark body of the moon with earthshine */}
        <circle cx="50" cy="50" r="44" fill="#0e172a" stroke="rgba(190,215,255,0.25)" strokeWidth="1" />
        {/* Maria and craters */}
        <circle cx="36" cy="38" r="6" fill="#080f1e" opacity="0.5" />
        <circle cx="62" cy="58" r="8" fill="#080f1e" opacity="0.5" />
        <circle cx="44" cy="65" r="4.5" fill="#080f1e" opacity="0.45" />
        {/* Exact illuminated phase shape */}
        {phasePath && (
          <path
            d={phasePath}
            fill="url(#moonSilverGrad)"
            filter="drop-shadow(0 0 6px rgba(255,255,255,0.9))"
          />
        )}
        <defs>
          <linearGradient id="moonSilverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="45%" stopColor="#F5F9FF" />
            <stop offset="100%" stopColor="#D5E4FC" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

/* ── Stars ──────────────────────────────────────────────── */
function Stars({ opacity }) {
  const stars = useStars();
  return (
    <div className="hero-stars" style={{ opacity }} aria-hidden="true">
      {stars.map(s => (
        <span
          key={s.id}
          style={{ left: s.left, top: s.top, width: s.size, height: s.size, animationDelay: s.delay, animationDuration: s.duration }}
        />
      ))}
    </div>
  );
}

/* ── Birds ──────────────────────────────────────────────── */
function Birds({ isDay }) {
  if (!isDay) return null;
  return (
    <div className="hero-birds" aria-hidden="true">
      {Array.from({ length: 6 }).map((_, i) => (
        <span key={i}>⌁</span>
      ))}
    </div>
  );
}

/* ── Petals ─────────────────────────────────────────────── */
function Petals({ isDay }) {
  if (!isDay) return null;
  return (
    <div className="hero-petals" aria-hidden="true">
      {Array.from({ length: 14 }).map((_, i) => (
        <span key={i} style={{ '--i': i }} />
      ))}
    </div>
  );
}

/* ── Particles / Fireflies ──────────────────────────────── */
function Particles({ isDay }) {
  return (
    <div className={isDay ? 'hero-particles' : 'hero-fireflies'} aria-hidden="true">
      {Array.from({ length: isDay ? 28 : 36 }).map((_, i) => (
        <span key={i} style={{ '--i': i }} />
      ))}
    </div>
  );
}

/* ── Fog / Haze ─────────────────────────────────────────── */
function Fog({ isDay }) {
  return <div className={isDay ? 'hero-haze' : 'hero-fog'} aria-hidden="true" />;
}

/* ── Western Ghats Landscape Layer ──────────────────────── */
function WesternGhatsLandscape({ sky, sun, parallax }) {
  const isNight = !sky.isDay;
  const goldenWarmth = sun.goldenStrength || 0;
  const daylight = sun.daylightStrength || 0.7;

  return (
    <div
      className="hero-landscape-wrap absolute inset-0 z-[6] pointer-events-none overflow-hidden"
      style={ls(parallax, -6)}
      aria-hidden="true"
    >
      {/* Daytime Western Ghats with lush green hills and temple */}
      <div
        className="hero-landscape-day absolute inset-0 bg-cover bg-bottom transition-opacity duration-1000 ease-in-out"
        style={{
          backgroundImage: `url(${westernGhatsDay})`,
          opacity: sky.isDay ? 1 : 0,
          filter: `brightness(${0.78 + daylight * 0.28}) saturate(${1.0 + goldenWarmth * 0.25})`,
          maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.85) 30%, rgba(0,0,0,1) 60%)',
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.85) 30%, rgba(0,0,0,1) 60%)',
        }}
      />

      {/* Nighttime Western Ghats with glowing temple lamps and deep nocturnal mist */}
      <div
        className="hero-landscape-night absolute inset-0 bg-cover bg-bottom transition-opacity duration-1000 ease-in-out"
        style={{
          backgroundImage: `url(${westernGhatsNight})`,
          opacity: isNight ? 0.95 : 0,
          filter: 'brightness(0.9) contrast(1.05)',
          maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.85) 30%, rgba(0,0,0,1) 60%)',
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.85) 30%, rgba(0,0,0,1) 60%)',
        }}
      />

      {/* Golden evening / morning sunlight flood over mountains */}
      {goldenWarmth > 0.1 && (
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-1000"
          style={{
            background: 'radial-gradient(ellipse at 70% 60%, rgba(245, 171, 53, 0.28) 0%, rgba(214, 105, 34, 0.15) 45%, transparent 75%)',
            mixBlendMode: 'color-dodge',
            opacity: goldenWarmth,
          }}
        />
      )}
    </div>
  );
}

/* ── Devotional Light & Sacred Prabhamandalam at Lord Ayyappa's Head ── */
function DivineDevotionalHalo() {
  return (
    <div className="hero-divine-light-container" aria-hidden="true">
      {/* 1. Broad Radiant Golden Aura */}
      <div className="hero-golden-aura" />

      {/* 2. Rotating Sacred Vedic Wheel (Prabhamandalam) */}
      <div className="hero-prabhamandalam-outer">
        <svg viewBox="0 0 200 200" className="w-full h-full animate-halo-spin">
          {Array.from({ length: 24 }).map((_, i) => (
            <line
              key={i}
              x1="100"
              y1="22"
              x2="100"
              y2="6"
              stroke="#F5C255"
              strokeWidth="2.5"
              strokeLinecap="round"
              transform={`rotate(${i * 15} 100 100)`}
              opacity="0.88"
            />
          ))}
          <circle cx="100" cy="100" r="76" fill="none" stroke="#D8A43A" strokeWidth="2" strokeDasharray="5,4" />
          <circle cx="100" cy="100" r="86" fill="none" stroke="#F5C255" strokeWidth="1.2" opacity="0.75" />
        </svg>
      </div>

      {/* 3. Sacred Inner Lotus Mandala (Reverse Rotation) */}
      <div className="hero-prabhamandalam-inner">
        <svg viewBox="0 0 160 160" className="w-full h-full animate-halo-reverse">
          {Array.from({ length: 12 }).map((_, i) => (
            <path
              key={i}
              d="M 80 80 Q 80 42 70 32 Q 80 20 90 32 Q 80 42 80 80 Z"
              fill="rgba(245, 194, 85, 0.4)"
              stroke="#FFEAA7"
              strokeWidth="1"
              transform={`rotate(${i * 30} 80 80)`}
            />
          ))}
          <circle cx="80" cy="80" r="46" fill="none" stroke="#FFEAA7" strokeWidth="2" />
        </svg>
      </div>

      {/* 4. Concentrated Crown Jyothi (Devotional flame & starburst at head/crown) */}
      <div className="hero-crown-jyothi">
        <span className="hero-jyothi-core" />
        <span className="hero-jyothi-flare flare-horizontal" />
        <span className="hero-jyothi-flare flare-vertical" />
        <span className="hero-jyothi-flare flare-diag1" />
        <span className="hero-jyothi-flare flare-diag2" />
        <span className="hero-jyothi-halo-ring" />
      </div>

      {/* 5. Ascending Divine Sparkles (Jyothi Paramanu) */}
      <div className="hero-crown-sparkles">
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} className={`hero-sparkle hero-sparkle-${i + 1}`} />
        ))}
      </div>
    </div>
  );
}

/* ── Ayyappa Image with Divine Head Light ────────────────── */
function AyyappaImage({ parallax }) {
  return (
    <motion.div
      className="hero-ayyappa"
      style={ls(parallax, -14)}
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1.2, delay: 0.35 }}
      aria-label="Respectful Lord Ayyappa illustration"
    >
      <DivineDevotionalHalo />
      <img src={ayyappaImage} alt="Lord Ayyappa seated in blessing posture" loading="eager" decoding="async" />
    </motion.div>
  );
}

/* ── Moon Phase Card (with matching SVG moon shape) ──────── */
function MoonPhaseCard({ moon, formatAstroTime }) {
  const phasePath = getMoonPhasePath(moon.phase);

  return (
    <div className="hero-moon-card">
      <div className="w-11 h-11 flex-shrink-0 flex items-center justify-center">
        <svg viewBox="0 0 100 100" className="w-10 h-10 drop-shadow-[0_0_8px_rgba(216,164,58,0.7)]">
          <circle cx="50" cy="50" r="44" fill="#1b2438" stroke="rgba(216,164,58,0.5)" strokeWidth="1.5" />
          {phasePath && <path d={phasePath} fill="#FFF9E6" />}
        </svg>
      </div>
      <div>
        <p className="text-[10px] uppercase tracking-[0.22em] text-[#D8A43A] font-bold">
          Moon Phase ({(moon.fraction * 100).toFixed(0)}%)
        </p>
        <p className="font-serif text-sm text-[#FAF7F0] font-semibold">{moon.phaseName}</p>
        <p className="font-serif text-[11px] text-[#FAF7F0]/75">
          Rise {formatAstroTime(moon.moonrise)} · Set {formatAstroTime(moon.moonset)}
        </p>
      </div>
    </div>
  );
}

/* ── Hero Background (all layers) ───────────────────────── */
function HeroBackground({ sun, moon, sky, parallax }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* 1. Dynamic Celestial Sky Gradient */}
      <div className="hero-sky" style={sky.skyStyle} aria-hidden="true" />
      
      {/* 2. Twinkling Stars */}
      <Stars opacity={sky.starsOpacity} />
      
      {/* 3. Celestial Sun moving according to local time */}
      <Sun sun={sun} parallax={parallax} />
      
      {/* 4. Celestial Moon with exact phase for today's date */}
      <Moon moon={moon} parallax={parallax} />
      
      {/* 5. Volumetric Cloud Layer */}
      <CloudLayer parallax={parallax} cloudColor={sky.cloudColor} />
      
      {/* 6. Real Western Ghats Mountain & Temple Landscape */}
      <WesternGhatsLandscape sky={sky} sun={sun} parallax={parallax} />
      
      {/* 7. Living ambient flora & fauna */}
      <Birds isDay={sky.isDay} />
      <Petals isDay={sky.isDay} />
      <Particles isDay={sky.isDay} />
      <Fog isDay={sky.isDay} />
      
      {/* 8. Cinematic Vignette */}
      <div className="hero-vignette z-[8]" />
    </div>
  );
}

/* ── Info Strip (bottom bar) ────────────────────────────── */
function HeroInfoStrip() {
  return (
    <div className="hero-info-strip">
      <div className="hero-info-strip-inner">
        <div className="hero-info-strip-item">
          <span className="hero-info-strip-icon">🙏</span>
          <div>
            <p className="hero-info-strip-label">ദർശന സമയം / DARSHANAM TIME</p>
            <p className="hero-info-strip-value">
              {DARSHAN_TIMINGS.morning.open} - {DARSHAN_TIMINGS.morning.close} &nbsp;|&nbsp; {DARSHAN_TIMINGS.evening.open} - {DARSHAN_TIMINGS.evening.close}
            </p>
          </div>
        </div>

        <div className="hero-info-strip-item">
          <span className="hero-info-strip-icon">📍</span>
          <div>
            <p className="hero-info-strip-label">ക്ഷേത്രത്തിന്റെ സ്ഥാനം / LOCATION</p>
            <p className="hero-info-strip-value">{TEMPLE_ADDRESS_EN}</p>
          </div>
        </div>

        <div className="hero-info-strip-item">
          <span className="hero-info-strip-icon">📞</span>
          <div>
            <p className="hero-info-strip-label">ഫോൺ / PHONE</p>
            <p className="hero-info-strip-value">{TEMPLE_PHONE}</p>
          </div>
        </div>

        <div className="hero-info-strip-item hero-info-strip-tagline">
          <p className="text-[#D8A43A] font-bold text-xs tracking-[0.2em] uppercase">
            {TEMPLE_TAGLINE_EN}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── Hero Content (heading, subtitle, CTA) ──────────────── */
function HeroContent({ isDay, onBookDarshan }) {
  return (
    <div className="hero-content-shell relative z-20 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pb-28 pt-32 lg:grid lg:grid-cols-[1fr_0.9fr] lg:items-center lg:px-12">
      <div className="hero-copy max-w-3xl text-center lg:text-left">
        {/* Devotional tagline */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="mb-5 flex items-center justify-center gap-4 text-[#D8A43A] lg:justify-start"
        >
          <span className="h-px w-16 bg-[#D8A43A]/60" />
          <span className="font-serif text-sm tracking-[0.25em]">{TEMPLE_TAGLINE_ML}</span>
          <span className="h-px w-16 bg-[#D8A43A]/60" />
        </motion.div>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.18 }}
          className={`hero-title font-serif font-bold leading-[1.05] tracking-tight ${isDay ? 'text-[#FAF7F0]' : 'text-[#F5DFC1]'} drop-shadow-[0_4px_12px_rgba(0,0,0,0.65)]`}
        >
          നല്ലായണി ശ്രീ<br />
          ധർമ്മശാസ്താ<br />
          ക്ഷേത്രം
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.36 }}
          className="hero-subtitle mt-6 font-serif text-lg leading-relaxed sm:text-2xl text-[#FFF7E8] drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]"
        >
          ആത്മീയതയുടെ അനുഭവം,<br className="hidden sm:block" />
          അയ്യപ്പന്റെ അനുഗ്രഹം.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.54 }}
          className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start"
        >
          <button
            type="button"
            onClick={onBookDarshan}
            className="hero-cta-primary shadow-2xl"
          >
            <span className="font-bold">ദർശനം ബുക്ക് ചെയ്യുക</span>
            <span className="text-[10px] uppercase tracking-[0.18em] opacity-90">BOOK DARSHAN</span>
          </button>

          <a
            href="#about"
            className="hero-cta-secondary shadow-xl"
          >
            <span className="font-bold">കൂടുതൽ അറിയുക</span>
            <span className="text-[10px] uppercase tracking-[0.18em] opacity-90">EXPLORE MORE</span>
          </a>
        </motion.div>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────
   HERO — Main Export
   ──────────────────────────────────────────────────────── */
export default function Hero({ onBookDarshan }) {
  const env = useTimeEnvironment();
  const { sun, moon, sky, formatAstroTime, isDay } = env;
  const parallax = useParallax();
  const audio = useAudio(isDay);

  return (
    <section id="home" className={`hero-cinematic ${sky.isDay ? 'is-day' : 'is-night'}`} style={sky.lightingStyle}>
      <HeroBackground sun={sun} moon={moon} sky={sky} parallax={parallax} />
      <AyyappaImage parallax={parallax} />
      <HeroContent isDay={sky.isDay} onBookDarshan={onBookDarshan} />

      {/* Moon Phase Card with exact phase shape */}
      <MoonPhaseCard moon={moon} formatAstroTime={formatAstroTime} />

      {/* Environment Card */}
      <EnvironmentCard isDay={sky.isDay} />

      {/* Music Player */}
      <MusicPlayer
        isDay={sky.isDay}
        audioRef={audio.audioRef}
        playing={audio.playing}
        onTogglePlay={audio.togglePlay}
      />

      {/* Hidden audio element */}
      <audio ref={audio.audioRef} src="/bgaudio.mpeg" loop preload="auto" playsInline />

      {/* Info Strip */}
      <HeroInfoStrip />

      {/* Scroll cue */}
      <motion.button
        type="button"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1, repeat: Infinity, repeatType: 'reverse' }}
        className="hero-scroll-cue absolute bottom-32 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-2 text-[#FAF7F0]/80 sm:bottom-36"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        aria-label="Scroll to explore the temple"
      >
        <span className="font-serif text-[10px] uppercase tracking-[0.25em]">ദർശനം തുടരുക</span>
        <ChevronDown className="h-4 w-4 text-[#D8A43A]" />
      </motion.button>
    </section>
  );
}
