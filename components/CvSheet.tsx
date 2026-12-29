import { Fragment } from 'react';
import pages from '@/cv/links.json';

/* Each page of the CV as a picture with its links on top. Browsers open links inside a PDF in the same tab, these open in a new one. */
export default function CvSheet() {
  return (
    <Fragment>
      {pages.map((links, i) => (
        <div className="sheet" key={i}>
          <img src={`/cv/${i + 1}.webp`} alt={`Erjon Peci’s CV, page ${i + 1}. Download the PDF to read it as text.`} width={1600} height={2263} loading={i ? 'lazy' : undefined} />
          {links.map(({ href, name, at: [left, top, width, height] }) => (
            <a key={href} href={href} aria-label={name} style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }}
              {...(href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener' })} />
          ))}
        </div>
      ))}
    </Fragment>
  );
}
