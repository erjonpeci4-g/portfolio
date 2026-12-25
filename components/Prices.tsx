'use client';
import { useState } from 'react';
import { Figure } from './Demo';

// The middle chain's shelf price in euro on 24 and 25 December 2026, for Croatia, Serbia and Bulgaria.
const lands = ['Croatia', 'Serbia', 'Bulgaria'];
const packs: { name: string; size: string; euro: (number | null)[] }[] = [
  { name: 'Barilla spaghetti', size: '500 g', euro: [1.09, 1.683, 1.5] },
  { name: 'Milka Oreo', size: '100 g', euro: [2.49, 1.785, 1.835] },
  { name: 'Coca-Cola', size: '1 l', euro: [1.65, 1.02, null] },
  { name: 'Toblerone', size: '100 g', euro: [3.04, 3.357, 2.81] },
];
// Average monthly pay before tax, for 40 hours a week.
const pay = [2195, 1405.39, 1458];
const minutes = (euro: number, land: number) => euro * (40 * 52 / 12 * 60) / pay[land];

function Demo() {
  const [n, setN] = useState(0);
  const [work, setWork] = useState(false);
  const { name, euro } = packs[n];
  const shown = euro.map((e, i) => e === null ? null : work ? minutes(e, i) : e);
  const least = Math.min(...shown.filter((v) => v !== null));
  return (
    <div className="aisle">
      <div className="pick" role="group" aria-label="Product">
        {packs.map((p, i) => <button key={p.name} type="button" aria-pressed={i === n} onClick={() => setN(i)}>{p.name} <span>{p.size}</span></button>)}
      </div>
      <div className="shelf" key={`${name}${work}`}>
        {shown.map((v, i) => (
          <div key={lands[i]} className={`tag${v === least ? ' least' : ''}`} style={{ animationDelay: `${i * 80}ms` }}>
            <b>{lands[i]}</b>
            {v === null ? <p className="none">no match found</p> : work ? <p>{Math.round(v)}<small>min</small></p> : <p>{Math.floor(v + .005)}<sup>{(v + 1e-9).toFixed(2).slice(-2)}</sup><small>€</small></p>}
          </div>
        ))}
      </div>
      <div className="unit" role="group" aria-label="Show">
        <button type="button" aria-pressed={!work} onClick={() => setWork(false)}>Price</button>
        <button type="button" aria-pressed={work} onClick={() => setWork(true)}>Work to earn it</button>
      </div>
    </div>
  );
}

export default function Prices() {
  return (
    <div className="graph">
      <Demo />
      <dl className="figures">
        <Figure value={4} text="is how much more the typical product costs in Croatia than in Serbia" />
        <Figure value={50} text="is how much longer someone on average pay works for it in Serbia" />
        <Figure value={197} unit="M" text="shop prices from 39 chains, read and checked on one laptop in 18 minutes" />
      </dl>
      <p className="hint">The first two compare 14,582 products on 24 and 25 December 2026, half of them body care. Pay is before tax. Most Bulgarian shops publish no barcodes, so I match those by name and size: 150 of 160 checked matches were clearly right. An AI did that check, not a person.</p>
      <p className="hint">There is no download, because I haven’t asked the price sources for permission to share their data yet. I also found no public price lists for Kosovo.</p>
      <p className="hint">Built with Python, DuckDB, Apache Iceberg, LightGBM and Qwen3 embeddings. The prices are the shops’ own lists, through <a href="https://cijene.dev/" target="_blank" rel="noopener">cijene.dev</a>, <a href="https://data.gov.rs/" target="_blank" rel="noopener">data.gov.rs</a> and <a href="https://kolkostruva.bg/" target="_blank" rel="noopener">kolkostruva.bg</a>.</p>
    </div>
  );
}
