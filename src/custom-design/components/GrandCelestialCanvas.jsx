import React, { useEffect, useRef } from 'react';
import { useGrandCelestial } from '../context/GrandCelestialContext';
import { GRAND_TEMPLE_INFO } from '../data/grandTempleData';

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;
const { lat: TEMPLE_LAT, lng: TEMPLE_LNG } = GRAND_TEMPLE_INFO.coordinates;

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v));
}

function lerpColor(c1, c2, t) {
  const ct = clamp(t, 0, 1);
  return `rgb(${Math.round(lerp(c1[0], c2[0], ct))}, ${Math.round(lerp(c1[1], c2[1], ct))}, ${Math.round(lerp(c1[2], c2[2], ct))})`;
}

// Sky palette stops by solar altitude & time of day: night -> dawn/dusk -> sunrise/evening -> midday
const SKY_STOPS = {
  night: { top: [4, 10, 24], mid: [9, 25, 56], horizon: [15, 38, 76] },
  dawnTwilight: { top: [26, 36, 82], mid: [122, 82, 118], horizon: [242, 152, 108] },
  duskTwilight: { top: [20, 22, 62], mid: [118, 52, 92], horizon: [222, 94, 62] },
  sunriseGolden: { top: [64, 128, 196], mid: [208, 186, 176], horizon: [250, 192, 112] },
  eveningGolden: { top: [48, 92, 162], mid: [188, 134, 132], horizon: [242, 138, 76] },
  day: { top: [38, 118, 198], mid: [118, 184, 234], horizon: [214, 232, 244] },
};

function getSkyPalette(altDeg, isMorning) {
  const tw = isMorning ? SKY_STOPS.dawnTwilight : SKY_STOPS.duskTwilight;
  const gd = isMorning ? SKY_STOPS.sunriseGolden : SKY_STOPS.eveningGolden;

  if (altDeg <= -12) return SKY_STOPS.night;
  if (altDeg <= 0) {
    const t = (altDeg + 12) / 12;
    return {
      top: [lerp(SKY_STOPS.night.top[0], tw.top[0], t), lerp(SKY_STOPS.night.top[1], tw.top[1], t), lerp(SKY_STOPS.night.top[2], tw.top[2], t)],
      mid: [lerp(SKY_STOPS.night.mid[0], tw.mid[0], t), lerp(SKY_STOPS.night.mid[1], tw.mid[1], t), lerp(SKY_STOPS.night.mid[2], tw.mid[2], t)],
      horizon: [lerp(SKY_STOPS.night.horizon[0], tw.horizon[0], t), lerp(SKY_STOPS.night.horizon[1], tw.horizon[1], t), lerp(SKY_STOPS.night.horizon[2], tw.horizon[2], t)],
    };
  }
  if (altDeg <= 14) {
    const t = altDeg / 14;
    return {
      top: [lerp(tw.top[0], gd.top[0], t), lerp(tw.top[1], gd.top[1], t), lerp(tw.top[2], gd.top[2], t)],
      mid: [lerp(tw.mid[0], gd.mid[0], t), lerp(tw.mid[1], gd.mid[1], t), lerp(tw.mid[2], gd.mid[2], t)],
      horizon: [lerp(tw.horizon[0], gd.horizon[0], t), lerp(tw.horizon[1], gd.horizon[1], t), lerp(tw.horizon[2], gd.horizon[2], t)],
    };
  }
  const t = Math.min(1, (altDeg - 14) / 30);
  return {
    top: [lerp(gd.top[0], SKY_STOPS.day.top[0], t), lerp(gd.top[1], SKY_STOPS.day.top[1], t), lerp(gd.top[2], SKY_STOPS.day.top[2], t)],
    mid: [lerp(gd.mid[0], SKY_STOPS.day.mid[0], t), lerp(gd.mid[1], SKY_STOPS.day.mid[1], t), lerp(gd.mid[2], SKY_STOPS.day.mid[2], t)],
    horizon: [lerp(gd.horizon[0], SKY_STOPS.day.horizon[0], t), lerp(gd.horizon[1], SKY_STOPS.day.horizon[1], t), lerp(gd.horizon[2], SKY_STOPS.day.horizon[2], t)],
  };
}

// Pre-render a realistic 3D-shaded lunar texture (maria, craters, limb darkening) once
function createLunarTextureCanvas(size = 256) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g = c.getContext('2d');
  if (!g) return c;

  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.48;

  g.save();
  g.beginPath();
  g.arc(cx, cy, r, 0, Math.PI * 2);
  g.clip();

  // Base highland regolith with 3D spherical shading
  const baseGrad = g.createRadialGradient(cx - r * 0.18, cy - r * 0.18, r * 0.08, cx, cy, r);
  baseGrad.addColorStop(0, '#F7F8FA');
  baseGrad.addColorStop(0.55, '#E2E6EE');
  baseGrad.addColorStop(0.85, '#BDC5D4');
  baseGrad.addColorStop(1, '#8D98AB');
  g.fillStyle = baseGrad;
  g.fillRect(0, 0, size, size);

  // Lunar Maria (dark basaltic plains)
  const maria = [
    { x: 0.36, y: 0.36, rx: 0.22, ry: 0.16, rot: -0.3, a: 0.22 },
    { x: 0.56, y: 0.34, rx: 0.17, ry: 0.14, rot: 0.2, a: 0.20 },
    { x: 0.64, y: 0.48, rx: 0.15, ry: 0.13, rot: 0.4, a: 0.19 },
    { x: 0.30, y: 0.54, rx: 0.18, ry: 0.21, rot: 0.15, a: 0.21 },
    { x: 0.48, y: 0.52, rx: 0.14, ry: 0.11, rot: -0.2, a: 0.16 },
    { x: 0.72, y: 0.62, rx: 0.10, ry: 0.09, rot: 0.1, a: 0.18 },
  ];
  for (const m of maria) {
    g.save();
    g.translate(size * m.x, size * m.y);
    g.rotate(m.rot);
    const mg = g.createRadialGradient(0, 0, 2, 0, 0, size * m.rx);
    mg.addColorStop(0, `rgba(92, 102, 122, ${m.a})`);
    mg.addColorStop(0.65, `rgba(105, 115, 134, ${m.a * 0.65})`);
    mg.addColorStop(1, 'rgba(105, 115, 134, 0)');
    g.fillStyle = mg;
    g.scale(1, m.ry / m.rx);
    g.beginPath();
    g.arc(0, 0, size * m.rx, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  // Subtle craters with bright rims & soft interior shadows
  const craters = [
    { x: 0.44, y: 0.72, r: 0.055, ejecta: true },
    { x: 0.28, y: 0.42, r: 0.042, ejecta: true },
    { x: 0.62, y: 0.28, r: 0.036, ejecta: false },
    { x: 0.55, y: 0.64, r: 0.032, ejecta: false },
    { x: 0.39, y: 0.27, r: 0.028, ejecta: false },
    { x: 0.70, y: 0.44, r: 0.026, ejecta: false },
    { x: 0.35, y: 0.65, r: 0.024, ejecta: false },
    { x: 0.50, y: 0.43, r: 0.022, ejecta: false },
  ];
  for (const cr of craters) {
    const x = size * cr.x;
    const y = size * cr.y;
    const crR = size * cr.r;

    if (cr.ejecta) {
      const ej = g.createRadialGradient(x, y, crR * 0.8, x, y, crR * 2.6);
      ej.addColorStop(0, 'rgba(255, 255, 255, 0.22)');
      ej.addColorStop(1, 'rgba(255, 255, 255, 0)');
      g.fillStyle = ej;
      g.beginPath();
      g.arc(x, y, crR * 2.6, 0, Math.PI * 2);
      g.fill();
    }

    const cg = g.createRadialGradient(x - crR * 0.25, y - crR * 0.25, crR * 0.1, x, y, crR);
    cg.addColorStop(0, 'rgba(110, 118, 136, 0.28)');
    cg.addColorStop(0.78, 'rgba(140, 148, 166, 0.12)');
    cg.addColorStop(0.95, 'rgba(250, 252, 255, 0.22)');
    cg.addColorStop(1, 'rgba(250, 252, 255, 0)');
    g.fillStyle = cg;
    g.beginPath();
    g.arc(x, y, crR, 0, Math.PI * 2);
    g.fill();
  }

  // Final spherical limb darkening
  const limb = g.createRadialGradient(cx, cy, r * 0.62, cx, cy, r);
  limb.addColorStop(0, 'rgba(0, 0, 0, 0)');
  limb.addColorStop(1, 'rgba(12, 20, 38, 0.36)');
  g.fillStyle = limb;
  g.fillRect(0, 0, size, size);

  g.restore();
  return c;
}

// Pre-seeded realistic bird flocks (loose echelon + mid-distance pair)
const BIRD_FLOCKS = [
  // Distant high-altitude flock
  { x0: 0.08, y0: 0.22, speed: 0.016, scale: 0.34, phase: 0.0, flapFreq: 5.2, depth: 0.45 },
  { x0: 0.05, y0: 0.24, speed: 0.016, scale: 0.30, phase: 1.1, flapFreq: 5.5, depth: 0.40 },
  { x0: 0.11, y0: 0.245, speed: 0.016, scale: 0.31, phase: 2.3, flapFreq: 5.1, depth: 0.42 },
  { x0: 0.02, y0: 0.265, speed: 0.016, scale: 0.27, phase: 3.4, flapFreq: 5.6, depth: 0.36 },
  { x0: 0.14, y0: 0.27, speed: 0.016, scale: 0.28, phase: 4.5, flapFreq: 5.3, depth: 0.38 },
  // Mid-distance gracefully soaring birds
  { x0: 0.52, y0: 0.31, speed: 0.024, scale: 0.56, phase: 0.7, flapFreq: 4.1, depth: 0.65 },
  { x0: 0.56, y0: 0.335, speed: 0.024, scale: 0.48, phase: 2.1, flapFreq: 4.3, depth: 0.58 },
  // High lone soaring bird (slower, mostly gliding)
  { x0: 0.78, y0: 0.16, speed: 0.019, scale: 0.44, phase: 1.5, flapFreq: 3.6, depth: 0.52 },
];

function drawRealisticBird(ctx, x, y, scale, tSec, phase, flapFreq, colorRgba) {
  // Natural flap-flap-glide cycle (7s period: ~4.5s flapping, ~2.5s gliding)
  const cycle = ((tSec + phase) % 7) / 7;
  const glideEnvelope = cycle > 0.64 ? Math.max(0, 1 - (cycle - 0.64) / 0.12) : 1;
  const flap = Math.sin(tSec * flapFreq + phase) * glideEnvelope;
  const tipLag = Math.sin(tSec * flapFreq + phase - 0.65) * glideEnvelope;

  const span = 18 * scale;
  const liftY = flap * 4.8 * scale;
  const tipY = tipLag * 7.5 * scale - (1 - glideEnvelope) * 1.4 * scale;
  const bodyBob = -flap * 1.1 * scale;

  ctx.save();
  ctx.translate(x, y + bodyBob);
  ctx.fillStyle = colorRgba;
  ctx.strokeStyle = colorRgba;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Subtle bird body + tail
  ctx.beginPath();
  ctx.ellipse(0, 0, 2.8 * scale, 1.05 * scale, 0.05, 0, Math.PI * 2);
  ctx.fill();

  // Left & Right articulated wings (inner wing + curved outer primary tip)
  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(0, -0.3 * scale);
    ctx.quadraticCurveTo(
      dir * span * 0.45,
      -liftY - 2.2 * scale,
      dir * span,
      -tipY
    );
    ctx.quadraticCurveTo(
      dir * span * 0.48,
      -liftY + 0.6 * scale,
      0,
      0.7 * scale
    );
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}

// Real J2000 equatorial coordinates (raHours, decDeg) for constellations visible from Kerala (8.34°N, 77.10°E)
const CONSTELLATIONS = [
  {
    name: 'Orion',
    stars: [
      { ra: 5.919, dec: 7.407, r: 2.0 },   // Betelgeuse
      { ra: 5.419, dec: 6.350, r: 1.7 },   // Bellatrix
      { ra: 5.533, dec: -0.299, r: 1.6 },  // Mintaka
      { ra: 5.603, dec: -1.202, r: 1.7 },  // Alnilam
      { ra: 5.679, dec: -1.943, r: 1.7 },  // Alnitak
      { ra: 5.796, dec: -9.670, r: 1.6 },  // Saiph
      { ra: 5.242, dec: -8.202, r: 2.1 },  // Rigel
    ],
    lines: [[0, 1], [0, 4], [1, 2], [2, 3], [3, 4], [2, 6], [4, 5], [5, 6]],
  },
  {
    name: 'Taurus',
    stars: [
      { ra: 4.599, dec: 16.509, r: 2.0 },  // Aldebaran
      { ra: 5.438, dec: 28.608, r: 1.8 },  // Elnath
      { ra: 5.627, dec: 21.143, r: 1.6 },  // Tianguan
      { ra: 4.478, dec: 15.962, r: 1.5 },  // Hyades
      { ra: 4.329, dec: 17.543, r: 1.5 },  // Ain
      { ra: 3.783, dec: 24.117, r: 1.7 },  // Pleiades
    ],
    lines: [[0, 3], [3, 4], [0, 1], [3, 2], [4, 5]],
  },
  {
    name: 'Canis Major',
    stars: [
      { ra: 6.752, dec: -16.716, r: 2.3 }, // Sirius
      { ra: 6.378, dec: -17.956, r: 1.6 }, // Mirzam
      { ra: 7.140, dec: -26.393, r: 1.7 }, // Wezen
      { ra: 6.977, dec: -28.972, r: 1.8 }, // Adhara
      { ra: 7.402, dec: -29.303, r: 1.6 }, // Aludra
    ],
    lines: [[1, 0], [0, 2], [2, 3], [2, 4]],
  },
  {
    name: 'Gemini',
    stars: [
      { ra: 7.577, dec: 31.888, r: 1.8 },  // Castor
      { ra: 7.755, dec: 28.026, r: 1.9 },  // Pollux
      { ra: 6.629, dec: 16.399, r: 1.7 },  // Alhena
      { ra: 6.383, dec: 22.514, r: 1.6 },  // Tejat
      { ra: 7.068, dec: 20.570, r: 1.6 },  // Mekbuda
    ],
    lines: [[0, 1], [0, 3], [1, 4], [4, 2]],
  },
  {
    name: 'Cassiopeia',
    stars: [
      { ra: 0.153, dec: 59.150, r: 1.7 },  // Caph
      { ra: 0.675, dec: 56.537, r: 1.8 },  // Schedar
      { ra: 0.945, dec: 60.717, r: 1.8 },  // Gamma Cas
      { ra: 1.430, dec: 60.235, r: 1.7 },  // Ruchbah
      { ra: 1.907, dec: 63.670, r: 1.6 },  // Segin
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4]],
  },
  {
    name: 'Ursa Major',
    stars: [
      { ra: 11.062, dec: 61.751, r: 1.8 }, // Dubhe
      { ra: 11.031, dec: 56.382, r: 1.7 }, // Merak
      { ra: 11.897, dec: 53.695, r: 1.6 }, // Phecda
      { ra: 12.257, dec: 57.033, r: 1.5 }, // Megrez
      { ra: 12.900, dec: 55.960, r: 1.8 }, // Alioth
      { ra: 13.399, dec: 54.925, r: 1.7 }, // Mizar
      { ra: 13.792, dec: 49.313, r: 1.8 }, // Alkaid
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 0], [3, 4], [4, 5], [5, 6]],
  },
  {
    name: 'Scorpius',
    stars: [
      { ra: 16.005, dec: -22.622, r: 1.7 }, // Dschubba
      { ra: 16.490, dec: -26.432, r: 2.1 }, // Antares
      { ra: 16.836, dec: -34.293, r: 1.7 }, // Epsilon Sco
      { ra: 17.560, dec: -37.104, r: 1.8 }, // Shaula
      { ra: 17.622, dec: -42.998, r: 1.7 }, // Sargas
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4]],
  },
];

function getLocalSiderealDeg(date, lngDeg) {
  const jd = date.getTime() / 86400000 + 2440587.5;
  const d = jd - 2451545.0;
  const gmst = 280.46061837 + 360.98564736629 * d;
  return (((gmst + lngDeg) % 360) + 360) % 360;
}

function projectStarToSky(raHours, decDeg, lstDeg, latDeg) {
  const haRad = (lstDeg - raHours * 15) * DEG2RAD;
  const decRad = decDeg * DEG2RAD;
  const latRad = latDeg * DEG2RAD;

  const sinAlt = Math.sin(decRad) * Math.sin(latRad) + Math.cos(decRad) * Math.cos(latRad) * Math.cos(haRad);
  const altRad = Math.asin(clamp(sinAlt, -1, 1));
  const altDeg = altRad * RAD2DEG;
  if (altDeg <= 2) return null;

  const cosAlt = Math.cos(altRad);
  if (cosAlt < 0.001) return null;
  const cosAz = clamp((Math.sin(decRad) - Math.sin(latRad) * sinAlt) / (Math.cos(latRad) * cosAlt), -1, 1);
  let azDeg = Math.acos(cosAz) * RAD2DEG;
  if (Math.sin(haRad) > 0) azDeg = 360 - azDeg;

  // Project onto visible sky dome (East ~60° -> South 180° -> West ~300°, plus high northern arc)
  const eastToWest = clamp((azDeg - 55) / 250, 0, 1);
  const altProgress = clamp(altDeg / 86, 0, 1);
  return {
    xNorm: 0.06 + eastToWest * 0.88,
    yNorm: 0.52 - Math.sin(altProgress * Math.PI * 0.5) * 0.42,
    altDeg,
  };
}

// Pre-seeded deterministic starfield
const STARS = Array.from({ length: 120 }, (_, i) => {
  const s1 = Math.sin((i + 1) * 12.9898) * 43758.5453;
  const s2 = Math.sin((i + 1) * 78.233) * 43758.5453;
  const s3 = Math.sin((i + 1) * 39.425) * 43758.5453;
  return {
    x: s1 - Math.floor(s1),
    y: (s2 - Math.floor(s2)) * 0.62,
    r: 0.55 + (s3 - Math.floor(s3)) * 1.35,
    phase: (i * 0.73) % (Math.PI * 2),
    speed: 0.8 + ((i * 17) % 10) * 0.15,
    tint: i % 5 === 0 ? '255, 238, 214' : i % 3 === 0 ? '210, 230, 255' : '242, 247, 255',
  };
});

export default function GrandCelestialCanvas() {
  const canvasRef = useRef(null);
  const moonTexRef = useRef(null);
  const { effectiveDate, sun, moon, sky } = useGrandCelestial();
  const stateRef = useRef({ effectiveDate, sun, moon, sky });

  useEffect(() => {
    stateRef.current = { effectiveDate, sun, moon, sky };
  }, [effectiveDate, sun, moon, sky]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (!moonTexRef.current) {
      moonTexRef.current = createLunarTextureCanvas(256);
    }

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
          animId = requestAnimationFrame(render);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const render = (nowMs) => {
      if (!isVisible || document.hidden) {
        animId = null;
        return;
      }
      if (nowMs - lastFrameMs < 32) {
        animId = requestAnimationFrame(render);
        return;
      }
      lastFrameMs = nowMs;
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      const tSec = nowMs * 0.001;
      const { effectiveDate: effDate, sun: s, moon: m, sky: sk } = stateRef.current;

      // 1. Continuous Earth Sky Gradient
      const palette = getSkyPalette(s.altitudeDeg, sk.isMorning);
      const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.78);
      skyGrad.addColorStop(0, lerpColor(palette.top, palette.top, 0));
      skyGrad.addColorStop(0.48, lerpColor(palette.mid, palette.mid, 0));
      skyGrad.addColorStop(1, lerpColor(palette.horizon, palette.horizon, 0));
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h);

      // 2. Horizon Atmospheric Scattering (Dawn / Dusk solar glow)
      if (s.altitudeDeg > -14 && s.altitudeDeg < 26) {
        const sx = (s.left / 100) * w;
        const sy = (s.top / 100) * h;
        const scatteringStrength =
          s.altitudeDeg < 0
            ? Math.max(0, 1 + s.altitudeDeg / 14) * 0.55
            : Math.max(0, 1 - s.altitudeDeg / 26) * 0.65;

        const scatter = ctx.createRadialGradient(sx, sy, 10, sx, sy, w * 0.55);
        scatter.addColorStop(0, `rgba(255, 195, 100, ${scatteringStrength})`);
        scatter.addColorStop(0.35, `rgba(245, 130, 68, ${scatteringStrength * 0.45})`);
        scatter.addColorStop(1, 'rgba(245, 130, 68, 0)');
        ctx.fillStyle = scatter;
        ctx.fillRect(0, 0, w, h);
      }

      // 3. Twinkling Starfield & Night Constellations
      const starBaseOpacity = sk.starsOpacity ?? 0;
      if (starBaseOpacity > 0.03) {
        for (let i = 0; i < STARS.length; i++) {
          const st = STARS[i];
          const twinkle = 0.55 + 0.45 * Math.sin(tSec * st.speed + st.phase);
          const horizonFade = Math.max(0, 1 - st.y / 0.62);
          const alpha = starBaseOpacity * twinkle * horizonFade;
          if (alpha <= 0.02) continue;

          ctx.beginPath();
          ctx.arc(st.x * w, st.y * h, st.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${st.tint}, ${alpha})`;
          ctx.fill();
        }

        // Real-Time Constellation Stars (without connecting lines) for Temple Location (8.34°N, 77.10°E)
        if (starBaseOpacity > 0.15) {
          const lstDeg = getLocalSiderealDeg(effDate || new Date(), TEMPLE_LNG);
          ctx.save();

          for (let c = 0; c < CONSTELLATIONS.length; c++) {
            const con = CONSTELLATIONS[c];
            const projected = con.stars.map((st) =>
              projectStarToSky(st.ra, st.dec, lstDeg, TEMPLE_LAT)
            );

            for (let sIdx = 0; sIdx < con.stars.length; sIdx++) {
              const pStar = projected[sIdx];
              if (!pStar) continue;
              const cs = con.stars[sIdx];
              const sx = pStar.xNorm * w;
              const sy = pStar.yNorm * h;
              const horizonFade = clamp((pStar.altDeg - 2) / 14, 0, 1);
              const twinkle = 0.75 + 0.25 * Math.sin(tSec * 1.4 + c * 2.1 + sIdx);
              const sAlpha = Math.min(1, starBaseOpacity * 1.05) * twinkle * horizonFade;
              if (sAlpha <= 0.03) continue;

              const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, cs.r * 3.4);
              glow.addColorStop(0, `rgba(230, 244, 255, ${sAlpha * 0.85})`);
              glow.addColorStop(1, 'rgba(180, 215, 255, 0)');
              ctx.fillStyle = glow;
              ctx.beginPath();
              ctx.arc(sx, sy, cs.r * 3.4, 0, Math.PI * 2);
              ctx.fill();

              ctx.beginPath();
              ctx.arc(sx, sy, cs.r, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(245, 250, 255, ${sAlpha})`;
              ctx.fill();
            }
          }
          ctx.restore();
        }
      }

      // 4. Photorealistic 3D Moon with Lunar Maria, Craters & Soft Terminator
      if (m.visible && moonTexRef.current) {
        const mx = (m.left / 100) * w;
        const my = (m.top / 100) * h;
        const moonRadius = Math.max(18, Math.min(w, h) * 0.033);
        const moonAlpha = s.aboveHorizon ? 0.34 : 0.98;

        // Atmospheric Moonlight Halo
        if (!s.aboveHorizon) {
          const halo = ctx.createRadialGradient(mx, my, moonRadius * 0.7, mx, my, moonRadius * 5.8);
          halo.addColorStop(0, 'rgba(220, 236, 255, 0.34)');
          halo.addColorStop(0.28, 'rgba(170, 205, 250, 0.14)');
          halo.addColorStop(0.6, 'rgba(120, 165, 230, 0.05)');
          halo.addColorStop(1, 'rgba(120, 165, 230, 0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(mx, my, moonRadius * 5.8, 0, Math.PI * 2);
          ctx.fill();
        }

        // Draw textured moon sphere
        ctx.save();
        ctx.globalAlpha = moonAlpha;
        ctx.beginPath();
        ctx.arc(mx, my, moonRadius, 0, Math.PI * 2);
        ctx.clip();

        const drawSize = moonRadius * 2.08;
        ctx.drawImage(
          moonTexRef.current,
          mx - drawSize / 2,
          my - drawSize / 2,
          drawSize,
          drawSize
        );

        // Soft-feathered lunar phase shadow: lit side (+x) always faces the Sun from Earth's view
        const p = ((m.phase % 1) + 1) % 1;
        const isFull = Math.abs(p - 0.5) < 0.025;
        if (!isFull) {
          const sx = (s.left / 100) * w;
          const sy = (s.top / 100) * h;
          const sunDirRad = Math.atan2(sy - my, sx - mx);
          const k = Math.cos(p * Math.PI * 2);

          ctx.save();
          ctx.translate(mx, my);
          ctx.rotate(sunDirRad);
          ctx.fillStyle = s.aboveHorizon ? 'rgba(60, 110, 165, 0.52)' : 'rgba(6, 12, 26, 0.84)';
          ctx.beginPath();
          // Shadow covers the anti-solar (-x) hemisphere; k > 0 = crescent (shadow bulges into +x), k < 0 = gibbous (shadow recedes into -x)
          ctx.arc(0, 0, moonRadius * 1.05, Math.PI / 2, -Math.PI / 2, false);
          ctx.ellipse(
            0,
            0,
            Math.abs(k) * moonRadius * 1.02,
            moonRadius * 1.05,
            0,
            -Math.PI / 2,
            Math.PI / 2,
            k < 0
          );
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }

        ctx.restore();
      }

      // 5. Photorealistic Sun (Altitude-aware atmospheric extinction + limb darkening + corona)
      if (s.aboveHorizon) {
        const sx = (s.left / 100) * w;
        const sy = (s.top / 100) * h;
        const sunRadius = Math.max(20, Math.min(w, h) * 0.036);
        const lowSunFactor = clamp(1 - s.altitudeDeg / 22, 0, 1);

        // Wide Mie forward-scattering aureole
        const aureole = ctx.createRadialGradient(sx, sy, sunRadius * 0.5, sx, sy, sunRadius * 7.5);
        aureole.addColorStop(0, `rgba(255, ${Math.round(lerp(250, 215, lowSunFactor))}, ${Math.round(lerp(225, 130, lowSunFactor))}, 0.75)`);
        aureole.addColorStop(0.18, `rgba(255, ${Math.round(lerp(232, 180, lowSunFactor))}, ${Math.round(lerp(165, 85, lowSunFactor))}, 0.36)`);
        aureole.addColorStop(0.5, `rgba(255, ${Math.round(lerp(195, 135, lowSunFactor))}, ${Math.round(lerp(110, 55, lowSunFactor))}, 0.11)`);
        aureole.addColorStop(1, 'rgba(255, 160, 70, 0)');
        ctx.fillStyle = aureole;
        ctx.beginPath();
        ctx.arc(sx, sy, sunRadius * 7.5, 0, Math.PI * 2);
        ctx.fill();

        // Subtle atmospheric solar rays
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(tSec * 0.015);
        const rayCount = 8;
        for (let i = 0; i < rayCount; i++) {
          ctx.rotate((Math.PI * 2) / rayCount);
          const rayGrad = ctx.createLinearGradient(0, 0, sunRadius * 5.2, 0);
          rayGrad.addColorStop(0, 'rgba(255, 240, 195, 0.16)');
          rayGrad.addColorStop(1, 'rgba(255, 240, 195, 0)');
          ctx.fillStyle = rayGrad;
          ctx.beginPath();
          ctx.moveTo(0, -sunRadius * 0.22);
          ctx.lineTo(sunRadius * 5.2, -sunRadius * 0.75);
          ctx.lineTo(sunRadius * 5.2, sunRadius * 0.75);
          ctx.lineTo(0, sunRadius * 0.22);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();

        // Solar disc with realistic limb darkening
        const disc = ctx.createRadialGradient(sx, sy, 0, sx, sy, sunRadius);
        disc.addColorStop(0, '#FFFFFF');
        disc.addColorStop(0.55, lerpColor([255, 248, 220], [255, 222, 145], lowSunFactor));
        disc.addColorStop(0.88, lerpColor([255, 225, 130], [255, 165, 64], lowSunFactor));
        disc.addColorStop(1, lerpColor([250, 190, 80], [232, 108, 28], lowSunFactor));
        ctx.fillStyle = disc;
        ctx.beginPath();
        ctx.arc(sx, sy, sunRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5.5. Realistic Flying Birds (Daytime & Dusk over the Western Ghats)
      if (s.altitudeDeg > -3) {
        const birdFade = clamp((s.altitudeDeg + 3) / 6, 0, 1);
        const isWarmSky = s.goldenStrength > 0.25;
        const baseR = isWarmSky ? 54 : 34;
        const baseG = isWarmSky ? 28 : 30;
        const baseB = isWarmSky ? 32 : 36;

        for (let i = 0; i < BIRD_FLOCKS.length; i++) {
          const b = BIRD_FLOCKS[i];
          const progress = (b.x0 + tSec * b.speed) % 1.18;
          const bx = (progress - 0.09) * w;
          const by = (b.y0 + Math.sin(tSec * 0.45 + b.phase) * 0.015) * h;
          const alpha = b.depth * birdFade;
          drawRealisticBird(
            ctx,
            bx,
            by,
            b.scale,
            tSec,
            b.phase,
            b.flapFreq,
            `rgba(${baseR}, ${baseG}, ${baseB}, ${alpha})`
          );
        }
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

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 z-[1] w-full h-full pointer-events-none"
    />
  );
}
