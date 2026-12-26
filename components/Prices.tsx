'use client';
import { useState } from 'react';
import { Figure } from './Demo';

// The middle shop's normal price in euro. Croatia, Serbia, Bulgaria: official lists, 24 and 25 December 2026.
// Kosovo: looked up online on 26 December 2026.
//   Barilla: Spar 1.49, Maxi 0.99. Milka: Spar 1.59, Grab&Go 1.60, Maxi 2.19.
//   Toblerone: Blejeseshkoj 1.99, Maxi 2.59, Spar 2.79, Market Piccolino 2.95. Coca-Cola: Caprilla 1.39 (post of 11 December).
// Coca-Cola in Bulgaria, same day: Avanti 1.14, T Market 1.20, eBag 1.25, BulMag 1.26, VMV 1.29, Optima 1.35, Gladen 1.39.
const lands = ['Kosovo', 'Croatia', 'Serbia', 'Bulgaria'];
const packs: { name: string; size: string; euro: number[] }[] = [
  { name: 'Barilla spaghetti', size: '500 g', euro: [1.24, 1.09, 1.683, 1.5] },
  { name: 'Milka Oreo', size: '100 g', euro: [1.6, 2.49, 1.785, 1.835] },
  { name: 'Coca-Cola', size: '1 l', euro: [1.39, 1.65, 1.02, 1.26] },
  { name: 'Toblerone', size: '100 g', euro: [2.69, 3.04, 3.357, 2.81] },
];
// Average monthly pay before tax, for 40 hours a week. Kosovo's is the 2025 average.
const pay = [713, 2195, 1405.39, 1458];
const minutes = (euro: number, land: number) => euro * (40 * 52 / 12 * 60) / pay[land];

function Demo() {
  const [n, setN] = useState(0);
  const [work, setWork] = useState(false);
  const { name, euro } = packs[n];
  const shown = euro.map((e, i) => work ? minutes(e, i) : e);
  const least = Math.min(...shown);
  return (
    <div className="aisle">
      <div className="pick" role="group" aria-label="Product">
        {packs.map((p, i) => <button key={p.name} type="button" aria-pressed={i === n} onClick={() => setN(i)}>{p.name} <span>{p.size}</span></button>)}
      </div>
      <div className="shelf" key={`${name}${work}`}>
        {shown.map((v, i) => (
          <div key={lands[i]} className={`tag${v === least ? ' least' : ''}`} style={{ animationDelay: `${i * 80}ms` }}>
            <b>{lands[i]}</b>
            {work ? <p>{Math.round(v)}<small>min</small></p> : <p>{Math.floor(v + .005)}<sup>{(v + 1e-9).toFixed(2).slice(-2)}</sup><small>€</small></p>}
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
      <p className="hint">There is no download, because I haven’t asked the price sources for permission to share their data yet.</p>
      <p className="hint">Kosovo has no public price lists that I could find, so I looked its prices up online on 26 December 2026: up to four shops per product, but only one for Coca-Cola. Shelf prices may differ. Its pay is the official 2025 average. I looked up Bulgaria’s Coca-Cola the same way, in seven online shops. None of this is part of the numbers above.</p>
      <p className="hint">Built with Python, DuckDB, Apache Iceberg, LightGBM and Qwen3 embeddings. The other prices are the shops’ own lists, through <a href="https://cijene.dev/" target="_blank" rel="noopener">cijene.dev</a>, <a href="https://data.gov.rs/" target="_blank" rel="noopener">data.gov.rs</a> and <a href="https://kolkostruva.bg/" target="_blank" rel="noopener">kolkostruva.bg</a>.</p>
    </div>
  );
}
