/**
 * Compiles all data/cas-audit-<slug>.json snapshots into a single clean ES module
 * (src/data/atmosvibeCasSnapshots.js) consumed by the Atmosvibe Partner & DMO Intelligence Report.
 *
 * Run after any audit-vibe-trends.mjs run:
 *   node scripts/sync-cas-snapshots.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { VIBE_TAG_BY_ID } from '../src/data/atmosvibeTrendTaxonomy.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT_DIR, 'data');
const OUT_FILE = path.join(ROOT_DIR, 'src', 'data', 'atmosvibeCasSnapshots.js');

const SLUGS = ['richmond', 'south-bank', 'fulham-putney', 'borough-bermondsey', 'soho', 'shoreditch'];

function classifySourcePattern(b) {
  const s = b.search || 0;
  const g = b.gemini || 0;
  const e = b.editorial || 0;
  const soc = b.social || 0;
  const highCount = [s, g, e, soc].filter((v) => v >= 60).length;

  if (highCount >= 3) return { id: 'consensus', label: 'Multi-Channel Consensus' };
  if (s >= 65 && g <= 25) return { id: 'geo_gap', label: 'Search Demand / AI Gap' };
  if (soc >= 75 && s <= 25) return { id: 'social_hype', label: 'Social-Led Hype' };
  if (g >= 60 && s <= 20) return { id: 'ai_curated', label: 'AI & Editorial Led' };
  if (e >= 60 && soc <= 30) return { id: 'editorial_led', label: 'Editorial & Calendar Led' };
  if (s >= 50) return { id: 'search_led', label: 'Search-Led Demand' };
  return { id: 'emerging', label: 'Emerging Signal' };
}

const snapshots = {};

for (const slug of SLUGS) {
  const filePath = path.join(DATA_DIR, `cas-audit-${slug}.json`);
  if (!fs.existsSync(filePath)) continue;
  const raw = JSON.parse(fs.readFileSync(filePath, 'utf8'));

  const topCitations = Object.entries(raw.geoCitationCounts || {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([domain, count]) => ({ domain, count }));

  snapshots[slug] = {
    auditDate: raw.auditDate,
    taxonomyVersion: raw.taxonomyVersion,
    destination: raw.destination,
    weightsApplied: raw.weightsApplied,
    layersStatus: raw.layersStatus,
    topCitations,
    accommodationAudit: raw.accommodationAudit || null,
    rankedTags: (raw.rankedTags || []).map((t) => ({
      tagId: t.tagId,
      label: VIBE_TAG_BY_ID[t.tagId]?.label || t.label,
      type: t.type,
      category: t.category,
      casScore: t.casScore,
      breakdown: t.breakdown,
      sourcePattern: classifySourcePattern(t.breakdown || {}),
      sampleEvidence: (t.sampleEvidence || []).slice(0, 5)
    }))
  };
}

const content = `/**
 * AUTO-GENERATED from data/cas-audit-*.json via scripts/sync-cas-snapshots.mjs
 * Real 4-pillar Cultural Attention Score (CAS) snapshots across all 6 London neighbourhoods.
 * Zero Spotify analytics, zero Reddit.
 */

export const ATMOSVIBE_CAS_SNAPSHOTS = ${JSON.stringify(snapshots, null, 2)};

export function getCasSnapshot(slug) {
  return ATMOSVIBE_CAS_SNAPSHOTS[slug] || null;
}
`;

fs.writeFileSync(OUT_FILE, content, 'utf8');
console.log(`[sync-cas] Generated ${OUT_FILE} with ${Object.keys(snapshots).length} neighbourhoods.`);
