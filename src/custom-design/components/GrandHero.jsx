import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Clock, Sparkles } from 'lucide-react';
import { useGrandCelestial } from '../context/GrandCelestialContext';
import { GRAND_TEMPLE_INFO } from '../data/grandTempleData';
import ayyappaImage from '../../assets/ayyapan-transparent.webp';
import westernGhatsDay from '../../assets/western-ghats-day.webp';
import westernGhatsNight from '../../assets/western-ghats-night.webp';
import GrandLivingAtmosphere from './GrandLivingAtmosphere';
import GrandCelestialCanvas from './GrandCelestialCanvas';

export default function GrandHero() {
  const {
    sun,
    sky,
    isDay,
  } = useGrandCelestial();

  const [audioPlaying, setAudioPlaying] = useState(false);
  const [entered, setEntered] = useState(() => sessionStorage.getItem('templeEntered') === '1');
  const audioRef = useRef(null);

  const enterTemple = (withAudio = true) => {
    sessionStorage.setItem('templeEntered', '1');
    sessionStorage.setItem('templeAudioPaused', withAudio ? '0' : '1');
    const audio = audioRef.current;
    if (withAudio && audio) {
      audio.volume = 0.35;
      audio.play().then(() => setAudioPlaying(true)).catch(() => setAudioPlaying(false));
    }
    setEntered(true);
  };

  useEffect(() => {
    if (entered) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [entered]);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.volume = 0.35;
      audio.play().then(() => {
        setAudioPlaying(true);
        sessionStorage.setItem('templeAudioPaused', '0');
      }).catch(() => setAudioPlaying(false));
    } else {
      audio.pause();
      setAudioPlaying(false);
      sessionStorage.setItem('templeAudioPaused', '1');
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || sessionStorage.getItem('templeAudioPaused') === '1') return;

    let cancelled = false;
    const events = ['click', 'touchend', 'pointerdown', 'keydown'];

    const cleanup = () => {
      events.forEach((ev) => window.removeEventListener(ev, tryPlay, true));
    };

    const onPlay = () => { if (!cancelled) setAudioPlaying(true); };
    const onPause = () => { if (!cancelled) setAudioPlaying(false); };
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);

    const tryPlay = () => {
      if (cancelled || sessionStorage.getItem('templeAudioPaused') === '1') {
        cleanup();
        return;
      }
      if (!audio.paused) {
        cleanup();
        return;
      }
      audio.volume = 0.35;
      audio.play().then(() => {
        if (!cancelled) setAudioPlaying(true);
        cleanup();
      }).catch(() => {
        // Browser blocked autoplay until a valid user gesture (click/touchend/keydown).
      });
    };

    tryPlay();
    events.forEach((ev) => window.addEventListener(ev, tryPlay, { capture: true, passive: true }));

    return () => {
      cancelled = true;
      cleanup();
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
    };
  }, []);

  const heroRef = useRef(null);
  useEffect(() => {
    const hero = heroRef.current;
    const observer = new IntersectionObserver(([entry]) => {
      hero.classList.toggle('hero-offscreen', !entry.isIntersecting);
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={heroRef}
      id="grand-home"
      className="relative min-h-screen min-h-[100svh] lg:min-h-[100dvh] overflow-hidden bg-[#0a1120] text-[#FAF7F0] flex flex-col justify-between pt-24 pb-2 sm:pb-5 font-malayalam"
      style={{ isolation: 'isolate' }}
    >
      {/* ── 1. Earth-Behavior Celestial Sky Canvas (Sun, Moon, Stars, Horizon Scattering) ── */}
      <GrandCelestialCanvas />

      {/* ── 2. Western Ghats Landscape (Smooth Earth Day / Twilight / Night Blend) ── */}
      <div className="absolute inset-0 z-[4] pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-bottom sm:bg-center transition-all duration-1000 ease-in-out"
          style={{
            backgroundImage: `url(${westernGhatsDay})`,
            opacity: Math.max(0, Math.min(1, sun.daylightStrength ?? (isDay ? 1 : 0))),
            filter: `brightness(${0.55 + (sun.daylightStrength || 0) * 0.45}) saturate(${0.95 + (sun.goldenStrength || 0) * 0.35})`,
            maskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.04) 36%, rgba(0,0,0,0.82) 54%, rgba(0,0,0,1) 74%)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.04) 36%, rgba(0,0,0,0.82) 54%, rgba(0,0,0,1) 74%)',
          }}
        />

        <div
          className="absolute inset-0 bg-cover bg-bottom sm:bg-center transition-all duration-1000 ease-in-out"
          style={{
            backgroundImage: `url(${westernGhatsNight})`,
            opacity: Math.max(0, Math.min(0.95, 1 - (sun.daylightStrength ?? (isDay ? 1 : 0)))),
            filter: 'brightness(0.88) contrast(1.06)',
            maskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.04) 36%, rgba(0,0,0,0.82) 54%, rgba(0,0,0,1) 74%)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.04) 36%, rgba(0,0,0,0.82) 54%, rgba(0,0,0,1) 74%)',
          }}
        />

        {sun.goldenStrength > 0.08 && (
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-1000"
            style={{
              background: `radial-gradient(ellipse at ${sun.left}% 58%, rgba(255,168,68,0.34) 0%, rgba(214,105,34,0.16) 45%, transparent 78%)`,
              mixBlendMode: 'soft-light',
              opacity: sun.goldenStrength,
            }}
          />
        )}

        {/* Time-of-day atmospheric color wash over the Hero landscape */}
        <div
          className="absolute inset-0 pointer-events-none transition-all duration-1000 ease-in-out"
          style={{
            background: `linear-gradient(180deg, ${sky.heroTint?.ambientWash || 'transparent'} 0%, ${sky.heroTint?.horizonTint || 'transparent'} 100%)`,
          }}
        />
      </div>

      {/* ── 5.5 Living Dynamic Atmosphere: Flowing Fog, Birds, Embers, Petals & Stars ── */}
      <GrandLivingAtmosphere />

      {/* ── 6. Two-Column Grid: Text on Left, Lord Ayyappa on Right ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-auto sm:my-auto">
        <div className="hero-layout grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-12 items-center">
          
          {/* Left Column: Heading, Subtitle, Actions, Scrubber */}
          <div className="relative z-10 lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="inline-flex items-center gap-2 bg-black/50 border border-[#F5C255]/60 px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-serif text-[#F5C255] tracking-widest mb-2 sm:mb-4 backdrop-blur-md shadow-lg"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#F5C255] animate-spin-slow" />
              <span>{GRAND_TEMPLE_INFO.taglineMl}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl xl:text-[4.5rem] font-extrabold drop-shadow-[0_5px_22px_rgba(0,0,0,0.9)] tracking-[-0.02em]"
              style={{
                fontFamily: "'Anek Malayalam', 'Noto Sans Malayalam', sans-serif",
                fontVariationSettings: "'wdth' 75, 'wght' 800",
                lineHeight: 1.24,
              }}
            >
              <span className="bg-gradient-to-r from-[#FFF8E7] via-[#F7E3B5] to-[#E6C587] bg-clip-text text-transparent">
                നല്ലായണി ശ്രീ
              </span><br />
              <span className="bg-gradient-to-r from-[#FFF2AA] via-[#F5C255] to-[#D89628] bg-clip-text text-transparent">
                ധർമ്മശാസ്താ
              </span><br />
              <span className="bg-gradient-to-r from-[#FFC482] via-[#EC7348] to-[#C93B3B] bg-clip-text text-transparent">
                ക്ഷേത്രം
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="mt-1 sm:mt-4 font-serif text-base sm:text-lg md:text-xl text-[#FFF7E8]/90 leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] max-w-xl mx-auto lg:mx-0"
            >
              {GRAND_TEMPLE_INFO.subtitleMl}
            </motion.p>

          </div>

          {/* Right Column: Centered Lord Ayyappa with Radiating Crown Jyothi */}
          <div className="lg:col-span-5 flex items-center justify-center relative select-none">
            <div className="relative w-full max-w-[min(76vw,34svh)] sm:max-w-[min(52vw,39svh)] lg:max-w-[min(30rem,59svh)] mx-auto">
              
              {/* Realistic Volumetric Divine Light (Prabha) anchored behind Lord Ayyappa's Head */}
              <div className="absolute left-[50%] top-[21%] w-[140%] aspect-square -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0">
                {/* 1. Wide Atmospheric Aura */}
                <div className="hero-aura absolute inset-0 rounded-full blur-2xl"
                  style={{
                    background: `radial-gradient(circle, ${sky.heroTint?.haloColor || 'rgba(255, 224, 130, 0.72)'} 0%, rgba(245, 194, 85, 0.34) 38%, rgba(216, 140, 45, 0.10) 62%, transparent 76%)`,
                    willChange: 'transform, opacity',
                  }}
                />

                {/* 2. Soft Volumetric Light Rays (GPU-composited rotation) */}
                <div className="hero-rays absolute inset-[4%] rounded-full blur-md opacity-80"
                  style={{
                    background:
                      'repeating-conic-gradient(from 0deg, rgba(255, 248, 215, 0.36) 0deg 8deg, transparent 8deg 24deg, rgba(255, 224, 135, 0.24) 24deg 30deg, transparent 30deg 45deg)',
                    maskImage: 'radial-gradient(circle, rgba(0,0,0,0.95) 14%, rgba(0,0,0,0.55) 45%, transparent 74%)',
                    WebkitMaskImage: 'radial-gradient(circle, rgba(0,0,0,0.95) 14%, rgba(0,0,0,0.55) 45%, transparent 74%)',
                    willChange: 'transform',
                  }}
                />

                {/* 3. Counter-drifting Soft Secondary Rays */}
                <div className="hero-rays hero-rays-reverse absolute inset-[10%] rounded-full blur-lg opacity-65"
                  style={{
                    background:
                      'repeating-conic-gradient(from 15deg, rgba(255, 252, 232, 0.30) 0deg 12deg, transparent 12deg 36deg)',
                    maskImage: 'radial-gradient(circle, black 12%, transparent 70%)',
                    WebkitMaskImage: 'radial-gradient(circle, black 12%, transparent 70%)',
                    willChange: 'transform',
                  }}
                />

                {/* 4. Luminous Inner Crown Core */}
                <div
                  className="absolute inset-[20%] rounded-full blur-xl"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(255, 255, 245, 0.96) 0%, rgba(255, 238, 175, 0.68) 40%, rgba(245, 194, 85, 0.24) 70%, transparent 100%)',
                  }}
                />
              </div>

              {/* Lord Ayyappa Deity Image */}
              <motion.img
                src={ayyappaImage}
                alt="Lord Dharma Sastha Ayyappa"
                decoding="async"
                className="relative z-10 w-full h-auto drop-shadow-[0_16px_28px_rgba(0,0,0,0.75)]"
                style={{ filter: sky.heroTint?.deityFilter || 'brightness(1.03) contrast(1.04)' }}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.15 }}
              />
            </div>
          </div>

        </div>
      </div>

      {/* ── 7. Bottom Information Strip (Neatly aligned) ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-2 sm:mt-4">
        <div
          className="border border-[#D8A43A]/40 rounded-2xl p-2.5 sm:p-4 backdrop-blur-xl shadow-2xl flex flex-col md:flex-row items-center justify-between gap-3 transition-colors duration-1000"
          style={{ backgroundColor: sky.heroTint?.cardBg || 'rgba(18, 8, 4, 0.9)' }}
        >
          
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="w-8 sm:w-9 h-8 sm:h-9 rounded-full bg-[#6B1F1F] border border-[#F5C255]/60 flex items-center justify-center text-[#F5C255] shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[0.625rem] font-serif text-[#D8A43A] font-bold leading-tight">
                നിത്യ ദർശന സമയം
              </p>
              <p className="font-serif text-xs sm:text-sm font-semibold text-[#FAF7F0] leading-tight mt-0.5">
                {GRAND_TEMPLE_INFO.timings.morning.time} &nbsp;|&nbsp; {GRAND_TEMPLE_INFO.timings.evening.time}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-end w-full md:w-auto gap-4">
            <button
              onClick={toggleAudio}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#6B1F1F] hover:bg-[#4A1414] border border-[#F5C255]/50 px-4 py-2 rounded-full text-xs font-serif font-bold text-[#F5C255] transition-all shadow-md active:scale-95 shrink-0"
            >
              {audioPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{audioPlaying ? 'പൂജാ മന്ത്രം നിർത്തുക' : 'പൂജാ മന്ത്രം കേൾക്കുക'}</span>
            </button>
            <audio ref={audioRef} loop preload="auto" playsInline>
              <source src="/bgaudio.webm" type="audio/webm; codecs=opus" />
              <source src="/bgaudio.m4a" type="audio/mp4" />
              <source src="/bgaudio.mpeg" type="audio/mpeg" />
            </audio>
          </div>

        </div>
      </div>

      {/* 1-Tap Devotional Entrance Overlay (Unlocks Instant Pooja Mantram Autoplay) */}
      <AnimatePresence>
        {!entered && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#120805]/95 backdrop-blur-md px-6 text-center"
          >
            <div className="max-w-md w-full rounded-3xl border border-[#D8A43A]/45 bg-gradient-to-b from-[#2A110B]/95 to-[#160A07]/95 p-8 sm:p-10 shadow-2xl">
              <div className="mx-auto mb-5 w-14 h-14 rounded-full border border-[#F5C255]/50 bg-[#6B1F1F]/60 flex items-center justify-center text-[#F5C255]">
                <Sparkles className="w-6 h-6" />
              </div>

              <p className="text-xs sm:text-sm font-bold tracking-widest text-[#F5C255] uppercase mb-2">
                സ്വാമിയേ ശരണം അയ്യപ്പാ
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#FAF7F0] leading-snug mb-3">
                {GRAND_TEMPLE_INFO.nameMl}
              </h2>
              <p className="text-xs sm:text-sm text-[#FAF7F0]/75 leading-relaxed mb-7">
                {GRAND_TEMPLE_INFO.locationMl}
              </p>

              <button
                type="button"
                onClick={() => enterTemple(true)}
                className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#D8A43A] via-[#F5C255] to-[#D8A43A] text-[#2A110B] font-bold text-sm sm:text-base px-6 py-3.5 shadow-lg hover:brightness-105 active:scale-[0.98] transition-all"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>ദർശനത്തിനായി പ്രവേശിക്കുക</span>
              </button>

              <button
                type="button"
                onClick={() => enterTemple(false)}
                className="mt-4 inline-block text-xs text-[#FAF7F0]/60 hover:text-[#FAF7F0] underline underline-offset-4 transition-colors"
              >
                ശബ്ദമില്ലാതെ തുടരുക
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
