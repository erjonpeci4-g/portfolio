'use client';
import { useState } from 'react';
import { Again, Figure, Run, usePlay } from './Demo';

// Three of the app's example questions on its made-up coffee shop, with the real query and answer.
// A number in a question's part is the line of the query that those words became.
type Question = { parts: [string, number?][]; query: string[]; rows?: [string, number][]; total?: string; no?: string };
const questions: Question[] = [
  {
    parts: [['Top 5', 4], [' '], ['products', 3], [' by '], ['sales', 0], [' '], ['this month', 2], ['?']],
    query: ['SELECT product_detail, SUM(transaction_qty * unit_price)', 'FROM coffee_shop_sales', 'WHERE transaction_date >= DATE(\'2023-06-30\', \'start of month\')', 'GROUP BY product_detail', 'ORDER BY 2 DESC LIMIT 5'],
    rows: [['Sustainably Grown Organic Lg', 5030], ['Dark chocolate Lg', 4982], ['Latte Rg', 4620], ['Morning Sunrise Chai Lg', 4276], ['Cappuccino Lg', 4208]],
  },
  {
    parts: [['How much money', 0], [' did we make '], ['in May', 2], ['?']],
    query: ['SELECT SUM(transaction_qty * unit_price)', 'FROM coffee_shop_sales', 'WHERE STRFTIME(\'%Y-%m\', transaction_date) = \'2023-05\''],
    total: '156,728',
  },
  { parts: [['How much profit did we make in May?']], query: [], no: 'The data doesn’t record what products cost to buy.' },
];
// One step for each part that becomes a line, one for the answer.
const TIMES = questions.map((q) => [...q.parts.filter((p) => p[1] !== undefined).map((_, i) => (i ? 1300 : 1000)), 1300]);

function Answer({ q }: { q: number }) {
  const { ref, at, done, again } = usePlay(TIMES[q]);
  const { parts, query, rows, total, no } = questions[q];
  const linked = parts.filter((p) => p[1] !== undefined);
  const now = done ? undefined : linked[at - 1]?.[1];
  const written = linked.slice(0, at).map((p) => p[1]);
  return (
    <div ref={ref}>
      <div className="counter">
        <p className="asked">{parts.map(([text, line], i) => line === undefined ? text : <span key={i} className={line === now ? 'now' : written.includes(line) ? 'used' : ''}>{text}</span>)}</p>
        <div className="sums">
          {query.length > 0 && <pre tabIndex={0} aria-label="The query">{query.map((l, i) => <code key={l} className={i === now ? 'now' : done || written.includes(i) ? 'used' : ''}>{l}</code>)}</pre>}
          <div className="result">
            {done && rows?.map(([name, n], i) => <p key={name} style={{ '--i': i } as React.CSSProperties}><span>{name}</span><b>{n.toLocaleString('en-US')}</b><i style={{ width: `${n / rows[0][1] * 100}%` }} /></p>)}
            {done && total && <strong>{total}</strong>}
            {done && no && <><strong className="no">Your data can’t answer that.</strong><p>{no}</p></>}
          </div>
        </div>
      </div>
      <Again done={done} again={again} />
    </div>
  );
}

function Demo() {
  const [q, setQ] = useState(0);
  return (
    <div className="stall">
      <div className="awning" aria-hidden="true" />
      <div className="tabs" role="group" aria-label="Example questions">
        {['Best sellers', 'Money in May', 'Profit in May'].map((name, i) => <button key={name} type="button" aria-pressed={i === q} onClick={() => setQ(i)}>{name}</button>)}
      </div>
      <Answer key={q} q={q} />
    </div>
  );
}

export default function Shop() {
  return (
    <div className="graph">
      <Demo />
      <dl className="figures">
        <Figure value={56} text="of new questions answered right, up from 17% before I trained it" />
        <Figure value={67} text="on kinds it was never shown an answer to, only told if it was right. It was 36% before that step" />
        <Figure value={75} text="of its answers are right when it is sure. When it says “not sure”, only 21% are" />
      </dl>
      <p className="hint">The first two were measured on 980 and 245 questions, the last on 404. It is still wrong often, so it always shows the query and the rows to check. It also got worse at saying no: it now refuses 82% of questions the data can’t answer, down from 91%. The three above are ones it gets right, about a made-up coffee shop.</p>
      <Run file="ask-your-shop" size="29 MB" needs={<>You need <a href="https://www.python.org/downloads/" target="_blank" rel="noopener">Python</a> 3.11 or newer, and ideally an NVIDIA graphics card with 6 GB of memory.</>} note="The first start downloads about 7 GB, so keep 15 GB free. After that, your sales data never leaves your laptop. It also opens your own CSV or Excel files." />
      <p className="hint">Built with Qwen3 1.7B and PyTorch. I trained it in two steps, first on right answers, then with reinforcement learning (GRPO), where it learns from its own tries. I wrote the training code for both myself.</p>
    </div>
  );
}
