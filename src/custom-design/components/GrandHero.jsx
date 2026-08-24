import React, { useRef, useState, useEffect, useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, Play, Pause, Clock, Compass, Eye, Sparkles, Heart } from 'lucide-react';
import { useGrandCelestial } from '../context/GrandCelestialContext';
import { GRAND_TEMPLE_INFO } from '../data/grandTempleData';
import ayyappaImage from '../../assets/ayyapan-transparent.png';
import westernGhatsDay from '../../assets/western-ghats-day.jpg';
import westernGhatsNight from '../../assets/western-ghats-night.jpg';
import GrandLivingAtmosphere from './GrandLivingAtmosphere';

function getMoonPhasePath(phase) {
  const p = ((phase % 1) + 1) % 1;
  const r = 44;
  const cx = 50;
  const cy = 50;

  if (p < 0.02 || p > 0.98) return null;
  if (Math.abs(p - 0.5) < 0.02) {
    return `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx} ${cy + r} A ${r} ${r} 0 1 1 ${cx} ${cy - r} Z`;
  }

  if (p < 0.25) {
    const rx = Math.max(0.1, r * (1 - 4 * p));
    return `M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx} ${cy + r} A ${rx} ${r} 0 0 0 ${cx} ${cy - r} Z`;
  } else if (p < 0.5) {
    const rx = Math.max(0.1, r * (4 * (p - 0.25)));
    return `M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx} ${cy + r} A ${rx} ${r} 0 0 1 ${cx} ${cy - r} Z`;
  } else if (p < 0.75) {
    const rx = Math.max(0.1, r * (1 - 4 * (p - 0.5)));
    return `M ${cx} ${cy - r} A ${r} ${r} 0 0 0 ${cx} ${cy + r} A ${rx} ${r} 0 0 0 ${cx} ${cy - r} Z`;
  } else {
    const rx = Math.max(0.1, r * (4 * (p - 0.75)));
    return `M ${cx} ${cy - r} A ${r} ${r} 0 0 0 ${cx} ${cy + r} A ${rx} ${r} 0 0 1 ${cx} ${cy - r} Z`;
  }
}

export default function GrandHero({ onBookDarshan }) {
  const {
    effectiveDate,
    simulationMode,
    setSimulationMode,
    setSimulatedHour,
    sun,
    moon,
    sky,
    isDay,
    formatAstroTime,
  } = useGrandCelestial();

  const reduceMotion = useReducedMotion();
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [audioPlaying, setAudioPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    if (reduceMotion) return;
    const onMove = (e) => {
      setParallax({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reduceMotion]);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().then(() => setAudioPlaying(true)).catch(() => setAudioPlaying(false));
    } else {
      audio.pause();
      setAudioPlaying(false);
    }
  };

  const moonPhasePath = useMemo(() => getMoonPhasePath(moon.phase), [moon.phase]);

  return (
    <section
      id="grand-home"
      className="relative min-h-screen overflow-hidden bg-[#0a1120] text-[#FAF7F0] flex flex-col justify-between pt-24 sm:pt-28 pb-8 font-malayalam"
      style={{ isolation: 'isolate' }}
    >
      {/* ── 1. Dynamic Celestial Sky Gradient ── */}
      <div
        className="absolute inset-0 z-0 transition-all duration-1000 ease-in-out pointer-events-none"
        style={{ background: sky.skyGradient }}
      />

      {/* ── 2. Twinkling Stars (At Night / Twilight) ── */}
      {sky.starsOpacity > 0.05 && (
        <div
          className="absolute inset-0 z-[1] pointer-events-none transition-opacity duration-1000"
          style={{ opacity: sky.starsOpacity }}
        >
          {Array.from({ length: 65 }).map((_, i) => {
            const seed = (i + 1) * 8933 + 12345;
            return (
              <span
                key={i}
                className="absolute rounded-full bg-white animate-pulse"
                style={{
                  left: `${(seed * 37) % 100}%`,
                  top: `${(seed * 51) % 65}%`,
                  width: `${1 + ((seed * 13) % 20) / 10}px`,
                  height: `${1 + ((seed * 13) % 20) / 10}px`,
                  animationDuration: `${2 + ((seed * 19) % 30) / 10}s`,
                  boxShadow: '0 0 6px rgba(255,255,255,0.8)',
                }}
              />
            );
          })}
        </div>
      )}

      {/* ── 3. Celestial Sun (Accurate Solar Orbit) ── */}
      {sun.aboveHorizon && (
        <div
          className="absolute z-[2] pointer-events-none transition-all duration-1000 ease-out"
          style={{
            left: `${sun.left}%`,
            top: `${sun.top}%`,
            transform: `translate3d(${parallax.x * 12}px, ${parallax.y * 12}px, 0)`,
          }}
        >
          <div className="relative -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
            <div className="absolute w-32 sm:w-44 h-32 sm:h-44 rounded-full bg-gradient-to-r from-amber-300/30 via-orange-400/20 to-transparent blur-xl animate-spin-ultra-slow" />
            <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-gradient-to-tr from-amber-100 via-yellow-300 to-amber-500 shadow-[0_0_40px_14px_rgba(255,215,90,0.85)]" />
          </div>
        </div>
      )}

      {/* ── 4. Celestial Moon (Accurate Phase Shape) ── */}
      {moon.visible && (
        <div
          className="absolute z-[2] pointer-events-none transition-all duration-1000 ease-out"
          style={{
            left: `${moon.left}%`,
            top: `${moon.top}%`,
            transform: `translate3d(${parallax.x * 10}px, ${parallax.y * 10}px, 0)`,
          }}
        >
          <div className="relative -translate-x-1/2 -translate-y-1/2 w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center">
            <div className="absolute inset-[-12px] rounded-full bg-blue-300/20 blur-lg" />
            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_18px_rgba(215,235,255,0.9)]">
              <circle cx="50" cy="50" r="44" fill="#0d1527" stroke="rgba(190,215,255,0.25)" strokeWidth="1" />
              <circle cx="36" cy="38" r="6" fill="#080e1a" opacity="0.55" />
              <circle cx="62" cy="58" r="7.5" fill="#080e1a" opacity="0.5" />
              <circle cx="44" cy="65" r="4" fill="#080e1a" opacity="0.5" />
              {moonPhasePath && (
                <path
                  d={moonPhasePath}
                  fill="url(#grandMoonSilver)"
                  filter="drop-shadow(0 0 5px rgba(255,255,255,0.9))"
                />
              )}
              <defs>
                <linearGradient id="grandMoonSilver" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="50%" stopColor="#F5F9FF" />
                  <stop offset="100%" stopColor="#D5E4FC" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      )}

      {/* ── 5. Western Ghats Landscape (Day & Night Crossfade) ── */}
      <div
        className="absolute inset-0 z-[4] pointer-events-none overflow-hidden"
        style={{
          transform: `translate3d(${parallax.x * -6}px, ${parallax.y * -6}px, 0)`,
        }}
      >
        <div
          className="absolute inset-0 bg-cover bg-bottom sm:bg-center transition-opacity duration-1000 ease-in-out"
          style={{
            backgroundImage: `url(${westernGhatsDay})`,
            opacity: isDay ? 1 : 0,
            filter: `brightness(${0.8 + (sun.daylightStrength || 0.6) * 0.25}) saturate(${1.0 + (sun.goldenStrength || 0) * 0.25})`,
            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.85) 30%, rgba(0,0,0,1) 60%)',
            WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.85) 30%, rgba(0,0,0,1) 60%)',
          }}
        />

        <div
          className="absolute inset-0 bg-cover bg-bottom sm:bg-center transition-opacity duration-1000 ease-in-out"
          style={{
            backgroundImage: `url(${westernGhatsNight})`,
            opacity: !isDay ? 0.95 : 0,
            filter: 'brightness(0.92) contrast(1.05)',
            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.85) 30%, rgba(0,0,0,1) 60%)',
            WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.85) 30%, rgba(0,0,0,1) 60%)',
          }}
        />

        {sun.goldenStrength > 0.1 && (
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-1000"
            style={{
              background: 'radial-gradient(ellipse at 70% 60%, rgba(245,171,53,0.3) 0%, rgba(214,105,34,0.15) 45%, transparent 75%)',
              mixBlendMode: 'color-dodge',
              opacity: sun.goldenStrength,
            }}
          />
        )}
      </div>

      {/* ── 5.5 Living Dynamic Atmosphere: Flowing Fog, Birds, Embers, Petals & Stars ── */}
      <GrandLivingAtmosphere />

      {/* ── 6. Two-Column Grid: Text on Left, Lord Ayyappa on Right ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Heading, Subtitle, Actions, Scrubber */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="inline-flex items-center gap-2 bg-black/50 border border-[#F5C255]/60 px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-serif text-[#F5C255] tracking-widest mb-4 backdrop-blur-md shadow-lg"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#F5C255] animate-spin-slow" />
              <span>{GRAND_TEMPLE_INFO.taglineMl}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-5.5xl xl:text-6xl font-extrabold font-serif leading-[1.15] text-[#FAF7F0] drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)] tracking-tight"
            >
              നല്ലായണി ശ്രീ<br />
              <span className="bg-gradient-to-r from-[#FFE899] via-[#F5C255] to-[#D8A43A] bg-clip-text text-transparent">
                ധർമ്മശാസ്താ
              </span><br />
              ക്ഷേത്രം
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="mt-4 font-serif text-base sm:text-lg md:text-xl text-[#FFF7E8]/90 leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] max-w-xl mx-auto lg:mx-0"
            >
              {GRAND_TEMPLE_INFO.subtitleMl}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4"
            >
              <button
                onClick={onBookDarshan}
                className="px-5 sm:px-6 py-3 rounded-xl bg-gradient-to-r from-[#8B2E2E] via-[#6B1F1F] to-[#4A1414] text-[#FAF7F0] border border-[#F5C255] font-serif text-xs sm:text-sm font-bold shadow-[0_0_20px_rgba(245,194,85,0.4)] transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-[#F5C255]" />
                <span>ദർശനം ബുക്ക് ചെയ്യുക</span>
              </button>

              <a
                href="#grand-sanctum"
                className="px-5 sm:px-6 py-3 rounded-xl bg-[#1E0E08]/70 hover:bg-[#1E0E08]/90 text-[#FAF7F0] border border-[#D8A43A]/60 font-serif text-xs sm:text-sm font-bold backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
              >
                <Eye className="w-4 h-4 text-[#D8A43A]" />
                <span>വാസ്തുവിദ്യ കാണുക</span>
              </a>
            </motion.div>

            {/* Time Scrubber */}
            <div className="mt-6 sm:mt-8 pt-5 border-t border-[#D8A43A]/25 max-w-lg mx-auto lg:mx-0">
              <div className="flex items-center justify-between text-xs font-serif text-[#D8A43A] mb-2">
                <span className="flex items-center gap-1.5 font-bold">
                  <Compass className="w-3.5 h-3.5" />
                  ആകാശ ദൃശ്യ മാറ്റങ്ങൾ:
                </span>
                <span className="font-mono text-[#FAF7F0] font-semibold text-[11px]">
                  {formatAstroTime(effectiveDate)} ({sky.themeName})
                </span>
              </div>

              <div className="grid grid-cols-5 gap-1.5 bg-black/55 p-1.5 rounded-xl border border-[#D8A43A]/30 backdrop-blur-md">
                {[
                  { id: 'live', label: 'തത്സമയം' },
                  { id: 'sunrise', label: 'പ്രഭാതം' },
                  { id: 'noon', label: 'ഉച്ചനേരം' },
                  { id: 'sunset', label: 'സന്ധ്യ' },
                  { id: 'midnight', label: 'രാത്രി' },
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => {
                      setSimulationMode(m.id);
                      setSimulatedHour(null);
                    }}
                    className={`py-1.5 px-1 rounded-lg text-[10px] sm:text-xs font-serif font-bold transition-all text-center ${
                      simulationMode === m.id
                        ? 'bg-gradient-to-r from-[#D8A43A] to-[#B87418] text-[#1E0E08] shadow-md'
                        : 'text-[#FAF7F0]/80 hover:bg-white/10'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Centered Lord Ayyappa with Radiating Crown Jyothi */}
          <div className="lg:col-span-5 flex items-center justify-center relative select-none mt-4 lg:mt-0">
            <div className="relative w-full max-w-[300px] xs:max-w-[345px] sm:max-w-[420px] lg:max-w-[470px] mx-auto">
              
              {/* Prabhamandalam Halo perfectly anchored to Lord Ayyappa's Head */}
              <div className="absolute left-[50%] top-[19%] w-[80%] aspect-square -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0">
                <div className="absolute inset-[-15%] rounded-full bg-gradient-to-r from-[#FFF4A3]/50 via-[#F5C255]/30 to-[#D8A43A]/10 blur-xl animate-pulse" />

                {/* Rotating Vedic Wheel */}
                <div className="absolute inset-0 flex items-center justify-center filter drop-shadow-[0_0_15px_rgba(245,194,85,0.85)]">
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
                        opacity="0.9"
                      />
                    ))}
                    <circle cx="100" cy="100" r="76" fill="none" stroke="#D8A43A" strokeWidth="2" strokeDasharray="5,4" />
                    <circle cx="100" cy="100" r="86" fill="none" stroke="#F5C255" strokeWidth="1.2" opacity="0.75" />
                  </svg>
                </div>

                {/* Reverse Lotus Chakra */}
                <div className="absolute inset-[12%] flex items-center justify-center filter drop-shadow-[0_0_12px_rgba(255,238,140,0.7)]">
                  <svg viewBox="0 0 160 160" className="w-full h-full animate-halo-reverse">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <path
                        key={i}
                        d="M 80 80 Q 80 42 70 32 Q 80 20 90 32 Q 80 42 80 80 Z"
                        fill="rgba(245, 194, 85, 0.45)"
                        stroke="#FFEAA7"
                        strokeWidth="1.2"
                        transform={`rotate(${i * 30} 80 80)`}
                      />
                    ))}
                    <circle cx="80" cy="80" r="46" fill="none" stroke="#FFEAA7" strokeWidth="2" />
                  </svg>
                </div>

                {/* Crown Jyothi Light */}
                <div className="hero-crown-jyothi">
                  <span className="hero-jyothi-core" />
                  <span className="hero-jyothi-flare flare-horizontal" />
                  <span className="hero-jyothi-flare flare-vertical" />
                  <span className="hero-jyothi-flare flare-diag1" />
                  <span className="hero-jyothi-flare flare-diag2" />
                  <span className="hero-jyothi-halo-ring" />
                </div>

                {/* Sparkles */}
                <div className="hero-crown-sparkles">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <span key={i} className={`hero-sparkle hero-sparkle-${i + 1}`} />
                  ))}
                </div>
              </div>

              {/* Lord Ayyappa Deity Image */}
              <motion.img
                src={ayyappaImage}
                alt="Lord Dharma Sastha Ayyappa"
                className="relative z-10 w-full h-auto drop-shadow-[0_20px_35px_rgba(0,0,0,0.85)] filter brightness-[1.03] contrast-[1.04]"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
              />
            </div>
          </div>

        </div>
      </div>

      {/* ── 7. Bottom Information Strip (Neatly aligned) ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-6">
        <div className="bg-[#120804]/90 border border-[#D8A43A]/40 rounded-2xl p-3.5 sm:p-4 backdrop-blur-xl shadow-2xl flex flex-col md:flex-row items-center justify-between gap-3">
          
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="w-8 sm:w-9 h-8 sm:h-9 rounded-full bg-[#6B1F1F] border border-[#F5C255]/60 flex items-center justify-center text-[#F5C255] shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] font-serif text-[#D8A43A] font-bold leading-tight">
                നിത്യ ദർശന സമയം
              </p>
              <p className="font-serif text-xs sm:text-sm font-semibold text-[#FAF7F0] leading-tight mt-0.5">
                {GRAND_TEMPLE_INFO.timings.morning.time} &nbsp;|&nbsp; {GRAND_TEMPLE_INFO.timings.evening.time}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between w-full md:w-auto gap-4">
            <div className="hidden sm:flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#182036] border border-blue-300/40 flex items-center justify-center text-blue-200 text-[10px] font-bold">
                ചന്ദ്രൻ
              </div>
              <div>
                <p className="text-[10px] font-serif text-[#D8A43A] font-bold leading-tight">
                  ഇന്നത്തെ ചന്ദ്രദശ ({Math.round(moon.fraction * 100)}%)
                </p>
                <p className="font-serif text-xs font-semibold text-[#FAF7F0] leading-tight mt-0.5">
                  {moon.phaseName}
                </p>
              </div>
            </div>

            <button
              onClick={toggleAudio}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#6B1F1F] hover:bg-[#4A1414] border border-[#F5C255]/50 px-4 py-2 rounded-full text-xs font-serif font-bold text-[#F5C255] transition-all shadow-md active:scale-95 shrink-0"
            >
              {audioPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{audioPlaying ? 'പൂജാ മന്ത്രം നിർത്തുക' : 'പൂജാ മന്ത്രം കേൾക്കുക'}</span>
            </button>
            <audio ref={audioRef} src="/bgaudio.mpeg" loop preload="auto" />
          </div>

        </div>
      </div>

    </section>
  );
}
