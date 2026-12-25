'use client';
import { useState } from 'react';
import { Figure, Run, useSeen } from './Demo';
import { imports } from '@/lib/demos.json';

// Official yearly totals in million euros, 2010 to 2025, on the side of a shipping container.
function Demo() {
  const [n, setN] = useState(0);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const { name, bought, sold } = imports[n];
  const top = Math.max(...bought, ...sold);
  return (
    <div className="container" ref={ref}>
      <div className="load">
        <div className="goods" role="group" aria-label="Product">
          {imports.map((p, i) => <button key={p.name} type="button" aria-pressed={i === n} onClick={() => setN(i)}>{p.name}</button>)}
        </div>
        <div className="weigh">
          <p>€{bought[15].toFixed(1)}M<span>bought abroad in 2025</span></p>
          <p className="ours">€{sold[15].toFixed(1)}M<span>sold abroad by Kosovo</span></p>
        </div>
        <div className="years" role="img" aria-label={`${name}: Kosovo bought €${bought[0].toFixed(1)} million abroad in 2010 and €${bought[15].toFixed(1)} million in 2025.`}>
          {bought.map((b, i) => <div key={i} style={{ transitionDelay: `${i * 25}ms` }}><i style={{ height: seen ? `${b / top * 100}%` : 0 }} /><i className="ours" style={{ height: seen ? `${sold[i] / top * 100}%` : 0 }} /></div>)}
        </div>
        <div className="span"><span>2010</span><span>2025</span></div>
      </div>
    </div>
  );
}

export default function Imports() {
  return (
    <div className="graph">
      <Demo />
      <dl className="figures long">
        <Figure value={36} unit=" of 50" text="products it picked with data up to 2019 later sold much more abroad. Random picks give 19" />
        <Figure value={99.8} digits={1} text="of 17,638 yearly figures agree between Kosovo’s statistics agency and Eurostat, within 1%" />
        <Figure value={11} unit=" bn" text="euros of imports that never happened, caught in an official table for 2018" />
      </dl>
      <p className="hint">For each product it shows who sells it to Kosovo, at what price, and the reasons for or against making it at home. The score is not clearly better than a simple list of the largest imports, which gets 34 of 50. What it adds is the reasons.</p>
      <Run file="import-gap" size="0.3 MB" needs={<>You need <a href="https://www.python.org/downloads/" target="_blank" rel="noopener">Python</a> 3.9 or newer.</>} note="Nothing else to download. It opens in English or Albanian." />
      <p className="hint">Built with Python, Airflow, Postgres, dbt and Docker, and set to update every week on GitHub Actions. The data is from the Kosovo Agency of Statistics and Eurostat. <a href="https://flossk.org/projects/most-easily-replaceable-imports-in-kosovo-meriks/" target="_blank" rel="noopener">FLOSSK’s MERIKS</a> had the idea first.</p>
    </div>
  );
}
