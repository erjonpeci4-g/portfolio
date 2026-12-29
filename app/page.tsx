import { ViewTransition } from 'react';
import Link from 'next/link';
import CvSheet from '@/components/CvSheet';
import Preview from '@/components/Preview';
import Tree from '@/components/Tree';

type Item = { logo: string; title: string; place: string; link?: string; when: string; text?: string };

const jobs: Item[] = [
  { logo: 'borek.jpg', title: 'AI Engineer', place: 'Borek Solutions Group', link: 'https://boreksolutions.de/', when: 'May 2025 to now', text: 'I build AI products end to end: voice agents, RAG assistants, fine-tuned language and speech models, and the data pipelines behind them.' },
  { logo: 'krio.png', title: 'Founder', place: 'Krio', link: 'https://www.krio.studio/', when: 'Oct 2026 to now', text: 'A freelance studio for custom software and AI.' },
  { logo: 'spinp.jpg', title: 'Software Engineer', place: 'SPINP', link: 'https://spinp.tech/', when: 'Sep 2024 to Feb 2025' },
  { logo: 'devolli.jpg', title: 'Information Technology Analyst', place: 'Devolli Corporation', link: 'https://devolligroup.com/', when: 'Apr to Sep 2024' },
];
const schools: Item[] = [
  { logo: 'york.jpg', title: 'MSc, AI & Data Science', place: 'University of York', link: 'https://www.york.ac.uk/', when: 'Oct 2025 to Oct 2026' },
  { logo: 'ubt.jpg', title: 'Bachelor’s, Information Systems', place: 'UBT', link: 'https://www.ubt-uni.net/', when: 'Oct 2021 to Sep 2024' },
];

const List = ({ items }: { items: Item[] }) => (
  <ul>
    {items.map((i) => (
      <li key={i.place}>
        <img src={`/logos/${i.logo}`} alt="" width={48} height={48} />
        <div><h3>{i.title}</h3><p>{i.link ? <a href={i.link} target="_blank" rel="noopener">{i.place}</a> : i.place}</p>{i.text && <p className="more">{i.text}</p>}</div>
        <span>{i.when}</span>
      </li>
    ))}
  </ul>
);

export default function Page() {
  return (
    <main>
      <header>
        <ViewTransition name="photo" share="photo" default="none"><img src="/erjon.jpg" alt="Erjon Peci" width={120} height={120} /></ViewTransition>
        <h1>Erjon Peci</h1>
        <p className="role">AI Engineer, MSc in AI &amp; Data Science</p>
        <p>I build AI Agents, LLM products, and machine learning models.</p>
        <div className="links">
          <Link href="/projects">Projects</Link>
          <Preview label={<><svg viewBox="0 0 20 24" aria-hidden="true"><path fill="#d92d20" d="M2 0h11l7 7v15a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2z" /><path fill="#f7a8a1" d="M13 0l7 7h-5a2 2 0 0 1-2-2z" /></svg>CV</>} title="Erjon Peci, CV" file="/Erjon-Peci-CV.pdf" pages={2}><CvSheet /></Preview>
          <a href="https://www.linkedin.com/in/erjon-peci-001248229/" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#0a66c2" fillRule="evenodd" d="M3 0h18a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3V3a3 3 0 0 1 3-3zM3.6 9v11.4h3.5V9zM5.35 3.3a2.05 2.05 0 1 0 0 4.1 2.05 2.05 0 0 0 0-4.1zM9.3 9v11.4h3.55v-5.65c0-1.5.3-2.95 2.15-2.95 1.8 0 1.85 1.7 1.85 3.05v5.55h3.55v-6.25c0-3.1-.65-5.45-4.25-5.45-1.75 0-2.9.95-3.4 1.85h-.05V9z" /></svg>LinkedIn</a>
        </div>
      </header>
      <section><h2>Experience</h2><List items={jobs} /></section>
      <section><h2>Education</h2><List items={schools} /></section>
      <Tree />
    </main>
  );
}
