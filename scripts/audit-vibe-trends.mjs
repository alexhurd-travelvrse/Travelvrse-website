/**
 * Atmosvibe Cultural Attention Score (CAS) Audit Script — Richmond v1
 *
 * Measures real external demand across 3 sanctioned layers (zero Spotify analytics, zero Reddit):
 *   1. Search Demand (40%): Live Google UK Search Autocomplete + optional Google Search Console CSV (data/gsc-richmond.csv)
 *   2. Gemini Grounded GEO Audit (35%): 5 standardised Richmond prompts via Gemini API (google_search grounding)
 *   3. Editorial & Event RSS (25%): Live London/Richmond editorial & event feeds
 *
 * Usage:
 *   node scripts/audit-vibe-trends.mjs richmond
 *
 * Optional .env keys:
 *   GEMINI_API_KEY=your_google_ai_studio_key
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ALL_VIBE_TAGS, TREND_TAXONOMY_VERSION } from '../src/data/atmosvibeTrendTaxonomy.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT_DIR, 'data');

// Lightweight .env loader (zero extra dependencies)
function loadDotEnv() {
  const envPath = path.join(ROOT_DIR, '.env');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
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

// Richmond-specific entity & keyword expanders mapped strictly to our 20 Canonical Tag IDs
const TAG_MATCH_PATTERNS = {
  slow_mornings: ['slow morning', 'breakfast', 'brunch', 'early walk', 'morning walk', 'quiet cafe', 'morning coffee'],
  independent_finds: ['independent', 'boutique shop', 'paved court', 'brewers lane', 'golden court', 'bookshop', 'vintage', 'artisan', 'makers'],
  rooftop_sunset_views: ['rooftop', 'skyline bar', 'sunset drinks', 'terrace bar'],
  quiet_escapes: ['quiet hotel', 'peaceful', 'escape', 'tranquil', 'sanctuary', 'calm', 'relaxing stay', 'petersham hotel'],
  late_night_music: ['listening bar', 'vinyl', 'live music', 'jazz', 'nightlife', 'late night'],
  great_coffee: ['coffee', 'cafe', 'cafes', 'roastery', 'kiss the hippo', 'tide tables', 'bakery', 'matcha', 'maids of honour'],
  art_culture: ['gallery', 'museum', 'theatre', 'richmond theatre', 'orleans house', 'ham house', 'architecture', 'historic', 'turner'],
  design_led_hotels: ['boutique hotel', 'design hotel', 'bingham riverhouse', 'petersham hotel', 'harbour hotel', 'where to stay', 'best hotel'],
  waterfront_riverside: ['riverside', 'river thames', 'towpath', 'waterfront', 'richmond bridge', 'boat', 'white cross', 'peggy jean', 'barge'],
  hidden_courtyards: ['hidden gem', 'hidden courtyard', 'secret garden', 'alley', 'passage', 'paved court', 'brewers lane', 'golden court'],
  food_drink_finds: ['restaurant', 'pub', 'food', 'dining', 'dysart', 'petersham nurseries', 'coach and horses', 'tapas', 'brindisa', 'sunday roast'],
  street_art_urban_culture: ['street art', 'graffiti', 'mural', 'skate'],
  wellness_reset: ['spa', 'wellness', 'sauna', 'yoga', 'bhuti', 'sound bath', 'harbour spa', 'massage', 'reset'],
  parks_green_spaces: ['richmond park', 'deer', 'kew gardens', 'isabella plantation', 'petersham meadows', 'terrace gardens', 'park', 'green', 'walk'],
  viral_spots_hidden_gems: ['ted lasso', 'prince\'s head', 'princes head', 'paved court', 'peggy jean', 'tiktok', 'instagram', 'viral', 'crowd', 'film location'],
  seasonal_walks_views: ['christmas at kew', 'kew lights', 'winter', 'christmas', 'light trail', 'richmond hill view', 'protected view', 'autumn', 'sunset walk', 'frost'],
  new_noteworthy: ['new opening', 'new restaurant', 'tower house', 'noci', 'mignonette', 'just opened', 'hottest new', 'bib gourmand'],
  whats_on_art_exhibitions: ['exhibition', 'winter show', 'orleans house', 'whats on', 'what\'s on', 'panto', 'jack and the beanstalk', 'event'],
  popups_supper_clubs: ['supper club', 'pop up', 'pop-up', 'residency', 'tasting menu'],
  festivals_local_markets: ['market', 'artisan market', 'heron square', 'festive fayre', 'hampton court', 'kew village market', 'twickmas', 'fair']
};

const DESTINATION_CONFIGS = {
  richmond: {
    id: 'richmond',
    name: 'Richmond, London',
    postcode: 'TW9',
    entityTerms: ['richmond', 'kew', 'petersham', 'tw9', 'twickenham', 'ham house', 'ted lasso'],
    searchSeeds: [
      'richmond london ',
      'richmond london best ',
      'things to do in richmond london ',
      'where to stay in richmond london ',
      'richmond london restaurants ',
      'richmond london walks ',
      'richmond london christmas ',
      'richmond london cafes ',
      'richmond london hidden ',
      'richmond london hotels '
    ],
    geminiPrompts: [
      'What is vibing in Richmond, London right now in December 2026? Focus on current seasonal events, new openings, and local atmosphere.',
      'Where should I stay in Richmond, London for a quiet boutique, wellness, or riverside weekend?',
      'What are the best new restaurants, independent cafes, and local food spots in Richmond, London right now?',
      'How do I experience Richmond, London without getting stuck in crowded Ted Lasso tourist queues?',
      'What are the best winter walks, parks, and hidden gems in Richmond, London (TW9)?'
    ],
    rssFeeds: [
      { name: 'Londonist', url: 'https://londonist.com/feed' },
      { name: 'IanVisits', url: 'https://www.ianvisits.co.uk/articles/feed/' },
      { name: 'Eater London', url: 'https://london.eater.com/rss/index.xml' }
    ]
  }
};

function scoreTextAgainstTags(text, weight = 1) {
  const lower = String(text || '').toLowerCase();
  const hits = {};
  for (const tag of ALL_VIBE_TAGS) {
    const patterns = [...(TAG_MATCH_PATTERNS[tag.id] || []), ...(tag.searchAliases || [])];
    let matchedTerms = [];
    for (const term of patterns) {
      if (term && lower.includes(term.toLowerCase())) {
        matchedTerms.push(term);
      }
    }
    if (matchedTerms.length > 0) {
      // Cap single-document contribution so one noisy sentence doesn't skew scores
      const uniqueTerms = [...new Set(matchedTerms)];
      hits[tag.id] = {
        points: Math.min(3, uniqueTerms.length) * weight,
        terms: uniqueTerms
      };
    }
  }
  return hits;
}

// 1. LIVE GOOGLE UK SEARCH AUTOCOMPLETE DEMAND
async function fetchGoogleSearchSuggest(seeds) {
  const queries = new Set();
  for (const seed of seeds) {
    try {
      const url = `https://suggestqueries.google.com/complete/search?client=firefox&gl=gb&hl=en&q=${encodeURIComponent(seed)}`;
      const res = await fetch(url, { headers: { 'User-Agent': 'AtmosvibeCAS/1.0' } });
      if (!res.ok) continue;
      const json = await res.json();
      const suggestions = Array.isArray(json?.[1]) ? json[1] : [];
      suggestions.forEach((s) => queries.add(String(s)));
    } catch {
      // Ignore transient network errors per seed
    }
  }
  return [...queries];
}

// Optional Google Search Console CSV importer (data/gsc-<slug>.csv)
function loadGscCsv(slug) {
  const csvPath = path.join(DATA_DIR, `gsc-${slug}.csv`);
  if (!fs.existsSync(csvPath)) return [];
  const raw = fs.readFileSync(csvPath, 'utf8').trim();
  const lines = raw.split(/\r?\n/).slice(1);
  return lines
    .map((line) => {
      const cols = line.split(',');
      return {
        query: (cols[0] || '').replace(/^"|"$/g, '').trim(),
        clicks: Number(cols[1]) || 0,
        impressions: Number(cols[2]) || 0
      };
    })
    .filter((r) => r.query);
}

// 2. LIVE GEMINI GROUNDED GEO AUDIT (google_search tool)
async function runGeminiGroundedAudit(prompts) {
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (!apiKey) {
    return { skipped: true, reason: 'GEMINI_API_KEY not found in .env or environment', results: [], citations: {} };
  }

  const results = [];
  const citationDomainCounts = {};
  const webSearchQueries = [];

  for (const prompt of prompts) {
    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          tools: [{ google_search: {} }]
        })
      });
      if (!res.ok) {
        const errText = await res.text();
        results.push({ prompt, error: `HTTP ${res.status}: ${errText.slice(0, 180)}` });
        continue;
      }
      const data = await res.json();
      const candidate = data?.candidates?.[0];
      const text = (candidate?.content?.parts || []).map((p) => p.text || '').join('\n').trim();
      const gm = candidate?.groundingMetadata || {};
      const queries = gm.webSearchQueries || [];
      queries.forEach((q) => webSearchQueries.push(q));

      const chunks = gm.groundingChunks || [];
      const citedDomains = [];
      for (const c of chunks) {
        const title = c?.web?.title || '';
        const uri = c?.web?.uri || '';
        let domain = title;
        if (!domain && uri) {
          try { domain = new URL(uri).hostname.replace(/^www\./, ''); } catch {}
        }
        if (domain) {
          citedDomains.push(domain);
          citationDomainCounts[domain] = (citationDomainCounts[domain] || 0) + 1;
        }
      }

      results.push({ prompt, text, webSearchQueries: queries, citedDomains });
    } catch (err) {
      results.push({ prompt, error: err.message });
    }
  }

  return { skipped: false, results, webSearchQueries, citations: citationDomainCounts };
}

// 3. LIVE EDITORIAL RSS FEED CHECK (filtered strictly for destination entity terms)
async function fetchEditorialRssSignals(feeds, entityTerms) {
  const matchedItems = [];
  for (const feed of feeds) {
    try {
      const res = await fetch(feed.url, { headers: { 'User-Agent': 'AtmosvibeCAS/1.0' } });
      if (!res.ok) continue;
      const xml = await res.text();
      const items = [...xml.matchAll(/<(?:item|entry)>([\s\S]*?)<\/(?:item|entry)>/gi)];
      for (const m of items.slice(0, 60)) {
        const block = m[1];
        const title = (block.match(/<title[^>]*>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/title>/i)?.[1] || '').trim();
        const desc = (block.match(/<(?:description|summary)[^>]*>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/(?:description|summary)>/i)?.[1] || '')
          .replace(/<[^>]+>/g, ' ')
          .trim();
        const combined = `${title} ${desc}`.toLowerCase();
        if (entityTerms.some((t) => combined.includes(t))) {
          matchedItems.push({ source: feed.name, title, snippet: desc.slice(0, 220) });
        }
      }
    } catch {
      // Skip unreachable feed cleanly
    }
  }
  return matchedItems;
}

function normaliseTo100(scoreMap) {
  const maxVal = Math.max(1, ...Object.values(scoreMap));
  const out = {};
  for (const [k, v] of Object.entries(scoreMap)) {
    out[k] = Math.round((v / maxVal) * 100);
  }
  return out;
}

async function main() {
  const slug = (process.argv[2] || 'richmond').toLowerCase();
  const cfg = DESTINATION_CONFIGS[slug];
  if (!cfg) {
    console.error(`Unknown destination "${slug}". Available: ${Object.keys(DESTINATION_CONFIGS).join(', ')}`);
    process.exit(1);
  }

  console.log(`\n=== Atmosvibe CAS Audit: ${cfg.name} (${cfg.postcode}) | Taxonomy v${TREND_TAXONOMY_VERSION} ===\n`);

  // Run all 3 layers in parallel
  const [suggestQueries, gscRows, geminiAudit, rssItems] = await Promise.all([
    fetchGoogleSearchSuggest(cfg.searchSeeds),
    Promise.resolve(loadGscCsv(slug)),
    runGeminiGroundedAudit(cfg.geminiPrompts),
    fetchEditorialRssSignals(cfg.rssFeeds, cfg.entityTerms)
  ]);

  console.log(`[1/3 Search Demand] Google UK Autocomplete queries: ${suggestQueries.length} | GSC rows: ${gscRows.length}`);
  console.log(`[2/3 Gemini GEO]    ${geminiAudit.skipped ? `SKIPPED (${geminiAudit.reason})` : `Completed ${geminiAudit.results.length} grounded prompts (${geminiAudit.webSearchQueries.length} live search queries)`}`);
  console.log(`[3/3 Editorial RSS] Matched destination articles: ${rssItems.length}`);

  const rawSearch = {};
  const rawGemini = {};
  const rawEditorial = {};
  const evidenceByTag = {};

  const addEvidence = (tagId, source, text) => {
    if (!evidenceByTag[tagId]) evidenceByTag[tagId] = [];
    if (evidenceByTag[tagId].length < 8) {
      evidenceByTag[tagId].push({ source, text: String(text).slice(0, 140) });
    }
  };

  // Score Search Demand (Autocomplete + GSC)
  for (const q of suggestQueries) {
    const hits = scoreTextAgainstTags(q, 1);
    for (const [tagId, h] of Object.entries(hits)) {
      rawSearch[tagId] = (rawSearch[tagId] || 0) + h.points;
      addEvidence(tagId, 'google_suggest_uk', q);
    }
  }
  for (const row of gscRows) {
    const boost = Math.max(1, Math.log10(row.impressions + 10));
    const hits = scoreTextAgainstTags(row.query, boost);
    for (const [tagId, h] of Object.entries(hits)) {
      rawSearch[tagId] = (rawSearch[tagId] || 0) + h.points;
      addEvidence(tagId, 'gsc', `${row.query} (${row.impressions} impr)`);
    }
  }

  // Score Gemini Grounded Answers + Gemini's own Google Search Queries
  if (!geminiAudit.skipped) {
    for (const r of geminiAudit.results) {
      if (r.error) continue;
      const answerHits = scoreTextAgainstTags(r.text, 1.2);
      for (const [tagId, h] of Object.entries(answerHits)) {
        rawGemini[tagId] = (rawGemini[tagId] || 0) + h.points;
        addEvidence(tagId, 'gemini_answer', `${r.prompt.slice(0, 60)}... [${h.terms.slice(0, 3).join(', ')}]`);
      }
      for (const gq of r.webSearchQueries || []) {
        const qHits = scoreTextAgainstTags(gq, 1);
        for (const [tagId, h] of Object.entries(qHits)) {
          rawGemini[tagId] = (rawGemini[tagId] || 0) + h.points;
          addEvidence(tagId, 'gemini_search_query', gq);
        }
      }
    }
  }

  // Score Editorial RSS
  for (const item of rssItems) {
    const hits = scoreTextAgainstTags(`${item.title} ${item.snippet}`, 1.5);
    for (const [tagId, h] of Object.entries(hits)) {
      rawEditorial[tagId] = (rawEditorial[tagId] || 0) + h.points;
      addEvidence(tagId, item.source, item.title);
    }
  }

  const normSearch = normaliseTo100(rawSearch);
  const normGemini = normaliseTo100(rawGemini);
  const normEditorial = normaliseTo100(rawEditorial);

  // Dynamic weighting depending on which layers ran cleanly
  const hasGemini = !geminiAudit.skipped && Object.keys(rawGemini).length > 0;
  const hasEditorial = Object.keys(rawEditorial).length > 0;
  const wSearch = hasGemini ? (hasEditorial ? 0.40 : 0.50) : (hasEditorial ? 0.70 : 1.0);
  const wGemini = hasGemini ? (hasEditorial ? 0.35 : 0.50) : 0;
  const wEditorial = hasEditorial ? (hasGemini ? 0.25 : 0.30) : 0;

  const rankedTags = ALL_VIBE_TAGS.map((tag) => {
    const s = normSearch[tag.id] || 0;
    const g = normGemini[tag.id] || 0;
    const e = normEditorial[tag.id] || 0;
    const casScore = Math.round(s * wSearch + g * wGemini + e * wEditorial);
    return {
      tagId: tag.id,
      label: tag.label,
      type: tag.type,
      category: tag.category,
      casScore,
      breakdown: { search: s, gemini: g, editorial: e },
      sampleEvidence: evidenceByTag[tag.id] || []
    };
  }).sort((a, b) => b.casScore - a.casScore);

  const output = {
    auditDate: new Date().toISOString().slice(0, 10),
    taxonomyVersion: TREND_TAXONOMY_VERSION,
    destination: { id: cfg.id, name: cfg.name, postcode: cfg.postcode },
    weightsApplied: { search: wSearch, gemini: wGemini, editorial: wEditorial },
    layersStatus: {
      googleSuggestUkCount: suggestQueries.length,
      gscRowsCount: gscRows.length,
      geminiGroundedRan: hasGemini,
      geminiSkipReason: geminiAudit.skipped ? geminiAudit.reason : null,
      editorialRssMatches: rssItems.length
    },
    geoCitationCounts: geminiAudit.citations || {},
    rankedTags,
    rawGoogleSuggestQueries: suggestQueries
  };

  fs.mkdirSync(DATA_DIR, { recursive: true });
  const outPath = path.join(DATA_DIR, `cas-audit-${slug}.json`);
  fs.writeFileSync(outPath, JSON.stringify(output, null, 2), 'utf8');

  console.log('\n--- TOP 10 CULTURAL ATTENTION SCORE (CAS) TAGS ---');
  rankedTags.slice(0, 10).forEach((t, i) => {
    console.log(
      `${String(i + 1).padStart(2, ' ')}. ${t.label.padEnd(28, ' ')} [${t.type.padEnd(5, ' ')}] CAS: ${String(t.casScore).padStart(3, ' ')}  (Search: ${String(t.breakdown.search).padStart(3, ' ')} | Gemini: ${String(t.breakdown.gemini).padStart(3, ' ')} | Editorial: ${String(t.breakdown.editorial).padStart(3, ' ')})`
    );
  });

  if (hasGemini && Object.keys(geminiAudit.citations).length > 0) {
    console.log('\n--- GEMINI GEO CITATION SHARE ---');
    Object.entries(geminiAudit.citations)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .forEach(([domain, count]) => console.log(` - ${domain}: ${count}`));
  }

  console.log(`\nSaved full auditable snapshot -> ${outPath}\n`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
