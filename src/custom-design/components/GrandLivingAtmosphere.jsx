import React from 'react';
import { useGrandCelestial } from '../context/GrandCelestialContext';

export default function GrandLivingAtmosphere() {
  const { isDay, sky, sun } = useGrandCelestial();

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-[5]">
      
      {/* ══════════════════════════════════════════════════════
          1. LIVING MOUNTAIN MIST / FLOWING FOG (Day & Night)
          ══════════════════════════════════════════════════════ */}
      {/* Layer 1: Deep Valley Mist */}
      <div
        className="absolute inset-x-[-20%] bottom-[12%] h-[32vh] opacity-45 mix-blend-screen pointer-events-none living-fog-drift-1"
        style={{
          background: isDay
            ? 'radial-gradient(ellipse at 50% 80%, rgba(255, 245, 220, 0.45), rgba(255, 255, 255, 0.2) 40%, transparent 75%)'
            : 'radial-gradient(ellipse at 50% 80%, rgba(160, 190, 235, 0.3), rgba(120, 160, 210, 0.12) 40%, transparent 75%)',
          filter: 'blur(32px)',
        }}
      />

      {/* Layer 2: Mid Ridge Rolling Fog */}
      <div
        className="absolute inset-x-[-30%] bottom-[22%] h-[26vh] opacity-35 mix-blend-screen pointer-events-none living-fog-drift-2"
        style={{
          background: isDay
            ? 'radial-gradient(ellipse at 60% 70%, rgba(255, 238, 200, 0.4), rgba(240, 245, 255, 0.15) 50%, transparent 80%)'
            : 'radial-gradient(ellipse at 40% 70%, rgba(140, 180, 230, 0.25), rgba(100, 140, 200, 0.08) 50%, transparent 80%)',
          filter: 'blur(24px)',
        }}
      />

      {/* ══════════════════════════════════════════════════════
          2. DAYTIME: FLYING BIRDS ACROSS THE SKY
          ══════════════════════════════════════════════════════ */}
      {isDay && (
        <div className="absolute inset-0 pointer-events-none">
          {/* Flock 1: High Sky Formation */}
          <div className="absolute top-[18%] left-[-10%] living-bird-flock-1">
            <svg viewBox="0 0 120 60" className="w-16 h-8 text-[#3D2214]/65 drop-shadow-sm fill-current">
              {/* Bird 1 (Leader) */}
              <path className="animate-bird-wing" d="M 60 15 Q 52 2 40 10 Q 52 14 60 15 Q 68 14 80 10 Q 68 2 60 15 Z" />
              {/* Bird 2 */}
              <path className="animate-bird-wing-delayed-1" d="M 40 28 Q 33 18 24 24 Q 33 27 40 28 Q 47 27 56 24 Q 47 18 40 28 Z" />
              {/* Bird 3 */}
              <path className="animate-bird-wing-delayed-2" d="M 80 28 Q 73 18 64 24 Q 73 27 80 28 Q 87 27 96 24 Q 87 18 80 28 Z" />
              {/* Bird 4 */}
              <path className="animate-bird-wing-delayed-3" d="M 22 42 Q 16 34 8 39 Q 16 41 22 42 Q 28 41 36 39 Q 28 34 22 42 Z" />
              {/* Bird 5 */}
              <path className="animate-bird-wing" d="M 98 42 Q 92 34 84 39 Q 92 41 98 42 Q 104 41 112 39 Q 104 34 98 42 Z" />
            </svg>
          </div>

          {/* Flock 2: Mid-Distance Pair */}
          <div className="absolute top-[28%] left-[-15%] living-bird-flock-2">
            <svg viewBox="0 0 80 40" className="w-10 h-5 text-[#3D2214]/50 fill-current">
              <path className="animate-bird-wing" d="M 30 10 Q 24 0 14 6 Q 24 9 30 10 Q 36 9 46 6 Q 36 0 30 10 Z" />
              <path className="animate-bird-wing-delayed-2" d="M 50 22 Q 44 14 36 19 Q 44 21 50 22 Q 56 21 64 19 Q 56 14 50 22 Z" />
            </svg>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════
          3. DAYTIME: SACRED FLOATING TEMPLE PETALS (പുഷ്പവൃഷ്ടി)
          ══════════════════════════════════════════════════════ */}
      {isDay && (
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 14 }).map((_, i) => {
            const seed = (i + 1) * 31;
            const left = `${(seed * 7) % 95}%`;
            const duration = 12 + (seed % 9);
            const delay = -(seed % 14);
            const isLotus = i % 2 === 0;

            return (
              <span
                key={i}
                className="absolute rounded-full living-petal-sway"
                style={{
                  left,
                  top: '-5%',
                  width: isLotus ? '12px' : '9px',
                  height: isLotus ? '18px' : '14px',
                  borderRadius: '85% 15% 85% 15%',
                  background: isLotus
                    ? 'linear-gradient(135deg, #E04358, #F28C98)'
                    : 'linear-gradient(135deg, #F5C255, #E58E26)',
                  opacity: 0.65,
                  boxShadow: isLotus ? '0 0 6px rgba(224, 67, 88, 0.4)' : '0 0 6px rgba(245, 194, 85, 0.4)',
                  animationDuration: `${duration}s`,
                  animationDelay: `${delay}s`,
                }}
              />
            );
          })}
        </div>
      )}

      {/* ══════════════════════════════════════════════════════
          4. NIGHTTIME: BLINKING & RADIANT CONSTELLATION STARS
          ══════════════════════════════════════════════════════ */}
      {!isDay && (
        <div className="absolute inset-0 pointer-events-none">
          {/* Prominent Cross-Flare Hero Stars */}
          {[
            { top: '15%', left: '22%', size: 'w-4 h-4', delay: '0s' },
            { top: '24%', left: '68%', size: 'w-5 h-5', delay: '1.2s' },
            { top: '12%', left: '82%', size: 'w-3.5 h-3.5', delay: '2.4s' },
            { top: '32%', left: '15%', size: 'w-4 h-4', delay: '1.8s' },
            { top: '18%', left: '44%', size: 'w-3 h-3', delay: '0.6s' },
          ].map((star, idx) => (
            <div
              key={idx}
              className={`absolute ${star.size} -translate-x-1/2 -translate-y-1/2 living-star-radiant`}
              style={{ top: star.top, left: star.left, animationDelay: star.delay }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_2px_rgba(220,240,255,0.9)]" />
                <span className="absolute w-full h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent" />
                <span className="absolute h-full w-[1.5px] bg-gradient-to-b from-transparent via-white to-transparent" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ══════════════════════════════════════════════════════
          5. NIGHTTIME: DEVOTIONAL SACRED FIRE EMBERS / AGNI PARTICLES
          ══════════════════════════════════════════════════════ */}
      {!isDay && (
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 22 }).map((_, i) => {
            const seed = (i + 1) * 47;
            const left = `${15 + ((seed * 11) % 70)}%`;
            const duration = 7 + (seed % 6);
            const delay = -(seed % 8);
            const size = 3 + (seed % 4);

            return (
              <span
                key={i}
                className="absolute rounded-full living-ember-rise"
                style={{
                  left,
                  bottom: '2%',
                  width: `${size}px`,
                  height: `${size}px`,
                  background:
                    i % 3 === 0
                      ? 'radial-gradient(circle, #FFE485 0%, #FF9900 70%, transparent 100%)'
                      : 'radial-gradient(circle, #FFC048 0%, #E65100 80%, transparent 100%)',
                  boxShadow: '0 0 10px 3px rgba(255, 170, 40, 0.85)',
                  animationDuration: `${duration}s`,
                  animationDelay: `${delay}s`,
                }}
              />
            );
          })}
        </div>
      )}

      {/* ══════════════════════════════════════════════════════
          6. NIGHTTIME: SACRED FIREFLIES (മിന്നാമിനുങ്ങുകൾ)
          ══════════════════════════════════════════════════════ */}
      {!isDay && (
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 12 }).map((_, i) => {
            const seed = (i + 1) * 63;
            const left = `${10 + ((seed * 17) % 80)}%`;
            const top = `${40 + ((seed * 13) % 45)}%`;
            const duration = 6 + (seed % 5);
            const delay = -(seed % 7);

            return (
              <span
                key={i}
                className="absolute rounded-full living-firefly-wander"
                style={{
                  left,
                  top,
                  width: '4.5px',
                  height: '4.5px',
                  background: '#FDFB98',
                  boxShadow: '0 0 12px 4px rgba(255, 240, 110, 0.75)',
                  animationDuration: `${duration}s`,
                  animationDelay: `${delay}s`,
                }}
              />
            );
          })}
        </div>
      )}

    </div>
  );
}

