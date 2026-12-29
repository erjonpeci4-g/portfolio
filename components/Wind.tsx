'use client';
import { useEffect, useRef, useState } from 'react';
import { Figure, Run, still } from './Demo';
import ml from '@/lib/ml.json';

// /ml/wind.bin holds, for each shape on a 96 by 48 grid: wind along, wind across, heat and doubt from the network, then the first three from the full simulation.
const NX = 96, NY = 48, CELLS = NX * NY, X0 = -1.5, Y0 = -1.5;
const offsets = ml.wind.map((_, i) => ml.wind.slice(0, i).reduce((s, w) => s + (w.off === null ? 4 : 7), 0) * CELLS);
const glow = [[15, 15, 10], [58, 30, 16], [168, 67, 15], [255, 154, 46], [255, 226, 168]];
const warmth = (t: number) => { const v = Math.max(0, Math.min(1, t)) ** .8 * 4, i = Math.min(3, v | 0); return glow[i].map((c, k) => c + (glow[i + 1][k] - c) * (v - i)); };
let file: Promise<Int8Array> | undefined;
const load = () => file ??= fetch('/ml/wind.bin').then((r) => { if (!r.ok) throw new Error(); return r.arrayBuffer(); }).then((b) => new Int8Array(b)).catch((e) => { file = undefined; throw e; });

function Tunnel({ n, real, label }: { n: number; real?: boolean; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let frame = 0, last = 0, gone = false, look: IntersectionObserver | undefined;
    const canvas = ref.current!, g = canvas.getContext('2d')!, W = canvas.width, H = canvas.height, s = W / 6;
    const px = (x: number, y: number) => [(x - X0) * s, H - (y - Y0) * s] as const;
    load().then((all) => {
      if (gone) return;
      const from = offsets[n] + (real ? 4 * CELLS : 0), part = (k: number) => all.subarray(from + k * CELLS, from + (k + 1) * CELLS);
      const u = part(0), v = part(1), T = part(2), doubt = real ? null : part(3);
      const sheet = (paint: (k: number) => number[]) => {
        const c = document.createElement('canvas'), im = new ImageData(NX, NY); c.width = NX; c.height = NY;
        for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) im.data.set(paint((NY - 1 - j) * NX + i), 4 * (j * NX + i));
        c.getContext('2d')!.putImageData(im, 0, 0); return c;
      };
      const layer = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return [c, c.getContext('2d')!] as const; };
      const [back, b] = layer(), [mask, q] = layer();
      b.imageSmoothingQuality = 'high'; b.drawImage(sheet((k) => [...warmth(T[k] / 120 * .86), 255]), 0, 0, W, H);
      if (doubt) {
        q.strokeStyle = '#45d6ff'; q.lineWidth = s * .026;
        for (let x = -H; x < W; x += s * .085) { q.beginPath(); q.moveTo(x, H); q.lineTo(x + H, 0); q.stroke(); }
        q.globalCompositeOperation = 'destination-in'; q.drawImage(sheet((k) => [0, 0, 0, doubt[k] * 2]), 0, 0, W, H);
      }
      const at = (a: Int8Array, x: number, y: number) => {
        const i = (x - X0) / 6 * NX - .5, j = (y - Y0) / 3 * NY - .5, i0 = Math.max(0, Math.min(NX - 2, Math.floor(i))), j0 = Math.max(0, Math.min(NY - 2, Math.floor(j)));
        const f = Math.max(0, Math.min(1, i - i0)), h = Math.max(0, Math.min(1, j - j0)), k = j0 * NX + i0;
        return ((a[k] * (1 - f) + a[k + 1] * f) * (1 - h) + (a[k + NX] * (1 - f) + a[k + NX + 1] * f) * h) / 60;
      };
      const puff = (x: number) => ({ x, y: Y0 + (Math.floor(Math.random() * 30) + .5) / 10, t: [] as number[], age: 0 });
      const smoke = Array.from({ length: 170 }, () => puff(X0 + Math.random() * 6));
      const step = (dt: number) => {
        for (const p of smoke) {
          const a = at(u, p.x, p.y), c = at(v, p.x, p.y);
          p.x += a * dt * 1.1; p.y += c * dt * 1.1; p.age += dt; p.t.push(p.x, p.y);
          if (p.t.length > 80) p.t.splice(0, 2);
          if (p.x > 4.5 || p.y > 1.5 || p.y < Y0 || Math.hypot(a, c) < .012 || p.age > 14) Object.assign(p, puff(X0 + Math.random() * .1));
        }
      };
      const draw = () => {
        g.drawImage(back, 0, 0); g.lineCap = 'round'; g.lineWidth = s * .014;
        for (const { t } of smoke) for (let i = 2; i < t.length - 2; i += 6) { g.strokeStyle = `rgb(246 245 236/${.62 * i / t.length})`; g.beginPath(); g.moveTo(...px(t[i - 2], t[i - 1])); g.lineTo(...px(t[i], t[i + 1])); for (let e = i + 2; e <= i + 4 && e < t.length; e += 2) g.lineTo(...px(t[e], t[e + 1])); g.stroke(); }
        g.drawImage(mask, 0, 0);
        g.beginPath(); ml.wind[n].outline.forEach(([x, y], i) => i ? g.lineTo(...px(x, y)) : g.moveTo(...px(x, y))); g.closePath();
        g.fillStyle = `rgb(${warmth(.86)})`; g.fill(); g.lineWidth = s * .02; g.strokeStyle = '#fff6e2'; g.stroke();
      };
      for (let i = 0; i < 40; i++) step(.03);
      draw();
      if (still()) return;
      const tick = (now: number) => { step(Math.min(.04, (now - last) / 1000)); last = now; draw(); frame = requestAnimationFrame(tick); };
      // It only runs while it is on screen.
      look = new IntersectionObserver((es) => { cancelAnimationFrame(frame); if (es[es.length - 1].isIntersecting) { last = performance.now(); frame = requestAnimationFrame(tick); } });
      look.observe(canvas);
    }).catch(() => {});
    return () => { gone = true; cancelAnimationFrame(frame); look?.disconnect(); };
  }, [n, real]);
  return <canvas ref={ref} width={840} height={420} role="img" aria-label={label} />;
}

function Demo() {
  const [n, setN] = useState(0);
  const w = ml.wind[n];
  return (
    <div className="hall">
      <div className="shapes" role="group" aria-label="Shape">
        {ml.wind.map((o, i) => <button key={o.name} type="button" aria-pressed={i === n} onClick={() => setN(i)}><svg viewBox="-.8 -.8 1.6 1.6" aria-hidden="true"><path d={`M${o.outline.map(([x, y]) => `${x} ${-y}`).join('L')}z`} /></svg>{o.name}</button>)}
      </div>
      <div className="duct">
        <div><p><b>Fast estimate</b> 0.8 s</p><Tunnel n={n} label={`Air and heat around the ${w.name.toLowerCase()}, estimated by the network`} /></div>
        {w.off === null ? <div><p><b>Full simulation</b></p><p className="none">I ran no simulation of this one.</p></div>
          : <div><p><b>Full simulation</b> 6.2 s</p><Tunnel n={n} real label={`Air and heat around the ${w.name.toLowerCase()}, from the full simulation`} /></div>}
      </div>
      <div className="dial"><p aria-live="polite"><b>{w.trusted ? 'You can trust this estimate' : 'Don’t rely on this one'}</b>{w.trusted ? `The wind is ${w.off}% off here.` : 'The network hasn’t seen anything close enough, and it says so.'}</p><p className="legend"><i />don’t trust this spot</p></div>
    </div>
  );
}

export default function Wind() {
  return (
    <div className="graph">
      <Demo />
      <dl className="figures long">
        <Figure value={0.85} digits={2} text="is the average wind error on 157 cases with shapes it had never seen" />
        <Figure value={26} unit=" of 26" text="bad answers were flagged on hard shapes. It also flagged 26 of 46 good ones" />
        <Figure value={3} unit="×" text="faster than a coarse simulation with about the same error, on the same processor" />
      </dl>
      <p className="hint">The times above are typical ones on one processor core. Making the training data took about 1.6 hours of simulation, so the network pays off only when you have many shapes. It covers flat shapes of 1 mm in slow, steady air. I compared it with simulations, never with a real wind tunnel.</p>
      <Run file="fast-physics" size="14 MB" needs={<>You need <a href="https://www.python.org/downloads/" target="_blank" rel="noopener">Python</a> 3.12 to 3.14.</>} note="The first start downloads about 120 MB. You can draw your own shape, and it needs no graphics card." />
      <p className="hint">Built with JAX, OpenFOAM, SU2, FEniCSx, Elmer and Gmsh.</p>
    </div>
  );
}
