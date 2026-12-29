'use client';
import { useState } from 'react';
import { Figure, Run } from './Demo';
import ml from '@/lib/ml.json';

// The model's forecast for each habit: [life, low, high, 1 if a battery used about like this was measured]. The battery is emptied in two hours.
const charge = ['2 hours', '1 hour', '40 minutes', '30 minutes', '24 minutes', '20 minutes'];
const depth = ['a quarter', 'half', 'three quarters', 'all of it'];
const round = (v: number) => Math.round(v / 10) * 10;

function Demo() {
  const [c, setC] = useState(4);
  const [d, setD] = useState(1);
  const stack = (ci: number, di: number, name: string) => {
    const [life, low, high] = ml.habits[ci * 4 + di];
    return (
      <div className="pile">
        <p><strong>{round(life).toLocaleString('en-US')}</strong><b>{name}</b><span>{round(low)} to {round(high).toLocaleString('en-US')}</span></p>
        <i style={{ height: `${round(high - low) / 20 * 3.6}px` }} /><i className="sure" style={{ height: `${round(low) / 20 * 3.6}px` }} />
      </div>
    );
  };
  return (
    <div className="lasts">
      <div className="habits">
        <label><span>Charged full in</span><b>{charge[c]}</b><input type="range" min={0} max={5} value={c} onChange={(e) => setC(+e.target.value)} aria-valuetext={charge[c]} /></label>
        <label><span>Charged again after using</span><b>{depth[d]}</b><input type="range" min={0} max={3} value={d} onChange={(e) => setD(+e.target.value)} aria-valuetext={depth[d]} /></label>
        <ul><li><i className="sure" />full charges it should reach</li><li><i />could go either way</li></ul>
        <small>The best habits here: a full charge in 1 hour, after using a quarter.</small>
        {!ml.habits[c * 4 + d][3] && <p>I had no battery used like this, so this one is a guess.</p>}
      </div>
      <div className="piles" aria-live="polite">{stack(c, d, 'Your way')}{stack(1, 0, 'The best habits')}</div>
    </div>
  );
}

export default function Battery() {
  return (
    <div className="graph">
      <Demo />
      <dl className="figures long">
        <Figure value={32} text="is the average miss after watching 100 charges. Drawing a straight line misses by 46%" />
        <Figure value={48} unit=" of 59" text="new batteries lasted within the range the model gave from habits alone" />
        <Figure value={30} text="is the model’s miss in a fair exam. In a careless one, where it has seen the same batteries, it looks like 16%" />
      </dl>
      <p className="hint">Tested once on 59 real batteries, used in 15 ways the model had never seen. With so few ways, the gain over a straight line could still be luck. I also simulated 384 virtual batteries, and they did not improve the forecast. This is one kind of small battery at 30 °C, so not your phone or car.</p>
      <Run file="battery-life" size="0.1 MB" needs={<>You need <a href="https://www.python.org/downloads/" target="_blank" rel="noopener">Python</a> 3.9 or newer.</>} note="Nothing else to download. It also shows the forecast for each of the 59 real batteries, misses included." />
      <p className="hint">Built with PyBaMM, LightGBM and scikit-learn. The measurements are the ISU-ILCC battery ageing data by Li et al., CC BY 4.0.</p>
    </div>
  );
}
