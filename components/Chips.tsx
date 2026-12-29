'use client';
import { useState } from 'react';
import { Figure, Run } from './Demo';
import ml from '@/lib/ml.json';

// Every answer of the best model: 20 chips, 4 answers each, with the result of each try.
const dies = ml.chips.flatMap((c) => c.tries.map((tries, i) => ({ chip: c.name, answer: i + 1, tries })));
const rows = [4, 8, 8, 12, 12, 12, 12, 8, 4];
const says: Record<string, string> = { y: 'Works', x: 'Gives wrong results', n: 'Is not valid code', u: 'Never finished' };
const sign: Record<string, string> = { y: '✓', x: '×', n: '–', u: '…' };
const start = dies.findIndex((d) => d.chip === 'People in a room' && d.answer === 3);

function Demo() {
  const [after, setAfter] = useState(true);
  const [pick, setPick] = useState(start);
  const result = (tries: string) => after ? tries[tries.length - 1] : tries[0];
  const now = dies[pick], works = dies.filter((d) => result(d.tries) === 'y').length;
  let n = 0;
  return (
    <div className="fab">
      <div className="wafer">
        {rows.map((count, r) => (
          <div key={r}>
            {dies.slice(n, n += count).map((d, i) => {
              const at = n - count + i, k = result(d.tries);
              return <button key={at} type="button" className={k} aria-pressed={at === pick} aria-label={`${d.chip}, answer ${d.answer}: ${says[k]}`} onClick={() => setPick(at)}>{sign[k]}</button>;
            })}
          </div>
        ))}
      </div>
      <div className="yield">
        <div className="when" role="group" aria-label="Show">
          <button type="button" aria-pressed={!after} onClick={() => setAfter(false)}>First answer</button>
          <button type="button" aria-pressed={after} onClick={() => setAfter(true)}>After its mistakes</button>
        </div>
        <p><strong>{works}</strong> of 80 designs work</p>
        <ul>{Object.keys(says).map((k) => <li key={k}><i className={k}>{sign[k]}</i>{says[k]}</li>)}</ul>
        <div className="die" aria-live="polite">
          <b>{now.chip}</b> <span>answer {now.answer} of 4</span>
          <ol>{[...(after ? now.tries : now.tries[0])].map((k, i) => <li key={i}>Try {i + 1}: {says[k].toLowerCase()}</li>)}</ol>
        </div>
      </div>
    </div>
  );
}

export default function Chips() {
  return (
    <div className="graph">
      <Demo />
      <dl className="figures">
        <Figure value={16} text="of the best model’s designs work after it sees its mistakes, up from 5% at first" />
        <Figure value={10} text="work if it just tries again without being told anything, so the feedback isn’t proven to help" />
        <Figure value={991} unit="" text="bugs I planted in working designs, and the exam caught every one" />
      </dl>
      <p className="hint">Each square is one answer from Qwen 3.5 4B, a small model that runs on a laptop. The 20 chips were not used to set up the exam. The likely range for 16% is 4% to 30%, and none of the hard chips was solved. 13 of the 39 designs that passed the example test failed the hidden one.</p>
      <Run file="chip-exam" size="0.9 MB" needs={<>You need <a href="https://www.python.org/downloads/" target="_blank" rel="noopener">Python</a> 3.11 or newer.</>} note="All results open at once. To test your own design you also need Docker, which downloads about 500 MB the first time." />
      <p className="hint">Built with Verilog, Verilator, Yosys, ABC, Docker and llama.cpp. I tested five small Qwen models.</p>
    </div>
  );
}
