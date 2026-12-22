// Option 2 Real-Photo Curator (Pure ESM, zero external deps)
// Searches genuine, commercial-usable real photographs from Wikimedia Commons + Openverse
// (plus Unsplash / Pexels automatically when UNSPLASH_ACCESS_KEY / PEXELS_API_KEY are set in .env),
// ranks candidates with the exact Travelvrse Gemini 2.5 Flash Vision rubric (NO AI generation,
// NO AI relighting), saves the top candidates for visual review, and outputs full licence provenance.
//
// Usage:
//   node scripts/curate-best-real-photo.mjs --slot fulham-putney/culture.right --queries "Fulham Palace walled garden|Fulham Palace garden London"
//   node scripts/curate-best-real-photo.mjs --slots-file .review/curate-jobs.json

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getAllLondonNeighbourhoods } from '../src/data/buildDestinationJsonLd.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const REVIEW_CANDIDATES_DIR = path.join(ROOT_DIR, '.review', 'candidates');

const MODEL = 'gemini-2.5-flash';
const UA = 'Travelvrse-PhotoCurator/1.0 (https://www.travelvrse.com; editorial real-photo curation)';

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

const GEMINI_KEY = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
if (!GEMINI_KEY) {
  console.error('ERROR: GEMINI_API_KEY (or GOOGLE_API_KEY) required in .env or environment.');
  process.exit(1);
}
const UNSPLASH_KEY = process.env.UNSPLASH_ACCESS_KEY || '';
const PEXELS_KEY = process.env.PEXELS_API_KEY || '';

function stripHtml(s = '') {
  return String(s).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function isCommercialAllowed(lic = '') {
  const l = String(lic).toLowerCase();
  if (!l) return false;
  if (l.includes('nc') || l.includes('nd') || l.includes('non-commercial') || l.includes('noderiv')) return false;
  return (
    l.includes('cc0') ||
    l.includes('pdm') ||
    l.includes('public domain') ||
    l.includes('cc by') ||
    l.includes('by-sa') ||
    l === 'by' ||
    l.includes('unsplash') ||
    l.includes('pexels')
  );
}

function lookupCardMeta(slotSpec) {
  const [hoodSlug, rest] = slotSpec.split('/');
  const [beatKey, side] = (rest || '').split('.');
  const hood = getAllLondonNeighbourhoods().find((h) => h.slug === hoodSlug);
  const opt = hood?.storyBeats?.[beatKey]?.[side];
  if (!hood || !opt) throw new Error(`Slot not found: ${slotSpec}`);
  return {
    slot: slotSpec,
    safeId: slotSpec.replace(/[/.]/g, '-'),
    hoodSlug: hood.slug,
    hoodName: hood.cityName,
    postcode: hood.postcode,
    beatKey,
    side,
    subLabel: opt.subLabel || '',
    label: opt.label || '',
    whisper: opt.whisper || '',
    currentPhoto: opt.photo || ''
  };
}

async function fetchWikimediaCategory(catTitle, limit = 50) {
  const url =
    'https://commons.wikimedia.org/w/api.php?action=query&generator=categorymembers' +
    `&gcmtitle=${encodeURIComponent(catTitle)}&gcmnamespace=6&gcmtype=file&gcmlimit=${limit}` +
    '&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=1400&format=json';
  const res = await fetch(url, { headers: { 'user-agent': UA } });
  if (!res.ok) return [];
  const data = await res.json();
  const out = [];
  for (const p of Object.values(data?.query?.pages || {})) {
    const ii = p?.imageinfo?.[0];
    if (!ii) continue;
    if (!/^image\/(jpeg|png|webp)$/i.test(ii.mime || '')) continue;
    if (ii.width < 1080 || ii.height < 680 || ii.width / ii.height < 1.1 || ii.width / ii.height > 2.1) continue;
    const lic = stripHtml(ii.extmetadata?.LicenseShortName?.value || '');
    if (!isCommercialAllowed(lic)) continue;
    const titleClean = String(p.title || '').replace(/^File:/i, '');
    if (/map|plan|logo|sign|plaque|poster|ticket|painting|engraving|drawing|diagram|construction|scaffolding|demolition|work|flood|closed|bus_stop|toilet|wc|fire|police|graffiti_removal|black_and_white|19\d\d|18\d\d/i.test(titleClean)) continue;
    out.push({
      source: 'wikimedia',
      title: titleClean,
      author: stripHtml(ii.extmetadata?.Artist?.value || 'Wikimedia Commons contributor'),
      license: lic,
      sourceUrl: ii.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(p.title)}`,
      imageUrl: ii.thumburl || ii.url,
      fullUrl: ii.url,
      origWidth: ii.width,
      origHeight: ii.height
    });
  }
  return out;
}

async function searchWikimedia(query, limit = 10) {
  const url =
    'https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6' +
    `&gsrlimit=${limit}&gsrsearch=${encodeURIComponent(query)}` +
    '&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=1400&format=json';
  const res = await fetch(url, { headers: { 'user-agent': UA } });
  if (!res.ok) return [];
  const data = await res.json();
  const out = [];
  for (const p of Object.values(data?.query?.pages || {})) {
    const ii = p?.imageinfo?.[0];
    if (!ii) continue;
    if (!/^image\/(jpeg|png|webp)$/i.test(ii.mime || '')) continue;
    if (ii.width < 1024 || ii.height < 640 || ii.width / ii.height < 1.05 || ii.width / ii.height > 2.2) continue;
    const lic = stripHtml(ii.extmetadata?.LicenseShortName?.value || '');
    if (!isCommercialAllowed(lic)) continue;
    const titleClean = String(p.title || '').replace(/^File:/i, '');
    if (/map|plan|logo|sign|plaque|poster|ticket|painting|engraving|drawing|diagram|interior_of_church/i.test(titleClean)) continue;
    out.push({
      source: 'wikimedia',
      title: titleClean,
      author: stripHtml(ii.extmetadata?.Artist?.value || 'Wikimedia Commons contributor'),
      license: lic,
      sourceUrl: ii.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(p.title)}`,
      imageUrl: ii.thumburl || ii.url,
      fullUrl: ii.url,
      origWidth: ii.width,
      origHeight: ii.height
    });
  }
  return out;
}

async function searchOpenverse(query, limit = 10) {
  const url =
    `https://api.openverse.org/v1/images/?q=${encodeURIComponent(query)}` +
    `&license_type=commercial&aspect_ratio=wide&extension=jpg&page_size=${limit}`;
  const res = await fetch(url, { headers: { 'user-agent': UA } });
  if (!res.ok) return [];
  const data = await res.json();
  const out = [];
  for (const r of data?.results || []) {
    if (!r.url || (r.width && r.width < 1000) || (r.height && r.height < 600)) continue;
    if (r.width && r.height && (r.width / r.height < 1.05 || r.width / r.height > 2.2)) continue;
    const lic = r.license ? `CC ${String(r.license).toUpperCase()} ${r.license_version || ''}`.trim() : '';
    if (!isCommercialAllowed(lic)) continue;
    if (/painting|drawing|map|poster|logo|flyer|plaque|menu|receipt/i.test(r.title || '')) continue;
    out.push({
      source: `openverse:${r.source || 'web'}`,
      title: r.title || 'Untitled',
      author: r.creator || 'Creator',
      license: lic,
      sourceUrl: r.foreign_landing_url || r.url,
      imageUrl: r.url,
      fullUrl: r.url,
      origWidth: r.width || 0,
      origHeight: r.height || 0
    });
  }
  return out;
}

async function searchUnsplash(query, limit = 6) {
  if (!UNSPLASH_KEY) return [];
  const url =
    `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}` +
    `&per_page=${limit}&orientation=landscape`;
  const res = await fetch(url, {
    headers: { Authorization: `Client-ID ${UNSPLASH_KEY}`, 'Accept-Version': 'v1' }
  });
  if (!res.ok) return [];
  const data = await res.json();
  return (data?.results || []).map((p) => ({
    source: 'unsplash',
    title: p.alt_description || p.description || query,
    author: p.user?.name || 'Unsplash contributor',
    license: 'Unsplash License',
    sourceUrl: p.links?.html || 'https://unsplash.com',
    imageUrl: p.urls?.regular || p.urls?.full,
    fullUrl: p.urls?.full || p.urls?.regular,
    origWidth: p.width,
    origHeight: p.height
  }));
}

async function searchPexels(query, limit = 6) {
  if (!PEXELS_KEY) return [];
  const url =
    `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}` +
    `&per_page=${limit}&orientation=landscape`;
  const res = await fetch(url, { headers: { Authorization: PEXELS_KEY } });
  if (!res.ok) return [];
  const data = await res.json();
  return (data?.photos || []).map((p) => ({
    source: 'pexels',
    title: p.alt || query,
    author: p.photographer || 'Pexels contributor',
    license: 'Pexels License',
    sourceUrl: p.url || 'https://www.pexels.com',
    imageUrl: p.src?.large2x || p.src?.large,
    fullUrl: p.src?.original || p.src?.large2x,
    origWidth: p.width,
    origHeight: p.height
  }));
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
    redFlags: { type: 'ARRAY', items: { type: 'STRING', enum: ALLOWED_RED_FLAGS } },
    reason: { type: 'STRING' }
  },
  required: ['lightAndSky', 'entryIntoSomewhere', 'copyMatch', 'editorialGrade', 'overall', 'skyMood', 'redFlags', 'reason']
};

async function scoreCandidate(meta, buf, mimeType) {
  const prompt = `You are the Photo Director for Travelvrse, a boutique "Vibe-First" London travel guide (editorial bar: Condé Nast Traveler / Monocle).
Score this REAL candidate photograph for this card strictly from 1 to 10:
- Neighbourhood: ${meta.hoodName} (${meta.postcode})
- Slot: ${meta.beatKey}.${meta.side}
- subLabel: ${meta.subLabel}
- label: ${meta.label}
- whisper: ${meta.whisper}

Dimensions:
1. lightAndSky (1-10): For daytime outdoor cards reward genuine blue sky, sunshine, dappled greenery, or golden hour; penalise (<=5) flat grey overcast skies or gloomy winter weather. For evening/rooftop/nightlife cards reward warm amber glow, sunset, or rich blue-hour dusk.
2. entryIntoSomewhere (1-10): Reward inviting paths, archways, open riverbanks, terraces, or lively depth pulling the viewer in. Penalise flat dead-end walls, blocked views, or awkward crops.
3. copyMatch (1-10): How faithfully does this real photo depict the exact London place/vibe described in subLabel, label, and whisper? Reject mismatched cities/venues sharply (<=3).
4. editorialGrade (1-10): Modern sharpness, framing, colour harmony vs casual/dated 2000s snapshot, clutter, watermarks, or distracting crowds.
Also return overall (= 0.35*L + 0.25*E + 0.20*C + 0.20*Ed), skyMood, redFlags (only clearly visible issues), and a crisp 1-sentence reason.`;

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${encodeURIComponent(GEMINI_KEY)}`;
  const body = JSON.stringify({
    contents: [
      {
        parts: [
          { inline_data: { mime_type: mimeType, data: buf.toString('base64') } },
          { text: prompt }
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

  for (let attempt = 0; attempt < 3; attempt++) {
    const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body });
    if (res.status === 429 || res.status === 503) {
      await new Promise((r) => setTimeout(r, 1400 * (attempt + 1)));
      continue;
    }
    if (!res.ok) throw new Error(`Gemini HTTP ${res.status}`);
    const data = await res.json();
    const text = (data?.candidates?.[0]?.content?.parts || []).map((p) => p.text || '').join('').trim();
    const raw = JSON.parse(text);
    const l = Math.min(10, Math.max(1, Math.round(Number(raw.lightAndSky) || 1)));
    const e = Math.min(10, Math.max(1, Math.round(Number(raw.entryIntoSomewhere) || 1)));
    const c = Math.min(10, Math.max(1, Math.round(Number(raw.copyMatch) || 1)));
    const ed = Math.min(10, Math.max(1, Math.round(Number(raw.editorialGrade) || 1)));
    const overall = +(0.35 * l + 0.25 * e + 0.2 * c + 0.2 * ed).toFixed(1);
    const redFlags = Array.isArray(raw.redFlags) ? [...new Set(raw.redFlags.filter((f) => ALLOWED_RED_FLAGS.includes(f)))] : [];
    const hasSevere = redFlags.some((f) => SEVERE_RED_FLAGS.has(f));
    return {
      lightAndSky: l,
      entryIntoSomewhere: e,
      copyMatch: c,
      editorialGrade: ed,
      overall,
      skyMood: raw.skyMood,
      redFlags,
      verdict: overall < 6.0 ? 'REPLACE' : overall < 8.0 || l < 7 || hasSevere ? 'UPGRADE' : 'PASS',
      reason: String(raw.reason || '').trim()
    };
  }
  throw new Error('Gemini Vision retries exhausted');
}

async function downloadImage(url) {
  const res = await fetch(url, { headers: { 'user-agent': UA } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const ct = String(res.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
  if (!/^image\/(jpeg|png|webp)$/.test(ct)) throw new Error(`Unsupported content-type: ${ct}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 35_000 || buf.length > 8_000_000) throw new Error(`Out-of-range size: ${buf.length} bytes`);
  return { buf, mimeType: ct };
}

async function curateJob(job) {
  const meta = lookupCardMeta(job.slot);
  const queries = job.queries || [meta.subLabel];
  const categories = job.categories || [];
  const maxScore = job.maxCandidates || 12;
  console.log(`\n=== Curating ${meta.slot} ("${meta.subLabel}") ===`);

  const seenUrls = new Set();
  const pool = [];
  const pushUnique = (list) => {
    for (const cand of list) {
      const k = cand.imageUrl.split('?')[0];
      if (seenUrls.has(k)) continue;
      seenUrls.add(k);
      pool.push(cand);
    }
  };

  for (const cat of categories) {
    pushUnique(await fetchWikimediaCategory(cat, 50).catch(() => []));
    await new Promise((r) => setTimeout(r, 200));
  }

  for (const q of queries) {
    const [wm, ov, un, px] = await Promise.all([
      searchWikimedia(q, 8).catch(() => []),
      job.skipOpenverse ? Promise.resolve([]) : searchOpenverse(q, 6).catch(() => []),
      searchUnsplash(q, 5).catch(() => []),
      searchPexels(q, 5).catch(() => [])
    ]);
    pushUnique([...un, ...px, ...wm, ...ov]);
    await new Promise((r) => setTimeout(r, 250));
  }

  // Prefer higher-resolution & sunlit/evening/garden/market keywords before hitting Vision quota
  const boostRe = /sun|summer|spring|wisteria|garden|walled|flower|morning|golden|sunset|dusk|twilight|evening|night|lights|neon|rooftop|terrace|pub|market|stall|arch|canopy|shard|bridge|river|cafe|bar|square|202\d|201[89]/i;
  const penaltyRe = /winter|rain|fog|overcast|grey|gray|cloud|empty|closed|geograph\.org\.uk/i;
  pool.sort((a, b) => {
    const scoreA = (boostRe.test(a.title) ? 3 : 0) - (penaltyRe.test(a.title) ? 2 : 0) + (a.source !== 'wikimedia' ? 1 : 0) + (a.origWidth >= 2000 ? 1 : 0);
    const scoreB = (boostRe.test(b.title) ? 3 : 0) - (penaltyRe.test(b.title) ? 2 : 0) + (b.source !== 'wikimedia' ? 1 : 0) + (b.origWidth >= 2000 ? 1 : 0);
    return scoreB - scoreA;
  });

  console.log(`Found ${pool.length} unique commercial-usable landscape candidates (evaluating up to ${maxScore})`);
  const toEval = pool.slice(0, maxScore);
  const scored = [];

  for (let i = 0; i < toEval.length; i += 3) {
    const batch = toEval.slice(i, i + 3);
    const settled = await Promise.allSettled(
      batch.map(async (cand) => {
        const dl = await downloadImage(cand.imageUrl);
        const score = await scoreCandidate(meta, dl.buf, dl.mimeType);
        return { ...cand, ...score, _buf: dl.buf, _mime: dl.mimeType };
      })
    );
    for (const s of settled) {
      if (s.status === 'fulfilled') scored.push(s.value);
    }
  }

  scored.sort((a, b) => b.overall - a.overall || b.copyMatch - a.copyMatch || b.lightAndSky - a.lightAndSky);

  const slotDir = path.join(REVIEW_CANDIDATES_DIR, meta.safeId);
  fs.mkdirSync(slotDir, { recursive: true });

  const topOut = [];
  for (let i = 0; i < Math.min(4, scored.length); i++) {
    const item = scored[i];
    const ext = item._mime === 'image/png' ? 'png' : item._mime === 'image/webp' ? 'webp' : 'jpg';
    const fname = `rank-${i + 1}-${item.overall.toFixed(1).replace('.', '_')}.${ext}`;
    const fpath = path.join(slotDir, fname);
    fs.writeFileSync(fpath, item._buf);
    const { _buf, _mime, ...clean } = item;
    topOut.push({ rank: i + 1, localPreview: fpath, ...clean });
  }

  const manifest = {
    meta,
    evaluatedCount: scored.length,
    rankedAll: scored.map(({ _buf, _mime, ...rest }, idx) => ({ rank: idx + 1, ...rest })),
    topSaved: topOut
  };
  fs.writeFileSync(path.join(slotDir, 'ranked.json'), JSON.stringify(manifest, null, 2), 'utf8');

  for (const t of topOut) {
    console.log(
      `  #${t.rank} ${t.overall.toFixed(1)} (L${t.lightAndSky}/E${t.entryIntoSomewhere}/C${t.copyMatch}/Ed${t.editorialGrade}) [${t.skyMood}] ${t.source} | ${t.license} | ${t.origWidth}x${t.origHeight} | ${t.title.slice(0, 58)}`
    );
    console.log(`      ${t.reason}`);
    console.log(`      -> ${t.localPreview}`);
  }
  return manifest;
}

async function main() {
  const args = process.argv.slice(2);
  const slotsFileIdx = args.indexOf('--slots-file');
  const slotIdx = args.indexOf('--slot');
  const queriesIdx = args.indexOf('--queries');

  let jobs = [];
  if (slotsFileIdx !== -1 && args[slotsFileIdx + 1]) {
    jobs = JSON.parse(fs.readFileSync(args[slotsFileIdx + 1], 'utf8'));
  } else if (slotIdx !== -1 && args[slotIdx + 1]) {
    const queries = queriesIdx !== -1 && args[queriesIdx + 1] ? args[queriesIdx + 1].split('|').map((s) => s.trim()).filter(Boolean) : undefined;
    jobs = [{ slot: args[slotIdx + 1], queries, maxCandidates: 12 }];
  } else {
    console.error('Usage: node scripts/curate-best-real-photo.mjs --slot <hood/beat.side> --queries "q1|q2" OR --slots-file <json>');
    process.exit(1);
  }

  const summaries = [];
  for (const job of jobs) {
    const m = await curateJob(job);
    summaries.push(m);
  }
  fs.mkdirSync(REVIEW_CANDIDATES_DIR, { recursive: true });
  fs.writeFileSync(path.join(REVIEW_CANDIDATES_DIR, 'all-ranked.json'), JSON.stringify(summaries, null, 2), 'utf8');
  console.log(`\nDone! Evaluated ${summaries.length} slot(s). Ranked manifests saved under .review/candidates/`);
}

main();
