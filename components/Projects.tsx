'use client';
import { useEffect, useState } from 'react';
import Contracts from './Contracts';
import Desk from './Desk';
import { Credit, Retail, Scenes } from './Graphs';
import Preview from './Preview';
import Shop from './Shop';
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
  { type: 'AI engineering', icon: <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M5 7h38v27H22l-10 8v-8H5z" /><path d="M14 20l6 6 13-12" /></svg>, name: 'Meeting to tickets', kind: 'An AI agent that turns a meeting into tickets. A person approves each one.', Graph: Tickets },
  { type: 'AI engineering', icon: <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M7 4h26v40H7z" /><path d="M13 14h12M13 24h12M13 34h12" /><path fill="#ffcf33" stroke="none" d="M28 9h18l-4 5 4 5H28z" /><path fill="#d93f3f" stroke="none" d="M28 27h18l-4 5 4 5H28z" /></svg>, name: 'Contract Reader', kind: 'An AI model that finds the risky clauses in a contract. Everything stays on your laptop.', Graph: Contracts },
  { type: 'AI engineering', icon: <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M15 6l6 11-5 4c2 5 6 9 11 11l4-5 11 6c0 6-4 10-9 9C19 40 8 29 6 15c-1-5 3-9 9-9z" /><path d="M29 6c7 1 12 6 13 13M29 13c3 1 5 3 6 6" /></svg>, name: 'Front Desk', kind: 'An AI receptionist that answers calls and books appointments. You can interrupt it.', Graph: Desk },
  { type: 'AI engineering', icon: <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M9 4h30v40l-5-4-5 4-5-4-5 4-5-4-5 4z" /><path d="M16 14h16M16 22h16M16 30h8" /></svg>, name: 'Support Desk', kind: 'An AI that answers a shop’s customers with as little computing as each question needs.', Graph: Till },
  { type: 'AI engineering', icon: <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M7 5h34l3 12a5 5 0 0 1-10 0 5 5 0 0 1-10 0 5 5 0 0 1-10 0 5 5 0 0 1-10 0z" /><path d="M8 23v20h32V23M27 43V30h8v13" /></svg>, name: 'Ask Your Shop', kind: 'An AI model that answers plain questions about a shop’s sales by writing the database query.', Graph: Shop },
  { type: 'AI engineering', icon: <svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="9" width="40" height="30" rx="4" /><path d="M11 25h12M28 25h9M11 32h6M22 32h15" /></svg>, name: 'Albanian Subtitles', kind: 'A speech model I trained to write subtitles for Albanian videos.', Graph: Subtitles },
  { type: 'Deep learning', name: 'Scene classifier', kind: 'Show it a photo', about: 'I trained a model to tell where a photo was taken, in a team of three. Glaciers and mountains were the hard part.', how: 'I used 14,000 photos from the Intel image dataset and retrained EfficientNet-B2, a network that had already learned from over a million photos. The code is a Python notebook using PyTorch.', Graph: Scenes },
  { type: 'Deep learning', name: 'Credit default model', kind: 'Will they pay?', about: 'I built a model that predicts who will miss a card payment, in a team of three. The final network is 50 times smaller than the first.', how: 'The data covers 30,000 card customers in Taiwan, from the UCI repository. The model is a small residual neural network, written in Python with PyTorch.', Graph: Credit },
  { type: 'Big data', name: 'Retail recommender', kind: 'Fill a basket', about: 'I went through a million rows of shop sales to find out what people buy together.', how: 'The data is Online Retail II from UCI, real orders from a UK online shop. I used the FP-Growth algorithm and wrote the code in Python with PySpark.', Graph: Retail },
  { type: 'MSc dissertation', name: 'Home energy patterns', kind: 'Watch me explain it', about: 'I grouped 5,526 London homes by the time of day they use electricity.', how: 'The data is the public London Smart Meters dataset. I compared four algorithms and went with K-means. The code is in Python, with one script for each step.', Graph: Dissertation },
  { type: 'Websites', name: 'Krio', kind: 'Visit the site', about: 'I made the website for Krio, my freelance studio.', how: 'I wrote it in TypeScript with Next.js and Tailwind. It runs on Vercel.', Graph: Krio },
];
const types = [...new Set(projects.map((p) => p.type))];

const slug = (name: string) => name.toLowerCase().replaceAll(' ', '-');

export default function Projects() {
  const [open, setOpen] = useState(-1);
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
                <button type="button" aria-expanded={open === i} aria-controls={`p${i}`} onClick={() => { document.querySelector('video')?.pause(); setOpen(open === i ? -1 : i); history.replaceState(null, '', open === i ? location.pathname : `#${slug(name)}`); }}>
                  {icon}<b>{name}</b><span>{kind}</span>
                  <svg className="sign" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7" /></svg>
                </button>
              </h3>
              <div className="roll" id={`p${i}`}><div>{about && <p className="about">{about}</p>}{how && <p className="how">{how}</p>}<Graph /></div></div>
            </section>
          ))}
        </div>
      ))}
    </>
  );
}
