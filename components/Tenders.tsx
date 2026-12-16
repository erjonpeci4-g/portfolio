'use client';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Again, Figure, Run, still, usePlay } from './Demo';

// What the app returned for this search on 16 December 2026: these 3 of the 44 open tenders, keyed by their place in the list. The vibration one is a poor match.
// The pages copy the official form (B05), without the contact details.
type Notice = { buyer: string; number: string; date: string; type: number; title: string; value: string };
const found: Record<number, Notice> = {
  39: { buyer: 'QENDRA KLINIKE UNIVERSITARE E KOSOVES', number: '220/70100-26-11128-1-1-1', date: '11.12.2026', type: 1, title: 'Medical supplies and medicines for the Plastic Surgery Clinic', value: '€353,645' },
  15: { buyer: 'KORPORATA ENERGJETIKE E KOSOVES sh.a.', number: 'KEK-26-11217-1-3-6', date: '15.12.2026', type: 1, title: 'Vibration measurement equipment supply', value: '€8,685' },
  29: { buyer: 'KUVENDI KOMUNAL MITROVICË', number: '642-26-11094-2-2-1', date: '11.12.2026', type: 2, title: 'Medical equipment maintenance and repair', value: '€96,256' },
};
const company = 'We sell medical supplies', question = 'How long is the contract?';
// Type the company, drop what does not fit, show the three, then open one and read it.
const TIMES = [2300, 1900, 2800, 4300];

const Box = ({ on = false }) => <i className={on ? 'box on' : 'box'} />;

const First = ({ notice: n, type }: { notice?: Notice; type: number }) => (
  <div className="p1">
    <p className="buyer fill">{n?.buyer ?? 'AUTORITETI KONTRAKTUES'}</p>
    <p className="name">NJOFTIM PËR KONTRATË</p>
    <p className="kinds">{['PUNË', 'FURNIZIM', 'SHËRBIME'].map((k, i) => <span key={k}><Box on={i === type} />{k}</span>)}</p>
    <p className="law">Sipas Nenit 40të Ligjit Nr. 04/L-042 për Prokurimin Publik të Republikës se Kosovës, i ndryshuar dhe plotësuar me ligjin Nr. 04/L-237, ligjin Nr. 05/L-068 dhe ligjin Nr. 05/L-092</p>
    <p><b>Data e përgatitjes së njoftimit:</b> <span className="fill">{n?.date}</span></p>
    <p className="cell half"><b>Nr i Prokurimit</b> <span className="fill">{n?.number}</span></p>
    <p className="gap"><b>NENI I: AUTORITETI KONTRAKTUES</b></p>
    <p><b>I.1) EMRI DHE ADRESA E AUTORITETIT KONTRAKTUES (AK)</b></p>
    <p className="cell"><b>Emri zyrtar:</b> <span className="fill">{n?.buyer}</span></p>
    <p className="cell"><b>Adresa Postare:</b></p>
    <p className="cell">Qyteti:</p>
    <p className="cell">Adresa e Internetit:</p>
    <p className="gap"><b>NENI II: LËNDA E KONTRATËS</b></p>
  </div>
);

const Second = () => (
  <div className="p2">
    <p><b>II.1) PËRSHKRIMI</b></p>
    <div className="cell"><p><b>II.1.1) Titulli i kontratës i dhënë nga autoriteti kontraktues:</b></p><p className="fill">Furnizim me matrial medicional dhe produkte medicionale për nevojat e Klinikës së Kirurgjisë Plastike</p></div>
    <div className="cell"><p><b>II.1.2) Lloji i kontratës dhe lokacioni i punëve, vendi i dorëzimit apo realizimit</b></p><p className="kinds">{['Punë', 'Furnizime', 'Shërbime'].map((k, i) => <span key={k}><Box on={i === 1} />{k}</span>)}</p><p>Vendi apo vendndodhja kryesore e punëve</p><p className="fill">Barnatore Qendrore-QKUK</p></div>
    <div className="cell"><p><b>II.1.3) Njoftimi përfshinë</b></p><p><Box on />Krijimin e kontratës publike kornizë</p></div>
    <div className="cell"><p><b>II.1.4) Informacionet e marrëveshjes kornizë</b></p><p><Box on />Kontrate publike kornizë me një operator</p><p><Box />Kontrate publike kornizë me disa operator</p><p><b>Ekzekutimi i kontratës:</b></p><p><Box on />Thirrje/Porosi</p><p><Box />Kontrata ndihmëse/Mini-konkurencë</p><p className="line"><mark><b>Kohëzgjatja e kontratës publike kornizë: në muaj</b> <span className="fill">12</span></mark></p></div>
    <div className="cell"><p><b>II.1.5) Përshkrim i shkurtër i lëndës së kontratës</b></p><p className="fill">Furnizim me matrial medicional dhe produkte medicionale për nevojat e Klinikës së Kirurgjisë Plastike</p></div>
    <div className="cell"><p><b>II.1.6) Klasifikimi i Fjalorit të Përgjithshëm të Prokurimit (FPP):</b></p></div>
    <p className="foot"><span>B05 Njoftim per Kontrat</span><span>2 / 7</span></p>
  </div>
);

function Demo() {
  const { ref, seen, at, done, again } = usePlay(TIMES);
  const table = useRef<HTMLDivElement>(null);
  const answer = useRef<HTMLSpanElement>(null);
  const places = useRef(new Map<HTMLElement, [number, number, number]>());
  const [typed, setTyped] = useState('');
  const text = at < 3 ? company : question;

  useEffect(() => {
    if (!seen) return;
    if (still()) { setTyped(text); return; }
    let n = 0;
    setTyped('');
    const keys = setInterval(() => { setTyped(text.slice(0, ++n)); if (n === text.length) clearInterval(keys); }, 55);
    return () => clearInterval(keys);
  }, [seen, text]);

  // The same sheet moves from the desk to its next place. Offsets ignore a move that is still running, and a moving paper is what its sheet is measured from.
  useLayoutEffect(() => {
    for (const el of table.current!.querySelectorAll<HTMLElement>('.sheet')) {
      const box = el.offsetParent === table.current ? el : el.parentElement!;
      const old = places.current.get(el), now: [number, number, number] = [box.offsetLeft, box.offsetTop, el.offsetWidth];
      places.current.set(el, now);
      if (at && old?.[2] && now[2] && !still() && old.join() !== now.join()) {
        el.animate([{ transform: `translate(${old[0] - now[0]}px,${old[1] - now[1]}px) scale(${old[2] / now[2]})` }, { transform: 'none' }], { duration: 1000, easing: 'cubic-bezier(.5,0,.1,1)' });
      }
    }
    const from = table.current!.querySelector('mark .fill');
    if (at < 4 || !from || !answer.current || still()) return;
    const a = from.getBoundingClientRect(), b = answer.current.getBoundingClientRect();
    answer.current.animate([
      { transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.height / b.height})`, opacity: 0 },
      { opacity: 1, offset: 0.25 },
      { transform: 'none' },
    ], { duration: 900, easing: 'cubic-bezier(.5,0,.1,1)' });
  }, [at]);

  return (
    <>
      <div className="desk" ref={ref}>
        <p className="ask">{typed}<i /></p>
        <div className={`table at${at}`} ref={table}>
          {Array.from({ length: 44 }, (_, i) => {
            const n = found[i];
            return (
              <div key={i} className={n ? `paper fits${i === 39 ? ' opens' : ''}` : 'paper'} style={{ '--i': i, order: at > 1 && i === 39 ? -1 : i } as React.CSSProperties}>
                <div className="sheet" aria-hidden><div className="pages">{i === 39 && <Second />}<First notice={n} type={n?.type ?? i % 3} /></div></div>
                {n && <p className="what">{n.title}<span>{n.value}</span></p>}
              </div>
            );
          })}
          <p className="tell">
            <span className="big" ref={answer}>12 months</span>
            <span>Page 2 of the official notice</span>
          </p>
        </div>
      </div>
      <Again done={done} again={again} />
    </>
  );
}

export default function Tenders() {
  return (
    <div className="graph">
      <Demo />
      <dl className="figures">
        <Figure value={99} text="of facts right, such as the value or the deadline" />
        <Figure value={76} text="of categories right, when it is at least half sure" />
        <Figure value={63} text="of the tenders it suggests fit the company" />
      </dl>
      <p className="hint">Measured on tenders where I already knew the answer.</p>
      <Run file="kosovo-tenders" size="3.6 MB" note="For Windows. The first start downloads 4.6 GB of AI models and reads the newest tenders, about 5 minutes after that." />
      <p className="hint">Built with Python, Gemma 3 4B, search by meaning and a category model I trained. The tenders come from e-Prokurimi, Kosovo’s official portal. This is my own project, not an official one.</p>
    </div>
  );
}
