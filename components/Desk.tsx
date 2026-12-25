'use client';
import { useEffect, useRef, useState } from 'react';
import loudness from '@/lib/call.json';
import { Again, Figure, Run, still, useSeen } from './Demo';

// One recorded practice call: who spoke when, in seconds, and how long Front Desk took to answer.
type Line = { who: 'caller' | 'desk'; from: number; to: number; text: string; lost?: string; took?: number };
const lines: Line[] = [
  { who: 'desk', from: 0.05, to: 1.95, text: 'Hello, Fernhill Dental. I’m the', lost: ' automated assistant. How can I help?' },
  { who: 'caller', from: 1.45, to: 2.65, text: 'Excuse me, one question.' },
  { who: 'desk', from: 3.2, to: 6.65, text: 'Hello, Fernhill Dental. I’m the automated assistant. How can I help?' },
  { who: 'caller', from: 6.05, to: 7.2, text: 'Okay, sorry, go on.' },
  { who: 'caller', from: 7.4, to: 12.05, text: 'Good morning, can I book a regular check-up for January twenty fifth at two PM?' },
  { who: 'desk', from: 14, to: 19.1, text: 'Monday, January 25th at 2 PM with Doctor Lewis is free. What name is it for?', took: 2 },
  { who: 'caller', from: 19.65, to: 20.55, text: 'Julia Sullivan.' },
  { who: 'desk', from: 22, to: 23.8, text: 'Thanks, Julia. And your phone number?', took: 1.5 },
  { who: 'caller', from: 24.45, to: 28.6, text: 'It’s six one seven, five five five, oh one five one.' },
  { who: 'desk', from: 29.2, to: 38.9, text: 'So that’s a check-up, Monday, January 25th at 2 PM with Doctor Lewis, for Julia Sullivan, on 617-555-0151. Shall I book it?', took: 0.7 },
  { who: 'caller', from: 39.65, to: 40.15, text: 'Yes.' },
  { who: 'desk', from: 40.45, to: 42.15, text: 'You’re booked, Julia. Anything else?', took: 0.3 },
  { who: 'caller', from: 42.8, to: 44.2, text: 'No, that’s all. Thank you.' },
  { who: 'desk', from: 45.6, to: 47.75, text: 'Thanks for calling Fernhill Dental. Goodbye!', took: 1.4 },
];
const END = 47.8, FOUND = 14, BOOKED = 40.4;
// The day in the clinic's book before the call. Each row is half an hour.
const day = [['2:00', ''], ['2:30', ''], ['3:00', ''], ['3:30', 'Karl Lamb'], ['4:00', '']];

// The sound of the call, 20 bars a second and 100 units to the second: the caller above the middle, Front Desk below.
const wave = (who: Line['who']) => lines.filter((l) => l.who === who).map((l) => {
  let d = '';
  for (let i = Math.round(l.from * 20); i < l.to * 20; i++) d += `M${i * 5 + 2.5} ${who === 'caller' ? 70 : 78}v${(who === 'caller' ? -1 : 1) * (2 + parseInt(loudness[i], 36) * 1.7)}`;
  return d;
}).join('');
const waves = { caller: wave('caller'), desk: wave('desk') };

function Demo() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const strip = useRef<SVGSVGElement>(null);
  const sound = useRef<HTMLAudioElement>(null);
  const [mode, setMode] = useState<'silent' | 'loud' | 'done'>('silent');
  const [run, setRun] = useState(0);
  const [at, setAt] = useState(0);

  useEffect(() => {
    if (!seen) return;
    const place = (t: number) => { if (strip.current) strip.current.style.transform = `translateX(${-t * 100}px)`; };
    if (mode === 'done' || (mode === 'silent' && still())) { place(END); setAt(END); setMode('done'); return; }
    let frame = 0, t = 0, last = performance.now();
    const tick = (now: number) => {
      // Without sound the call runs at twice its speed. With sound the recording is the clock.
      t = mode === 'loud' ? sound.current!.currentTime : t + Math.min(100, now - last) / 500;
      last = now;
      place(t);
      setAt(Math.floor(t * 20) / 20);
      if (t < END && !(mode === 'loud' && sound.current!.ended)) frame = requestAnimationFrame(tick);
      else setMode('done');
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [seen, mode, run]);

  // Closing the project stops the sound.
  useEffect(() => {
    const look = new IntersectionObserver(([e]) => { if (!e.isIntersecting && sound.current && !sound.current.paused) { sound.current.pause(); setMode('done'); } });
    if (ref.current) look.observe(ref.current);
    return () => look.disconnect();
  }, [ref]);

  const start = (next: 'silent' | 'loud') => { setAt(0); setMode(next); setRun((n) => n + 1); };
  const listen = () => {
    if (mode === 'loud') { sound.current!.pause(); setMode('done'); return; }
    sound.current!.currentTime = 0;
    sound.current!.play().then(() => start('loud'), () => {});
  };

  const said = (who: Line['who']) => lines.findLast((l) => l.who === who && l.from <= at);
  const words = (who: Line['who'], name: string) => {
    const l = said(who);
    return <p className={`${who === 'desk' ? 'us' : who}${l && at <= l.to + 0.4 ? ' now' : ''}`}><b>{name}</b>{l && <span>{l.text}{l.lost && <s>{at > 1.95 ? l.lost : ''}</s>}</span>}</p>;
  };
  return (
    <>
      <div className="phone" ref={ref}>
        <div className="call">
          {words('caller', 'Caller')}
          <div className="wave" aria-hidden="true">
            <svg ref={strip} width={END * 100} height={148} viewBox={`0 0 ${END * 100} 148`}>
              <path className="caller" d={waves.caller} /><path d={waves.desk} />
              <text x={200} y={108}>Stops in 0.6 s</text>
              {lines.map((l, i) => l.took && <g key={l.from}><rect x={lines[i - 1].to * 100 + 4} y={62} width={(l.from - lines[i - 1].to) * 100 - 8} height={24} rx={12} /><text x={(l.from + lines[i - 1].to) * 50} y={79} textAnchor="middle">{l.took} s</text></g>)}
            </svg>
          </div>
          {words('desk', 'Front Desk')}
        </div>
        <div className="book">
          <p><b>Dr Lewis</b> Monday, January 25</p>
          {day.map(([time, name], i) => {
            const mine = i === 0 && at >= FOUND;
            return <div key={time}><span>{time}</span><i className={mine ? (at >= BOOKED ? 'booked' : 'held') : name ? 'taken' : ''}>{mine ? (at >= BOOKED ? 'Julia Sullivan' : 'Free') : name}</i></div>;
          })}
        </div>
      </div>
      <audio ref={sound} src="/desk/call.mp3" preload="none" />
      <div className="hear">
        <button type="button" onClick={listen}>{mode === 'loud' ? 'Stop' : 'Listen to this call'}</button>
        <Again done={mode === 'done'} again={() => start('silent')} />
      </div>
    </>
  );
}

export default function Desk() {
  return (
    <div className="graph">
      <Demo />
      <dl className="figures seconds">
        <Figure value={90} text="of 120 test calls ended with the right booking, against 9% for a simple version on the same models" />
        <Figure value={0.84} digits={2} unit="s" text="is the typical wait for an answer, down from 2.9 seconds" />
        <Figure value={0.71} digits={2} unit="s" text="is how fast it stops talking when you interrupt" />
      </dl>
      <p className="hint">Every caller was a computer voice reading lines I prepared, and the clinic is made up. The call above is a practice one where everything went right. The first version got 85%. I then improved it and tested it with the same callers, so new ones could score lower. It still sometimes stops talking when nobody interrupted.</p>
      <Run file="front-desk" size="5 MB" needs={<>You need <a href="https://www.python.org/downloads/" target="_blank" rel="noopener">Python</a> 3.11 or newer. An NVIDIA graphics card makes it answer faster.</>} note="For Windows. The first start downloads about 2.4 GB, so keep 4 GB free. After that, calls never leave your laptop." />
      <p className="hint">Built with Qwen3 1.7B, NVIDIA Parakeet for listening and Supertonic 3 for the voice. The model understands the caller, and ordinary code checks the calendar and makes the booking.</p>
    </div>
  );
}
