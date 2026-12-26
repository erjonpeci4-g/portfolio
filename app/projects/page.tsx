import { ViewTransition } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Projects from '@/components/Projects';

export const metadata: Metadata = { title: 'Projects, Erjon Peci', alternates: { canonical: '/projects' } };

export default function Page() {
  return (
    <main className="wide">
      <Link className="back" href="/"><ViewTransition name="photo" share="photo" default="none"><img src="/erjon.jpg" alt="" width={36} height={36} /></ViewTransition>Erjon Peci</Link>
      <h1>Projects</h1>
      <Projects />
    </main>
  );
}
