'use client';
import { useEffect, useRef, useState } from 'react';
import heard from '@/lib/titra.json';
import { Again, Figure, Run, still, useSeen } from './Demo';

// 13 seconds of a real news video. Every word has the moment it is spoken, as each model heard it.
type Line = { to: number; words: (string | number)[][] };
const { before, after } = heard as { before: Line[]; after: Line[] };
const END = 12.8;

const Heard = ({ lines, at }: { lines: Line[]; at: number }) => (
  <p lang="sq">{lines.flatMap((l) => l.words).filter((w) => w[1] as number <= at).map(([text, from, mark]) => <span key={from}>{mark ? <i className={mark as string}>{text}</i> : text} </span>)}</p>
);

function Demo() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const film = useRef<HTMLVideoElement>(null);
  const [at, setAt] = useState(0);
  const [mode, setMode] = useState<'wait' | 'silent' | 'loud' | 'done'>('wait');

  const start = (next: 'silent' | 'loud') => {
    const v = film.current!;
    v.muted = next === 'silent';
    v.currentTime = 0;
    setAt(0);
    // If the browser refuses to play it, all the words are shown at once.
    v.play().then(() => setMode(next), () => { setAt(END); setMode('done'); });
  };
  const stop = () => { film.current?.pause(); setAt(END); setMode('done'); };

  useEffect(() => { if (seen) { if (still()) stop(); else start('silent'); } }, [seen]);
  // The video is the clock.
  useEffect(() => {
    if (mode !== 'silent' && mode !== 'loud') return;
    const tick = setInterval(() => { const v = film.current!; if (v.ended) stop(); else setAt(v.currentTime); }, 60);
    return () => clearInterval(tick);
  }, [mode]);
  // Closing the project stops the video.
  useEffect(() => {
    const look = new IntersectionObserver(([e]) => { if (!e.isIntersecting && film.current && !film.current.paused) stop(); });
    if (ref.current) look.observe(ref.current);
    return () => look.disconnect();
  }, [ref]);

  const line = mode === 'done' ? undefined : after.find((l) => at >= (l.words[0][1] as number) && at <= l.to + 0.1);
  return (
    <>
      <div className="titra" ref={ref}>
        <div className="film">
          <video ref={film} src="/titra/news.mp4" poster="/titra/news.jpg" preload="none" muted playsInline width={960} height={540} aria-label="News report from Kosovo about the post office" />
          {line && <p lang="sq" aria-hidden="true"><span>{line.words.map((w) => w[0]).join(' ')}</span></p>}
        </div>
        <div className="heardas">
          <div><h4>Before training</h4><Heard lines={before} at={at} /></div>
          <div><h4>After training</h4><Heard lines={after} at={at} /></div>
        </div>
        <div className="key">
          <span><i className="wrong">Wrong word</i><i className="unsure">Not sure, check it</i></span>
          <span>Video: <a href="https://commons.wikimedia.org/wiki/File:POSTA,_KEK-u_e_KED-si_VAZHDOJN%C3%8B_PUN%C3%8BN.webm" target="_blank" rel="noopener">T7</a>, <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a>, shortened</span>
        </div>
      </div>
      <div className="hear">
        <button type="button" onClick={() => (mode === 'loud' ? stop() : start('loud'))}>{mode === 'loud' ? 'Stop' : 'Play with sound'}</button>
        <Again done={mode === 'done'} again={() => start('silent')} />
      </div>
    </>
  );
}

export default function Subtitles() {
  return (
    <div className="graph">
      <Demo />
      <dl className="figures">
        <Figure value={12} text="of words wrong in speeches from Kosovo’s parliament, down from 42% before I trained it" />
        <Figure value={19} text="of words wrong in speeches from Albania’s parliament, down from 49%" />
        <Figure value={58} text="of words wrong over four whole videos, down from 72%. They ranged from 7% to 65%" />
      </dl>
      <p className="hint">The best open Albanian model I found got 23%, 33% and 65% on the same recordings. Most of the video test is one long debate whose subtitles reword what was said, so correct words count as wrong too. Strong dialect is still hard. I had picked ten videos, but six turned out to be in Macedonian, which I only noticed after scoring. Over all ten it gets 64% wrong. The clip above is one that came out well.</p>
      <Run file="albanian-subtitles" size="61 MB" needs={<>You need Windows, <a href="https://www.python.org/downloads/" target="_blank" rel="noopener">Python</a> 3.11 or newer and 9 GB of free space. An NVIDIA graphics card with 6 GB of memory makes it much faster.</>} note="It checks the language first and refuses videos that are not in Albanian. The first start downloads about 3.3 GB, plus the packages. After that, your videos never leave your laptop. For non-commercial use only, because of the licence of the speech it learned from." />
      <p className="hint">Built with Whisper large-v3 and PyTorch. I trained it on 61 hours of open Albanian speech, in about 8 hours on my own laptop.</p>
    </div>
  );
}
