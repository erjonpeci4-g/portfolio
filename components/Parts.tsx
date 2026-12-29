'use client';
import { useState } from 'react';
import { Again, Figure, Run, usePlay } from './Demo';

// One real run from the sealed test, try by try.
const tries = [
  { name: 'Not one piece', text: 'The shelf doesn’t touch the wall.' },
  { name: 'Not one piece', text: 'Still two pieces.' },
  { name: 'Too weak', text: 'The red area takes 2.3 times the stress it’s allowed.' },
  { name: 'It holds', text: 'The most loaded spot is at 99% of the limit, with a safety factor of 2.' },
];
const TIMES = [1800, 1600, 2600];

function Demo() {
  const { ref, at, done, again } = usePlay(TIMES);
  const [pick, choose] = useState(-1);
  const now = pick < 0 ? at : pick;
  return (
    <>
      <div className="marking" ref={ref}>
        <p className="wish">“A Z-shaped stainless steel step bracket that must hold 60 kg at its end.”</p>
        <div className="piece">{tries.map((t, i) => <img key={i} src={`/ml/part-${i + 1}.webp`} alt={i === now ? `Try ${i + 1}: ${t.name}. ${t.text}` : ''} width={1460} height={1000} loading="lazy" className={i === now ? 'on' : ''} />)}</div>
        <p className="found" aria-live="polite"><b>{tries[now].name}</b>{tries[now].text}</p>
        <div className="punch">{tries.map((t, i) => <button key={i} type="button" aria-pressed={i === now} onClick={() => choose(i)}>Try {i + 1}</button>)}</div>
      </div>
      <Again done={done || pick >= 0} again={() => { choose(-1); again(); }} />
    </>
  );
}

export default function Parts() {
  return (
    <div className="graph">
      <Demo />
      <dl className="figures long">
        <Figure value={4} unit=" of 40" text="parts passed every check after up to four tries. None did on the first try" />
        <Figure value={22} unit=" of 40" text="passed on the requests I tuned it on. That did not carry over to new kinds of parts" />
        <Figure value={481} unit="" text="parts I made wrong on purpose, and the checks caught every one" />
      </dl>
      <p className="hint">The 40 are 20 new requests, two runs each, scored once. The bracket above is one of the four that passed. Starting over without feedback gave 2 of 40, so I can’t say yet that the simulation is what helps. It is a simulation, not a safety test.</p>
      <Run file="part-maker" size="1.3 MB" needs={<>You need <a href="https://www.python.org/downloads/" target="_blank" rel="noopener">Python</a> 3.10 or newer.</>} note="The examples open at once. To make your own parts, run py start.py --live. That needs Docker, Ollama and a graphics card with 6 GB, and downloads about 7 GB the first time." />
      <p className="hint">Built with Qwen2.5-Coder 7B, CadQuery, OpenSCAD, Gmsh, CalculiX and three.js.</p>
    </div>
  );
}
