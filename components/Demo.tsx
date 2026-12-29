'use client';
// What the AI projects share: the clock for a demo that plays once, the numbers, and the download with its commands.
import { useEffect, useRef, useState } from 'react';

// True once the element has been on screen. Closed projects have no height, so this waits until one is opened.
export function useSeen<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const look = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setSeen(true); look.disconnect(); } }, { threshold: 0.4 });
    if (ref.current) look.observe(ref.current);
    return () => look.disconnect();
  }, []);
  return [ref, seen] as const;
}
export const still = () => matchMedia('(prefers-reduced-motion:reduce)').matches;

// Counts from 0 to the end of the list, waiting the given time before each step. It plays once, then again on request.
export function usePlay(times: number[]) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const [at, setAt] = useState(0);
  useEffect(() => {
    if (!seen || at === times.length) return;
    if (still()) { setAt(times.length); return; }
    const next = setTimeout(() => setAt(at + 1), times[at]);
    return () => clearTimeout(next);
  }, [seen, at, times]);
  return { ref, seen, at, done: at === times.length, again: () => setAt(0) };
}

export const Again = ({ done, again }: { done: boolean; again: () => void }) => (
  <button type="button" className="again" disabled={!done} onClick={again}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12a7 7 0 1 0 2.2-5.1M5 4v4.5h4.5" /></svg>Play again</button>
);

export function Figure({ value, unit = '%', digits = 0, text }: { value: number; unit?: string; digits?: number; text: string }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    if (still()) { setN(value); return; }
    let frame = 0;
    const from = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, now - from) / 1000);
      setN(value * (1 - (1 - t) ** 3));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [seen, value]);
  return <div ref={ref}><dt>{text}</dt><dd>{n.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })}{unit}</dd></div>;
}

export function Run({ file, size, note, needs }: { file: string; size: string; note: string; needs?: React.ReactNode }) {
  const [copied, setCopied] = useState(false);
  const commands = `cd ~/Downloads\npy -m zipfile -e ${file}.zip .\ncd ${file}\npy start.py`;
  return (
    <>
      <h4>Run it yourself</h4>
      <div className="fetch">
        <a className="get" href={`/downloads/${file}.zip`} download>Download <span>{size}</span></a>
        <p>{needs ?? <>You need <a href="https://www.python.org/downloads/" target="_blank" rel="noopener">Python</a> and <a href="https://ollama.com/download" target="_blank" rel="noopener">Ollama</a>, both free.</>} Then run this in PowerShell:</p>
      </div>
      <div className="code"><pre tabIndex={0}>{commands}</pre><button type="button" onClick={() => navigator.clipboard.writeText(commands).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); })}><span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span></button></div>
      <p className="hint">{note}</p>
    </>
  );
}
