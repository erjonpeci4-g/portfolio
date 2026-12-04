'use client';
import { useEffect, useRef, useState } from 'react';
import { read, risk, type Model } from '@/lib/credit';
import { look } from '@/lib/scenes';
import orders from '@/lib/orders.json';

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

function Photo() {
  const [pic, setPic] = useState('');
  const [seen, setSeen] = useState<Record<string, number> | null>(null);
  const [note, setNote] = useState('');
  const [over, setOver] = useState(false);
  const turn = useRef(0);

  async function open(file?: Blob) {
    if (!file) return;
    const id = ++turn.current;
    URL.revokeObjectURL(pic);
    setPic(URL.createObjectURL(file));
    setSeen(null);
    setNote('Looking at the photo. The first one takes a few seconds.');
    try {
      const found = await look(file);
      if (id !== turn.current) return;
      setSeen(found);
      setNote('');
    } catch (e) {
      console.warn(e);
      if (id === turn.current) setNote('I could not open that photo. Try a JPG or PNG.');
    }
  }

  async function sample(name: string) {
    try {
      const r = await fetch(`/samples/${name.toLowerCase()}.webp`);
      if (!r.ok) throw new Error(`${r.status}`);
      open(await r.blob());
    } catch (e) {
      console.warn(e);
      setNote('That photo did not load. Try again.');
    }
  }

  const best = seen && places.reduce((a, b) => (seen[b.name] > seen[a.name] ? b : a));
  return (
    <div className={`photo${over ? ' over' : ''}`}
      onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); open(e.dataTransfer.files[0]); }}>
      {pic && <img src={pic} alt="The photo being sorted" />}
      <div>
        <p className="answer" aria-live="polite">{best ? (seen[best.name] < 0.5 ? `Not sure. Maybe ${best.name.toLowerCase()}` : best.name) : note || 'Show it a photo of a place'}</p>
        {seen ? (
          <dl className="odds">
            {places.map((p) => <div key={p.name}><dt>{p.name}</dt><dd><i style={{ width: `${seen[p.name] * 100}%`, background: p.ink }} /></dd><dd>{Math.round(seen[p.name] * 100)}%</dd></div>)}
          </dl>
        ) : !pic && <p className="soft">The model says if it is a forest, sea, glacier, mountain, buildings or a street. Your photo stays on your device.</p>}
        <label className="choose">{pic ? 'Try another photo' : 'Choose a photo'}<input type="file" accept="image/*" onChange={(e) => { open(e.target.files?.[0]); e.target.value = ''; }} /></label>
        <p className="soft">Or try one of these.</p>
        <div className="samples">
          {places.map((p, i) => <button key={p.name} type="button" aria-label={`Sample photo ${i + 1}`} onClick={() => sample(p.name)}><img src={`/samples/${p.name.toLowerCase()}.webp`} alt="" width={640} height={640} loading="lazy" /></button>)}
        </div>
      </div>
    </div>
  );
}

export function Scenes() {
  const [on, set] = useState(-1);
  const wrong = on < 0 ? [] : matrix[on].map((v, j) => ({ v, j })).filter((x) => x.j !== on && x.v).sort((a, b) => b.v - a.v);
  const mid = (y: number, h: number) => `${((y + h / 2) / H) * 100}%`;
  return (
    <div className="graph">
      <Photo />
      <h4>How it did on 3,000 test photos</h4>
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

const lates = ['No', '1 month', '2 months', '3 months'];
const limits: [string, number][] = [['Low', 50000], ['Medium', 140000], ['High', 400000]];
const pays: [string, number][] = [['Nothing', 0], ['A quarter', 10000], ['All of it', 40000]];

export function Credit() {
  const [model, setModel] = useState<Model | null>(null);
  const [late, setLate] = useState(2);
  const [limit, setLimit] = useState(1);
  const [pay, setPay] = useState(1);
  useEffect(() => {
    fetch('/credit.bin').then((r) => r.arrayBuffer()).then((b) => setModel(read(b))).catch(() => {});
  }, []);
  const score = model ? risk(model, late, limits[limit][1], pays[pay][1]) : 0.7;
  const bad = score >= 0.55;
  const asks: [string, string[], number, (i: number) => void][] = [
    ['Behind on payments', lates, late, setLate],
    ['Card limit', limits.map((l) => l[0]), limit, setLimit],
    ['Pays off each month', pays.map((p) => p[0]), pay, setPay],
  ];
  return (
    <div className="graph">
      <div className="photo">
        <div className="card" style={{ background: bad ? '#c93a26' : '#2f7d4a' }}>
          <svg viewBox="0 0 44 34" aria-hidden="true"><rect width="44" height="34" rx="6" fill="#f0d48a" /><path d="M0 12h14v10H0M44 12H30v10h14M14 0v34M30 0v34" fill="none" stroke="#a98a3c" strokeWidth="1.5" /></svg>
          <p><b>{Math.round(score * 100)}</b> Risk out of 100</p>
        </div>
        <div>
          <p className="answer" aria-live="polite">{bad ? 'Probably won’t pay' : 'Will probably pay'}</p>
          {asks.map(([name, items, on, set]) => (
            <label key={name} className="slide">
              <span>{name}</span><b>{items[on]}</b>
              <input type="range" min={0} max={items.length - 1} value={on} aria-valuetext={items[on]} onChange={(e) => set(+e.target.value)} />
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

const cup = 'M8 18h26v10a11 11 0 0 1-11 11h-4A11 11 0 0 1 8 28zM34 21h3a5 5 0 0 1 0 10h-4M6 43h30';
const clock = 'M24 14a14 14 0 1 0 0 28 14 14 0 0 0 0-28zM24 20v8l5 4M10 15l5-5M38 15l-5-5M15 40l-3 4M33 40l3 4';
// The order matches the bits in orders.json.
const shop: [string, string, string][] = [
  ['Pink teacup', '#f4a9bd', cup],
  ['Green teacup', '#8fc79a', cup],
  ['Roses teacup', '#f0c6b0', cup],
  ['Cake stand', '#f3d27a', 'M8 14h32l-4 6H12zM24 20v10M4 30h40l-5 6H9zM24 36v7M16 43h16'],
  ['Red alarm clock', '#e8796b', clock],
  ['Green alarm clock', '#a5cf8f', clock],
  ['Party cups', '#f2958a', 'M12 10h24l-4 32H16zM13.5 20h21M15 32h18'],
  ['Party plates', '#f5b5a0', 'M24 8a16 16 0 1 0 0 32 16 16 0 0 0 0-32zM24 15a9 9 0 1 0 0 18 9 9 0 0 0 0-18z'],
  ['Party napkins', '#f6c2b8', 'M8 12h32v28H8zM8 12l32 28M16 12v28'],
  ['Space lunch box', '#a9b4e0', 'M6 18h36v22H6zM6 26h36M18 18v-5h12v5M21 26v4h6v-4'],
  ['Doll lunch box', '#f2b3d1', 'M6 18h36v22H6zM6 26h36M18 18v-5h12v5M21 26v4h6v-4'],
  ['Red shopping bag', '#e8695a', 'M9 17h30l3 26H6zM17 22v-7a7 7 0 0 1 14 0v7'],
];
const and = (names: string[]) => (names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : names[0]);

/* Counts the real orders that hold everything in the basket. If too few people bought that mix, the oldest item is left out. */
function also(basket: number[]) {
  for (let used = basket; used.length; used = used.slice(1)) {
    const mask = used.reduce((m, i) => m | (1 << i), 0);
    const hits = shop.map(() => 0);
    let total = 0;
    for (let k = 0; k < orders.length; k += 2) {
      if ((orders[k] & mask) !== mask) continue;
      total += orders[k + 1];
      for (let i = 0; i < hits.length; i++) if (orders[k] & (1 << i)) hits[i] += orders[k + 1];
    }
    if (total < 30 && used.length > 1) continue;
    const list = hits.map((h, i) => ({ i, share: h / total })).filter((x) => !basket.includes(x.i)).sort((a, b) => b.share - a.share).slice(0, 3);
    return { used, total, list };
  }
  return null;
}

export function Retail() {
  const [basket, setBasket] = useState([0]);
  const tap = (i: number) => setBasket(basket.includes(i) ? basket.filter((x) => x !== i) : [...basket, i]);
  const found = also(basket);
  return (
    <div className="graph">
      <p className="ask">Put things in your basket</p>
      <div className="shop">
        {shop.map(([name, ink, d], i) => (
          <button key={name} type="button" aria-pressed={basket.includes(i)} onClick={() => tap(i)}>
            <svg viewBox="0 0 48 48" style={{ background: ink }} aria-hidden="true"><path d={d} /></svg>{name}
          </button>
        ))}
      </div>
      <p className="read" aria-live="polite">
        {!found ? 'Your basket is empty.' : found.list.length ? <>People who bought the <b>{and(found.used.map((i) => shop[i][0].toLowerCase()))}</b> also bought</> : 'You bought the whole shop.'}
      </p>
      <div className="bars">
        {found?.list.map(({ i, share }) => (
          <button key={i} type="button" onClick={() => tap(i)} aria-label={`Add ${shop[i][0]}, ${Math.round(share * 100)}%`}>
            <i style={{ width: `${share * 100}%`, background: shop[i][1] }} /><span>{shop[i][0]}</span><span>{Math.round(share * 100)}%</span>
          </button>
        ))}
      </div>
      {found && <p className="hint">Worked out from {found.total.toLocaleString('en-US')} real orders. Tap a suggestion to add it.</p>}
    </div>
  );
}
