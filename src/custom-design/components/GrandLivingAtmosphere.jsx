import React, { useEffect, useRef, useState } from 'react';
import { useGrandCelestial } from '../context/GrandCelestialContext';
import lotusPetal from '../../assets/lotus-petal.svg';
import jasmine from '../../assets/jasmine.svg';
import chrysanthemum from '../../assets/chrysanthemum.svg';
import tulsi from '../../assets/tulsi.svg';

const offerings = [lotusPetal, jasmine, chrysanthemum, tulsi];
const flowerCount = 32;
const randomBetween = (min, max) => min + Math.random() * (max - min);

function createFlower(group, initial = false) {
  const duration = randomBetween(12, 18);
  const left = randomBetween(3, 96);
  const size = group === 1 || group === 2 ? 20 : 14;
  return {
    group,
    fall: {
      left: left + '%',
      top: 0,
      width: size + randomBetween(-3, 6),
      animationDuration: duration + 's',
      animationDelay: initial ? -Math.random() * duration + 's' : '0s',
      '--drift': randomBetween(Math.max(-6, 3 - left), Math.min(6, 96 - left)) + 'cqw',
      '--petal-opacity': randomBetween(0.48, 0.8),
      '--angle': randomBetween(0, 360) + 'deg',
      '--turn': (Math.random() < 0.5 ? -1 : 1) * randomBetween(90, 240) + 'deg',
    },
    flutter: {
      animationDuration: randomBetween(3, 5.5) + 's',
      animationDelay: randomBetween(-5, 0) + 's',
    },
  };
}

function FallingFlower({ startedAt }) {
  const [wind] = useState(() => ({
    '--gust': randomBetween(4, 8) + 'cqw',
    animationDelay: randomBetween(-1.4, 0) + 's',
  }));
  const [flower, setFlower] = useState(() => createFlower(0, true));

  function nextFlower(event) {
    if (event.animationName !== 'petal-fall-drift') return;
    const group = Math.floor((performance.now() - startedAt) / 10000) % offerings.length;
    setFlower(createFlower(group));
  }

  return (
    <span className="petal-wind" style={wind}>
      <span
        key={flower.fall.left}
        className="absolute living-petal-sway"
        onAnimationEnd={nextFlower}
        style={flower.fall}
      >
        <img src={offerings[flower.group]} alt="" style={flower.flutter} />
      </span>
    </span>
  );
}

function FlowerShower() {
  const [startedAt] = useState(() => performance.now());
  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ containerType: 'size' }}>
      {Array.from({ length: flowerCount }, (_, i) => (
        <FallingFlower key={i} startedAt={startedAt} />
      ))}
    </div>
  );
}

function RealisticFirefliesCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = null;
    let isVisible = true;
    let lastFrameMs = 0;
    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && animId === null) {
          lastTime = performance.now();
          animId = requestAnimationFrame(render);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    // 24 realistic forest fireflies with true hover-dart-drift insect physics & dark intervals
    const fireflies = Array.from({ length: 24 }, () => ({
      x: Math.random(),
      y: 0.44 + Math.random() * 0.48,
      vx: (Math.random() - 0.5) * 0.015,
      vy: (Math.random() - 0.5) * 0.008,
      heading: Math.random() * Math.PI * 2,
      phase: Math.random() * 12,
      period: 3.2 + Math.random() * 3.6, // 3.2s - 6.8s between flashes
      flashLen: 0.48 + Math.random() * 0.30, // crisp 0.48s - 0.78s flash
      size: 1.0 + Math.random() * 0.9,
      doubleFlash: Math.random() > 0.65,
    }));

    let lastTime = performance.now();
    const render = (now) => {
      if (!isVisible || document.hidden) {
        animId = null;
        return;
      }
      if (now - lastFrameMs < 32) {
        animId = requestAnimationFrame(render);
        return;
      }
      lastFrameMs = now;
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      const dt = Math.min(0.05, (now - lastTime) * 0.001);
      lastTime = now;
      const tSec = now * 0.001;

      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < fireflies.length; i++) {
        const f = fireflies[i];
        const cycleTime = (tSec + f.phase) % f.period;

        // Real Luciferin-Luciferase flash curve (0 when dark, sharp rise, exponential fade)
        let intensity = 0;
        if (cycleTime < f.flashLen) {
          const u = cycleTime / f.flashLen;
          intensity = u < 0.22 ? u / 0.22 : Math.pow(1 - (u - 0.22) / 0.78, 1.8);
        } else if (
          f.doubleFlash &&
          cycleTime > f.flashLen + 0.18 &&
          cycleTime < f.flashLen * 1.75 + 0.18
        ) {
          const u2 = (cycleTime - f.flashLen - 0.18) / (f.flashLen * 0.75);
          intensity = (u2 < 0.25 ? u2 / 0.25 : Math.pow(1 - (u2 - 0.25) / 0.75, 1.8)) * 0.72;
        }

        // Slow, gentle insect flight physics with subtle hover-bobbing
        f.heading += Math.sin(tSec * 0.9 + f.phase * 2.1) * 0.9 * dt;
        const thrust = 0.0035 + intensity * 0.006;
        const ax = Math.cos(f.heading) * thrust + Math.sin(tSec * 3.5 + i) * 0.002;
        const ay =
          Math.sin(f.heading) * thrust * 0.45 -
          intensity * 0.008 +
          Math.cos(tSec * 3.0 + i * 1.7) * 0.002;

        const drag = Math.exp(-3.2 * dt);
        f.vx = f.vx * drag + ax * dt;
        f.vy = f.vy * drag + ay * dt;

        f.x += (f.vx * dt) / Math.max(1, w / 900);
        f.y += f.vy * dt;

        // Keep within forest/valley zone (wrap horizontally, soft bounce vertically)
        if (f.x < -0.02) f.x = 1.02;
        if (f.x > 1.02) f.x = -0.02;
        if (f.y < 0.38) {
          f.y = 0.38;
          f.vy = Math.abs(f.vy) * 0.5;
        }
        if (f.y > 0.94) {
          f.y = 0.94;
          f.vy = -Math.abs(f.vy) * 0.5;
        }

        // Keep a soft dim lantern glow (0.14) while flying slowly, pulsing to 1.0
        const glow = Math.max(0.14, intensity);

        const px = f.x * w;
        const py = f.y * h;
        const auraR = f.size * (5 + glow * 11);

        const aura = ctx.createRadialGradient(px, py, 0, px, py, auraR);
        aura.addColorStop(0, `rgba(246, 255, 196, ${glow * 0.95})`);
        aura.addColorStop(0.26, `rgba(186, 245, 72, ${glow * 0.55})`);
        aura.addColorStop(0.6, `rgba(140, 215, 42, ${glow * 0.16})`);
        aura.addColorStop(1, 'rgba(130, 205, 35, 0)');

        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(px, py, auraR, 0, Math.PI * 2);
        ctx.fill();

        // Tiny bright lantern core
        ctx.beginPath();
        ctx.arc(px, py, f.size * (0.6 + glow * 0.55), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 232, ${Math.min(1, glow * 1.15)})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      if (animId !== null) cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none" />;
}

export default function GrandLivingAtmosphere() {
  const { isDay, sky, sun } = useGrandCelestial();

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-[5]">
      
      {/* ══════════════════════════════════════════════════════
          1. LIVING MOUNTAIN MIST / FLOWING FOG (Day & Night)
          ══════════════════════════════════════════════════════ */}
      {/* Layer 1: Deep Valley Mist (GPU-safe soft gradient without heavy CSS blur) */}
      <div
        className="absolute inset-x-[-20%] bottom-[12%] h-[30vh] opacity-40 pointer-events-none living-fog-drift-1"
        style={{
          background: isDay
            ? 'radial-gradient(ellipse at 50% 80%, rgba(255, 245, 220, 0.35), rgba(255, 255, 255, 0.14) 45%, transparent 75%)'
            : 'radial-gradient(ellipse at 50% 80%, rgba(160, 190, 235, 0.24), rgba(120, 160, 210, 0.10) 45%, transparent 75%)',
          willChange: 'transform',
        }}
      />

      {/* Layer 2: Mid Ridge Rolling Fog */}
      <div
        className="absolute inset-x-[-30%] bottom-[22%] h-[24vh] opacity-30 pointer-events-none living-fog-drift-2"
        style={{
          background: isDay
            ? 'radial-gradient(ellipse at 60% 70%, rgba(255, 238, 200, 0.32), rgba(240, 245, 255, 0.12) 50%, transparent 80%)'
            : 'radial-gradient(ellipse at 40% 70%, rgba(140, 180, 230, 0.20), rgba(100, 140, 200, 0.06) 50%, transparent 80%)',
          willChange: 'transform',
        }}
      />

      {/* ══════════════════════════════════════════════════════
          2. DAYTIME: SACRED FLOATING TEMPLE PETALS (പുഷ്പവൃഷ്ടി)
          ══════════════════════════════════════════════════════ */}
      {isDay && <FlowerShower />}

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
          6. NIGHTTIME: REALISTIC BIOLUMINESCENT FIREFLIES (മിന്നാമിനുങ്ങുകൾ)
          ══════════════════════════════════════════════════════ */}
      {!isDay && <RealisticFirefliesCanvas />}

    </div>
  );
}

