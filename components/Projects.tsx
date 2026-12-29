'use client';
import { useEffect, useState, ViewTransition } from 'react';
import { flushSync } from 'react-dom';
import { useRouter } from 'next/navigation';
import Battery from './Battery';
import Border from './Border';
import Buyers from './Buyers';
import Chips from './Chips';
import Circuits from './Circuits';
import Contracts from './Contracts';
import { still } from './Demo';
import Desk from './Desk';
import { Credit, Retail, Scenes } from './Graphs';
import Imports from './Imports';
import Metals from './Metals';
import Parts from './Parts';
import Preview from './Preview';
import Prices from './Prices';
import Shop from './Shop';
import Smog from './Smog';
import Subtitles from './Subtitles';
import Tenders from './Tenders';
import Tickets from './Tickets';
import Till from './Till';
import Wind from './Wind';
import { projects, slug, trip } from '@/lib/projects';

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

const graphs: Record<string, () => React.ReactNode> = {
  'Kosovo Tenders': Tenders,
  'Meeting to tickets': Tickets,
  'Front Desk': Desk,
  'Contract Reader': Contracts,
  'Ask Your Shop': Shop,
  'Albanian Subtitles': Subtitles,
  'Support Desk': Till,
  'Fast Physics': Wind,
  'Battery Life': Battery,
  'Material Finder': Metals,
  'Circuit Builder': Circuits,
  'Part Maker': Parts,
  'Chip Exam': Chips,
  'Coal and Smog': Smog,
  'Border Wait': Border,
  'Import Gap': Imports,
  'EU Buyers': Buyers,
  'Same Product': Prices,
  'Scene classifier': Scenes,
  'Credit default model': Credit,
  'Retail recommender': Retail,
  'Home energy patterns': Dissertation,
  'Krio': Krio,
};
const types = [...new Set(projects.map((p) => p.type))];

export default function Projects() {
  // `cut` closes a project at once. It is only off when a project is closed from its own row, which rolls shut.
  const [{ open, cut }, setOpen] = useState(() => ({ open: projects.findIndex((p) => p.name === trip.name), cut: true }));
  const [fromTree] = useState(trip.y !== undefined);
  const router = useRouter();
  // The icon of the open project flies back to its place on the tree.
  useEffect(() => { trip.name = projects[open]?.name; }, [open]);
  const go = (i: number, end = false) => {
    document.querySelector('video')?.pause();
    const name = slug(projects[i].name), row = document.getElementById(name)!, next = open === i ? -1 : i;
    const before = row.getBoundingClientRect();
    flushSync(() => setOpen({ open: next, cut: next >= 0 || end }));
    history.replaceState(null, '', next < 0 ? location.pathname : `#${name}`);
    if (next < 0 && !end) return;
    // The page is corrected once, so nothing on screen jumps. Then the browser does the slide itself: moving it on every frame shakes on iPhones.
    const now = row.getBoundingClientRect();
    if (end) scrollBy({ top: Math.min(now.bottom - Math.min(before.bottom, innerHeight - 24), now.top - 24), behavior: 'instant' });
    else {
      scrollBy({ top: now.top - before.top, behavior: 'instant' });
      scrollBy({ top: row.getBoundingClientRect().top - 8, behavior: still() ? 'instant' : 'smooth' });
    }
  };
  // A link such as /projects#kosovo-tenders opens that project.
  useEffect(() => {
    const show = () => {
      const i = projects.findIndex((p) => `#${slug(p.name)}` === location.hash);
      if (i < 0) return;
      setOpen({ open: i, cut: true });
      requestAnimationFrame(() => document.getElementById(slug(projects[i].name))?.scrollIntoView());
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
          {projects.map(({ name, skills, kind, about, how, icon, ...p }, i) => {
            const Graph = graphs[name];
            return p.type === type && (
            <section key={name} id={slug(name)} className={`item lead${open === i ? ' open' : ''}${cut ? ' cut' : ''}`}>
              <h3>
                <button type="button" aria-expanded={open === i} aria-controls={`p${i}`} onClick={() => go(i)}>
                  <ViewTransition name={open === i ? `p-${slug(name)}` : undefined} share="project" default="none">{icon}</ViewTransition><b>{name}</b><span>{kind}</span>
                  <svg className="sign" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7" /></svg>
                </button>
              </h3>
              <div className="roll" id={`p${i}`}><div><p className="skills"><b>Skills</b> {skills}</p>{about && <p className="about">{about}</p>}{how && <p className="how">{how}</p>}<Graph /><button type="button" className="close" onClick={() => { document.querySelector<HTMLElement>(`#${slug(name)} button`)?.focus({ preventScroll: true }); go(i, true); }}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 15l7-7 7 7" /></svg>Close</button></div></div>
            </section>
            );
          })}
        </div>
      ))}
      {fromTree && (
        <a className="totree" href="/#tree" onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); trip.back = true; router.push('/', { scroll: false }); }}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21v-8M12 13c0-5-7-3-7-9M12 13c0-5 7-3 7-9M12 13V4" /></svg>Back to the tree
        </a>
      )}
    </>
  );
}
