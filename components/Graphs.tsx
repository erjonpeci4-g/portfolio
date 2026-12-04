'use client';
import { useEffect, useMemo, useState } from 'react';
import { read, risk, type Model } from '@/lib/credit';
import groups from '@/lib/groups.json';

/* A line chart you drag across. The invisible range input on top gives touch and keyboard control. */
function Plot({ lines, on, at, set, label, text, ticks, limit, ink }: {
  lines: number[][]; on: number; at: number; set: (i: number) => void; label: string; text: string; ticks: string[]; limit?: number; ink: string;
}) {
  const n = lines[0].length - 1;
  const d = (l: number[]) => l.map((v, i) => `${i ? 'L' : 'M'}${((i / n) * 100).toFixed(2)} ${((1 - v) * 100).toFixed(2)}`).join('');
  return (
    <div className="plot" style={{ color: ink }}>
      <div className="area">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {limit !== undefined && <path className="limit" d={`M0 ${(1 - limit) * 100}H100`} />}
          {lines.map((l, i) => i !== on && <path key={i} d={d(l)} />)}
          <path className="fill" d={`${d(lines[on])}L100 100L0 100Z`} />
          <path className="on" d={d(lines[on])} />
        </svg>
        <i className="rule" style={{ left: `${(at / n) * 100}%` }} />
        <i className="dot" style={{ left: `${(at / n) * 100}%`, top: `${(1 - lines[on][at]) * 100}%` }} />
        <input type="range" min={0} max={n} value={at} aria-label={label} aria-valuetext={text}
          onChange={(e) => set(Number(e.target.value))}
          onPointerMove={(e) => {
            if (e.pointerType !== 'mouse') return;
            const r = e.currentTarget.getBoundingClientRect();
            set(Math.max(0, Math.min(n, Math.round(((e.clientX - r.left) / r.width) * n))));
          }} />
      </div>
      <div className="ticks" aria-hidden="true">{ticks.map((t) => <span key={t}>{t}</span>)}</div>
    </div>
  );
}

const Pick = ({ items, on, set, label }: { items: string[]; on: number; set: (i: number) => void; label: string }) => (
  <div className="pick" role="group" aria-label={label}>
    {items.map((t, i) => <button key={t} type="button" aria-pressed={i === on} onClick={() => set(i)}>{t}</button>)}
  </div>
);

const places = [
  { name: 'Forest', one: 'forest', many: 'forest', ink: '#2f7d4a' },
  { name: 'Sea', one: 'sea', many: 'sea', ink: '#1f74b8' },
  { name: 'Glacier', one: 'glacier', many: 'glaciers', ink: '#7cc4d8' },
  { name: 'Mountain', one: 'mountain', many: 'mountains', ink: '#8a6f9e' },
  { name: 'Buildings', one: 'building', many: 'buildings', ink: '#d9653b' },
  { name: 'Street', one: 'street', many: 'streets', ink: '#e8b23a' },
];
// How many photos of each place (row) the model called each place (column).
const matrix = [
  [472, 1, 0, 1, 0, 0],
  [0, 504, 1, 2, 2, 1],
  [2, 13, 478, 56, 2, 2],
  [0, 7, 42, 474, 1, 1],
  [0, 1, 0, 0, 413, 23],
  [0, 1, 0, 0, 23, 477],
];
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
const GAP = 60;
const H = 3000 + GAP * 5;
const stack = (sizes: number[]) => sizes.map((_, i) => sum(sizes.slice(0, i)) + i * GAP);
const left = matrix.map(sum), right = places.map((_, j) => sum(matrix.map((r) => r[j])));
const leftY = stack(left), rightY = stack(right);
const ribbons = matrix.flatMap((row, i) =>
  row.map((v, j) => {
    const a = leftY[i] + sum(row.slice(0, j)), b = rightY[j] + sum(matrix.slice(0, i).map((r) => r[j]));
    return { i, j, v, d: `M0 ${a}C45 ${a} 55 ${b} 100 ${b}V${b + v}C55 ${b + v} 45 ${a + v} 0 ${a + v}Z` };
  }),
).filter((r) => r.v);

export function Scenes() {
  const [on, set] = useState(-1);
  const wrong = on < 0 ? [] : matrix[on].map((v, j) => ({ v, j })).filter((x) => x.j !== on && x.v).sort((a, b) => b.v - a.v);
  const mid = (y: number, h: number) => `${((y + h / 2) / H) * 100}%`;
  return (
    <div className="graph">
      <p className="read" aria-live="polite">
        {on < 0 ? <><b>2,818 of 3,000</b> photos sorted correctly. Pick a place to follow its photos.</>
          : <><b>{matrix[on][on]} of {left[on]}</b> {places[on].one} photos sorted correctly. {wrong[0].v} {wrong[0].v > 1 ? 'were' : 'was'} mistaken for {places[wrong[0].j].many}.</>}
      </p>
      <div className="flow" onPointerLeave={(e) => e.pointerType === 'mouse' && set(-1)}>
        <div>{places.map((p, i) => <button key={p.name} type="button" aria-pressed={on === i} style={{ top: mid(leftY[i], left[i]) }} onClick={() => set(on === i ? -1 : i)} onPointerEnter={(e) => e.pointerType === 'mouse' && set(i)}>{p.name}</button>)}</div>
        <svg viewBox={`0 0 100 ${H}`} preserveAspectRatio="none" aria-hidden="true">
          {ribbons.map((r) => <path key={`${r.i}${r.j}`} d={r.d} fill={places[r.i].ink} opacity={on < 0 ? 0.9 : on === r.i ? 1 : 0.1} onPointerEnter={(e) => e.pointerType === 'mouse' && set(r.i)} />)}
        </svg>
        <div aria-hidden="true">{places.map((p, j) => <span key={p.name} style={{ top: mid(rightY[j], right[j]) }}>{p.name}</span>)}</div>
      </div>
      <p className="ends"><span>What the photo shows</span><span>What the model said</span></p>
    </div>
  );
}

const start = [0.23, 0.31, 0.72, 0.85, 0.89, 0.9, 0.91];
const money = (v: number) => `NT$${v.toLocaleString('en-US')}`;

export function Credit() {
  const [model, setModel] = useState<Model | null>(null);
  const [late, setLate] = useState(2);
  const [limit, setLimit] = useState(140000);
  const [pay, setPay] = useState(2000);
  useEffect(() => {
    fetch('/credit.bin').then((r) => r.arrayBuffer()).then((b) => setModel(read(b))).catch(() => {});
  }, []);
  const line = useMemo(() => (model ? start.map((_, m) => risk(model, m, limit, pay)) : start), [model, limit, pay]);
  const score = Math.round(line[late] * 100);
  const when = late ? `${late} month${late > 1 ? 's' : ''} late` : 'paying on time';
  return (
    <div className="graph">
      <p className="read" aria-live="polite"><b>Risk {score} of 100</b> when {when}. {line[late] >= 0.55 ? 'Likely to miss the next payment.' : 'Likely to pay.'}</p>
      <Plot lines={[line]} on={0} at={late} set={setLate} label="Months late" text={when} limit={0.55} ink={line[late] >= 0.55 ? '#d6402b' : '#2f7d4a'} ticks={['On time', '3 months late', '6 months late']} />
      <div className="sliders">
        <label>Credit limit <b>{money(limit)}</b><input type="range" min={50000} max={500000} step={10000} value={limit} disabled={!model} onChange={(e) => setLimit(Number(e.target.value))} /></label>
        <label>Monthly payment <b>{money(pay)}</b><input type="range" min={0} max={40000} step={1000} value={pay} disabled={!model} onChange={(e) => setPay(Number(e.target.value))} /></label>
      </div>
      <p className="hint">Drag across the chart or move the sliders. The answer comes from the network I trained.</p>
    </div>
  );
}

const basket: [string, string, [string, number, string][]][] = [
  ['Pink teacup', 'the pink teacup', [['Green teacup', 84, '#8fc79a'], ['Roses teacup', 79, '#f2a3ad'], ['Cake stand', 54, '#f3d27a'], ['Red jumbo bag', 23, '#e8695a']]],
  ['Party cups', 'party cups', [['Matching plates', 77, '#e8695a'], ['Matching napkins', 66, '#f08d80'], ['Cake cases', 35, '#f2a3ad'], ['Paper bunting', 31, '#f3d27a']]],
  ['Alarm clock', 'the red alarm clock', [['Green alarm clock', 61, '#8fc79a'], ['Pink alarm clock', 44, '#f2a3ad'], ['Ivory alarm clock', 37, '#e9dfc6'], ['Cake stand', 27, '#f3d27a']]],
  ['Lunch box', 'the Spaceboy lunch box', [['Dolly Girl lunch box', 61, '#f2a3ad'], ['London lunch box', 30, '#e8695a'], ['Spaceboy lunch bag', 26, '#8fb9de'], ['Red jumbo bag', 25, '#e8695a']]],
  ['Hot water bottle', 'the hot water bottle', [['Chocolate bottle', 61, '#c9a183'], ['Tea and sympathy bottle', 44, '#8fb9de'], ['Scottie dog bottle', 32, '#b9bcc2'], ['Cake stand', 26, '#f3d27a']]],
];

export function Retail() {
  const [on, set] = useState(0);
  const [, name, also] = basket[on];
  return (
    <div className="graph">
      <Pick items={basket.map((b) => b[0])} on={on} set={set} label="Product in the basket" />
      <p className="read" aria-live="polite">People who bought {name} also bought</p>
      <dl className="bars">
        {also.map(([t, v, ink], i) => <div key={i}><i style={{ width: `${v}%`, background: ink }} /><dt>{t}</dt><dd>{v}%</dd></div>)}
      </dl>
    </div>
  );
}

const homes = ([[2, 'Evening peak', '#e8962e'], [3, 'Steady all day', '#2f7d4a'], [1, 'Late night', '#4a4fb0'], [0, 'Irregular', '#b8527a']] as [number, string, string][]).map(([id, name, ink]) => ({ name, ink, ...groups.find((g) => g.id === id)! }));

export function Energy() {
  const [on, set] = useState(0);
  const [at, setAt] = useState(38);
  const time = `${String(Math.floor(at / 2)).padStart(2, '0')}:${at % 2 ? '30' : '00'}`;
  const v = Math.round(homes[on].curve[at] * 100);
  return (
    <div className="graph">
      <Pick items={homes.map((h) => h.name)} on={on} set={set} label="Group of homes" />
      <p className="read" aria-live="polite">At {time}, these {homes[on].n.toLocaleString('en-US')} homes use <b>{v}%</b> of their daily peak.</p>
      <Plot lines={homes.map((h) => h.curve)} on={on} at={at} set={setAt} label="Time of day" text={time} ink={homes[on].ink} ticks={['00:00', '06:00', '12:00', '18:00', '23:30']} />
    </div>
  );
}
