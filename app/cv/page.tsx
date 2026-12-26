import type { Metadata } from 'next';
import Link from 'next/link';
import CvSheet from '@/components/CvSheet';

export const metadata: Metadata = { title: 'CV, Erjon Peci', alternates: { canonical: '/cv' } };

export default function Page() {
  return (
    <main className="cv">
      <div className="cvbar">
        <Link className="back" href="/"><img src="/erjon.jpg" alt="" width={36} height={36} />Erjon Peci</Link>
        <a href="/Erjon-Peci-CV.pdf" download>Download PDF</a>
      </div>
      <CvSheet />
    </main>
  );
}
