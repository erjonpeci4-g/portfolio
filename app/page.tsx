import Link from 'next/link';

type Item = { logo: string; title: string; place: string; when: string; text?: React.ReactNode };

const jobs: Item[] = [
  { logo: 'borek.jpg', title: 'AI Developer', place: 'Borek Solutions Group', when: 'May 2025 to now', text: 'I build AI Suite, a live platform where a voice agent interviews employees and finds the work worth automating.' },
  { logo: 'krio.png', title: 'Founder', place: 'Krio', when: 'Now', text: <>A freelance studio for custom software and AI. <a href="https://www.krio.studio/" target="_blank" rel="noopener">krio.studio</a></> },
  { logo: 'spinp.jpg', title: 'Software Engineer', place: 'SPINP', when: 'Sep 2024 to Feb 2025' },
  { logo: 'devolli.jpg', title: 'Information Technology Analyst', place: 'Devolli Corporation', when: 'Apr to Sep 2024' },
];
const schools: Item[] = [
  { logo: 'york.jpg', title: 'MSc, AI & Data Science', place: 'University of York', when: 'Oct 2025 to Oct 2026' },
  { logo: 'ubt.jpg', title: 'Bachelor’s, Information Systems', place: 'UBT', when: 'Oct 2021 to Sep 2024' },
];

const List = ({ items }: { items: Item[] }) => (
  <ul>
    {items.map((i) => (
      <li key={i.place}>
        <img src={`/logos/${i.logo}`} alt="" width={48} height={48} />
        <div><h3>{i.title}</h3><p>{i.place}</p>{i.text && <p className="more">{i.text}</p>}</div>
        <span>{i.when}</span>
      </li>
    ))}
  </ul>
);

export default function Page() {
  return (
    <main>
      <header>
        <img src="/erjon.jpg" alt="Erjon Peci" width={104} height={104} />
        <h1>Erjon Peci</h1>
        <p className="role">AI Developer in Pristina, Kosovo</p>
        <p>I build voice agents, LLM products and machine learning models. I work with Python, TypeScript, FastAPI, Next.js, PostgreSQL and Azure.</p>
        <p className="links">
          <a href="https://www.linkedin.com/in/erjon-peci-001248229/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="/Erjon-Peci-CV.pdf" target="_blank">CV</a>
          <Link href="/projects">Projects</Link>
        </p>
      </header>
      <section><h2>Experience</h2><List items={jobs} /></section>
      <section><h2>Education</h2><List items={schools} /></section>
    </main>
  );
}
