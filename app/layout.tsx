import type { Metadata, Viewport } from 'next';
import { Inter_Tight } from 'next/font/google';
import Circuit from '@/components/Circuit';
import './globals.css';

const text = Inter_Tight({ subsets: ['latin'], variable: '--text' });

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const title = 'Erjon Peci, AI Developer';
const description = 'AI Developer with an MSc in AI & Data Science from the University of York.';

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : 'http://localhost:4310'),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { title, description, type: 'website', url: '/', images: [{ url: '/og.png', width: 1200, height: 630, alt: title }] },
  twitter: { card: 'summary_large_image' },
};
export const viewport: Viewport = { themeColor: '#ffffff', colorScheme: 'light' };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={text.variable}>
      <body><Circuit />{children}</body>
    </html>
  );
}
