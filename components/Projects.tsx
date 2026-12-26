'use client';
import { useEffect, useRef, useState } from 'react';
import Border from './Border';
import Buyers from './Buyers';
import Contracts from './Contracts';
import { still } from './Demo';
import Desk from './Desk';
import { Credit, Retail, Scenes } from './Graphs';
import { BarrierIcon, CallIcon, ChimneyIcon, ContainerIcon, ContractIcon, MarksIcon, ReceiptIcon, ShopIcon, SubtitleIcon, TagIcon, TicketIcon } from './Icons';
import Imports from './Imports';
import Preview from './Preview';
import Prices from './Prices';
import Shop from './Shop';
import Smog from './Smog';
import Subtitles from './Subtitles';
import Tenders from './Tenders';
import Tickets from './Tickets';
import Till from './Till';

const Dissertation = () => (
  <div className="graph">
    <video controls preload="none" playsInline poster="/dissertation.jpg" src="/dissertation.mp4" width={1920} height={1080} aria-label="Video of me presenting my dissertation" />
    <div className="pdf">
      <Preview label={<><svg viewBox="0 0 40 48" aria-hidden="true"><path fill="#d92d20" d="M4 0h22l14 14v30a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4z" /><path fill="#f7a8a1" d="M26 0l14 14H30a4 4 0 0 1-4-4z" /><text x="20" y="36" fill="#fff" fontSize="14" fontWeight="700" textAnchor="middle">PDF</text></svg><span><b>Read my dissertation</b> 80 pages</span></>} title="MSc dissertation" file="/Erjon-Peci-Dissertation.pdf" pages={80} folder="dissertation" size={[1200, 1697]} />
    </div>
  </div>
);

const Krio = () => (
  <div className="graph">
    <div className="site">
      <Preview label={<><img src="/logos/krio.svg" alt="Krio" width={260} height={112} />See the website</>} title="krio.studio" file="https://www.krio.studio/" />
    </div>
  </div>
);

// Each project sits under its type. A new type gets its own heading. One with an icon says what it does in its row.
const projects: { type: string; icon?: React.ReactNode; name: string; kind: string; about?: string; how?: string; Graph: () => React.ReactNode }[] = [
  { type: 'AI engineering', icon: <img src="/logos/kosovo.svg" alt="" width={658} height={729} />, name: 'Kosovo Tenders', kind: 'An AI assistant that finds public tenders for your company and answers questions about them.', Graph: Tenders },
  { type: 'AI engineering', icon: <TicketIcon />, name: 'Meeting to tickets', kind: 'An AI agent that turns a meeting into tickets. A person approves each one.', Graph: Tickets },
  { type: 'AI engineering', icon: <ContractIcon />, name: 'Contract Reader', kind: 'An AI model that finds the risky clauses in a contract. Everything stays on your laptop.', Graph: Contracts },
  { type: 'AI engineering', icon: <CallIcon />, name: 'Front Desk', kind: 'An AI receptionist that answers calls and books appointments. You can interrupt it.', Graph: Desk },
  { type: 'AI engineering', icon: <ReceiptIcon />, name: 'Support Desk', kind: 'An AI that answers a shop’s customers with as little computing as each question needs.', Graph: Till },
  { type: 'AI engineering', icon: <ShopIcon />, name: 'Ask Your Shop', kind: 'An AI model that answers plain questions about a shop’s sales by writing the database query.', Graph: Shop },
  { type: 'AI engineering', icon: <SubtitleIcon />, name: 'Albanian Subtitles', kind: 'A speech model I trained to write subtitles for Albanian videos.', Graph: Subtitles },
  { type: 'Data engineering', icon: <ChimneyIcon />, name: 'Coal and Smog', kind: 'Is Kosovo’s smog from the power plants or from heating? Ten years of official data, put together.', Graph: Smog },
  { type: 'Data engineering', icon: <BarrierIcon />, name: 'Border Wait', kind: 'How long you wait at each border crossing of Kosovo, now and at the time you travel.', Graph: Border },
  { type: 'Data engineering', icon: <ContainerIcon />, name: 'Import Gap', kind: 'What Kosovo keeps buying from abroad, and what it could make itself.', Graph: Imports },
  { type: 'Data engineering', icon: <MarksIcon />, name: 'EU Buyers', kind: 'Which public buyers in Europe really give contracts to companies from other countries.', Graph: Buyers },
  { type: 'Data engineering', icon: <TagIcon />, name: 'Same Product', kind: 'What the same pack costs in the supermarkets of four countries, in euros and in minutes of work.', Graph: Prices },
  { type: 'Deep learning', name: 'Scene classifier', kind: 'Show it a photo', about: 'I trained a model to tell where a photo was taken, in a team of three. Glaciers and mountains were the hard part.', how: 'I used 14,000 photos from the Intel image dataset and retrained EfficientNet-B2, a network that had already learned from over a million photos. The code is a Python notebook using PyTorch.', Graph: Scenes },
  { type: 'Deep learning', name: 'Credit default model', kind: 'Will they pay?', about: 'I built a model that predicts who will miss a card payment, in a team of three. The final network is 50 times smaller than the first.', how: 'The data covers 30,000 card customers in Taiwan, from the UCI repository. The model is a small residual neural network, written in Python with PyTorch.', Graph: Credit },
  { type: 'Big data', name: 'Retail recommender', kind: 'Fill a basket', about: 'I went through a million rows of shop sales to find out what people buy together.', how: 'The data is Online Retail II from UCI, real orders from a UK online shop. I used the FP-Growth algorithm and wrote the code in Python with PySpark.', Graph: Retail },
  { type: 'MSc dissertation', name: 'Home energy patterns', kind: 'Watch me explain it', about: 'I grouped 5,526 London homes by the time of day they use electricity.', how: 'The data is the public London Smart Meters dataset. I compared four algorithms and went with K-means. The code is in Python, with one script for each step.', Graph: Dissertation },
  { type: 'Websites', name: 'Krio', kind: 'Visit the site', about: 'I made the website for Krio, my freelance studio.', how: 'I wrote it in TypeScript with Next.js and Tailwind. It runs on Vercel.', Graph: Krio },
];
const types = [...new Set(projects.map((p) => p.type))];

const slug = (name: string) => name.toLowerCase().replaceAll(' ', '-');

// Slides the page until the project's row sits near the top, while the open one above it may still be closing. Scrolling yourself stops it.
function glide(row: HTMLElement) {
  if (still()) { requestAnimationFrame(() => row.scrollIntoView()); return () => {}; }
  const from = row.getBoundingClientRect().top, start = performance.now();
  let frame = 0;
  const stop = () => { cancelAnimationFrame(frame); for (const e of ['wheel', 'touchstart', 'keydown']) removeEventListener(e, stop); };
  const tick = (now: number) => {
    const t = Math.min(1, Math.max(0, now - start) / 650);
    scrollBy({ top: row.getBoundingClientRect().top - from * (1 - t) ** 3, behavior: 'instant' });
    if (t < 1) frame = requestAnimationFrame(tick); else stop();
  };
  frame = requestAnimationFrame(tick);
  for (const e of ['wheel', 'touchstart', 'keydown']) addEventListener(e, stop, { passive: true });
  return stop;
}

export default function Projects() {
  const [open, setOpen] = useState(-1);
  const stop = useRef(() => {});
  const go = (i: number, move: boolean) => {
    document.querySelector('video')?.pause();
    stop.current();
    const name = slug(projects[i].name), next = open === i ? -1 : i;
    setOpen(next);
    history.replaceState(null, '', next < 0 ? location.pathname : `#${name}`);
    if (move) stop.current = glide(document.getElementById(name)!);
  };
  // A link such as /projects#kosovo-tenders opens that project.
  useEffect(() => {
    const show = () => {
      const i = projects.findIndex((p) => `#${slug(p.name)}` === location.hash);
      if (i < 0) return;
      setOpen(i);
      document.getElementById(slug(projects[i].name))?.scrollIntoView();
    };
    show();
    addEventListener('hashchange', show);
    return () => removeEventListener('hashchange', show);
  }, []);
  return (
    <>
      {types.map((type) => (
        <div key={type} className="type">
          <h2>{type}</h2>
          {projects.map(({ name, kind, about, how, icon, Graph, ...p }, i) => p.type === type && (
            <section key={name} id={slug(name)} className={`item${icon ? ' lead' : ''}${open === i ? ' open' : ''}`}>
              <h3>
                <button type="button" aria-expanded={open === i} aria-controls={`p${i}`} onClick={() => go(i, open !== i)}>
                  {icon}<b>{name}</b><span>{kind}</span>
                  <svg className="sign" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7" /></svg>
                </button>
              </h3>
              <div className="roll" id={`p${i}`}><div>{about && <p className="about">{about}</p>}{how && <p className="how">{how}</p>}<Graph /><button type="button" className="close" onClick={() => { go(i, true); document.querySelector<HTMLElement>(`#${slug(name)} button`)?.focus({ preventScroll: true }); }}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 15l7-7 7 7" /></svg>Close</button></div></div>
            </section>
          ))}
        </div>
      ))}
    </>
  );
}
