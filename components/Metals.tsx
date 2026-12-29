'use client';
import { useEffect, useRef, useState } from 'react';
import { Figure, Run, useSeen } from './Demo';
import ml from '@/lib/ml.json';

type Metal = { f: string; s: string[]; c: number[][]; p: number[][]; g: number; ai: number; k: number | null; n: number | null };
const metals = ml.metals as unknown as Record<string, Metal>;
const picks = ml.picks as unknown as Record<string, [string, number][]>;
const wishes = [['hard', 'Hard to squeeze'], ['light', 'Hard but light'], ['cheap', 'No precious metals']];
const BALL = 84;

const kinds = (m: Metal) => { const n: Record<string, number> = {}; m.s.forEach((s) => n[s] = (n[s] || 0) + 1); return Object.entries(n).sort((a, b) => b[1] - a[1]); };
const Formula = ({ m }: { m: Metal }) => { const k = kinds(m), least = k[k.length - 1][1]; return <>{k.map(([s, n]) => <span key={s}>{s}{n > least && <sub>{n / least}</sub>}</span>)}</>; };
// The share of its height a crystal keeps at 300,000 times normal air pressure, with the shrinking drawn four times larger.
const kept = (m: Metal) => 1 - 4 * (1 - Math.cbrt((1 + (m.n || 4.5) * 30 / (m.k || m.ai)) ** (-1 / (m.n || 4.5))));

// One cube of the crystal, drawn as shaded balls from its real atom positions.
function Crystal({ m }: { m: Metal }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const x = ref.current!.getContext('2d')!, c = m.c, first = kinds(m)[0][0];
    const volume = Math.abs(c[0][0] * (c[1][1] * c[2][2] - c[1][2] * c[2][1]) + c[0][1] * (c[1][2] * c[2][0] - c[1][0] * c[2][2]) + c[0][2] * (c[1][0] * c[2][1] - c[1][1] * c[2][0]));
    const a = Math.cbrt(volume * (m.g === 221 ? 1 : 4)), size = a < 5 ? 2 * a : a, atoms: { p: number[]; dark: boolean }[] = [];
    for (let i = -5; i < 6; i++) for (let j = -5; j < 6; j++) for (let k = -5; k < 6; k++) m.p.forEach((f, q) => {
      const p = [0, 1, 2].map((d) => (f[0] + i) * c[0][d] + (f[1] + j) * c[1][d] + (f[2] + k) * c[2][d]);
      if (p.every((v) => v > -.05 && v < size + .05)) atoms.push({ p: p.map((v) => v / size - .5), dark: m.s[q] === first });
    });
    const near = Math.min(...atoms.slice(1).map(({ p }) => Math.hypot(...p.map((v, d) => v - atoms[0].p[d]))));
    const [cx, sx, cy, sy] = [Math.cos(-.42), Math.sin(-.42), Math.cos(.6), Math.sin(.6)];
    const seen = atoms.map(({ p, dark }) => { const u = p[0] * cy + p[2] * sy, w = p[2] * cy - p[0] * sy; return { x: u, y: p[1] * cx - w * sx, z: p[1] * sx + w * cx, dark }; }).sort((l, r) => l.z - r.z);
    const reach = Math.max(...seen.map((s) => Math.max(Math.abs(s.x), Math.abs(s.y)))) + near * .46, S = BALL / reach, r = near * .46 * S;
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, BALL * 2, BALL * 2);
    for (const s of seen) {
      const h = BALL + s.x * S, v = BALL + s.y * S, light = .6 + .4 * (s.z + .87) / 1.74, g = x.createRadialGradient(h - r * .36, v - r * .42, r * .05, h, v, r);
      (s.dark ? [[205, 192, 220], [84, 68, 98], [30, 14, 42]] : [[255, 255, 255], [236, 230, 245], [128, 108, 150]]).forEach((t, i) => g.addColorStop([0, .45, 1][i], `rgb(${t.map((n, q) => Math.round(n * light + [185, 160, 222][q] * (1 - light)))})`));
      x.fillStyle = g; x.beginPath(); x.arc(h, v, r, 0, 7); x.fill();
    }
  }, [m]);
  return <canvas ref={ref} width={BALL * 2} height={BALL * 2} aria-hidden="true" />;
}

function Demo() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const [wish, setWish] = useState('hard');
  const [n, setN] = useState(0);
  const [free, setFree] = useState(false);
  const row = picks[wish], m = metals[row[n][0]], good = row.filter(([, ok]) => ok).length;
  const pressed = seen && !free;
  return (
    <div className="press" ref={ref}>
      <div className="wants" role="group" aria-label="What you want">{wishes.map(([k, t]) => <button key={k} type="button" aria-pressed={k === wish} onClick={() => { setWish(k); setN(0); }}>{t}</button>)}</div>
      <div className="rams">
        {row.map(([id, ok], i) => (
          <button key={wish + id} type="button" aria-pressed={i === n} onClick={() => setN(i)} style={{ '--k': pressed ? kept(metals[id]) : 1 } as React.CSSProperties}>
            <span className="ram"><i /><Crystal m={metals[id]} /></span>
            <b><Formula m={metals[id]} /></b><small>{ok ? 'confirmed' : metals[id].k ? 'missed' : 'unfinished'}</small>
          </button>
        ))}
      </div>
      <div className="stiff">
        <p aria-live="polite"><b><Formula m={m} /></b> The AI guessed {m.ai} GPa. {m.k ? `The physics says ${Math.round(m.k)}.` : 'The physics calculation didn’t finish.'}</p>
        <p><b>{good} of 10</b> picks confirmed</p>
        <button type="button" onClick={() => setFree(!free)}>{free ? 'Squeeze' : 'Let go'}</button>
      </div>
    </div>
  );
}

export default function Metals() {
  return (
    <div className="graph">
      <Demo />
      <dl className="figures long">
        <Figure value={3.9} digits={1} text="is the typical error on mixes it had never seen. A simpler model is 6.3% off" />
        <Figure value={9} unit=" of 10" text="picks for “hard to squeeze” were confirmed. Picking blind gets about 2" />
        <Figure value={98} unit="" text="mixes checked with quantum physics, after the AI’s picks were saved" />
      </dl>
      <p className="hint">The AI’s guesses are closer, but it does not choose better: a simpler model got 10 of 10, and just averaging the two metals got 9. Confirmed means in the best fifth. The check is a calculation, not a laboratory test, and I don’t claim a new material. The squeezing is drawn four times larger than it is.</p>
      <Run file="material-finder" size="0.5 MB" needs={<>You need <a href="https://www.python.org/downloads/" target="_blank" rel="noopener">Python</a> 3.9 or newer.</>} note="Nothing else to download. You can turn each crystal and see all 98 mixes." />
      <p className="hint">Built with PyTorch, pymatgen, ASE, LAMMPS and Quantum ESPRESSO. The training data is Matbench, from the Materials Project.</p>
    </div>
  );
}
