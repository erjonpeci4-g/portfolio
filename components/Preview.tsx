'use client';
import { useRef, useState } from 'react';

/* A link that opens a PDF or a website on top of the page. PDF pages are images, so it also works on phones. */
export default function Preview({ label, title, file, pages = 0, folder, size = [0, 0], children }: {
  label: React.ReactNode; title: string; file: string; pages?: number; folder?: string; size?: [number, number]; children?: React.ReactNode;
}) {
  const box = useRef<HTMLDialogElement>(null);
  const [seen, setSeen] = useState(false);
  return (
    <>
      <a
        href={file}
        onClick={(e) => {
          if (e.ctrlKey || e.metaKey || e.shiftKey) return;
          e.preventDefault();
          setSeen(true);
          box.current?.showModal();
        }}
      >
        {label}
      </a>
      <dialog ref={box} className="preview" aria-label={title} onClose={() => { if (!pages) setSeen(false); }} onClick={(e) => e.target === box.current && box.current.close()}>
        <div className="bar">
          <b>{title}</b>
          {pages ? <a href={file} download>Download</a> : <a href={file} target="_blank" rel="noopener">Open in new tab</a>}
          <button type="button" onClick={() => box.current?.close()}>Close</button>
        </div>
        {pages ? (
          <div className="pages" tabIndex={0}>
            {seen && (children ?? Array.from({ length: pages }, (_, i) => (
              <img key={i} src={`/${folder}/${i + 1}.webp`} alt={`Page ${i + 1}`} width={size[0]} height={size[1]} loading="lazy" />
            )))}
          </div>
        ) : seen && <iframe src={file} title={title} />}
      </dialog>
    </>
  );
}
