import type { Metadata } from 'next';
import Link from 'next/link';
import Projects from '@/components/Projects';

export const metadata: Metadata = { title: 'Projects, Erjon Peci', alternates: { canonical: '/projects' } };

export default function Page() {
  return (
    <main className="wide">
      <Link className="back" href="/">Erjon Peci</Link>
      <h1>Projects</h1>
      <Projects />
    </main>
  );
}
