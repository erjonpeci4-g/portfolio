import links from '@/cv/links.json';

/* The CV as a picture with its links on top. Browsers open links inside a PDF in the same tab, these open in a new one. */
export default function CvSheet() {
  return (
    <div className="sheet">
      <img src="/cv/1.webp" alt="Erjon Peci’s CV. Download the PDF to read it as text." width={1600} height={2263} />
      {links.map(({ href, name, at: [left, top, width, height] }) => (
        <a key={href} href={href} aria-label={name} style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }}
          {...(href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener' })} />
      ))}
    </div>
  );
}
