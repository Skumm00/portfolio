'use client';

// Falling snow, ported from Frosted Flakes (MIT, Copyright (c) 2026 Shi Yike).
// Snowfall and the pile at the bottom of the screen: no window collisions, snowballs or lights.

import { useEffect, useRef } from 'react';

const FLAKES_PER_SECOND = 12; // for a screen REFERENCE_WIDTH wide; narrower or wider screens scale with it
const REFERENCE_WIDTH = 1512;
const FALL_SPEED = 1.5;
const PILE_RATE = 4; // how much faster than the desktop app the pile builds up (1 = same as the app)
const PILE_MAX = 34; // max snow height at the bottom of the screen
const COL_W = 3; // width of one column of the snow height map
const MIN_FRAME_MS = 1000 / 60 - 3; // skip extra frames on 120 Hz and faster screens
const PILE_FPS = 15; // the pile changes slowly, so it is redrawn less often than the flakes
const PILE_CANVAS_H = PILE_MAX + 2;
const FLAKE_SNOW = 0.3 * 0.12; // height a landing flake adds, per unit of its size

type Range = [number, number];

// Three depth layers: far = small, faint, slow; near = big, bright, fast
const LAYERS: { weight: number; size: Range; speed: Range; alpha: Range; sway: Range; wind: number }[] = [
  { weight: 0.4, size: [1.8, 3.0], speed: [22, 38], alpha: [0.3, 0.5], sway: [5, 10], wind: 0.5 },
  { weight: 0.28, size: [3.0, 4.8], speed: [40, 65], alpha: [0.6, 0.8], sway: [9, 16], wind: 0.8 },
  { weight: 0.32, size: [4.8, 7.5], speed: [70, 105], alpha: [0.85, 1.0], sway: [14, 24], wind: 1.1 },
];

// Average fall speed in px/s, used to work out how many flakes are in the air at once
const AVG_SPEED = LAYERS.reduce((sum, l) => sum + ((l.speed[0] + l.speed[1]) / 2) * l.weight, 0);

interface Flake {
  x: number;
  y: number;
  size: number;
  radius: number;
  speed: number;
  alpha: number;
  sway: number;
  swayFreq: number;
  phase: number;
  wind: number;
}

// Fired by the shovel button to clear the pile
export const CLEAR_SNOW_EVENT = 'clear-snow';

const rnd = (a: number, b: number) => a + Math.random() * (b - a);

function makeFlake(width: number, y: number): Flake {
  let r = Math.random();
  const layer = LAYERS.find((l) => (r -= l.weight) < 0) ?? LAYERS[LAYERS.length - 1];
  const size = rnd(...layer.size);
  return {
    x: rnd(-40, width + 40),
    y,
    size,
    radius: size * 1.1,
    speed: rnd(...layer.speed) * FALL_SPEED,
    alpha: rnd(...layer.alpha),
    sway: rnd(...layer.sway),
    swayFreq: rnd(0.6, 1.6),
    phase: rnd(0, 6.28),
    wind: layer.wind,
  };
}

// Snow lying along the bottom of the screen: one height per column
function makePile(width: number) {
  const n = Math.max(1, Math.ceil(width / COL_W));
  const heights = new Array<number>(n).fill(0);
  // Max height per column, tapering at both ends so the pile looks rounded
  const caps = heights.map((_, i) => {
    const edge = Math.min(i + 0.5, n - i - 0.5) * COL_W;
    return PILE_MAX * Math.sqrt(Math.min(1, edge / (PILE_MAX * 2.2)));
  });
  return { heights, caps };
}

type Pile = ReturnType<typeof makePile>;

const SPREAD = [[0, 1], [-1, 0.75], [1, 0.75], [-2, 0.45], [2, 0.45], [-3, 0.2], [3, 0.2]];

function addSnow({ heights, caps }: Pile, col: number, amount: number) {
  for (const [offset, weight] of SPREAD) {
    const i = col + offset;
    if (i >= 0 && i < heights.length) heights[i] = Math.min(caps[i], heights[i] + amount * weight);
  }
}

// Let snow slump sideways where the slope is too steep
function relax({ heights: h, caps }: Pile) {
  for (let i = 0; i < h.length - 1; i++) {
    const d = h[i] - h[i + 1];
    if (Math.abs(d) <= 1) continue;
    const m = (Math.abs(d) - 1) * 0.3 * Math.sign(d);
    h[i] = Math.max(0, Math.min(caps[i], h[i] - m));
    h[i + 1] = Math.max(0, Math.min(caps[i + 1], h[i + 1] + m));
  }
}

// Soft round white flake: solid center, fading edge
function makeSprite() {
  const rgb = '255, 255, 255';
  const size = 32;
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = size;
  const ctx = sprite.getContext('2d')!;
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, `rgba(${rgb}, 1)`);
  gradient.addColorStop(0.45, `rgba(${rgb}, 0.6)`);
  gradient.addColorStop(1, `rgba(${rgb}, 0)`);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  return sprite;
}

export function SnowBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pileRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const pileCanvas = pileRef.current;
    const pileCtx = pileCanvas?.getContext('2d');
    if (!canvas || !ctx || !pileCanvas || !pileCtx) return;

    const sprite = makeSprite();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let pile = makePile(0);
    let relaxIn = 0;
    let pileIn = 0;
    let time = 0;
    let last = 0;
    let animId = 0;

    const resize = () => {
      const widthChanged = window.innerWidth !== width;
      const oldCount = flakes.length;
      width = window.innerWidth;
      height = window.innerHeight;
      // Flakes are soft blurs, so standard resolution looks the same as Retina with 4x fewer pixels
      canvas.width = width;
      canvas.height = height;

      const rate = (FLAKES_PER_SECOND * width) / REFERENCE_WIDTH;
      const count = Math.round((rate * height) / (AVG_SPEED * FALL_SPEED));
      if (widthChanged) {
        flakes = Array.from({ length: count }, () => makeFlake(width, rnd(0, height)));
        pile = makePile(width);
        const ratio = window.devicePixelRatio || 1;
        pileCanvas.width = width * ratio;
        pileCanvas.height = PILE_CANVAS_H * ratio;
        pileCtx.setTransform(ratio, 0, 0, ratio, 0, 0);
      } else {
        // Only the height changed (e.g. a phone's address bar sliding away): keep the snow as it is
        flakes.length = Math.min(oldCount, count);
        while (flakes.length < count) flakes.push(makeFlake(width, rnd(0, height)));
      }
      drawFlakes();
      drawPile();
    };

    const drawFlakes = () => {
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        ctx.globalAlpha = f.alpha;
        ctx.drawImage(sprite, f.x - f.radius, f.y - f.radius, f.radius * 2, f.radius * 2);
      }

    };

    const drawPile = () => {
      pileCtx.clearRect(0, 0, width, PILE_CANVAS_H);
      pileCtx.fillStyle = 'rgba(255, 255, 255, 0.97)';
      pileCtx.beginPath();
      pileCtx.moveTo(0, PILE_CANVAS_H);
      pile.heights.forEach((h, i) => pileCtx.lineTo((i + 0.5) * COL_W, PILE_CANVAS_H - h));
      pileCtx.lineTo(width, PILE_CANVAS_H);
      pileCtx.fill();
    };

    const step = (now: number) => {
      animId = requestAnimationFrame(step);
      if (last && now - last < MIN_FRAME_MS) return;
      const dt = last ? Math.min((now - last) / 1000, 1 / 20) : 0;
      last = now;
      time += dt;

      // A few sines at different frequencies add up to gusty wind
      const wind =
        14 * Math.sin(time * 0.11) + 9 * Math.sin(time * 0.37 + 1.3) + 6 * Math.sin(time * 0.9 + 0.4);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.x += (wind * f.wind + Math.sin(time * f.swayFreq + f.phase) * f.sway) * dt;
        f.y += f.speed * dt;
        if (f.x < -40) f.x += width + 80;
        else if (f.x > width + 40) f.x -= width + 80;
        // A flake that lands on the pile adds to it and starts again from the top
        const col = Math.floor(f.x / COL_W);
        const landed = col >= 0 && col < pile.heights.length && f.y >= height - pile.heights[col];
        if (landed) addSnow(pile, col, f.size * FLAKE_SNOW * PILE_RATE);
        if (landed || f.y > height + 20) flakes[i] = makeFlake(width, rnd(-30, -2));
      }

      relaxIn -= dt;
      if (relaxIn <= 0) {
        relax(pile);
        relaxIn = 1 / 30;
      }

      pileIn -= dt;
      if (pileIn <= 0) {
        drawPile();
        pileIn = 1 / PILE_FPS;
      }

      drawFlakes();
    };

    const clearPile = () => {
      pile.heights.fill(0);
      drawPile();
    };

    // Run only while the tab is visible, and stay still for people who prefer reduced motion
    const updateRunning = () => {
      cancelAnimationFrame(animId);
      last = 0;
      if (!document.hidden && !reducedMotion.matches) animId = requestAnimationFrame(step);
    };

    resize();
    updateRunning();
    document.addEventListener('visibilitychange', updateRunning);
    reducedMotion.addEventListener('change', updateRunning);
    window.addEventListener('resize', resize);
    window.addEventListener(CLEAR_SNOW_EVENT, clearPile);

    return () => {
      cancelAnimationFrame(animId);
      document.removeEventListener('visibilitychange', updateRunning);
      reducedMotion.removeEventListener('change', updateRunning);
      window.removeEventListener('resize', resize);
      window.removeEventListener(CLEAR_SNOW_EVENT, clearPile);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 w-full h-full pointer-events-none z-0"
      />
      <canvas
        ref={pileRef}
        aria-hidden="true"
        className="fixed inset-x-0 bottom-0 w-full pointer-events-none z-0"
        style={{ height: PILE_CANVAS_H }}
      />
    </>
  );
}
