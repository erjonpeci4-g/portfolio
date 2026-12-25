'use client';
import { useState } from 'react';
import { Again, Figure, Run, usePlay } from './Demo';

// What the app returned for one of its example contracts, a public filing from 2003 (CUAD, CC BY 4.0): the clause, its page, the sentence and where its lines sit on that page.
// `y` is where the flag sticks out, close to its sentence but clear of the next flag. All are in shares of the page.
type Clause = { name: string; look: string; page: number; y: number; text: string; lines: [number, number, number][] };
const renewal: Pick<Clause, 'page' | 'text' | 'lines'> = {
  page: 1, text: 'This Agreement will automatically renew for successive one year terms […], unless either Charterer or Owner elects not to renew this Agreement by providing the other party with written notice of such election 30 days prior to the expiration […]',
  lines: [[0.4867, 0.237, 0.3969], [0.3595, 0.249, 0.5512], [0.3594, 0.261, 0.5543], [0.3594, 0.273, 0.549], [0.3589, 0.285, 0.2781]],
};
const clauses: Clause[] = [
  { name: 'End date', look: 'time', page: 1, y: 0.18, text: 'The initial term of this Agreement shall be for 3 years (the “Initial Term”) commencing on the date first set forth above […]', lines: [[0.3593, 0.213, 0.5477], [0.3594, 0.225, 0.5083], [0.3594, 0.237, 0.1224]] },
  { name: 'Automatic renewal', look: 'time', y: 0.245, ...renewal },
  { name: 'Notice to stop', look: 'time', y: 0.31, ...renewal },
  { name: 'Exclusivity', look: 'limits', page: 1, y: 0.46, text: 'During the Term, Charterer agrees that Owner will be the sole and exclusive provider of marine transportation services […]', lines: [[0.3591, 0.4649, 0.5288], [0.359, 0.4769, 0.5218], [0.3594, 0.4889, 0.5417]] },
  { name: 'Transfer', look: 'limits', page: 2, y: 0.395, text: 'Neither party shall assign this Agreement without the express written consent of the other party.', lines: [[0.3502, 0.4109, 0.5434]] },
  { name: 'Governing law', look: 'law', page: 2, y: 0.525, text: 'This Agreement shall be governed by and construed in accordance with the laws of the State of Texas.', lines: [[0.3508, 0.4949, 0.541], [0.3508, 0.507, 0.0347]] },
  { name: 'Liability cap', look: 'money', page: 4, y: 0.59, text: 'The foregoing indemnities shall expressly exclude any liability for consequential, punitive, special or similar damages, including, without limitation, lost profits.', lines: [[0.0845, 0.5279, 0.8232], [0.0845, 0.5399, 0.0633]] },
];
const PAGES = [1, 2, 3, 4, 5];
// The wait before each clause is found. A clause on a new page waits for the page to turn.
const TIMES = [1100, 1300, 1000, 1200, 1700, 1300, 2000];

function Demo() {
  const { ref, at, done, again } = usePlay(TIMES);
  const [pick, choose] = useState(-1);
  const now = pick < 0 ? at - 1 : pick;
  const clause = clauses[now], page = clause?.page ?? 1;
  return (
    <>
      <div className="binder" ref={ref}>
        <div className="folder">
          {PAGES.map((n) => (
            <div key={n} className={n < page ? 'leaf over' : 'leaf'} style={{ zIndex: 20 - n }} aria-hidden>
              <img src={`/contract/${n}.webp`} alt="" width={1000} height={1415} loading="lazy" />
              {n === page && clause && <div key={now}>{clause.lines.map(([x, y, w], i) => <i key={y} className={clause.look} style={{ left: `${x * 100}%`, top: `${y * 100 - 0.15}%`, width: `${w * 100}%`, '--i': i } as React.CSSProperties} />)}</div>}
            </div>
          ))}
          {clauses.map((c, i) => i < at && (
            <button key={c.name} type="button" className={`flag ${c.look}`} aria-pressed={i === now} aria-label={`${c.name}, page ${c.page}`} style={{ top: `${c.y * 141.5 / 0.94}%`, zIndex: c.page === page ? 30 : 1 }} onClick={() => choose(i)}><span>{c.name}</span></button>
          ))}
        </div>
        <div className="quote">
          {clause && <><p><b>{clause.name}</b><span>Page {clause.page}</span></p><p>{clause.text}</p></>}
        </div>
      </div>
      <Again done={done} again={() => { choose(-1); again(); }} />
    </>
  );
}

export default function Contracts() {
  return (
    <div className="graph">
      <Demo />
      <dl className="figures">
        <Figure value={88} text="of the clauses lawyers marked are found, up from 69% before I trained it" />
        <Figure value={88} text="of what it shows is right, also up from 69%" />
        <Figure value={1.8} digits={1} unit="×" text="as fast as Ollama, on an engine I wrote myself" />
      </dl>
      <p className="hint">Measured on 100 contracts it had never seen. Speed was timed on three others. The contract above is one where it got everything right.</p>
      <Run file="contract-reader" size="27 MB" needs={<>You need an NVIDIA graphics card with 6 GB of memory and <a href="https://www.python.org/downloads/" target="_blank" rel="noopener">Python</a> 3.11 or newer.</>} note="For Windows. The first start downloads about 7 GB, so keep 15 GB free. After that, your contracts never leave your laptop." />
      <p className="hint">Built with PyTorch and Qwen3 1.7B, which I trained on 341 contracts from CUAD, a public set marked by lawyers. It helps you read, it does not give legal advice.</p>
    </div>
  );
}
