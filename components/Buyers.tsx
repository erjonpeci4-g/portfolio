'use client';
import { useState } from 'react';
import { Figure, Run, useSeen } from './Demo';
import { buyers } from '@/lib/demos.json';

// The app's own top five for three lines of business. One mark is one tender, newest on the right.
function Demo() {
  const [t, setT] = useState(1);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const { name, abroad, tenders, rows } = buyers[t];
  return (
    <div className="hunt" ref={ref}>
      <div className="sell">
        <p>My company sells</p>
        <div role="group" aria-label="What the company sells">
          {buyers.map((b, i) => <button key={b.name} type="button" aria-pressed={i === t} onClick={() => setT(i)}>{b.name.toLowerCase()}</button>)}
        </div>
      </div>
      <p className="legend">One mark is one tender. <b>Tall ones went to a company abroad.</b></p>
      {seen && <ul key={name}>
        {rows.map((r, i) => (
          <li key={r.name}>
            <div><b>{r.name}</b><span>{r.place}</span></div>
            <p className="marks" aria-hidden="true">{[...r.marks].map((m, j) => <i key={j} className={m === '1' ? 'out' : ''} style={{ animationDelay: `${i * 90 + j * 14}ms` }} />)}</p>
            <div><b><em>{r.abroad}</em> of {r.all}</b><span>{r.from.join(', ')}</span></div>
          </li>
        ))}
      </ul>}
      <p className="legend">In all of Europe, {abroad.toLocaleString('en-US')} of {tenders.toLocaleString('en-US')} such tenders went abroad since 2020.</p>
    </div>
  );
}

export default function Buyers() {
  return (
    <div className="graph">
      <Demo />
      <dl className="figures">
        <Figure value={36} text="of tenders from the buyers I rank highest went abroad the year after. For the biggest buyers it was 3.5%" />
        <Figure value={75} text="of the same buyers recognised when their name is spelled differently. Matching identical names finds 29%" />
        <Figure value={2.7} unit="M" digits={1} text="award notices since 2018, cleaned and joined on one laptop in 14 minutes" />
      </dl>
      <p className="hint">Half of all EU tenders won from abroad come from fewer than 1 in 100 public buyers. The ranking used data up to 2025 and was checked on 2026. The matching was tested on 150 pairs labelled by an AI, not a person, and 90% of its joins were right. The data shows who won, not who tried.</p>
      <Run file="eu-buyers" size="28 MB" needs={<>You need <a href="https://www.python.org/downloads/" target="_blank" rel="noopener">Python</a> 3.11 or newer.</>} note="The first start downloads 16 MB. Open tenders are from 25 December 2026, and every contract links to its official notice." />
      <p className="hint">Built with Python, DuckDB, dbt, Dagster and Parquet. The data is from <a href="https://ted.europa.eu/" target="_blank" rel="noopener">TED</a>, © European Union.</p>
    </div>
  );
}
