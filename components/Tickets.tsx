'use client';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Again, Figure, Run, still, usePlay } from './Demo';

// Six of the twelve lines of test meeting M11, with what the agent did (eval/results.jsonl in the meeting-to-tickets repo). Only the names are changed.
const lines: [string, string, string?][] = [
  ['Ben', 'Let’s add doctor ratings so patients can leave stars.', 'Add doctor ratings'],
  ['Emma', 'The new calendar colours look really good.'],
  ['Ben', 'Half of the doctors’ pictures show up sideways.', 'Fix sideways doctor pictures'],
  ['Anna', 'We signed two more clinics this month.'],
  ['Jack', 'The insurance fund opened an API, we should connect to it.', 'Connect to Insurance Fund API'],
  ['Ben', 'The new login page went out on Tuesday and works fine.'],
];
// A pause, then how long each line gets. A line with a task waits for its ticket to land.
const TIMES = [500, 2900, 900, 2900, 900, 2300];

// A paper ticket with a stub. With `line` it is cut out of that sentence and flies to its place on the board, and `no` tears it once it is there.
function Ticket({ id, title, line, no = false, look = '' }: { id: string; title: string; line?: number; no?: boolean; look?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [torn, tear] = useState(false);
  useEffect(() => {
    if (!no) return;
    const wait = setTimeout(() => tear(true), still() ? 0 : 1950);
    return () => clearTimeout(wait);
  }, [no]);
  useLayoutEffect(() => {
    const el = ref.current;
    const from = line === undefined ? null : el?.closest('.talk')?.querySelector(`[data-line="${line}"]`);
    if (!el || !from || still()) return;
    const a = from.getBoundingClientRect(), b = el.getBoundingClientRect();
    const x = a.left - b.left, y = a.top + a.height / 2 - b.top - b.height / 2;
    const flight = el.animate([
      { transform: `translate(${x}px,${y}px) scale(.94)`, opacity: 0 },
      { transform: `translate(${x}px,${y}px)`, opacity: 1, offset: 0.2 },
      { transform: `translate(${x}px,${y - 10}px) rotate(-2deg)`, opacity: 1, offset: 0.42, easing: 'cubic-bezier(.6,0,.2,1)' },
      { transform: 'none', opacity: 1 },
    ], { duration: 1400, delay: 350, fill: 'backwards' });
    return () => flight.cancel();
  }, [line]);
  return <div className={`ticket ${torn ? 'torn' : look}`} ref={ref}><span>{torn ? 'No' : id}</span><b>{title}</b></div>;
}

function Demo() {
  const { ref, at, done, again } = usePlay(TIMES);
  const [choice, choose] = useState('');
  return (
    <>
      <div className="talk" ref={ref}>
        <div className="said">
          {lines.map(([who, said, task], i) => (
            <p key={said} className={at > i ? (task ? 'cut' : 'heard') : ''}><b>{who}</b><span data-line={i}>{said}</span></p>
          ))}
        </div>
        <div className="board">
          <div>
            <p>Turned down before</p>
            <div className="slot"><Ticket id="No" title="Track doctor ratings" look="torn" />{at > 0 && <Ticket id="New" title={lines[0][2]!} line={0} no />}</div>
            <p className={at > 0 ? 'why on' : 'why'}>Doctors refuse, and reviews can be abused.</p>
          </div>
          <div>
            <p>Already on the list</p>
            <div className="slot"><Ticket id="T-112" title="Doctor profile photos appear rotated" look="kept" />{at > 2 && <Ticket id="New" title={lines[2][2]!} line={2} look="tuck" />}</div>
            <p className={at > 2 ? 'why on' : 'why'}>The same task, so no second ticket.</p>
          </div>
          <div>
            <p>New, waiting for your yes</p>
            <div className="slot empty">{at > 4 && <Ticket id={choice === 'yes' ? 'T-208' : choice ? 'No' : 'New'} title={lines[4][2]!} line={4} look={choice === 'yes' ? 'stamp' : choice ? 'torn' : ''} />}</div>
            <div className={at > 4 ? 'why on' : 'why'} aria-live="polite">
              {choice ? <><span>{choice === 'yes' ? 'Ticket created.' : 'Not created. The agent remembers.'}</span><button type="button" onClick={() => choose('')}>Undo</button></>
                : <><button type="button" className="yes" onClick={() => choose('yes')}>Approve</button><button type="button" onClick={() => choose('no')}>Reject</button></>}
            </div>
          </div>
        </div>
      </div>
      <Again done={done} again={() => { choose(''); again(); }} />
    </>
  );
}

export default function Tickets() {
  return (
    <div className="graph">
      <Demo />
      <dl className="figures">
        <Figure value={88} text="of the tasks in a meeting found" />
        <Figure value={92} text="of tasks already on the list recognised" />
        <Figure value={0} unit="" text="tickets created without a person’s yes" />
      </dl>
      <p className="hint">Measured on 30 test meetings it had never seen. I wrote them myself, so real calls will be harder.</p>
      <Run file="meeting-to-tickets" size="65 KB" note="For Windows. The first start downloads 4.6 GB of AI models." />
      <p className="hint">Built with Python, LangGraph and Gemma 3 4B. The ticket tools run on my own MCP server.</p>
    </div>
  );
}
