// Generates a self-contained visual contact sheet of all 48 Vibe Match cards
// with their real live overlay typography, scrim, and dimensions/KB badges.
//
// Usage:
//   node scripts/generate-media-contact-sheet.mjs
//   node scripts/generate-media-contact-sheet.mjs --base-url http://127.0.0.1:5178

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getAllLondonNeighbourhoods } from '../src/data/buildDestinationJsonLd.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const OUT_DIR = path.join(ROOT_DIR, '.review');
const OUT_FILE = path.join(OUT_DIR, 'vibe-match-contact-sheet.html');

const baseUrlIdx = process.argv.indexOf('--base-url');
const BASE_URL = baseUrlIdx !== -1 && process.argv[baseUrlIdx + 1] ? process.argv[baseUrlIdx + 1].replace(/\/$/, '') : '';

function esc(s = '') {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getDims(filePath) {
  const buf = fs.readFileSync(filePath);
  const sizeKB = +(buf.length / 1024).toFixed(1);
  if (buf[0] === 0x89 && buf[1] === 0x50) {
    return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20), sizeKB };
  }
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i < buf.length - 1) {
      if (buf[i] !== 0xff) break;
      while (i < buf.length && buf[i] === 0xff) i++;
      const m = buf[i++];
      if (m === 0xd8 || m === 0xd9 || (m >= 0xd0 && m <= 0xd7)) continue;
      const len = buf.readUInt16BE(i);
      if ((m >= 0xc0 && m <= 0xc3) || (m >= 0xc5 && m <= 0xc7) || (m >= 0xc9 && m <= 0xcb) || (m >= 0xcd && m <= 0xcf)) {
        return { h: buf.readUInt16BE(i + 3), w: buf.readUInt16BE(i + 5), sizeKB };
      }
      i += len;
    }
  }
  if (buf.slice(0, 4).toString('ascii') === 'RIFF' && buf.slice(8, 12).toString('ascii') === 'WEBP') {
    if (buf.slice(12, 16).toString('ascii') === 'VP8X') {
      return { w: 1 + buf.readUIntLE(24, 3), h: 1 + buf.readUIntLE(27, 3), sizeKB };
    }
  }
  return { w: null, h: null, sizeKB };
}

function resolveImg(src) {
  if (/^https?:\/\//i.test(src)) {
    return { url: src, badge: 'EXTERNAL', cls: 'is-ext', meta: new URL(src).hostname };
  }
  const clean = src.split('?')[0];
  const fp = path.join(PUBLIC_DIR, clean.replace(/^\/+/, ''));
  const url = BASE_URL ? `${BASE_URL}${src}` : `../public${clean}`;
  if (!fs.existsSync(fp)) {
    return { url, badge: 'MISSING', cls: 'is-fail', meta: clean };
  }
  const d = getDims(fp);
  const ok = d.w && d.w >= 1080 && d.sizeKB >= 80;
  return {
    url,
    badge: ok ? 'LOCAL OK' : 'CHECK',
    cls: ok ? 'is-ok' : 'is-fail',
    meta: `${d.w || '?'}×${d.h || '?'} · ${d.sizeKB} KB · ${path.basename(clean)}`
  };
}

const hoods = getAllLondonNeighbourhoods();
let totalCards = 0;

const sectionsHtml = hoods
  .map((h) => {
    const cards = [];
    for (const [beatKey, beat] of Object.entries(h.storyBeats || {})) {
      for (const side of ['left', 'right']) {
        const opt = beat?.[side];
        if (!opt?.photo) continue;
        totalCards++;
        const imgInfo = resolveImg(opt.photo);
        cards.push(`
          <div class="sheet-item" data-card-id="${esc(h.slug)}-${esc(beatKey)}-${esc(side)}">
            <div class="vcb-inline-choice-btn">
              <img src="${esc(imgInfo.url)}" alt="${esc(opt.subLabel || opt.label)}" loading="eager" />
              <div class="vcb-inline-choice-scrim"></div>
              <div class="vcb-inline-choice-body">
                <div class="vcb-inline-choice-sub">${esc(opt.subLabel || '')}</div>
                <div class="vcb-inline-choice-label">${esc(opt.label || '')}</div>
                <p class="vcb-inline-choice-whisper">${esc(opt.whisper || '')}</p>
                <span class="vcb-inline-choice-cta">Choose this vibe &rarr;</span>
              </div>
            </div>
            <div class="sheet-meta">
              <span class="sheet-pill ${imgInfo.cls}">${esc(imgInfo.badge)}</span>
              <span class="sheet-slot">${esc(beatKey)}.${esc(side)}</span>
              <span class="sheet-info">${esc(imgInfo.meta)}</span>
            </div>
          </div>
        `);
      }
    }
    return `
      <section class="hood-section" data-hood="${esc(h.slug)}">
        <div class="hood-header">
          <h2>${esc(h.cityName)} <span>(${esc(h.postcode)})</span></h2>
          <p>${cards.length} Vibe Match cards</p>
        </div>
        <div class="sheet-grid">${cards.join('\n')}</div>
      </section>
    `;
  })
  .join('\n');

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Travelvrse Vibe Match Contact Sheet (${totalCards} cards)</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Playfair+Display:wght@600;700&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 28px;
      background: #0F1218;
      color: #F9FAFB;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    }
    .page-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      border-bottom: 1px solid rgba(255,255,255,0.12);
      padding-bottom: 14px;
      margin-bottom: 26px;
    }
    .page-head h1 { margin: 0; font-size: 22px; font-weight: 800; letter-spacing: -0.02em; }
    .page-head span { color: #9CA3AF; font-size: 13px; }
    .hood-section { margin-bottom: 38px; }
    .hood-header { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 12px; }
    .hood-header h2 { margin: 0; font-size: 18px; font-weight: 700; }
    .hood-header h2 span { color: #9CA3AF; font-weight: 500; font-size: 14px; }
    .hood-header p { margin: 0; color: #9CA3AF; font-size: 12px; }
    .sheet-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 16px;
    }
    @media (max-width: 1200px) { .sheet-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    .sheet-item { display: flex; flex-direction: column; gap: 7px; }
    .vcb-inline-choice-btn {
      position: relative;
      border-radius: 14px;
      overflow: hidden;
      min-height: 230px;
      aspect-ratio: 4 / 3;
      background: #111318;
      border: 1px solid rgba(255,255,255,0.14);
      text-align: left;
    }
    .vcb-inline-choice-btn img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
    }
    .vcb-inline-choice-scrim {
      position: absolute;
      inset: 0;
      background: linear-gradient(
        180deg,
        rgba(17, 19, 24, 0.04) 0%,
        rgba(17, 19, 24, 0.28) 38%,
        rgba(17, 19, 24, 0.72) 68%,
        rgba(17, 19, 24, 0.92) 100%
      );
    }
    .vcb-inline-choice-body {
      position: relative;
      z-index: 2;
      height: 100%;
      min-height: 230px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
    }
    .vcb-inline-choice-sub {
      font-size: 11px;
      font-weight: 800;
      color: #FCD34D;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      text-shadow: 0 1px 6px rgba(0, 0, 0, 0.55);
    }
    .vcb-inline-choice-label {
      font-family: 'Playfair Display', Georgia, serif;
      font-size: 21px;
      font-weight: 600;
      color: #FFFFFF;
      margin: 3px 0 4px 0;
      line-height: 1.15;
      text-shadow: 0 1px 6px rgba(0, 0, 0, 0.55);
    }
    .vcb-inline-choice-whisper {
      font-size: 12.5px;
      color: rgba(255, 255, 255, 0.88);
      line-height: 1.42;
      margin: 0 0 10px 0;
      text-shadow: 0 1px 6px rgba(0, 0, 0, 0.55);
    }
    .vcb-inline-choice-cta {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 11.5px;
      font-weight: 800;
      color: #FFFFFF;
      background: rgba(255, 255, 255, 0.18);
      backdrop-filter: blur(6px);
      padding: 5px 11px;
      border-radius: 999px;
      width: fit-content;
    }
    .sheet-meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      font-size: 11px;
      color: #D1D5DB;
    }
    .sheet-pill {
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 9.5px;
      font-weight: 800;
      letter-spacing: 0.04em;
    }
    .sheet-pill.is-ok { background: #064E3B; color: #6EE7B7; }
    .sheet-pill.is-ext { background: #78350F; color: #FCD34D; }
    .sheet-pill.is-fail { background: #7F1D1D; color: #FCA5A5; }
    .sheet-slot { font-weight: 700; color: #F3F4F6; }
    .sheet-info { color: #9CA3AF; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 100%; }
  </style>
</head>
<body>
  <div class="page-head">
    <h1>Travelvrse Vibe Match Contact Sheet</h1>
    <span>${totalCards} cards across ${hoods.length} London neighbourhoods · Generated ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC</span>
  </div>
  ${sectionsHtml}
</body>
</html>
`;

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_FILE, html, 'utf8');
console.log(`[contact-sheet] OK -> ${path.relative(ROOT_DIR, OUT_FILE)} (${totalCards} cards, ${hoods.length} neighbourhoods)`);
