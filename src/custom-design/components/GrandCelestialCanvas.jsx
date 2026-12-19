import { animateHero } from './animateHero';
import moonPhoto from '../../assets/full-moon.jpg';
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

// In the stacked layout the heading is centred, so frame the sky above it.
function skyY(body, w, h) {
  if (w >= 1024 && w / h <= .75) return h * (.092 + (body.top - 16) * .001);
  if (w >= 1024) return h * body.top / 100;
  return 102 + (body.top - 16) * .85;
}

function drawSun(ctx, sun, w, h) {
  if (!sun.aboveHorizon) return;
  const x = w * sun.left / 100;
  const y = skyY(sun, w, h);
  const low = clamp(1 - sun.altitudeDeg / 20, 0, 1);
  const r = clamp(Math.min(w,h) * .041, 20, 220) * (1 + .14 * low);
  ctx.save();
  ctx.translate(x, y);
  const halo = ctx.createRadialGradient(0,0,r * .88,0,0,r * 7);
  halo.addColorStop(0, 'rgba(255,250,214,.96)');
  halo.addColorStop(.045, 'rgba(255,232,166,.68)');
  halo.addColorStop(.19, 'rgba(255,219,141,.34)');
  halo.addColorStop(.52, 'rgba(255,203,121,.13)');
  halo.addColorStop(1, 'rgba(255,188,106,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(-7*r,-7*r,14*r,14*r);

  // Atmospheric compression and warmer colour near the horizon.
  ctx.scale(1, 1 - .07 * low);
  const disc = ctx.createRadialGradient(0,0,0,0,0,r);
  disc.addColorStop(0, lerpColor([255,255,255],[255,247,194],low));
  disc.addColorStop(.78, lerpColor([255,255,249],[255,216,109],low));
  disc.addColorStop(1, lerpColor([255,247,212],[255,148,61],low));
  ctx.fillStyle = disc;
  ctx.beginPath();
  ctx.arc(0,0,r,0,2*Math.PI);
  ctx.fill();
  ctx.restore();
}

function moonRadius(moon, w, h) {
  return clamp(Math.min(w,h) * .046, 23, 230) * 384400 / moon.distance;
}

function drawMoon(ctx, moon, photo, w, h) {
  if (!moon.visible || !photo.naturalWidth || moon.fraction < .005) return;
  const r = moonRadius(moon, w, h);
  const light = Math.sqrt(moon.fraction);
  ctx.save();
  ctx.translate(w * moon.left / 100, skyY(moon, w, h));
  const glow = ctx.createRadialGradient(0,0,r*.9,0,0,r*4.8);
  glow.addColorStop(0, 'rgba(215,232,255,.48)');
  glow.addColorStop(.15, 'rgba(163,200,255,.19)');
  glow.addColorStop(1, 'rgba(115,169,255,0)');
  ctx.globalAlpha = light;
  ctx.fillStyle = glow;
  ctx.fillRect(-5*r,-5*r,10*r,10*r);
  ctx.beginPath();
  ctx.arc(0,0,r,0,Math.PI*2);
  ctx.clip();
  // NASA SVS full moon (https://svs.gsfc.nasa.gov/5187/), excluding its black margin.
  const half = r * 1.18;
  function surface() {
    ctx.save();
    ctx.rotate(moon.parallacticAngle * DEG2RAD);
    ctx.drawImage(photo,-half,-half,half*2,half*2);
    ctx.restore();
  }
  // Faint earthshine on the dark hemisphere.
  ctx.globalAlpha = .12;
  surface();
  const tilt = (moon.parallacticAngle - moon.angle - 90) * DEG2RAD;
  const k = 1 - 2 * moon.fraction;
  ctx.rotate(tilt);
  ctx.beginPath();
  ctx.arc(0,0,r,-Math.PI/2,Math.PI/2);
  ctx.ellipse(0,0,Math.abs(k)*r,r,0,Math.PI/2,-Math.PI/2,k > 0);
  ctx.clip();
  ctx.rotate(-tilt);
  ctx.globalAlpha = 1;
  surface();
  ctx.globalAlpha = clamp(1 - moon.altitudeDeg / 15,0,1) * .32;
  ctx.fillStyle = '#ffba6a';
  ctx.fillRect(-r,-r,r*2,r*2);
  ctx.restore();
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
  const skyRef = useRef(null);
  const animation = useRef(null);
  const { effectiveDate, sun, moon, sky } = useGrandCelestial();
  const stateRef = useRef(null);

  useEffect(() => {
    stateRef.current = { effectiveDate, sun, moon, sky };
    animation.current?.update();
  }, [effectiveDate, sun, moon, sky]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const base = skyRef.current.getContext('2d');
    if (!ctx || !base) return;
    const photo = new Image();
    let previous, positions;


    function render(w, h, nowMs, resized) {
      const { effectiveDate: effDate, sun: s, moon: m, sky: sk } = stateRef.current;
      const tSec = nowMs * .001;
      // Redraw the large gradients and lunar surface only on a sky or size change.
      if (previous !== stateRef.current || resized) {
        previous = stateRef.current;

        // 1. Continuous Earth Sky Gradient
        const palette = getSkyPalette(s.altitudeDeg, sk.isMorning);
        const skyGrad = base.createLinearGradient(0, 0, 0, h * 0.78);
        skyGrad.addColorStop(0, lerpColor(palette.top, palette.top, 0));
        skyGrad.addColorStop(0.48, lerpColor(palette.mid, palette.mid, 0));
        skyGrad.addColorStop(1, lerpColor(palette.horizon, palette.horizon, 0));
        base.fillStyle = skyGrad;
        base.fillRect(0, 0, w, h);

        // 2. Horizon Atmospheric Scattering (Dawn / Dusk solar glow)
        if (s.altitudeDeg > -14 && s.altitudeDeg < 26) {
          const sx = (s.left / 100) * w;
          const sy = skyY(s, w, h);
          const scatteringStrength =
            s.altitudeDeg < 0
              ? Math.max(0, 1 + s.altitudeDeg / 14) * 0.55
              : Math.max(0, 1 - s.altitudeDeg / 26) * 0.65;

          const scatter = base.createRadialGradient(sx, sy, 10, sx, sy, w * 0.55);
          scatter.addColorStop(0, `rgba(255, 195, 100, ${scatteringStrength})`);
          scatter.addColorStop(0.35, `rgba(245, 130, 68, ${scatteringStrength * 0.45})`);
          scatter.addColorStop(1, 'rgba(245, 130, 68, 0)');
          base.fillStyle = scatter;
          base.fillRect(0, 0, w, h);
        }

        if (m.visible && !photo.src) photo.src = moonPhoto;
        drawMoon(base, m, photo, w, h);
        drawSun(base, s, w, h);
        const lst = getLocalSiderealDeg(effDate, TEMPLE_LNG);
        positions = CONSTELLATIONS.map(con => con.stars.map(st =>
          projectStarToSky(st.ra, st.dec, lst, TEMPLE_LAT)));
      }
      ctx.clearRect(0, 0, w, h * .65);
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
            const projected = positions[c];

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

      // Stars are behind the lunar disc.
      if (m.visible && sk.starsOpacity > 0) {
        ctx.save();
        ctx.fillStyle = '#000';
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(w*m.left/100, skyY(m,w,h), moonRadius(m,w,h), 0, 2*Math.PI);
        ctx.fill();
        ctx.restore();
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

    }
    const loop = animateHero(canvas, render, skyRef.current);
    animation.current = loop;
    photo.onload = () => { previous = null; loop.update(); };
    return () => {
      photo.onload = null;
      loop.dispose();
      animation.current = null;
    };
  }, []);

  return (
    <>
      <canvas ref={skyRef} aria-hidden="true" className="absolute inset-0 z-[1] w-full h-full pointer-events-none" />
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 z-[2] w-full h-[65%] pointer-events-none" />
    </>
  );
}
