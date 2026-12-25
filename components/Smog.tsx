'use client';
import { useState } from 'react';
import { Figure, Run } from './Demo';

// 570 winter days split in half twice. Average fine dust in µg/m³, and days above 25, for [mild, cold][plants lower, plants higher].
const dust = [[20.6, 19.7], [26.5, 25.1]];
const days = [['40 of 143', '35 of 142'], ['60 of 142', '57 of 143']];
// Ten specks for each µg/m³, scattered the same way every time.
let seed = 7;
const next = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const specks = Array.from({ length: 265 }, () => [Math.round(next() * 800), Math.round(next() * 300)]);

function Demo() {
  const [cold, setCold] = useState(0);
  const [high, setHigh] = useState(0);
  const now = dust[cold][high];
  return (
    <div className="smog">
      <svg viewBox="0 0 800 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path fill={cold ? '#c9d6dc' : '#dfe6dc'} d="M0 0h800v300H0z" style={{ transition: 'fill .6s' }} />
        <g className="plume" style={{ transform: `scale(${high ? 1 : .55})` }}><path d="M150 118c-6-34 20-58 52-54 14-26 52-32 72-10 30-10 58 8 54 32-22 26-58 14-76 24-36-8-70-18-102 8z" /></g>
        <path fill="#5f5a63" d="M142 300l4-182h14l4 182zM60 300c14-34 16-64 8-96h64c-8 32-6 62 8 96zM170 218h120v82H170z" />
        <path fill="#8b2c5c" d="M145.5 130h15v10h-15zM145 152h16v10h-16z" />
        {[430, 520, 610, 700].map((x, i) => (
          <g key={x}>
            <path className="fire" style={{ opacity: cold ? 1 : 0, transitionDelay: `${i * 80}ms` }} d={`M${x + 53} 214c-10-14 6-22 2-36 14 6 20 24 6 36z`} />
            <path fill="#fff" d={`M${x} 250h70v50h-70z`} /><path fill="#a65a41" d={`M${x - 6} 252l41-34 41 34zM${x + 50} 214h11v26h-11z`} />
            <path fill={cold ? '#ffc04d' : '#b9c0c4'} d={`M${x + 12} 264h16v16h-16zM${x + 42} 264h16v16h-16z`} />
          </g>
        ))}
        {specks.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.6" style={{ opacity: i < now * 10 ? .8 : 0 }} />)}
      </svg>
      <div className="levers">
        <fieldset><legend>Weather</legend>{['Mild', 'Cold'].map((l, i) => <button key={l} type="button" aria-pressed={i === cold} onClick={() => setCold(i)}>{l}</button>)}</fieldset>
        <fieldset><legend>Coal plants</legend>{['Lower', 'Higher'].map((l, i) => <button key={l} type="button" aria-pressed={i === high} onClick={() => setHigh(i)}>{l}</button>)}</fieldset>
        <p aria-live="polite"><strong>{now.toFixed(1)}</strong><span>µg/m³ of fine dust.<br />{days[cold][high]} such days were smoggy.</span></p>
      </div>
    </div>
  );
}

export default function Smog() {
  return (
    <div className="graph">
      <Demo />
      <dl className="figures long">
        <Figure value={22} text="of the fine dust goes along with cold days. I found no link with how hard the coal plants run" />
        <Figure value={3.4} unit="M" digits={1} text="hourly air readings from 12 stations, joined with power output and weather since 2015" />
        <Figure value={5} unit=" of 12" text="stations were up to 32 km from their real place in the official data. My tests also caught two clock errors" />
      </dl>
      <p className="hint">This does not clear the plants. If they add the same amount every day, or less than about 14% of the dust, this method would miss it. The first look at the same data blamed them for 114% of the dust, which can’t be true. The numbers above come from 570 winter days around Prishtina and Obiliq, 2021 to 2025.</p>
      <Run file="coal-and-smog" size="6.4 MB" needs={<>You need <a href="https://www.python.org/downloads/" target="_blank" rel="noopener">Python</a> 3.9 or newer.</>} note="Nothing else to download. It shows the air on any day since 2015, in English or Albanian." />
      <p className="hint">Built with Prefect, Polars, Delta Lake and scikit-learn. The data is from the European Environment Agency, Kosovo’s Hydrometeorological Institute, <a href="https://www.energy-charts.info/" target="_blank" rel="noopener">Energy-Charts</a>, KOSTT, Open-Meteo with Copernicus ERA5, OpenAQ and the Iowa Environmental Mesonet.</p>
    </div>
  );
}
