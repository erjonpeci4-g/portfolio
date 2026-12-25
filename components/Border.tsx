'use client';
import { useState } from 'react';
import { Figure, Run, useSeen } from './Demo';

// Leaving Kosovo in summer: the middle wait in minutes, and the wait that 9 in 10 official tables stay under.
const roads = [
  { name: 'Merdarë', to: 'Serbia', wait: [25, 240] },
  { name: 'Dheu i Bardhë', to: 'Serbia', wait: [30, 120] },
  { name: 'Vërmicë', to: 'Albania', wait: [5, 10] },
  { name: 'Hani i Elezit', to: 'North Macedonia', wait: [5, 10] },
];
const time = (m: number) => m < 60 ? `${m} min` : `${m / 60} hours`;

function Demo() {
  const [bad, setBad] = useState(0);
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div className="passport" ref={ref}>
      <div className="visa">
        <p>Leaving Kosovo in summer</p>
        <div role="group" aria-label="Kind of day">
          {['Usual wait', 'Bad moment'].map((d, i) => <button key={d} type="button" aria-pressed={i === bad} onClick={() => setBad(i)}>{d}</button>)}
        </div>
      </div>
      {roads.map((r) => (
        <div key={r.name} className="road">
          <p><b>{r.name}</b> to {r.to}</p>
          <strong>{time(r.wait[bad])}</strong>
          <div className={`queue${r.wait[1] > 120 ? ' two' : ''}`} aria-hidden="true">
            {seen && Array.from({ length: r.wait[bad] / 5 }, (_, i) => <svg key={i} viewBox="0 0 20 12" style={{ animationDelay: `${i * 22}ms` }}><path d="M1 9V6l3-1 2.5-4h7L16 5l3 1v3z" /><circle cx="5.5" cy="9.5" r="2" /><circle cx="14.5" cy="9.5" r="2" /></svg>)}
          </div>
        </div>
      ))}
      <p className="legend">One car stands for 5 minutes, a full row for 2 hours. {bad ? 'One in ten tables showed at least about this long.' : 'Half of the tables showed less, half more.'}</p>
    </div>
  );
}

export default function Border() {
  return (
    <div className="graph">
      <Demo />
      <dl className="figures long">
        <Figure value={15446} unit="" text="official waiting times, nearly all brought back from web archives. The ministry only shows the current table" />
        <Figure value={54} text="of summer tables showed 20 minutes or more when leaving through Merdarë. Through Hani i Elezit it was 2%" />
        <Figure value={8.5} unit=" h" digits={1} text="is the longest wait I found: Merdarë on 6 January 2024, with a queue of 4.5 km" />
      </dl>
      <p className="hint">The summer numbers come from about 186 tables between 2020 and 2026, saved at random moments. The waits are the ministry’s own estimates. I also built a forecast, but the app hides it until it beats “same as last week” on 14 new days.</p>
      <Run file="border-wait" size="0.7 MB" needs={<>You need <a href="https://www.python.org/downloads/" target="_blank" rel="noopener">Python</a> 3.11 or newer.</>} note="Nothing else to download. When you are online it reads the waits right now from the ministry’s page. It opens in English or Albanian." />
      <p className="hint">Built with Python, DuckDB, SQL and scikit-learn. The data is from Kosovo’s Ministry of Internal Affairs, the Internet Archive and the <a href="https://www.openholidaysapi.org/" target="_blank" rel="noopener">OpenHolidays API</a>.</p>
    </div>
  );
}
