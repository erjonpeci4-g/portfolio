'use client';
import Link from 'next/link';
import { useEffect, useLayoutEffect, useRef, useState, ViewTransition } from 'react';
import { flushSync } from 'react-dom';
import { still } from './Demo';
import { projects, slug, trip } from '@/lib/projects';

const of = (...types: string[]) => projects.filter((p) => types.includes(p.type));
const ml = of('Machine learning engineering');
// Each branch has one root per column. Together they make six columns.
const branches = [
  { name: 'AI engineering', roots: [of('AI engineering')] },
  { name: 'Machine learning', roots: [ml.slice(0, 5), ml.slice(5)] },
  { name: 'Data engineering', roots: [of('Data engineering')] },
  { name: 'Data science', roots: [of('MSc dissertation', 'Deep learning', 'Big data')] },
  { name: 'Websites', roots: [of('Websites')] },
];
const strands = branches.flatMap((b, i) => b.roots.map(() => i));
const W = 880, COL = W / strands.length, X = 7;

// One root and its twigs, each bending off to an icon. A row is 100 high and `mid` is where its icon sits.
function Root({ n, mid, on, className }: { n: number; mid: number; on: boolean; className: string }) {
  const bend = (i: number) => X + [0, 2.5, -1.5, 2, -1][i % 5];
  const at = (i: number) => i * 100 + mid, off = (i: number) => Math.max(0, at(i) - 34);
  // The root runs straight down at the point where each twig leaves it, so the two always meet.
  let d = `M${bend(0)} 0L${bend(0)} ${off(0)}`;
  for (let i = 1; i < n; i++) d += `C${bend(i - 1)} ${off(i) - 40} ${bend(i)} ${off(i) - 40} ${bend(i)} ${off(i)}`;
  const twig = (i: number) => `C${bend(i)} ${at(i) - 8} ${X + 9} ${at(i)} 34 ${at(i)}`;
  d += on ? `C${bend(n - 1)} ${n * 100 - 30} ${X} ${n * 100 - 30} ${X} ${n * 100}` : twig(n - 1);
  return (
    <svg className={className} viewBox={`0 0 40 ${n * 100}`} preserveAspectRatio="none" aria-hidden="true">
      <path pathLength={1} d={d} />
      {Array.from({ length: on ? n : n - 1 }, (_, i) => <path key={i} className="twig" pathLength={1} d={`M${bend(i)} ${off(i)}${twig(i)}`} />)}
    </svg>
  );
}

let grown = 0; // How far down it has grown, kept while the visitor is on the projects page.

export default function Tree() {
  const ref = useRef<HTMLElement>(null);
  const [lit, setLit] = useState(-1);
  const [open, setOpen] = useState(() => Math.max(0, branches.findIndex((b) => b.roots.flat().some((p) => p.name === trip.name))));
  const [flying, setFlying] = useState(trip.name);

  useLayoutEffect(() => {
    if (trip.back) scrollTo({ top: trip.y, behavior: 'instant' });
    trip.back = false;
    trip.y = undefined;
  }, []);

  // The tree grows down with the scroll and never shrinks back.
  useLayoutEffect(() => {
    const tree = ref.current!;
    if (still() || grown === Infinity) return;
    const paths = [...tree.querySelectorAll('path')], leaves = [...tree.querySelectorAll<HTMLElement>('li, h3')];
    let frame = 0, then = 0;
    const draw = () => {
      const top = tree.getBoundingClientRect().top;
      for (const p of paths) {
        const r = p.getBoundingClientRect();
        if (r.height) p.style.strokeDashoffset = String(1 - Math.min(1, Math.max(0, (grown - (r.top - top)) / r.height)));
      }
      for (const l of leaves) {
        const r = l.getBoundingClientRect();
        l.classList.toggle('bud', grown < r.top - top + 24);
      }
    };
    const step = (now: number) => {
      const r = tree.getBoundingClientRect(), left = document.documentElement.scrollHeight - innerHeight - scrollY;
      const goal = innerHeight * (0.82 + 0.3 * Math.max(0, 1 - left / (innerHeight * 0.4))) - r.top;
      const by = goal - grown;
      if (by > 0) grown += Math.min(by, Math.max(1, by * (1 - Math.exp(-(now - then) / 160))));
      then = now;
      if (grown >= r.height) {
        grown = Infinity;
        draw();
        stop();
      } else {
        draw();
        frame = by > 1 ? requestAnimationFrame(step) : 0;
      }
    };
    const wake = () => { if (!frame) { then = performance.now(); frame = requestAnimationFrame(step); } };
    const stop = () => { cancelAnimationFrame(frame); removeEventListener('scroll', wake); removeEventListener('resize', wake); };
    draw();
    wake();
    addEventListener('scroll', wake, { passive: true });
    addEventListener('resize', wake);
    return stop;
  }, []);

  // Only the icon that was picked flies.
  const pick = (name: string) => {
    trip.name = name;
    trip.y = scrollY;
    flushSync(() => setFlying(name));
  };

  return (
    <section ref={ref} id="tree" className={`tree${lit >= 0 ? ' picked' : ''}`} onPointerLeave={() => setLit(-1)}>
      <h2>Projects</h2>
      <svg className="crown" viewBox={`0 0 ${W} 200`} aria-hidden="true">
        {strands.map((b, i) => {
          const from = W / 2 + (i - (strands.length - 1) / 2) * 6, to = i * COL + X;
          return <path key={i} className={lit === b ? 'lit' : ''} pathLength={1} d={`M${from} 0V56C${from} 150 ${to} 104 ${to} 200`} />;
        })}
      </svg>
      <div className="branches">
        {branches.map(({ name, roots }, b) => (
          <div key={name} className={`branch${lit === b ? ' lit' : ''}${open === b ? ' open' : ''}`} style={{ '--cols': roots.length } as React.CSSProperties} onPointerEnter={() => setLit(b)} onFocus={() => setLit(b)} onBlur={() => setLit(-1)}>
            <h3>
              <span>{name}</span>
              <button type="button" aria-expanded={open === b} onClick={() => setOpen(open === b ? -1 : b)}>{name}<small>{roots.flat().length}</small><svg className="sign" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7" /></svg></button>
            </h3>
            <div className="fold"><div className="roots">
              {roots.map((list, r) => (
                <div key={r} className="root">
                  <Root className="tall" n={list.length} mid={20} on={false} />
                  <Root className="flat" n={list.length} mid={50} on={r < roots.length - 1} />
                  <ul>
                    {list.map((p) => (
                      <li key={p.name}>
                        <Link href={`/projects#${slug(p.name)}`} onClick={(e) => { if (!e.metaKey && !e.ctrlKey && !e.shiftKey) pick(p.name); }}>
                          <ViewTransition name={flying === p.name ? `p-${slug(p.name)}` : undefined} share="project" default="none"><i>{p.icon}</i></ViewTransition>
                          <b>{p.name}</b>
                          <span>{p.kind}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div></div>
          </div>
        ))}
      </div>
    </section>
  );
}
