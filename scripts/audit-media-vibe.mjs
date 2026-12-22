// Automated "Sun, Light & Desirability" AI Vision Scorer (Pure ESM, zero external deps)
// Evaluates Travelvrse Vibe Match cards (and optionally neighbourhood heroes) via Gemini 2.5 Flash Vision
// with a SHA-256 content cache so unchanged images cost zero API calls on repeat runs.
//
// Usage:
//   node scripts/audit-media-vibe.mjs
//   node scripts/audit-media-vibe.mjs --hood fulham-putney
//   node scripts/audit-media-vibe.mjs --include-heroes
//   node scripts/audit-media-vibe.mjs --refresh
//   node scripts/audit-media-vibe.mjs --strict

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getAllLondonNeighbourhoods } from '../src/data/buildDestinationJsonLd.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const REVIEW_DIR = path.join(ROOT_DIR, '.review');
const CACHE_PATH = path.join(REVIEW_DIR, 'media-vibe-cache.json');
const REPORT_PATH = path.join(REVIEW_DIR, 'media-vibe-report.json');
const SHEET_PATH = path.join(REVIEW_DIR, 'vibe-match-scored-sheet.html');

const RUBRIC_VERSION = 'tv-vibe-vision-v2-real';
const MODEL = 'gemini-2.5-flash';
const CONCURRENCY = 4;

const SEVERE_RED_FLAGS = new Set([
  'grey_overcast_sky',
  'flat_dead_end_wall',
  'copy_mismatch',
  'clutter_cctv_bins_scaffolding'
]);

const ALLOWED_SKY_MOODS = [
  'sunny',
  'golden_hour',
  'blue_hour_dusk',
  'warm_indoor',
  'partly_cloudy',
  'grey_overcast',
  'dark_muddy'
];

const ALLOWED_RED_FLAGS = [
  'grey_overcast_sky',
  'flat_dead_end_wall',
  'winter_bare_branches',
  'copy_mismatch',
  'clutter_cctv_bins_scaffolding',
  'dated_snapshot_look',
  'busy_text_zone',
  'tourist_crowd_clutter',
  'low_sharpness_or_compression'
];

function loadDotEnv() {
  const envPath = path.join(ROOT_DIR, '.env');
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx <= 0) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, '');
    if (!process.env[key]) process.env[key] = val;
  }
}

loadDotEnv();

const API_KEY = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
if (!API_KEY) {
  console.error('ERROR: GEMINI_API_KEY (or GOOGLE_API_KEY) not found in .env or environment.');
  process.exit(1);
}

const args = process.argv.slice(2);
const hoodIdx = args.indexOf('--hood');
const FILTER_HOOD = hoodIdx !== -1 && args[hoodIdx + 1] ? args[hoodIdx + 1].trim().toLowerCase() : '';
const INCLUDE_HEROES = args.includes('--include-heroes');
const REFRESH = args.includes('--refresh');
const STRICT = args.includes('--strict');

function detectMime(filePathOrUrl, contentTypeHeader = '') {
  const ct = String(contentTypeHeader || '').split(';')[0].trim().toLowerCase();
  if (ct === 'image/jpeg' || ct === 'image/png' || ct === 'image/webp') return ct;
  const clean = filePathOrUrl.split('?')[0].toLowerCase();
  if (clean.endsWith('.png')) return 'image/png';
  if (clean.endsWith('.webp')) return 'image/webp';
  return 'image/jpeg';
}

async function loadImageBytes(src) {
  if (/^https?:\/\//i.test(src)) {
    const res = await fetch(src, { headers: { 'user-agent': 'Travelvrse-MediaAudit/1.0' } });
    if (!res.ok) throw new Error(`HTTP ${res.status} fetching external image: ${src}`);
    const buf = Buffer.from(await res.arrayBuffer());
    return {
      buf,
      mimeType: detectMime(src, res.headers.get('content-type')),
      sourceType: 'external',
      displayUrl: src,
      host: new URL(src).hostname
    };
  }
  const clean = src.split('?')[0];
  const absPath = path.join(PUBLIC_DIR, clean.replace(/^\/+/, ''));
  if (!fs.existsSync(absPath)) throw new Error(`Missing local asset: ${absPath}`);
  return {
    buf: fs.readFileSync(absPath),
    mimeType: detectMime(clean),
    sourceType: 'local',
    displayUrl: `../public${clean}`,
    host: 'local'
  };
}

function loadCache() {
  if (REFRESH || !fs.existsSync(CACHE_PATH)) return {};
  try {
    return JSON.parse(fs.readFileSync(CACHE_PATH, 'utf8'));
  } catch {
    return {};
  }
}

function saveCache(cache) {
  fs.mkdirSync(REVIEW_DIR, { recursive: true });
  fs.writeFileSync(CACHE_PATH, JSON.stringify(cache, null, 2), 'utf8');
}

function buildPrompt(item) {
  return `You are the Photo Director for Travelvrse, a boutique "Vibe-First" London travel guide (editorial bar: Condé Nast Traveler / Monocle).
Evaluate this image for the following Travelvrse card:
- Neighbourhood: ${item.hoodName} (${item.postcode})
- Slot: ${item.kind === 'hero' ? 'Neighbourhood Hero' : `${item.beatKey}.${item.side}`}
- subLabel: ${item.subLabel}
- label: ${item.label}
- whisper: ${item.whisper}

Score strictly and honestly from 1 to 10 on each dimension:
1. lightAndSky (1-10):
   - Daytime outdoor cards: reward crisp sunny blue skies, dappled sunlight, lush greenery, or golden hour. Penalise heavily (<=5) flat grey overcast UK skies, washed-out white skies, gloomy winter lighting, or flat muddy shadows.
   - Evening/rooftop/cocktail/nightlife cards: reward glowing amber lights, warm sunset, or rich blue-hour dusk. Do NOT penalise darkness if it feels atmospheric and desirable.
   - Indoor hotel room ("sleep") cards: reward bright airy daylight or warm boutique architectural lighting. Penalise cramped, dingy, dated, or cold fluorescent shots.
2. entryIntoSomewhere (1-10):
   - Reward inviting pathways, archways, open riverbanks, terraces, or styled room depth drawing the eye in. Penalise flat dead-end brick walls, shut service doors, awkward crops, or blocked views.
3. copyMatch (1-10):
   - Does the photo authentically match what subLabel, label, and whisper promise?
4. editorialGrade (1-10):
   - Magazine-ready sharpness, colour harmony, modern framing vs casual Wikipedia/phone snapshot, dated 2000s film look, or cluttered tourist scene.

Also return:
- overall: weighted average rounded to 1 decimal (0.35*lightAndSky + 0.25*entryIntoSomewhere + 0.20*copyMatch + 0.20*editorialGrade).
- skyMood: one of ${ALLOWED_SKY_MOODS.join(', ')}.
- redFlags: array containing only genuinely visible issues from ${ALLOWED_RED_FLAGS.join(', ')}.
- verdict:
  - "PASS" if overall >= 8.0 AND lightAndSky >= 7 AND none of [grey_overcast_sky, flat_dead_end_wall, copy_mismatch, clutter_cctv_bins_scaffolding] are present.
  - "UPGRADE" if the location/subject is valid but light, sky, mood, or minor clutter falls short (good candidate to swap with a stronger real photograph).
  - "REPLACE" if overall < 6.0 OR major copy_mismatch OR flat_dead_end_wall OR severely dated/poor quality.
- reason: one crisp sentence explaining the score (no fluff).
- recommendedAction: one crisp sentence ("Keep as-is" for PASS, otherwise a concrete real-photo curation note like "Pick a better real photograph of Putney Embankment taken in warm sunlight with clear sky and fewer railings" — never suggest AI generation or AI relighting).`;
}

const RESPONSE_SCHEMA = {
  type: 'OBJECT',
  properties: {
    lightAndSky: { type: 'INTEGER' },
    entryIntoSomewhere: { type: 'INTEGER' },
    copyMatch: { type: 'INTEGER' },
    editorialGrade: { type: 'INTEGER' },
    overall: { type: 'NUMBER' },
    skyMood: { type: 'STRING', enum: ALLOWED_SKY_MOODS },
    redFlags: {
      type: 'ARRAY',
      items: { type: 'STRING', enum: ALLOWED_RED_FLAGS }
    },
    verdict: { type: 'STRING', enum: ['PASS', 'UPGRADE', 'REPLACE'] },
    reason: { type: 'STRING' },
    recommendedAction: { type: 'STRING' }
  },
  required: [
    'lightAndSky',
    'entryIntoSomewhere',
    'copyMatch',
    'editorialGrade',
    'overall',
    'skyMood',
    'redFlags',
    'verdict',
    'reason',
    'recommendedAction'
  ]
};

function normalizeScore(raw) {
  const l = Math.min(10, Math.max(1, Math.round(Number(raw.lightAndSky) || 1)));
  const e = Math.min(10, Math.max(1, Math.round(Number(raw.entryIntoSomewhere) || 1)));
  const c = Math.min(10, Math.max(1, Math.round(Number(raw.copyMatch) || 1)));
  const ed = Math.min(10, Math.max(1, Math.round(Number(raw.editorialGrade) || 1)));
  const overall = +(0.35 * l + 0.25 * e + 0.2 * c + 0.2 * ed).toFixed(1);
  const redFlags = Array.isArray(raw.redFlags)
    ? [...new Set(raw.redFlags.filter((f) => ALLOWED_RED_FLAGS.includes(f)))]
    : [];
  const hasSevere = redFlags.some((f) => SEVERE_RED_FLAGS.has(f));

  let verdict = 'PASS';
  if (overall < 6.0 || redFlags.includes('copy_mismatch') || redFlags.includes('flat_dead_end_wall')) {
    verdict = 'REPLACE';
  } else if (overall < 8.0 || l < 7 || hasSevere) {
    verdict = 'UPGRADE';
  }

  return {
    lightAndSky: l,
    entryIntoSomewhere: e,
    copyMatch: c,
    editorialGrade: ed,
    overall,
    skyMood: ALLOWED_SKY_MOODS.includes(raw.skyMood) ? raw.skyMood : 'partly_cloudy',
    redFlags,
    verdict,
    reason: String(raw.reason || '').trim(),
    recommendedAction: String(raw.recommendedAction || (verdict === 'PASS' ? 'Keep as-is' : 'Review for upgrade')).trim()
  };
}

async function callGeminiVision(item, imageInfo) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${encodeURIComponent(API_KEY)}`;
  const body = JSON.stringify({
    contents: [
      {
        parts: [
          {
            inline_data: {
              mime_type: imageInfo.mimeType,
              data: imageInfo.buf.toString('base64')
            }
          },
          { text: buildPrompt(item) }
        ]
      }
    ],
    generationConfig: {
      temperature: 0.1,
      thinkingConfig: { thinkingBudget: 0 },
      responseMimeType: 'application/json',
      responseSchema: RESPONSE_SCHEMA
    }
  });

  let lastErr = null;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body
      });
      if (res.status === 429 || res.status === 503) {
        lastErr = new Error(`HTTP ${res.status}`);
        await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
        continue;
      }
      if (!res.ok) {
        const txt = await res.text();
        throw new Error(`HTTP ${res.status}: ${txt.slice(0, 240)}`);
      }
      const data = await res.json();
      const text = (data?.candidates?.[0]?.content?.parts || []).map((p) => p.text || '').join('').trim();
      if (!text) throw new Error('Empty response from Gemini Vision');
      return normalizeScore(JSON.parse(text));
    } catch (err) {
      lastErr = err;
      if (attempt < 2) await new Promise((r) => setTimeout(r, 1200 * (attempt + 1)));
    }
  }
  throw lastErr || new Error('Gemini Vision failed after retries');
}

function collectTargets() {
  const items = [];
  for (const h of getAllLondonNeighbourhoods()) {
    if (FILTER_HOOD && h.slug !== FILTER_HOOD) continue;
    if (INCLUDE_HEROES) {
      const heroSrc = h.heroPhoto || h.heroImage;
      if (heroSrc) {
        items.push({
          id: `${h.slug}-hero`,
          kind: 'hero',
          hoodSlug: h.slug,
          hoodName: h.cityName,
          postcode: h.postcode,
          beatKey: 'hero',
          side: 'main',
          subLabel: `${h.cityName} (${h.postcode})`,
          label: 'NEIGHBOURHOOD HERO',
          whisper: h.tagline || `${h.cityName} London neighbourhood hero photo.`,
          src: heroSrc
        });
      }
    }
    for (const [beatKey, beat] of Object.entries(h.storyBeats || {})) {
      for (const side of ['left', 'right']) {
        const opt = beat?.[side];
        if (!opt?.photo) continue;
        items.push({
          id: `${h.slug}-${beatKey}-${side}`,
          kind: 'vibe-match',
          hoodSlug: h.slug,
          hoodName: h.cityName,
          postcode: h.postcode,
          beatKey,
          side,
          subLabel: opt.subLabel || '',
          label: opt.label || '',
          whisper: opt.whisper || '',
          src: opt.photo
        });
      }
    }
  }
  return items;
}

function esc(s = '') {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderCardHtml(r) {
  const badgeCls = r.verdict === 'PASS' ? 'is-pass' : r.verdict === 'UPGRADE' ? 'is-upgrade' : 'is-replace';
  const flagsHtml = r.redFlags.length
    ? `<div class="sc-flags">${r.redFlags.map((f) => `<span class="sc-flag">${esc(f)}</span>`).join('')}</div>`
    : '';
  return `
    <div class="sheet-item" data-card-id="${esc(r.id)}" data-verdict="${esc(r.verdict)}">
      <div class="vcb-inline-choice-btn">
        <img src="${esc(r.displayUrl)}" alt="${esc(r.subLabel)}" loading="eager" />
        <div class="vcb-inline-choice-scrim"></div>
        <div class="vcb-inline-choice-body">
          <div class="vcb-inline-choice-sub">${esc(r.subLabel)}</div>
          <div class="vcb-inline-choice-label">${esc(r.label)}</div>
          <p class="vcb-inline-choice-whisper">${esc(r.whisper)}</p>
          <span class="vcb-inline-choice-cta">Choose this vibe &rarr;</span>
        </div>
      </div>
      <div class="sc-meta">
        <div class="sc-row-top">
          <span class="sc-badge ${badgeCls}">${esc(r.verdict)} · ${r.overall.toFixed(1)}</span>
          <span class="sc-slot">${esc(r.hoodName)} · ${esc(r.beatKey)}.${esc(r.side)}</span>
          <span class="sc-sky">${esc(r.skyMood)}</span>
        </div>
        <div class="sc-dims">
          <span>L <b>${r.lightAndSky}</b></span>
          <span>E <b>${r.entryIntoSomewhere}</b></span>
          <span>C <b>${r.copyMatch}</b></span>
          <span>Ed <b>${r.editorialGrade}</b></span>
          <span class="sc-src">${esc(r.sourceType === 'external' ? r.host : path.basename(r.src.split('?')[0]))}</span>
        </div>
        ${flagsHtml}
        <p class="sc-reason">${esc(r.reason)}</p>
        ${r.verdict !== 'PASS' ? `<p class="sc-action"><b>Fix:</b> ${esc(r.recommendedAction)}</p>` : ''}
      </div>
    </div>
  `;
}

function writeScoredSheet(results) {
  const passCount = results.filter((r) => r.verdict === 'PASS').length;
  const upgradeCount = results.filter((r) => r.verdict === 'UPGRADE').length;
  const replaceCount = results.filter((r) => r.verdict === 'REPLACE').length;
  const avgOverall = results.length ? (results.reduce((a, r) => a + r.overall, 0) / results.length).toFixed(1) : '0.0';
  const avgLight = results.length ? (results.reduce((a, r) => a + r.lightAndSky, 0) / results.length).toFixed(1) : '0.0';

  const flagged = results
    .filter((r) => r.verdict !== 'PASS')
    .sort((a, b) => a.overall - b.overall || a.lightAndSky - b.lightAndSky);

  const byHood = new Map();
  for (const r of results) {
    if (!byHood.has(r.hoodSlug)) byHood.set(r.hoodSlug, { name: r.hoodName, postcode: r.postcode, rows: [] });
    byHood.get(r.hoodSlug).rows.push(r);
  }

  const flaggedSection = flagged.length
    ? `
      <section class="hood-section flagged-section" data-section="flagged">
        <div class="hood-header">
          <h2>Flagged For Review <span>(${flagged.length} cards: ${replaceCount} REPLACE · ${upgradeCount} UPGRADE)</span></h2>
          <p>Sorted lowest score first</p>
        </div>
        <div class="sheet-grid">${flagged.map(renderCardHtml).join('\n')}</div>
      </section>
    `
    : `<section class="hood-section" data-section="flagged"><h2>All cards passed >= 8.0!</h2></section>`;

  const hoodSections = [...byHood.entries()]
    .map(([slug, group]) => {
      const avg = (group.rows.reduce((a, r) => a + r.overall, 0) / group.rows.length).toFixed(1);
      const lAvg = (group.rows.reduce((a, r) => a + r.lightAndSky, 0) / group.rows.length).toFixed(1);
      return `
        <section class="hood-section" data-hood="${esc(slug)}">
          <div class="hood-header">
            <h2>${esc(group.name)} <span>(${esc(group.postcode)})</span></h2>
            <p>${group.rows.length} cards · Avg Overall ${avg}/10 · Avg Light ${lAvg}/10</p>
          </div>
          <div class="sheet-grid">${group.rows.map(renderCardHtml).join('\n')}</div>
        </section>
      `;
    })
    .join('\n');

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Travelvrse AI Vision Audit (${results.length} cards)</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Playfair+Display:wght@600;700&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 28px; background: #0C0F14; color: #F9FAFB; font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; }
    .page-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 12px; border-bottom: 1px solid rgba(255,255,255,0.12); padding-bottom: 16px; margin-bottom: 28px; }
    .page-head h1 { margin: 0; font-size: 23px; font-weight: 800; letter-spacing: -0.02em; }
    .page-head .sub { color: #9CA3AF; font-size: 13px; margin-top: 4px; }
    .kpis { display: flex; gap: 10px; flex-wrap: wrap; }
    .kpi { background: #161B24; border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; padding: 8px 13px; font-size: 12px; }
    .kpi b { font-size: 15px; margin-right: 4px; }
    .kpi.pass b { color: #34D399; }
    .kpi.up b { color: #FBBF24; }
    .kpi.rep b { color: #F87171; }
    .hood-section { margin-bottom: 40px; }
    .flagged-section { background: rgba(248, 113, 113, 0.04); border: 1px solid rgba(248, 113, 113, 0.22); border-radius: 16px; padding: 20px; }
    .hood-header { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 14px; }
    .hood-header h2 { margin: 0; font-size: 18px; font-weight: 700; }
    .hood-header h2 span { color: #9CA3AF; font-weight: 500; font-size: 13.5px; }
    .hood-header p { margin: 0; color: #9CA3AF; font-size: 12px; }
    .sheet-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
    @media (max-width: 1260px) { .sheet-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    .sheet-item { display: flex; flex-direction: column; gap: 8px; background: #141821; border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; padding: 8px; }
    .sheet-item[data-verdict="REPLACE"] { border-color: rgba(248, 113, 113, 0.45); }
    .sheet-item[data-verdict="UPGRADE"] { border-color: rgba(251, 191, 36, 0.35); }
    .vcb-inline-choice-btn { position: relative; border-radius: 10px; overflow: hidden; min-height: 210px; aspect-ratio: 4 / 3; background: #111318; }
    .vcb-inline-choice-btn img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center; }
    .vcb-inline-choice-scrim { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(17,19,24,0.04) 0%, rgba(17,19,24,0.28) 38%, rgba(17,19,24,0.72) 68%, rgba(17,19,24,0.92) 100%); }
    .vcb-inline-choice-body { position: relative; z-index: 2; height: 100%; min-height: 210px; padding: 13px; display: flex; flex-direction: column; justify-content: flex-end; }
    .vcb-inline-choice-sub { font-size: 10px; font-weight: 800; color: #FCD34D; letter-spacing: 0.05em; text-transform: uppercase; text-shadow: 0 1px 6px rgba(0,0,0,0.55); }
    .vcb-inline-choice-label { font-family: 'Playfair Display', Georgia, serif; font-size: 18px; font-weight: 600; color: #FFFFFF; margin: 2px 0 3px 0; line-height: 1.15; text-shadow: 0 1px 6px rgba(0,0,0,0.55); }
    .vcb-inline-choice-whisper { font-size: 11px; color: rgba(255,255,255,0.88); line-height: 1.38; margin: 0 0 8px 0; text-shadow: 0 1px 6px rgba(0,0,0,0.55); }
    .vcb-inline-choice-cta { display: inline-flex; align-items: center; font-size: 10.5px; font-weight: 800; color: #FFFFFF; background: rgba(255,255,255,0.18); padding: 4px 9px; border-radius: 999px; width: fit-content; }
    .sc-meta { display: flex; flex-direction: column; gap: 5px; padding: 2px 3px 3px; font-size: 11px; }
    .sc-row-top { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
    .sc-badge { padding: 2px 6px; border-radius: 4px; font-size: 10px; font-weight: 800; letter-spacing: 0.03em; }
    .sc-badge.is-pass { background: #064E3B; color: #6EE7B7; }
    .sc-badge.is-upgrade { background: #78350F; color: #FCD34D; }
    .sc-badge.is-replace { background: #7F1D1D; color: #FCA5A5; }
    .sc-slot { font-weight: 700; color: #E5E7EB; font-size: 11px; }
    .sc-sky { margin-left: auto; color: #93C5FD; font-size: 10px; font-weight: 600; }
    .sc-dims { display: flex; gap: 8px; flex-wrap: wrap; color: #9CA3AF; font-size: 10.5px; }
    .sc-dims b { color: #F9FAFB; }
    .sc-src { margin-left: auto; font-family: ui-monospace, monospace; font-size: 10px; color: #6B7280; }
    .sc-flags { display: flex; gap: 4px; flex-wrap: wrap; }
    .sc-flag { background: rgba(248,113,113,0.16); color: #FCA5A5; border: 1px solid rgba(248,113,113,0.3); border-radius: 4px; padding: 1px 5px; font-size: 9.5px; font-weight: 700; }
    .sc-reason { margin: 0; color: #D1D5DB; font-size: 11px; line-height: 1.38; }
    .sc-action { margin: 0; color: #FDE68A; font-size: 10.5px; line-height: 1.35; }
  </style>
</head>
<body>
  <div class="page-head">
    <div>
      <h1>Travelvrse AI Vision Audit — Light, Entry &amp; Desirability</h1>
      <div class="sub">Rubric: ${RUBRIC_VERSION} · Model: ${MODEL} · ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC · L=Light/Sky, E=Entry, C=Copy Match, Ed=Editorial</div>
    </div>
    <div class="kpis">
      <div class="kpi"><b>${avgOverall}</b>/10 Avg Overall</div>
      <div class="kpi"><b>${avgLight}</b>/10 Avg Light</div>
      <div class="kpi pass"><b>${passCount}</b> PASS</div>
      <div class="kpi up"><b>${upgradeCount}</b> UPGRADE</div>
      <div class="kpi rep"><b>${replaceCount}</b> REPLACE</div>
    </div>
  </div>
  ${flaggedSection}
  ${hoodSections}
</body>
</html>
`;
  fs.mkdirSync(REVIEW_DIR, { recursive: true });
  fs.writeFileSync(SHEET_PATH, html, 'utf8');
}

async function main() {
  const startedAt = Date.now();
  const targets = collectTargets();
  if (!targets.length) {
    console.error('No targets matched filter.');
    process.exit(1);
  }
  const cache = loadCache();
  let cacheHits = 0;
  let apiCalls = 0;
  const results = new Array(targets.length);
  const errors = [];

  let cursor = 0;
  async function worker() {
    while (true) {
      const idx = cursor++;
      if (idx >= targets.length) return;
      const item = targets[idx];
      try {
        const imageInfo = await loadImageBytes(item.src);
        const key = crypto
          .createHash('sha256')
          .update(RUBRIC_VERSION)
          .update('\0')
          .update(imageInfo.buf)
          .update('\0')
          .update(`${item.beatKey}|${item.subLabel}|${item.label}|${item.whisper}`)
          .digest('hex');

        let score = cache[key];
        if (score) {
          cacheHits++;
        } else {
          score = await callGeminiVision(item, imageInfo);
          cache[key] = score;
          apiCalls++;
        }

        results[idx] = {
          ...item,
          sourceType: imageInfo.sourceType,
          host: imageInfo.host,
          displayUrl: imageInfo.displayUrl,
          sizeKB: +(imageInfo.buf.length / 1024).toFixed(1),
          ...score
        };
      } catch (err) {
        errors.push({ id: item.id, src: item.src, error: err.message });
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, targets.length) }, () => worker()));
  saveCache(cache);

  const validResults = results.filter(Boolean);
  const passCount = validResults.filter((r) => r.verdict === 'PASS').length;
  const upgradeCount = validResults.filter((r) => r.verdict === 'UPGRADE').length;
  const replaceCount = validResults.filter((r) => r.verdict === 'REPLACE').length;
  const avgOverall = validResults.length
    ? +(validResults.reduce((a, r) => a + r.overall, 0) / validResults.length).toFixed(2)
    : 0;
  const avgLight = validResults.length
    ? +(validResults.reduce((a, r) => a + r.lightAndSky, 0) / validResults.length).toFixed(2)
    : 0;

  const byHood = {};
  for (const r of validResults) {
    if (!byHood[r.hoodSlug]) byHood[r.hoodSlug] = { name: r.hoodName, count: 0, pass: 0, upgrade: 0, replace: 0, sumOverall: 0, sumLight: 0 };
    const b = byHood[r.hoodSlug];
    b.count++;
    b[r.verdict.toLowerCase()]++;
    b.sumOverall += r.overall;
    b.sumLight += r.lightAndSky;
  }

  const report = {
    rubricVersion: RUBRIC_VERSION,
    model: MODEL,
    generatedAt: new Date().toISOString(),
    elapsedMs: Date.now() - startedAt,
    summary: {
      total: targets.length,
      scored: validResults.length,
      errors: errors.length,
      cacheHits,
      apiCalls,
      pass: passCount,
      upgrade: upgradeCount,
      replace: replaceCount,
      avgOverall,
      avgLight
    },
    byNeighbourhood: Object.fromEntries(
      Object.entries(byHood).map(([slug, b]) => [
        slug,
        {
          name: b.name,
          count: b.count,
          pass: b.pass,
          upgrade: b.upgrade,
          replace: b.replace,
          avgOverall: +(b.sumOverall / b.count).toFixed(2),
          avgLight: +(b.sumLight / b.count).toFixed(2)
        }
      ])
    ),
    errors,
    cards: validResults
  };

  fs.mkdirSync(REVIEW_DIR, { recursive: true });
  fs.writeFileSync(REPORT_PATH, JSON.stringify(report, null, 2), 'utf8');
  writeScoredSheet(validResults);

  console.log('=== Travelvrse AI Vision Media Audit ===');
  console.log(`Rubric / Model  : ${RUBRIC_VERSION} / ${MODEL}`);
  console.log(`Elapsed         : ${(report.elapsedMs / 1000).toFixed(2)}s (API calls: ${apiCalls}, cache hits: ${cacheHits})`);
  console.log(`Totals          : ${validResults.length}/${targets.length} scored · ${errors.length} errors`);
  console.log(`Verdicts        : ${passCount} PASS · ${upgradeCount} UPGRADE · ${replaceCount} REPLACE`);
  console.log(`Averages        : Overall ${avgOverall}/10 · Light & Sky ${avgLight}/10`);
  console.log('\nBy Neighbourhood:');
  for (const [, b] of Object.entries(report.byNeighbourhood)) {
    console.log(`  - ${b.name.padEnd(22)} ${b.pass} PASS | ${b.upgrade} UPGRADE | ${b.replace} REPLACE | Avg ${b.avgOverall}/10 (Light ${b.avgLight})`);
  }

  const flagged = validResults
    .filter((r) => r.verdict !== 'PASS')
    .sort((a, b) => a.overall - b.overall || a.lightAndSky - b.lightAndSky);

  if (flagged.length) {
    console.log(`\nFlagged Cards (${flagged.length}):`);
    for (const r of flagged) {
      console.log(
        `  [${r.verdict.padEnd(7)}] ${r.overall.toFixed(1)} (L${r.lightAndSky}/E${r.entryIntoSomewhere}/C${r.copyMatch}/Ed${r.editorialGrade}) ${r.hoodSlug}/${r.beatKey}.${r.side} [${r.skyMood}] ${r.redFlags.length ? '{' + r.redFlags.join(', ') + '}' : ''}`
      );
      console.log(`            ${r.subLabel} -> ${r.recommendedAction}`);
    }
  }

  if (errors.length) {
    console.log('\nERRORS:');
    errors.forEach((e) => console.log(`  X ${e.id} (${e.src}): ${e.error}`));
    process.exit(1);
  }

  console.log(`\nReport : ${path.relative(ROOT_DIR, REPORT_PATH)}`);
  console.log(`Sheet  : ${path.relative(ROOT_DIR, SHEET_PATH)}`);

  if (STRICT && flagged.length > 0) {
    console.log('\nStrict mode enabled: failing because flagged cards exist.');
    process.exit(1);
  }
}

main();
