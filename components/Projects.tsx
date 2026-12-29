'use client';
import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import Battery from './Battery';
import Border from './Border';
import Buyers from './Buyers';
import Chips from './Chips';
import Circuits from './Circuits';
import Contracts from './Contracts';
import { still } from './Demo';
import Desk from './Desk';
import { Credit, Retail, Scenes } from './Graphs';
import { BarrierIcon, BracketIcon, CallIcon, ChimneyIcon, ContainerIcon, ContractIcon, MarksIcon, PadIcon, PlatesIcon, PressIcon, ReceiptIcon, ShopIcon, SmokeIcon, SubtitleIcon, TagIcon, TicketIcon, WaferIcon } from './Icons';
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
const projects: { type: string; icon?: React.ReactNode; name: string; skills: string; kind: string; about?: string; how?: string; Graph: () => React.ReactNode }[] = [
  { type: 'AI engineering', icon: <img src="/logos/kosovo.svg" alt="" width={658} height={729} />, name: 'Kosovo Tenders', skills: 'RAG, hybrid search, reranking, embeddings, text classification, LLM evaluation, Langfuse', kind: 'An AI assistant that finds public tenders for your company and answers questions about them.', Graph: Tenders },
  { type: 'AI engineering', icon: <TicketIcon />, name: 'Meeting to tickets', skills: 'AI agents, LangGraph, MCP, RAG, embeddings, LLM evaluation', kind: 'An AI agent that turns a meeting into tickets. A person approves each one.', Graph: Tickets },
  { type: 'AI engineering', icon: <CallIcon />, name: 'Front Desk', skills: 'Voice AI, speech recognition, text to speech, tool calling, WebSockets, evaluation with simulated callers', kind: 'An AI receptionist that answers calls and books appointments. You can interrupt it.', Graph: Desk },
  { type: 'Machine learning engineering', icon: <ContractIcon />, name: 'Contract Reader', skills: 'LoRA fine-tuning, PyTorch, LLM inference, NLP, model evaluation', kind: 'An AI model that finds the risky clauses in a contract. Everything stays on your laptop.', Graph: Contracts },
  { type: 'Machine learning engineering', icon: <ShopIcon />, name: 'Ask Your Shop', skills: 'Text-to-SQL, LoRA fine-tuning, reinforcement learning (GRPO), reward design, PyTorch, model evaluation', kind: 'An AI model that answers plain questions about a shop’s sales by writing the database query.', Graph: Shop },
  { type: 'Machine learning engineering', icon: <SubtitleIcon />, name: 'Albanian Subtitles', skills: 'Speech recognition, LoRA fine-tuning, PyTorch, training data cleaning, 8-bit quantization, model evaluation', kind: 'A speech model I trained to write subtitles for Albanian videos.', Graph: Subtitles },
  { type: 'Machine learning engineering', icon: <ReceiptIcon />, name: 'Support Desk', skills: 'LLM routing, scikit-learn, guardrails, Docker, Kubernetes, autoscaling, canary releases, Prometheus, Grafana', kind: 'An AI that answers a shop’s customers with as little computing as each question needs.', Graph: Till },
  { type: 'Machine learning engineering', icon: <SmokeIcon />, name: 'Fast Physics', skills: 'Neural networks, JAX, uncertainty estimation, simulation (OpenFOAM, SU2, FEniCSx, Elmer), model evaluation', kind: 'A neural network that estimates how air and heat move around a part, and says when not to trust it.', Graph: Wind },
  { type: 'Machine learning engineering', icon: <PlatesIcon />, name: 'Battery Life', skills: 'LightGBM, scikit-learn, PyBaMM, forecasting with ranges, data leakage checks', kind: 'How long a battery lasts when you charge it your way, with an honest range.', Graph: Battery },
  { type: 'Machine learning engineering', icon: <PressIcon />, name: 'Material Finder', skills: 'Graph neural networks, PyTorch, pymatgen, ASE, LAMMPS, Quantum ESPRESSO, model evaluation', kind: 'A neural network that picks the metal mixes that are hardest to squeeze, checked with quantum physics.', Graph: Metals },
  { type: 'Machine learning engineering', icon: <PadIcon />, name: 'Circuit Builder', skills: 'LLM code generation, search and optimization, ngspice, Xyce, KiCad, model evaluation', kind: 'Say what a small circuit should do. An AI draws it, a search fixes it, and it becomes a board.', Graph: Circuits },
  { type: 'Machine learning engineering', icon: <BracketIcon />, name: 'Part Maker', skills: 'LLM code generation, feedback loops, CadQuery, OpenSCAD, Gmsh, CalculiX, Docker', kind: 'An AI model that designs a simple 3D part, while a simulation checks if it holds the load.', Graph: Parts },
  { type: 'Machine learning engineering', icon: <WaferIcon />, name: 'Chip Exam', skills: 'LLM benchmarking, Verilog, Verilator, Yosys, formal checks, Docker sandboxing', kind: 'An exam that finds out if small AI models can design a chip that really works.', Graph: Chips },
  { type: 'Data engineering', icon: <ChimneyIcon />, name: 'Coal and Smog', skills: 'Prefect, Polars, Delta Lake, data quality tests, scikit-learn, causal analysis', kind: 'Is Kosovo’s smog from the power plants or from heating? Ten years of official data, put together.', Graph: Smog },
  { type: 'Data engineering', icon: <BarrierIcon />, name: 'Border Wait', skills: 'SQL, DuckDB, web data collection, GitHub Actions, data quality tests, forecasting', kind: 'How long you wait at each border crossing of Kosovo, now and at the time you travel.', Graph: Border },
  { type: 'Data engineering', icon: <ContainerIcon />, name: 'Import Gap', skills: 'Airflow, Postgres, dbt, Docker, data contracts, data quality tests, GitHub Actions', kind: 'What Kosovo keeps buying from abroad, and what it could make itself.', Graph: Imports },
  { type: 'Data engineering', icon: <MarksIcon />, name: 'EU Buyers', skills: 'Dagster, dbt, DuckDB, Parquet, record matching, data quality tests, backtesting', kind: 'Which public buyers in Europe really give contracts to companies from other countries.', Graph: Buyers },
  { type: 'Data engineering', icon: <TagIcon />, name: 'Same Product', skills: 'Apache Iceberg, DuckDB, embeddings, LightGBM, product matching, data quality tests', kind: 'What the same pack costs in the supermarkets of four countries, in euros and in minutes of work.', Graph: Prices },
  { type: 'Deep learning', name: 'Scene classifier', skills: 'Computer vision, transfer learning, EfficientNet, PyTorch', kind: 'Show it a photo', about: 'I trained a model to tell where a photo was taken, in a team of three. Glaciers and mountains were the hard part.', how: 'I used 14,000 photos from the Intel image dataset and retrained EfficientNet-B2, a network that had already learned from over a million photos. The code is a Python notebook using PyTorch.', Graph: Scenes },
  { type: 'Deep learning', name: 'Credit default model', skills: 'Neural networks, classification, PyTorch', kind: 'Will they pay?', about: 'I built a model that predicts who will miss a card payment, in a team of three. The final network is 50 times smaller than the first.', how: 'The data covers 30,000 card customers in Taiwan, from the UCI repository. The model is a small residual neural network, written in Python with PyTorch.', Graph: Credit },
  { type: 'Big data', name: 'Retail recommender', skills: 'PySpark, FP-Growth, recommendations, data mining', kind: 'Fill a basket', about: 'I went through a million rows of shop sales to find out what people buy together.', how: 'The data is Online Retail II from UCI, real orders from a UK online shop. I used the FP-Growth algorithm and wrote the code in Python with PySpark.', Graph: Retail },
  { type: 'MSc dissertation', name: 'Home energy patterns', skills: 'Clustering, K-means, time series, Python', kind: 'Watch me explain it', about: 'I grouped 5,526 London homes by the time of day they use electricity.', how: 'The data is the public London Smart Meters dataset. I compared four algorithms and went with K-means. The code is in Python, with one script for each step.', Graph: Dissertation },
  { type: 'Websites', name: 'Krio', skills: 'TypeScript, Next.js, Tailwind, Vercel', kind: 'Visit the site', about: 'I made the website for Krio, my freelance studio.', how: 'I wrote it in TypeScript with Next.js and Tailwind. It runs on Vercel.', Graph: Krio },
];
const types = [...new Set(projects.map((p) => p.type))];

const slug = (name: string) => name.toLowerCase().replaceAll(' ', '-');

export default function Projects() {
  // `cut` closes a project at once. It is only off when a project is closed from its own row, which rolls shut.
  const [{ open, cut }, setOpen] = useState({ open: -1, cut: true });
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
          {projects.map(({ name, skills, kind, about, how, icon, Graph, ...p }, i) => p.type === type && (
            <section key={name} id={slug(name)} className={`item${icon ? ' lead' : ''}${open === i ? ' open' : ''}${cut ? ' cut' : ''}`}>
              <h3>
                <button type="button" aria-expanded={open === i} aria-controls={`p${i}`} onClick={() => go(i)}>
                  {icon}<b>{name}</b><span>{kind}</span>
                  <svg className="sign" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7" /></svg>
                </button>
              </h3>
              <div className="roll" id={`p${i}`}><div><p className="skills"><b>Skills</b> {skills}</p>{about && <p className="about">{about}</p>}{how && <p className="how">{how}</p>}<Graph /><button type="button" className="close" onClick={() => { document.querySelector<HTMLElement>(`#${slug(name)} button`)?.focus({ preventScroll: true }); go(i, true); }}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 15l7-7 7 7" /></svg>Close</button></div></div>
            </section>
          ))}
        </div>
      ))}
    </>
  );
}
