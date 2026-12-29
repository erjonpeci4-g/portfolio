"""Makes the CV from cv.html: the PDF, the pictures shown on the site and the places of its links.

Run from anywhere: python cv/build.py (needs Chrome, pymupdf and Pillow).
"""
import json, subprocess, tempfile
from pathlib import Path
import pymupdf
from PIL import Image

root = Path(__file__).resolve().parent.parent
pdf = root / 'public/Erjon-Peci-CV.pdf'
with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as profile:
    subprocess.run(['C:/Program Files/Google/Chrome/Application/chrome.exe', '--headless=new', '--disable-gpu', '--no-pdf-header-footer',
                    f'--user-data-dir={profile}', f'--print-to-pdf={pdf}', (root / 'cv/cv.html').as_uri()], check=True, capture_output=True, timeout=60)
doc = pymupdf.open(pdf)
links = []
for n, page in enumerate(doc):
    w, h = page.rect.width, page.rect.height
    px = page.get_pixmap(matrix=pymupdf.Matrix(1600 / w, 2263 / h))
    Image.frombytes('RGB', (px.width, px.height), px.samples).resize((1600, 2263)).save(root / f'public/cv/{n + 1}.webp', quality=90)
    links.append([])
    for l in page.get_links():
        r = l['from']
        if not page.get_textbox(r).strip():  # the icon, already part of the link next to it
            continue
        links[n].append({'href': l['uri'], 'name': ' '.join(page.get_textbox(r).split()),
                         'at': [round(100 * v, 2) for v in (r.x0 / w, r.y0 / h, r.width / w, r.height / h)]})
    print('page', n + 1, '| text ends at', round(max(b[3] for b in page.get_text('blocks'))), 'of', round(h), '| links', len(links[n]))
(root / 'cv/links.json').write_text(json.dumps(links, ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')
