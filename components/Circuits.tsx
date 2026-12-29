'use client';
import { useState } from 'react';
import { Figure, Run } from './Demo';
import ml from '@/lib/ml.json';

// How strongly each frequency gets through, in decibels, from the real simulations.
const names: Record<string, string> = { s10: 'Remove 50 Hz hum', 'high-100': 'Weaken everything below 100 Hz', 'low-1000': 'Cut everything above 1 kHz' };
const alone: Record<string, number> = { s10: 0, 'high-100': 78, 'low-1000': 0 };
const W = 560, H = 330, L = 70, TOP = 10, LOW = -60;
const y = (db: number) => 12 + (TOP - Math.max(LOW, Math.min(TOP, db))) / (TOP - LOW) * (H - 50);
const hz = (f: number) => f >= 1000 ? `${f / 1000} kHz` : `${f} Hz`;

function Demo() {
  const [n, setN] = useState(0);
  const [mended, setMended] = useState(true);
  const c = ml.circuits[n], [f0, f1] = c.f;
  const x = (f: number) => L + Math.log(Math.max(f0, Math.min(f1, f)) / f0) / Math.log(f1 / f0) * (W - L - 8);
  const line = (v: number[]) => v.map((db, i) => `${i ? 'L' : 'M'}${(L + i / (v.length - 1) * (W - L - 8)).toFixed(1)} ${y(db).toFixed(1)}`).join('');
  const marks = [1, 10, 100, 1000, 10000].filter((f) => f >= f0 && f <= f1);
  const copies = mended ? c.copies : alone[c.id], met = c.met[mended ? 1 : 0], ok = mended && c.passed;
  return (
    <div className="pcb">
      <div className="jobs" role="group" aria-label="Request">{ml.circuits.map((o, i) => <button key={o.id} type="button" aria-pressed={i === n} onClick={() => setN(i)}>{names[o.id]}</button>)}</div>
      <div className="sheets">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`How much of each frequency gets through. ${met} of ${c.met[2]} targets met.`}>
          {c.zones.map(([a, b, min, max], i) => { const l = x(a!), r = x(b!), w = Math.max(14, r - l), top = y(max!); return <rect key={i} x={a === b ? l - 7 : l} y={top} width={w} height={Math.max(6, y(min ?? LOW) - top)} fill="#e6b34a" opacity=".55" />; })}
          {[0, -20, -40, -60].map((db) => <g key={db}><path d={`M${L} ${y(db)}H${W - 8}`} stroke="#d9dad4" /><text x={L - 8} y={y(db) + 5} textAnchor="end">{['all', '1/10', '1/100', '1/1000'][-db / 20]}</text></g>)}
          {marks.map((f) => <text key={f} x={x(f)} y={H - 12} textAnchor="middle">{hz(f)}</text>)}
          <path d={line(c.first)} fill="none" stroke="#c23b22" strokeWidth="2.5" strokeDasharray="7 5" opacity={mended ? .45 : 1} />
          {mended && <path key={c.id} className="trace" pathLength={1} d={line(c.last)} fill="none" stroke="#111" strokeWidth="3.5" strokeLinejoin="round" />}
        </svg>
        <div className="made">{mended && c.size ? <><img key={c.id} src={`/ml/board-${c.id}.webp`} alt="The finished circuit board" loading="lazy" /><span>{c.size[0]} × {c.size[1]} mm</span></> : <span>No board, because it doesn’t pass</span>}</div>
      </div>
      <div className="verdict">
        <div role="group" aria-label="Show">
          <button type="button" aria-pressed={!mended} onClick={() => setMended(false)}><i className="dash" />The AI alone</button>
          <button type="button" aria-pressed={mended} onClick={() => setMended(true)}><i />With the search</button>
        </div>
        <p aria-live="polite"><b>{ok ? 'Works' : 'Fails'}</b> {met} of {c.met[2]} targets met. {copies} of 100 copies with ordinary parts work.</p>
      </div>
      <p className="legend"><i /> where the line must stay</p>
    </div>
  );
}

export default function Circuits() {
  return (
    <div className="graph">
      <Demo />
      <dl className="figures long">
        <Figure value={41} text="of requests end in a working design. The AI alone manages 4%" />
        <Figure value={37} text="of the requests of a new kind work. Without the AI, the search solves none of them" />
        <Figure value={35} unit=" of 35" text="working designs became a circuit board with no rule errors in KiCad" />
      </dl>
      <p className="hint">Measured on 18 requests, three runs each. A design counts only if two simulators agree and at least 95 of 100 copies with slightly inexact parts still work. My first score was 52%. I then found faults in my own checks, fixed them and graded the same designs again. On familiar requests, the search does better without the AI. No circuit was built for real.</p>
      <Run file="circuit-builder" size="5.1 MB" needs={<>You need <a href="https://www.python.org/downloads/" target="_blank" rel="noopener">Python</a> 3.11 or newer.</>} note="Ready designs open at once. To design your own, run py start.py --full. That needs Docker, Ollama and a graphics card with 6 GB, and downloads about 4.7 GB the first time." />
      <p className="hint">Built with Qwen3.5 4B, ngspice, Xyce, KiCad and CMA-ES.</p>
    </div>
  );
}
