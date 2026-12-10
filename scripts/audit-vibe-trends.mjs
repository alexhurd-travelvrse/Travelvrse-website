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
  hidden_gems: ['ted lasso', 'prince\'s head', 'princes head', 'paved court', 'peggy jean', 'tiktok', 'instagram', 'viral', 'crowd', 'film location', 'hidden gem'],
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
    socialPrompts: [
      'What specific spots, cafes, restaurants, markets or walks in Richmond, London are currently trending on TikTok and Instagram Reels in late 2025 and 2026? Exclude Reddit and Spotify.',
      'What Richmond, London hidden gems, viral food spots, seasonal lights or day-trip itineraries are YouTube travel vloggers and TikTok creators featuring most right now? Exclude Reddit and Spotify.'
    ],
    rssFeeds: [
      {
        name: 'Google News UK (Richmond Dining & Openings)',
        url: 'https://news.google.com/rss/search?q=%22Richmond%22+London+(restaurant+OR+cafe+OR+hotel+OR+pub+OR+opening)&hl=en-GB&gl=GB&ceid=GB:en'
      },
      {
        name: 'Google News UK (Richmond Events & Kew)',
        url: 'https://news.google.com/rss/search?q=%22Richmond%22+London+(%22Christmas+at+Kew%22+OR+market+OR+exhibition+OR+%22Richmond+Park%22+OR+walk)&hl=en-GB&gl=GB&ceid=GB:en'
      }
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

  // Run all 4 layers in parallel
  const [suggestQueries, gscRows, geminiAudit, socialAudit, rssItems] = await Promise.all([
    fetchGoogleSearchSuggest(cfg.searchSeeds),
    Promise.resolve(loadGscCsv(slug)),
    runGeminiGroundedAudit(cfg.geminiPrompts),
    runGeminiGroundedAudit(cfg.socialPrompts || []),
    fetchEditorialRssSignals(cfg.rssFeeds, cfg.entityTerms)
  ]);

  console.log(`[1/4 Search Demand] Google UK Autocomplete queries: ${suggestQueries.length} | GSC rows: ${gscRows.length}`);
  console.log(`[2/4 Gemini GEO]    ${geminiAudit.skipped ? `SKIPPED (${geminiAudit.reason})` : `Completed ${geminiAudit.results.length} grounded prompts (${geminiAudit.webSearchQueries.length} live search queries)`}`);
  console.log(`[3/4 Editorial RSS] Matched Richmond editorial articles: ${rssItems.length}`);
  console.log(`[4/4 Social Pulse]  ${socialAudit.skipped ? `SKIPPED (${socialAudit.reason})` : `Completed ${socialAudit.results.length} TikTok/IG/YouTube grounded prompts (${socialAudit.webSearchQueries.length} live search queries)`}`);

  const rawSearch = {};
  const rawGemini = {};
  const rawEditorial = {};
  const rawSocial = {};
  const evidenceByTag = {};

  const addEvidence = (tagId, source, text) => {
    if (!evidenceByTag[tagId]) evidenceByTag[tagId] = [];
    if (evidenceByTag[tagId].length < 10) {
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
        addEvidence(tagId, 'gemini_answer', `${r.prompt.slice(0, 56)}... [${h.terms.slice(0, 3).join(', ')}]`);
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

  // Score Editorial RSS (Google News UK Richmond Editorial)
  for (const item of rssItems) {
    const hits = scoreTextAgainstTags(`${item.title} ${item.snippet}`, 1.5);
    for (const [tagId, h] of Object.entries(hits)) {
      rawEditorial[tagId] = (rawEditorial[tagId] || 0) + h.points;
      addEvidence(tagId, item.source, item.title);
    }
  }

  // Score Social Pulse (TikTok / Instagram / YouTube grounded discovery)
  if (!socialAudit.skipped) {
    for (const r of socialAudit.results) {
      if (r.error) continue;
      const socialHits = scoreTextAgainstTags(r.text, 1.2);
      for (const [tagId, h] of Object.entries(socialHits)) {
        rawSocial[tagId] = (rawSocial[tagId] || 0) + h.points;
        addEvidence(tagId, 'social_pulse', `[${h.terms.slice(0, 4).join(', ')}]`);
      }
    }
  }

  const normSearch = normaliseTo100(rawSearch);
  const normGemini = normaliseTo100(rawGemini);
  const normEditorial = normaliseTo100(rawEditorial);
  const normSocial = normaliseTo100(rawSocial);

  // Clean 4-pillar weighting: Search 30% + Gemini GEO 30% + Editorial 20% + Social 20%
  // (Automatically re-normalises if any pillar had 0 data)
  const rawWeights = {
    search: Object.keys(rawSearch).length > 0 ? 0.30 : 0,
    gemini: Object.keys(rawGemini).length > 0 ? 0.30 : 0,
    editorial: Object.keys(rawEditorial).length > 0 ? 0.20 : 0,
    social: Object.keys(rawSocial).length > 0 ? 0.20 : 0
  };
  const totalW = Object.values(rawWeights).reduce((a, b) => a + b, 0) || 1;
  const wSearch = +(rawWeights.search / totalW).toFixed(2);
  const wGemini = +(rawWeights.gemini / totalW).toFixed(2);
  const wEditorial = +(rawWeights.editorial / totalW).toFixed(2);
  const wSocial = +(rawWeights.social / totalW).toFixed(2);

  const rankedTags = ALL_VIBE_TAGS.map((tag) => {
    const s = normSearch[tag.id] || 0;
    const g = normGemini[tag.id] || 0;
    const e = normEditorial[tag.id] || 0;
    const soc = normSocial[tag.id] || 0;
    const casScore = Math.round(s * wSearch + g * wGemini + e * wEditorial + soc * wSocial);
    return {
      tagId: tag.id,
      label: tag.label,
      type: tag.type,
      category: tag.category,
      casScore,
      breakdown: { search: s, gemini: g, editorial: e, social: soc },
      sampleEvidence: evidenceByTag[tag.id] || []
    };
  }).sort((a, b) => b.casScore - a.casScore);

  const output = {
    auditDate: new Date().toISOString().slice(0, 10),
    taxonomyVersion: TREND_TAXONOMY_VERSION,
    destination: { id: cfg.id, name: cfg.name, postcode: cfg.postcode },
    weightsApplied: { search: wSearch, gemini: wGemini, editorial: wEditorial, social: wSocial },
    layersStatus: {
      googleSuggestUkCount: suggestQueries.length,
      gscRowsCount: gscRows.length,
      geminiGroundedRan: Object.keys(rawGemini).length > 0,
      editorialRssMatches: rssItems.length,
      socialPulseRan: Object.keys(rawSocial).length > 0
    },
    geoCitationCounts: geminiAudit.citations || {},
    socialCitationCounts: socialAudit.citations || {},
    rankedTags,
    rawGoogleSuggestQueries: suggestQueries
  };

  fs.mkdirSync(DATA_DIR, { recursive: true });
  const outPath = path.join(DATA_DIR, `cas-audit-${slug}.json`);
  fs.writeFileSync(outPath, JSON.stringify(output, null, 2), 'utf8');

  console.log('\n--- TOP 12 CULTURAL ATTENTION SCORE (CAS) TAGS (4-PILLAR) ---');
  rankedTags.slice(0, 12).forEach((t, i) => {
    console.log(
      `${String(i + 1).padStart(2, ' ')}. ${t.label.padEnd(28, ' ')} [${t.type.padEnd(5, ' ')}] CAS: ${String(t.casScore).padStart(3, ' ')}  (Search:${String(t.breakdown.search).padStart(3, ' ')} | Gemini:${String(t.breakdown.gemini).padStart(3, ' ')} | Edit:${String(t.breakdown.editorial).padStart(3, ' ')} | Social:${String(t.breakdown.social).padStart(3, ' ')})`
    );
  });

  if (Object.keys(geminiAudit.citations).length > 0) {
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
