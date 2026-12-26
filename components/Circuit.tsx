'use client';
import { useEffect, useRef } from 'react';

const STEP = 26;
const DIRS = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];

type Point = [number, number];
type Trace = { points: Point[]; length: number };

/* Lays out circuit traces on a grid. They turn by 45 degrees and never cross. */
function layout(w: number, h: number): Trace[] {
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const cols = Math.ceil(w / STEP) + 1, rows = Math.ceil(h / STEP) + 1;
  const used = new Set<string>();
  const traces: Trace[] = [];
  for (let n = 0; n < (cols * rows) / 9; n++) {
    let x = Math.floor(rnd() * cols), y = Math.floor(rnd() * rows);
    if (used.has(`${x},${y}`)) continue;
    const main = Math.floor(rnd() * 4) * 2;
    let dir = main, straight = 0;
    const grid: Point[] = [[x, y]];
    const size = 8 + rnd() * 18;
    used.add(`${x},${y}`);
    while (grid.length < size) {
      if (straight > 2 && rnd() < 0.3) {
        dir = dir === main ? (main + (rnd() < 0.5 ? 1 : 7)) % 8 : main;
        straight = 0;
      }
      const [dx, dy] = DIRS[dir];
      const next = `${x + dx},${y + dy}`, middle = `${x + dx / 2},${y + dy / 2}`;
      if (x + dx < 0 || y + dy < 0 || x + dx > cols || y + dy > rows || used.has(next) || used.has(middle)) break;
      used.add(next).add(middle);
      x += dx; y += dy; straight++;
      grid.push([x, y]);
    }
    if (grid.length < 5) continue;
    const points = grid.map(([a, b]): Point => [a * STEP, b * STEP]);
    traces.push({ points, length: points.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - points[i][0], p[1] - points[i][1]), 0) });
  }
  return traces;
}

function at({ points }: Trace, d: number): Point {
  for (let i = 1; i < points.length; i++) {
    const [a, b] = points[i - 1], [c, e] = points[i];
    const l = Math.hypot(c - a, e - b);
    if (d <= l) return [a + ((c - a) * d) / l, b + ((e - b) * d) / l];
    d -= l;
  }
  return points[points.length - 1];
}

export default function Circuit() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!, c = canvas.getContext('2d')!;
    const board = document.createElement('canvas'), b = board.getContext('2d')!;
    // The same wires in blue. They show only in a circle around the mouse.
    const lit = document.createElement('canvas'), l = lit.getContext('2d')!;
    const mouse = { x: 0, y: 0, toX: 0, toY: 0, light: 0, on: false };
    const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
    let traces: Trace[] = [], signals: { trace: Trace; d: number; speed: number }[] = [];
    let w = 0, h = 0, frame = 0, last = 0;

    const send = (d = 0) => ({ trace: traces[Math.floor(Math.random() * traces.length)], d, speed: 45 + Math.random() * 45 });

    function size() {
      // Phones resize the window when the address bar hides. Redraw only when the board no longer covers it.
      if (innerWidth < 200 || (innerWidth === w && innerHeight <= h)) return;
      w = innerWidth; h = Math.max(innerHeight, screen.height);
      const k = Math.min(devicePixelRatio, 2);
      for (const el of [canvas, board, lit]) { el.width = w * k; el.height = h * k; }
      canvas.style.height = `${h}px`;
      c.setTransform(k, 0, 0, k, 0, 0);
      b.setTransform(k, 0, 0, k, 0, 0);
      traces = layout(w, h);
      l.setTransform(k, 0, 0, k, 0, 0);
      for (const [p, colour, width] of [[b, '#dfe2e8', 1.25], [l, '#2463eb', 1.5]] as const) {
        p.strokeStyle = colour;
        p.fillStyle = '#fff';
        p.lineWidth = width;
        for (const { points } of traces) {
          p.beginPath();
          points.forEach(([x, y]) => p.lineTo(x, y));
          p.stroke();
          for (const [x, y] of [points[0], points[points.length - 1]]) {
            p.beginPath(); p.arc(x, y, 3.5, 0, 7); p.fill(); p.stroke();
          }
        }
      }
      signals = Array.from({ length: Math.max(8, Math.round((w * h) / 45000)) }, () => send(Math.random() * 200));
      c.drawImage(board, 0, 0, w, h);
    }

    function draw(now: number) {
      const dt = Math.min(now - last, 50) / 1000;
      last = now;
      c.clearRect(0, 0, w, h);
      c.drawImage(board, 0, 0, w, h);
      mouse.light += ((mouse.on ? 1 : 0) - mouse.light) * Math.min(1, dt * 6);
      if (mouse.light > 0.01) {
        mouse.x += (mouse.toX - mouse.x) * Math.min(1, dt * 10);
        mouse.y += (mouse.toY - mouse.y) * Math.min(1, dt * 10);
        const k = canvas.width / w;
        // Rings that get smaller and add up, so the blue fades out towards the edge.
        for (let r = 170; r > 20; r -= 25) {
          c.save();
          c.globalAlpha = 0.3 * mouse.light;
          c.beginPath(); c.arc(mouse.x, mouse.y, r, 0, 7); c.clip();
          const x = Math.max(0, mouse.x - r), y = Math.max(0, mouse.y - r);
          c.drawImage(lit, x * k, y * k, 2 * r * k, 2 * r * k, x, y, 2 * r, 2 * r);
          c.restore();
        }
      }
      c.fillStyle = '#2463eb';
      signals.forEach((s, i) => {
        s.d += s.speed * dt;
        if (s.d > s.trace.length + 60) { signals[i] = send(); return; }
        for (let t = 0; t < 30; t++) {
          const d = s.d - t * 2;
          if (d < 0 || d > s.trace.length) continue;
          const [x, y] = at(s.trace, d);
          c.globalAlpha = 0.75 * (1 - t / 30) ** 2;
          c.beginPath(); c.arc(x, y, t ? 1.2 : 2.2, 0, 7); c.fill();
        }
      });
      c.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    }

    size();
    if (!still) frame = requestAnimationFrame(draw);
    addEventListener('resize', size);
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mouse.toX = e.clientX; mouse.toY = e.clientY;
      if (mouse.light < 0.02) { mouse.x = e.clientX; mouse.y = e.clientY; }
      mouse.on = true;
    };
    const leave = () => { mouse.on = false; };
    addEventListener('pointermove', move);
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
      cancelAnimationFrame(frame); removeEventListener('resize', size); };
  }, []);
  return <canvas ref={ref} className="circuit" aria-hidden="true" />;
}
