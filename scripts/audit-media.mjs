// Build-Time Technical Media Quality Gate (Pure ESM, zero external deps)
// Validates resolution, aspect ratio, file size, existence, and external hotlinks
// across all London neighbourhood heroes, Vibe Match cards, stays, gems, trend signals,
// comparison ogImages, and Scout 3D preview images.
//
// Usage:
//   node scripts/audit-media.mjs
//   node scripts/audit-media.mjs --strict   (fails on advisory warnings too)

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getAllLondonNeighbourhoods } from '../src/data/buildDestinationJsonLd.js';
import { ATMOSVIBE_TREND_SIGNALS } from '../src/data/atmosvibeTrendSignals.js';
import { LONDON_COMPARISONS } from '../src/data/londonComparisons.js';
import { ALL_EXPLORE_SCENES } from '../src/data/southBankScoutPins.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const MEDIA_CREDITS_PATH = path.join(ROOT_DIR, 'src', 'data', 'mediaCredits.json');
const STRICT = process.argv.includes('--strict');
const SITE_ORIGIN = 'https://www.travelvrse.com';

function parsePngDims(buf) {
  if (buf.length < 24 || buf[0] !== 0x89 || buf[1] !== 0x50 || buf[2] !== 0x4e || buf[3] !== 0x47) return null;
  return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20), fmt: 'png' };
}

function parseJpegDims(buf) {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let i = 2;
  while (i < buf.length - 1) {
    if (buf[i] !== 0xff) break;
    while (i < buf.length && buf[i] === 0xff) i++;
    if (i >= buf.length) break;
    const marker = buf[i++];
    if (marker === 0xd8 || marker === 0xd9 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) continue;
    if (i + 2 > buf.length) break;
    const len = buf.readUInt16BE(i);
    if (len < 2 || i + len > buf.length) break;
    if (
      (marker >= 0xc0 && marker <= 0xc3) ||
      (marker >= 0xc5 && marker <= 0xc7) ||
      (marker >= 0xc9 && marker <= 0xcb) ||
      (marker >= 0xcd && marker <= 0xcf)
    ) {
      if (i + 7 > buf.length) return null;
      return { h: buf.readUInt16BE(i + 3), w: buf.readUInt16BE(i + 5), fmt: 'jpg' };
    }
    i += len;
  }
  return null;
}

function parseWebpDims(buf) {
  if (buf.length < 30) return null;
  if (buf.slice(0, 4).toString('ascii') !== 'RIFF' || buf.slice(8, 12).toString('ascii') !== 'WEBP') return null;
  const chunk = buf.slice(12, 16).toString('ascii');
  if (chunk === 'VP8X') {
    return { w: 1 + buf.readUIntLE(24, 3), h: 1 + buf.readUIntLE(27, 3), fmt: 'webp' };
  }
  if (chunk === 'VP8 ') {
    if (buf[23] === 0x9d && buf[24] === 0x01 && buf[25] === 0x2a) {
      return { w: buf.readUInt16LE(26) & 0x3fff, h: buf.readUInt16LE(28) & 0x3fff, fmt: 'webp' };
    }
  }
  if (chunk === 'VP8L') {
    if (buf[20] === 0x2f) {
      const b0 = buf[21], b1 = buf[22], b2 = buf[23], b3 = buf[24];
      const w = 1 + (((b1 & 0x3f) << 8) | b0);
      const h = 1 + (((b3 & 0x0f) << 10) | (b2 << 2) | ((b1 & 0xc0) >> 6));
      return { w, h, fmt: 'webp' };
    }
  }
  return null;
}

function inspectImage(filePath) {
  const buf = fs.readFileSync(filePath);
  const sizeKB = +(buf.length / 1024).toFixed(1);
  const dims = parsePngDims(buf) || parseJpegDims(buf) || parseWebpDims(buf);
  if (!dims || !dims.w || !dims.h) {
    return { w: null, h: null, ar: null, sizeKB, fmt: 'unknown' };
  }
  return { ...dims, ar: +(dims.w / dims.h).toFixed(2), sizeKB };
}

function collectTrendImages(node, hoodKey, trail, out) {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node)) {
    node.forEach((item, idx) => collectTrendImages(item, hoodKey, `${trail}[${idx}]`, out));
    return;
  }
  for (const [k, v] of Object.entries(node)) {
    if ((k === 'tilePhoto' || k === 'photo' || k === 'image') && typeof v === 'string' && v.trim()) {
      out.push({ tier: 'secondary', kind: 'trend', hood: hoodKey, slot: `${trail}.${k}`, src: v.trim() });
    } else if (v && typeof v === 'object') {
      collectTrendImages(v, hoodKey, `${trail}.${k}`, out);
    }
  }
}

function normalizeLocalPath(src) {
  const trimmed = src.trim();
  if (trimmed.startsWith(SITE_ORIGIN + '/')) {
    return trimmed.slice(SITE_ORIGIN.length).split('?')[0].split('#')[0];
  }
  if (/^https?:\/\//i.test(trimmed)) return null;
  if (trimmed.startsWith('/')) return trimmed.split('?')[0].split('#')[0];
  return null;
}

const refs = [];

for (const h of getAllLondonNeighbourhoods()) {
  if (h.heroImage) refs.push({ tier: 'primary', kind: 'hero', hood: h.slug, slot: 'heroImage', src: h.heroImage });
  if (h.heroPhoto) refs.push({ tier: 'primary', kind: 'hero', hood: h.slug, slot: 'heroPhoto', src: h.heroPhoto });
  for (const [bk, beat] of Object.entries(h.storyBeats || {})) {
    for (const side of ['left', 'right']) {
      if (beat?.[side]?.photo) {
        refs.push({ tier: 'primary', kind: 'vibe-match', hood: h.slug, slot: `${bk}.${side}`, src: beat[side].photo });
      }
    }
  }
  for (const st of h.stays || []) {
    if (st.image) refs.push({ tier: 'secondary', kind: 'stay', hood: h.slug, slot: st.id, src: st.image });
  }
  for (const g of h.gems || []) {
    if (g.image) refs.push({ tier: 'secondary', kind: 'gem', hood: h.slug, slot: g.id, src: g.image });
  }
}

for (const [hoodKey, sig] of Object.entries(ATMOSVIBE_TREND_SIGNALS || {})) {
  collectTrendImages(sig, hoodKey, hoodKey, refs);
}

for (const c of LONDON_COMPARISONS || []) {
  if (c.ogImage) {
    refs.push({ tier: 'secondary', kind: 'compare-og', hood: c.neighbourhoodSlug, slot: c.slug, src: c.ogImage });
  }
}

for (const [sceneId, scene] of Object.entries(ALL_EXPLORE_SCENES || {})) {
  if (scene?.previewImage) {
    refs.push({ tier: 'secondary', kind: 'scout-3d', hood: scene.hoodSlug || 'south-bank', slot: sceneId, src: scene.previewImage });
  }
}

const hardFails = [];
const warnings = [];
const externalByHost = new Map();
const localChecked = new Map();
const warningSeen = new Set();

for (const ref of refs) {
  const localPath = normalizeLocalPath(ref.src);
  if (!localPath) {
    try {
      const host = new URL(ref.src).hostname;
      if (!externalByHost.has(host)) externalByHost.set(host, new Set());
      externalByHost.get(host).add(ref.src);
    } catch {
      hardFails.push(`[INVALID URL] ${ref.kind} ${ref.hood}/${ref.slot}: ${ref.src}`);
    }
    continue;
  }

  const absPath = path.join(PUBLIC_DIR, localPath.replace(/^\/+/, ''));
  if (!fs.existsSync(absPath)) {
    hardFails.push(`[MISSING] ${ref.kind} ${ref.hood}/${ref.slot} -> ${localPath}`);
    continue;
  }

  let info = localChecked.get(localPath);
  if (!info) {
    info = inspectImage(absPath);
    localChecked.set(localPath, info);
  }

  if (!info.w || !info.h) {
    hardFails.push(`[CORRUPT HEADER] ${ref.kind} ${ref.hood}/${ref.slot} -> ${localPath} (${info.sizeKB} KB)`);
    continue;
  }

  if (ref.tier === 'primary') {
    const reasons = [];
    if (info.w < 1080) reasons.push(`width ${info.w} < 1080`);
    if (info.h < 640) reasons.push(`height ${info.h} < 640`);
    if (info.sizeKB < 80) reasons.push(`size ${info.sizeKB}KB < 80KB`);
    if (info.sizeKB > 1500) reasons.push(`size ${info.sizeKB}KB > 1500KB`);
    if (info.ar < 0.55 || info.ar > 2.4) reasons.push(`aspect ${info.ar} outside [0.55, 2.4]`);
    if (reasons.length) {
      hardFails.push(`[PRIMARY FAIL] ${ref.kind} ${ref.hood}/${ref.slot} (${localPath}): ${reasons.join(', ')}`);
    } else if (info.ar < 0.75) {
      const warnKey = `portrait|${localPath}|${info.w}x${info.h}`;
      if (!warningSeen.has(warnKey)) {
        warningSeen.add(warnKey);
        warnings.push(`[PORTRAIT CROP CHECK] ${localPath} is ${info.w}x${info.h} (ar ${info.ar}) — first used by ${ref.kind} ${ref.hood}/${ref.slot}`);
      }
    }
  } else {
    const reasons = [];
    if (info.w < 800) reasons.push(`width ${info.w} < 800`);
    if (info.sizeKB < 45) reasons.push(`size ${info.sizeKB}KB < 45KB`);
    if (info.sizeKB > 1500) reasons.push(`size ${info.sizeKB}KB > 1500KB`);
    if (reasons.length) {
      hardFails.push(`[SECONDARY FAIL] ${ref.kind} ${ref.hood}/${ref.slot} (${localPath}): ${reasons.join(', ')}`);
    } else if (info.w < 1080) {
      const warnKey = `${localPath}|${info.w}x${info.h}`;
      if (!warningSeen.has(warnKey)) {
        warningSeen.add(warnKey);
        warnings.push(`[UPGRADE CANDIDATE] ${localPath} is ${info.w}x${info.h} (${info.sizeKB} KB) — first used by ${ref.kind} ${ref.hood}/${ref.slot}`);
      }
    }
  }
}

let mediaCredits = {};
if (fs.existsSync(MEDIA_CREDITS_PATH)) {
  mediaCredits = JSON.parse(fs.readFileSync(MEDIA_CREDITS_PATH, 'utf8'));
}

// Verify licence compliance & credit coverage across local /media/ and /assets/vibe-match/ assets
let creditsChecked = 0;
for (const [assetPath, meta] of Object.entries(mediaCredits)) {
  const lic = String(meta?.license || '');
  if (/\bNC\b|\bND\b|non-?commercial|no-?deriv/i.test(lic)) {
    hardFails.push(`[LICENCE FAIL] ${assetPath} has non-commercial/no-deriv licence: ${lic}`);
  }
  creditsChecked++;
}
for (const localPath of localChecked.keys()) {
  if (!localPath.startsWith('/media/') && !localPath.startsWith('/assets/vibe-match/')) continue;
  if (localPath.includes('/teleport/')) continue;
  const meta = mediaCredits[localPath];
  if (!meta) {
    warnings.push(`[MISSING CREDIT] ${localPath} has no entry in src/data/mediaCredits.json`);
  } else if (!meta.author || !meta.license || !meta.licenseUrl || !meta.sourceUrl) {
    warnings.push(`[INCOMPLETE CREDIT] ${localPath} is missing author/license/licenseUrl/sourceUrl in src/data/mediaCredits.json`);
  }
}

let totalExtUnique = 0;
for (const set of externalByHost.values()) totalExtUnique += set.size;

console.log('=== Travelvrse Media Quality Audit ===');
console.log(`Total image refs audited : ${refs.length}`);
console.log(`Unique local assets ok   : ${localChecked.size}`);
console.log(`Credit entries checked   : ${creditsChecked}`);
console.log(`Unique external URLs     : ${totalExtUnique}`);
console.log(`Hard failures            : ${hardFails.length}`);
console.log(`Advisory warnings        : ${warnings.length}`);

if (externalByHost.size) {
  console.log('\nExternal hotlink domains (advisory):');
  for (const [host, urls] of [...externalByHost.entries()].sort((a, b) => b[1].size - a[1].size)) {
    console.log(`  - ${host}: ${urls.size} unique URL(s)`);
  }
}

if (warnings.length) {
  console.log('\nAdvisory Warnings (800 <= width < 1080 on secondary assets):');
  warnings.forEach((w) => console.log(`  ! ${w}`));
}

if (hardFails.length) {
  console.log('\nHARD FAILURES:');
  hardFails.forEach((f) => console.log(`  X ${f}`));
  process.exit(1);
}

if (STRICT && warnings.length) {
  console.log('\nStrict mode enabled: failing on advisory warnings.');
  process.exit(1);
}

console.log('\nPASS: All local media passed Travelvrse technical quality gates.');
