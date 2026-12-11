/**
 * Atmosvibe Like-for-Like Experience vs. Accommodation Audit
 *
 * Strictly apples-to-apples methodology across all 6 London neighbourhoods
 * (zero Spotify analytics, zero Reddit, zero extra Gemini API cost):
 *
 *   1. Equal-Seed Google UK Search Breadth (5 Experience Seeds vs. 5 All-Stay Seeds):
 *      Exact same instrument, exact same seed budget -> clean % Share of Search Breadth.
 *   2. Single Unified UK Editorial News RSS Sample ("<neighbourhood>" London):
 *      Exact same feed, classified into Experience-led vs. Accommodation-led travel coverage
 *      -> clean % Editorial Share of Voice.
 *   3. Balanced 5-Format Stay Breakdown (3 UK Suggest seeds per format):
 *      Hotels & Boutique | Airbnb & Aparthotels | Hostels & Budget | Spa & Resort | B&Bs & Pubs with Rooms.
 *   4. Landmark-Proximity ("Hotels Near X") live UK Suggest queries.
 *
 * Merges `accommodationAudit` cleanly into each data/cas-audit-<slug>.json file.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT_DIR, 'data');

// Exact 5-vs-5 equal seed templates for Google UK Autocomplete
const EQUAL_EXPERIENCE_SEEDS = [
  '{q} london things to do ',
  '{q} london restaurants ',
  '{q} london walks ',
  '{q} london cafes ',
  '{q} london events '
];

const EQUAL_STAY_SEEDS = [
  '{q} london hotels ',
  'where to stay in {q} london ',
  'airbnb {q} london ',
  'hostels {q} london ',
  'boutique hotels {q} london '
];

// Classification patterns for the single unified Google News UK RSS sample
const EXPERIENCE_NEWS_RE = /\b(restaurant|restaurants|cafe|cafes|coffee|pub|pubs|bar|bars|bakery|food|dining|market|markets|park|garden|gardens|walk|walks|exhibition|gallery|museum|theatre|cinema|concert|festival|music|jazz|shop|shops|boutique|vintage|brunch|rooftop|christmas|lights|trail|spa|sauna|supper club|pop-up|pop up)\b/i;
const STAY_NEWS_RE = /\b(hotel|hotels|boutique hotel|airbnb|hostel|hostels|aparthotel|serviced apartment|resort|bed and breakfast|b&b|guesthouse|guest house|pub with rooms|staycation|overnight stay|accommodation|rooms to stay)\b/i;

const FORMAT_DEFS = [
  {
    id: 'hotels_boutique',
    label: 'Hotels & Boutique Stays',
    shortLabel: 'Hotels',
    color: '#38bdf8',
    seedTemplates: ['{q} london hotels ', 'boutique hotels {q} london ', 'best hotels {q} london '],
    matchTerms: ['hotel', 'hotels', 'boutique hotel', 'luxury hotel', 'design hotel']
  },
  {
    id: 'airbnb_aparthotels',
    label: 'Airbnb & Aparthotels',
    shortLabel: 'Airbnb / Apt',
    color: '#fb7185',
    seedTemplates: ['airbnb {q} london ', 'aparthotel {q} london ', 'serviced apartments {q} london '],
    matchTerms: ['airbnb', 'aparthotel', 'serviced apartment', 'holiday let', 'short stay', 'short term']
  },
  {
    id: 'hostels_budget',
    label: 'Hostels & Budget Stays',
    shortLabel: 'Hostels / Budget',
    color: '#a78bfa',
    seedTemplates: ['hostels {q} london ', 'cheap hotels {q} london ', 'budget hotels {q} london '],
    matchTerms: ['hostel', 'hostels', 'cheap hotel', 'budget hotel', 'backpacker']
  },
  {
    id: 'spa_resort',
    label: 'Spa & Resort Stays',
    shortLabel: 'Spa / Resort',
    color: '#34d399',
    seedTemplates: ['spa hotel {q} london ', 'wellness hotel {q} london ', 'resort {q} london '],
    matchTerms: ['spa hotel', 'spa break', 'wellness hotel', 'resort', 'retreat']
  },
  {
    id: 'bnb_inns',
    label: 'B&Bs & Pubs with Rooms',
    shortLabel: 'B&Bs / Inns',
    color: '#fbbf24',
    seedTemplates: ['bed and breakfast {q} london ', 'pub with rooms {q} london ', 'b&b {q} london '],
    matchTerms: ['bed and breakfast', 'b&b', 'guesthouse', 'guest house', 'pub with rooms', 'inn']
  }
];

const HOODS = [
  {
    slug: 'richmond',
    queryTerm: 'richmond',
    landmarkSeeds: ['hotels near richmond park', 'hotels near kew gardens', 'hotels near richmond station'],
    unifiedRssQuery: '"Richmond" London (visit OR restaurant OR hotel OR park OR market OR cafe OR pub OR walk OR airbnb OR hostel)',
    stayRssQuery: '"Richmond" London (hotel OR airbnb OR hostel OR "pub with rooms" OR "spa hotel" OR aparthotel)'
  },
  {
    slug: 'south-bank',
    queryTerm: 'south bank',
    landmarkSeeds: ['hotels near tate modern', 'hotels near waterloo station', 'hotels near london eye'],
    unifiedRssQuery: '("South Bank" OR Bankside) London (visit OR restaurant OR hotel OR market OR exhibition OR cafe OR walk OR airbnb OR hostel)',
    stayRssQuery: '("South Bank" OR Bankside) London (hotel OR airbnb OR hostel OR aparthotel OR "boutique hotel")'
  },
  {
    slug: 'fulham-putney',
    queryTerm: 'fulham',
    altTerm: 'putney',
    landmarkSeeds: ['hotels near fulham broadway', 'hotels near putney bridge', 'hotels near stamford bridge'],
    unifiedRssQuery: '(Fulham OR Putney) London (visit OR restaurant OR hotel OR pub OR park OR cafe OR walk OR airbnb OR hostel)',
    stayRssQuery: '(Fulham OR Putney) London (hotel OR airbnb OR hostel OR "pub with rooms" OR aparthotel)'
  },
  {
    slug: 'borough-bermondsey',
    queryTerm: 'borough market',
    altTerm: 'bermondsey',
    landmarkSeeds: ['hotels near borough market', 'hotels near london bridge', 'hotels near bermondsey street'],
    unifiedRssQuery: '("Borough Market" OR Bermondsey) London (visit OR restaurant OR hotel OR market OR cafe OR gallery OR airbnb OR hostel)',
    stayRssQuery: '("Borough Market" OR Bermondsey) London (hotel OR airbnb OR hostel OR aparthotel OR "boutique hotel")'
  },
  {
    slug: 'soho',
    queryTerm: 'soho',
    landmarkSeeds: ['hotels near soho london', 'hotels near carnaby street', 'hotels near oxford circus'],
    unifiedRssQuery: '"Soho" London (visit OR restaurant OR hotel OR bar OR music OR cafe OR shop OR airbnb OR hostel)',
    stayRssQuery: '"Soho" London (hotel OR airbnb OR hostel OR aparthotel OR "boutique hotel")'
  },
  {
    slug: 'shoreditch',
    queryTerm: 'shoreditch',
    landmarkSeeds: ['hotels near brick lane', 'hotels near shoreditch high street', 'hotels near old street'],
    unifiedRssQuery: '"Shoreditch" London (visit OR restaurant OR hotel OR market OR bar OR gallery OR shop OR airbnb OR hostel)',
    stayRssQuery: '"Shoreditch" London (hotel OR airbnb OR hostel OR aparthotel OR "boutique hotel")'
  }
];

const US_COLLISION_RE = /\b(va|virginia|bc|canada|melbourne|queens|ny|new york|texas|ky|indiana|california|ohio)\b/i;

async function fetchGoogleSuggestUk(query) {
  try {
    const url = `https://suggestqueries.google.com/complete/search?client=firefox&hl=en-GB&gl=gb&q=${encodeURIComponent(query)}`;
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data?.[1])
      ? data[1].map((s) => String(s).trim().toLowerCase()).filter((s) => s && !US_COLLISION_RE.test(s))
      : [];
  } catch {
    return [];
  }
}

async function fetchGoogleNewsUkTitles(rssQuery) {
  try {
    const url = `https://news.google.com/rss/search?q=${encodeURIComponent(rssQuery)}&hl=en-GB&gl=GB&ceid=GB:en`;
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!res.ok) return [];
    const xml = await res.text();
    const titles = [];
    const re = /<item>[\s\S]*?<title>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/title>/gi;
    let m;
    while ((m = re.exec(xml)) !== null) {
      const clean = m[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim();
      if (clean) titles.push(clean);
    }
    return titles.slice(0, 60);
  } catch {
    return [];
  }
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function run() {
  for (const hood of HOODS) {
    const filePath = path.join(DATA_DIR, `cas-audit-${hood.slug}.json`);
    if (!fs.existsSync(filePath)) {
      console.warn(`[accom] Missing ${filePath}, skipping.`);
      continue;
    }

    const existing = JSON.parse(fs.readFileSync(filePath, 'utf8'));

    // 1. LIKE-FOR-LIKE EQUAL-SEED SEARCH BREADTH (5 Experience Seeds vs. 5 All-Stay Seeds)
    const expSet = new Set();
    for (const tpl of EQUAL_EXPERIENCE_SEEDS) {
      const sug = await fetchGoogleSuggestUk(tpl.replace('{q}', hood.queryTerm));
      sug.forEach((s) => expSet.add(s));
      await sleep(80);
    }

    const staySet = new Set();
    for (const tpl of EQUAL_STAY_SEEDS) {
      const sug = await fetchGoogleSuggestUk(tpl.replace('{q}', hood.queryTerm));
      sug.forEach((s) => staySet.add(s));
      await sleep(80);
    }

    const expSearchCount = expSet.size;
    const staySearchCount = staySet.size;
    const totalEqualSearch = Math.max(1, expSearchCount + staySearchCount);
    const searchExperienceSharePct = Math.round((expSearchCount / totalEqualSearch) * 100);
    const searchStaySharePct = 100 - searchExperienceSharePct;

    // 2. LIKE-FOR-LIKE UNIFIED EDITORIAL SHARE OF VOICE (Single RSS feed)
    const unifiedTitles = await fetchGoogleNewsUkTitles(hood.unifiedRssQuery);
    let edExpCount = 0;
    let edStayCount = 0;
    for (const title of unifiedTitles) {
      const hasExp = EXPERIENCE_NEWS_RE.test(title);
      const hasStay = STAY_NEWS_RE.test(title);
      if (hasExp) edExpCount += 1;
      if (hasStay) edStayCount += 1;
    }
    const totalEdTagged = Math.max(1, edExpCount + edStayCount);
    const editorialExperienceSharePct = Math.round((edExpCount / totalEdTagged) * 100);
    const editorialStaySharePct = 100 - editorialExperienceSharePct;

    // 3. BALANCED 5-FORMAT ACCOMMODATION BREAKDOWN (Exact 3 seeds per format)
    const stayRssTitles = await fetchGoogleNewsUkTitles(hood.stayRssQuery);
    const formats = [];
    let totalFormatQueries = 0;

    for (const fmt of FORMAT_DEFS) {
      const seen = new Set();
      for (const tpl of fmt.seedTemplates) {
        const sug = await fetchGoogleSuggestUk(tpl.replace('{q}', hood.queryTerm));
        sug.forEach((s) => seen.add(s));
        await sleep(80);
      }
      const queries = [...seen];
      totalFormatQueries += queries.length;

      const editorialMatches = stayRssTitles.filter((title) => {
        const low = title.toLowerCase();
        return fmt.matchTerms.some((term) => low.includes(term));
      });

      formats.push({
        id: fmt.id,
        label: fmt.label,
        shortLabel: fmt.shortLabel,
        color: fmt.color,
        ukQueryCount: queries.length,
        editorialCount: editorialMatches.length,
        sampleQueries: queries.slice(0, 6),
        sampleHeadlines: editorialMatches.slice(0, 3)
      });
    }

    // Pure query-breadth share across the 5 formats (exact same 3 seeds each -> 100% like-for-like!)
    const denomFormats = Math.max(1, totalFormatQueries);
    formats.forEach((f) => {
      f.sharePct = Math.round((f.ukQueryCount / denomFormats) * 100);
    });
    const sortedFormats = [...formats].sort((a, b) => b.ukQueryCount - a.ukQueryCount);

    // 4. LANDMARK-PROXIMITY ("Hotels Near X") LIVE UK QUERIES
    const proximityQueries = [];
    for (const lSeed of hood.landmarkSeeds) {
      const sug = await fetchGoogleSuggestUk(lSeed);
      proximityQueries.push({
        seed: lSeed,
        suggestions: sug.slice(0, 5)
      });
      await sleep(80);
    }

    // 5. VIBE-LEVEL POSITIONING COMPARISON (Strictly inside the 20-tag CAS scale)
    const ranked = existing.rankedTags || [];
    const top5Active = ranked.slice(0, 5);
    const stayVibes = ranked.filter((t) => t.category === 'stay_sanctuary');
    const top5VibesAvg = Math.round(top5Active.reduce((s, t) => s + (t.casScore || 0), 0) / Math.max(1, top5Active.length));
    const stayVibeAvg = Math.round(stayVibes.reduce((s, t) => s + (t.casScore || 0), 0) / Math.max(1, stayVibes.length));

    const hotelsFormat = sortedFormats.find((f) => f.id === 'hotels_boutique');
    const airbnbFormat = sortedFormats.find((f) => f.id === 'airbnb_aparthotels');
    const hostelsFormat = sortedFormats.find((f) => f.id === 'hostels_budget');
    const hotelsSharePct = hotelsFormat?.sharePct || 0;
    const altStaySharePct = (airbnbFormat?.sharePct || 0) + (hostelsFormat?.sharePct || 0);

    existing.accommodationAudit = {
      auditedAt: new Date().toISOString().slice(0, 10),
      methodology: 'equal_seed_5v5_search_breadth_plus_unified_rss_share',
      // Like-for-like Search Breadth (5 Experience vs. 5 All-Stay seeds)
      equalSeedSearch: {
        seedsPerSide: 5,
        experienceQueryCount: expSearchCount,
        stayQueryCount: staySearchCount,
        experienceSharePct: searchExperienceSharePct,
        staySharePct: searchStaySharePct,
        sampleExperienceQueries: [...expSet].slice(0, 5),
        sampleStayQueries: [...staySet].slice(0, 5)
      },
      // Like-for-like Unified Editorial Share (1 single RSS sample per neighbourhood)
      unifiedEditorial: {
        totalArticlesSampled: unifiedTitles.length,
        experienceMatches: edExpCount,
        stayMatches: edStayCount,
        experienceSharePct: editorialExperienceSharePct,
        staySharePct: editorialStaySharePct
      },
      // Balanced 5-Format Stay Breakdown (3 seeds per format)
      totalUkStayFormatQueries: totalFormatQueries,
      hotelsSharePct,
      altStaySharePct,
      formats: sortedFormats,
      proximityQueries,
      // Strictly inside the 20-tag CAS scale
      vibePositioning: {
        top5ActiveVibesAvg: top5VibesAvg,
        stayLedVibesAvg: stayVibeAvg,
        gapPts: top5VibesAvg - stayVibeAvg
      }
    };

    fs.writeFileSync(filePath, JSON.stringify(existing, null, 2), 'utf8');
    console.log(
      `[like-for-like] ${hood.slug.padEnd(20)} | 5v5 Search: Exp ${expSearchCount} (${searchExperienceSharePct}%) vs Stay ${staySearchCount} (${searchStaySharePct}%) | Unified RSS: Exp ${editorialExperienceSharePct}% vs Stay ${editorialStaySharePct}% | 5-Format: Hotels ${hotelsSharePct}% vs Airbnb+Hostels ${altStaySharePct}%`
    );
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
