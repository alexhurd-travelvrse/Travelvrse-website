/**
 * Unified Pure-ESM Lookup & Schema.org JSON-LD Builders (Travelvrse)
 * Shared 1:1 between React pages (react-helmet-async) and build-time static prerendering (scripts/prerender.mjs).
 *
 * Strictly enforces docs/SEO_GEO_DOMAIN_DELINEATION.md:
 *  - ZERO @type: "Dataset" emitted on travelvrse.com
 *  - ZERO sameAs between Travelvrse and Atmosvibe Organization nodes
 *  - isBasedOn placed strictly on WebPage / Article (CreativeWork), never on TouristDestination or Hotel
 */

import { ATMOSVIBE_NEIGHBOURHOODS, ATMOSVIBE_SCHEMA_VERSION } from './atmosvibeNeighbourhoods.js';
import { ATMOSVIBE_CHECKLIST_POOLS } from './atmosvibeChecklists.js';
import { getDestinationTrendSignal } from './atmosvibeTrendSignals.js';
import { getNonTouristyZonesBySlug } from './londonNonTouristyZones.js';
import { buildNeighbourhoodDiningAndBars } from './londonExperiencesBookingRegistry.js';
import { SCOUT_ALEX_HURD, SITE_ORIGIN, ATMOSVIBE_ORIGIN } from './southBankCanonicalData.js';
import { getScout3DForHub, getScout3DForPlace, getScout3DForStay } from './southBankScoutPins.js';

export { ATMOSVIBE_SCHEMA_VERSION };

export function toAbsoluteImageUrl(img) {
  if (!img) return '';
  return /^https?:\/\//i.test(img) ? img : `${SITE_ORIGIN}${img}`;
}

export function buildHubH1(hood) {
  if (!hood) return 'London Hotels & Neighbourhood Guide';
  return `${hood.fullTitle} — Hotels & Insider Guide`;
}

export function buildVibeMatchH1(hood) {
  if (!hood) return 'Are you a London local at heart?';
  return `Are you a ${hood.cityName} local at heart?`;
}

export function formatHoodDisplayTitle(hood) {
  if (!hood) return '';
  if (!hood.postcode || hood.fullTitle.includes(hood.postcode)) return hood.fullTitle;
  return `${hood.fullTitle} (${hood.postcode})`;
}

export function buildHubQuickAnswer(hood) {
  if (!hood) return '';
  const topGemSummary = (hood.gems || [])
    .slice(0, 3)
    .map((g) => g.name)
    .join(', ');
  const topStaySummary = (hood.stays || [])
    .slice(0, 2)
    .map((s) => `${s.name} (from £${s.indicativeRate}/night)`)
    .join(' and ');
  return `${hood.tagline} Anchored by ${topGemSummary || hood.cityName}, with field-checked stays including ${topStaySummary}.`;
}

export function buildStayQuickAnswer(hood, stay) {
  if (!hood || !stay) return '';
  return `${stay.bestFor} in ${hood.fullTitle} (${stay.walkability}; indicative rate from £${stay.indicativeRate}/night).`;
}

export function buildPlaceQuickAnswer(hood, gem) {
  if (!hood || !gem) return '';
  return `${gem.desc} (${gem.walkTime}; best time of day: ${gem.bestWindow}).`;
}

export function buildPlaceLoveThisIf(gem) {
  if (!gem) return '';
  if (gem.loveThisIf) return gem.loveThisIf;
  const lead = [gem.badge, gem.bestWindow ? `best experienced ${gem.bestWindow}` : '']
    .filter(Boolean)
    .join(' — ');
  return lead ? `${lead}. ${gem.insiderTip || ''}`.trim() : (gem.insiderTip || '');
}

export const LONDON_HUB_SLUGS = [
  'south-bank',
  'richmond',
  'fulham-putney',
  'borough-bermondsey',
  'soho',
  'shoreditch'
];

export const TRAVELVRSE_ORG_NODE = {
  '@type': 'Organization',
  '@id': `${SITE_ORIGIN}/#organization`,
  name: 'Travelvrse',
  url: SITE_ORIGIN,
  logo: `${SITE_ORIGIN}/models/travelvrse_logo.png`,
  sameAs: ['https://www.linkedin.com/company/travelvrse', 'https://travelvrse.substack.com']
};

export function truncateMeta(str = '', maxLen = 158) {
  const clean = String(str).replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const slice = clean.slice(0, maxLen - 1);
  const lastSpace = slice.lastIndexOf(' ');
  const cut = lastSpace > maxLen * 0.6 ? slice.slice(0, lastSpace) : slice;
  return `${cut.replace(/[.,;:—–-\s]+$/, '')}…`;
}

export function stripAcousticJargon(str = '') {
  return String(str)
    .replace(/~?\d+\s*dB(?:\s+glazed|\s+acoustic)?/gi, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+([,.;:—])/g, '$1')
    .trim();
}

function ensureSentence(str = '') {
  const clean = String(str).replace(/\s+/g, ' ').replace(/[…]+$/g, '').trim();
  if (!clean) return '';
  return /[.!?]$/.test(clean) ? clean : `${clean}.`;
}

function extractCleanClause(str = '', maxLen = 96) {
  const clean = stripAcousticJargon(String(str).replace(/\s+/g, ' ').trim());
  if (!clean) return '';
  const firstSent = clean.split(/(?<=[.!?])\s+/)[0];
  if (firstSent.length <= maxLen) return ensureSentence(firstSent);
  const beforeDash = firstSent.split(/\s+[—–-]\s+/)[0];
  if (beforeDash.length >= 28 && beforeDash.length <= maxLen) return ensureSentence(beforeDash);
  const beforeSemi = firstSent.split(/;\s+/)[0];
  if (beforeSemi.length >= 28 && beforeSemi.length <= maxLen) return ensureSentence(beforeSemi);
  const slice = firstSent.slice(0, maxLen);
  const lastComma = slice.lastIndexOf(',');
  if (lastComma >= 32) return ensureSentence(slice.slice(0, lastComma));
  const lastSpace = slice.lastIndexOf(' ');
  return ensureSentence(lastSpace >= 28 ? slice.slice(0, lastSpace) : slice);
}

function joinCompleteSentences(parts = [], maxLen = 154) {
  const cleaned = parts.map((p) => ensureSentence(p)).filter(Boolean);
  if (!cleaned.length) return '';
  let out = '';
  for (const sent of cleaned) {
    const candidate = out ? `${out} ${sent}` : sent;
    if (candidate.length <= maxLen) {
      out = candidate;
    } else if (!out) {
      out = extractCleanClause(sent, maxLen);
    }
  }
  return out;
}

function pickTitleCandidate(candidates = [], maxLen = 62) {
  for (const cand of candidates) {
    const clean = String(cand || '').replace(/\s+/g, ' ').trim();
    if (clean && clean.length <= maxLen) return clean;
  }
  const fallback = String(candidates[candidates.length - 1] || 'Travelvrse').replace(/\s+/g, ' ').trim();
  if (fallback.length <= maxLen) return fallback;
  const slice = fallback.slice(0, maxLen);
  const lastSpace = slice.lastIndexOf(' ');
  return (lastSpace > 24 ? slice.slice(0, lastSpace) : slice).replace(/[.,;:—–\-|\s]+$/, '');
}

export function buildHubMeta(hood) {
  if (!hood) return { title: 'Travelvrse', description: '' };
  const titleCity = hood.slug === 'fulham-putney' ? 'Fulham & Putney' : hood.cityName;
  const title = pickTitleCandidate([
    `${titleCity} Hotels, London: Search by Vibe | Travelvrse`,
    `${titleCity} Hotels, London: Search by Vibe`,
    `${titleCity} Hotels, London: By Vibe | Travelvrse`,
    `${titleCity} Hotels, London: By Vibe`
  ], 62);

  const stays = hood.stays || [];
  const rates = stays.map((s) => Number(s.indicativeRate)).filter((n) => Number.isFinite(n) && n > 0);
  const minRate = rates.length ? Math.min(...rates) : null;
  const rateClause = minRate ? ` from £${minRate}/nt` : '';

  let rawDescription = '';
  if (hood.slug === 'south-bank') {
    rawDescription = `Find your South Bank (Southbank) hotel by vibe${rateClause}. Filter by quiet rooms, rooftop buzz, design & non-touristy local gems, then preview inside.`;
  } else if (hood.slug === 'richmond') {
    rawDescription = `Find your Richmond, London hotel by vibe${rateClause}. Filter by deer-park calm, riverside pubs, Georgian lanes & non-touristy gems, then preview inside.`;
  } else if (hood.slug === 'fulham-putney') {
    rawDescription = `Find your Fulham Pier & Putney hotel by vibe${rateClause}. Filter by riverside calm, boutique rooms, leafy towpaths & independent local gems.`;
  } else if (hood.slug === 'borough-bermondsey') {
    rawDescription = `Find your Borough & Bermondsey (SE1) hotel by vibe${rateClause}. Filter by quiet warehouses, design stays, food markets & independent local gems.`;
  } else if (hood.slug === 'soho') {
    rawDescription = `Find your Soho, London (W1) hotel by vibe${rateClause}. Filter by quiet mews rooms, rooftop bars, jazz basements & independent local gems.`;
  } else if (hood.slug === 'shoreditch') {
    rawDescription = `Find your Shoreditch (E1/E2) hotel by vibe${rateClause}. Filter by quiet design lofts, rooftop pools, street art & independent local gems.`;
  } else {
    rawDescription = `Find your ${hood.cityName}, London hotel by vibe${rateClause}. Filter by quiet rooms, design, local atmosphere & non-touristy independent gems.`;
  }
  const description = joinCompleteSentences([rawDescription], 156);
  return { title, description };
}

export function buildStayMeta(hood, stay) {
  if (!hood || !stay) return { title: 'Travelvrse', description: '' };
  const has3D = Boolean(getScout3DForStay(hood.slug, stay.id));
  const shortStay = stay.name
    .replace(/,\s*Autograph Collection/gi, '')
    .replace(/\s*Boutique Rooms/gi, '')
    .trim();

  const title = pickTitleCandidate([
    `${stay.name}: Vibe, Noise & Local Guide | Travelvrse`,
    `${shortStay}: Vibe, Noise & Local Guide | Travelvrse`,
    `${stay.name}: Vibe & Noise Guide | Travelvrse`,
    `${shortStay}: Vibe & Noise Guide | Travelvrse`,
    `${shortStay}: Vibe & Noise | Travelvrse`,
    `${shortStay} Review | Travelvrse`,
    `${shortStay} | Travelvrse`
  ], 62);

  const ratePart = stay.indicativeRate ? ` from £${stay.indicativeRate}/nt` : '';
  const lead = ensureSentence(`Honest ${hood.cityName} review${ratePart}: ${stay.bestFor}`);
  const soundClause = extractCleanClause(stay.sleepAndSound?.headline || stay.loveThisIf || '', 68);
  const closeClause = has3D
    ? 'Preview spaces inside before you book.'
    : 'Paired with independent local gems.';

  const description = joinCompleteSentences([lead, soundClause, closeClause], 156);
  return { title, description };
}

const PLACE_SEO_TITLE_OVERRIDES = {
  'borough-market-morning': 'Borough Market London: Best Time & Nearby Hotels | Travelvrse',
  'bermondsey-beer-mile': 'Bermondsey Beer Mile: Taprooms, Bars & Hotels | Travelvrse',
  'maltby-street-ropewalk': 'Maltby Street Market SE1: Best Time & Stays | Travelvrse',
  'columbia-road-e2': 'Columbia Road Flower Market: Best Time & Hotels | Travelvrse',
  'redchurch-street-studios': 'Redchurch Street Shoreditch: Shops, Bars & Stays | Travelvrse',
  'arnold-circus-e2': 'Arnold Circus Shoreditch: Calm Guide & Hotels | Travelvrse',
  'hanbury-street-murals': 'Hanbury & Rivington Street Art: Shoreditch Guide | Travelvrse',
  'fulham-pier-deck': 'Fulham Pier London: Waterfront Dining & Hotels | Travelvrse',
  'star-and-garter-putney': 'The Star & Garter Putney: Riverside Guide & Stays | Travelvrse',
  'tate-modern-winter-light': 'Tate Modern & Winter Light: Best Time & Hotels | Travelvrse',
  'lower-marsh-se1': 'Lower Marsh Market Waterloo: Food, Bars & Stays | Travelvrse',
  'waterloo-bookmarket': 'Southbank Book Market: Best Time & Hotels Nearby | Travelvrse',
  'ronnie-scotts-frith-st': "Ronnie Scott's Soho: Jazz Tips, Bars & Hotels | Travelvrse",
  'soho-square-bar-italia': 'Soho Square & Bar Italia: Local Guide & Hotels | Travelvrse',
  'berwick-street-records': 'Berwick Street Records Soho: Shops, Bars & Stays | Travelvrse',
  'paved-court-tw9': 'Paved Court Richmond: Indie Shops, Pubs & Stays | Travelvrse',
  'petersham-meadows-tw9': 'Petersham Meadows Richmond: Walk & Nearby Stays | Travelvrse',
  'heron-square-market-tw9': 'Heron Square Market Richmond: Guide & Hotels | Travelvrse'
};

export function buildPlaceMeta(hood, gem) {
  if (!hood || !gem) return { title: 'Travelvrse', description: '' };
  const has3D = Boolean(getScout3DForPlace(hood.slug, gem.id));
  const shortName = gem.name.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
  const compactName = shortName.split(/\s*[:—–]\s*/)[0].trim();
  const overrideTitle = PLACE_SEO_TITLE_OVERRIDES[gem.id];

  const title = pickTitleCandidate([
    overrideTitle,
    `${shortName} ${hood.cityName}: Best Time & Hotels | Travelvrse`,
    `${shortName}: ${hood.cityName} Guide & Hotels | Travelvrse`,
    `${shortName}: Best Time & Nearby Hotels | Travelvrse`,
    `${shortName}: Vibe, Bars & Hotels | Travelvrse`,
    `${shortName}: Guide & Nearby Stays | Travelvrse`,
    `${compactName} ${hood.cityName}: Guide & Hotels | Travelvrse`,
    `${compactName}: Best Time & Hotels | Travelvrse`,
    `${shortName}: Local Guide & Hotels`,
    `${compactName}: Local Guide & Hotels`
  ].filter(Boolean), 62);

  const rates = (hood.stays || []).map((s) => Number(s.indicativeRate)).filter((n) => Number.isFinite(n) && n > 0);
  const minRate = rates.length ? Math.min(...rates) : null;
  const rateNote = minRate ? `Nearby stays from £${minRate}/nt.` : '';

  const rawWin = String(gem.bestWindow || '').split('·')[0].trim();
  const winPart = rawWin && rawWin.length <= 36 ? rawWin : '';
  const lead = winPart
    ? ensureSentence(`Best window: ${winPart}`)
    : gem.walkTime
      ? ensureSentence(`Walk time: ${gem.walkTime}`)
      : '';
  const fullDesc = ensureSentence(stripAcousticJargon(gem.desc || ''));
  const soundClause = gem.soundAndAtmosphere?.headline
    ? ensureSentence(stripAcousticJargon(gem.soundAndAtmosphere.headline))
    : '';
  const tailClause = has3D
    ? 'Preview inside before you go.'
    : gem.walkTime
      ? ensureSentence(`Verified ${gem.walkTime} on Travelvrse`)
      : 'Field-checked local spot on Travelvrse.';

  let description = '';
  if (fullDesc && fullDesc.length >= 100 && fullDesc.length <= 156) {
    if (rateNote && `${fullDesc} ${rateNote}`.length <= 156) {
      description = `${fullDesc} ${rateNote}`;
    } else if (lead && `${fullDesc} ${lead}`.length <= 156) {
      description = `${fullDesc} ${lead}`;
    } else if (has3D && `${fullDesc} Step inside before you go.`.length <= 156) {
      description = `${fullDesc} Step inside before you go.`;
    } else {
      description = fullDesc;
    }
  } else {
    const fallbackLead = lead || ensureSentence(gem.walkTime ? `Location: ${gem.walkTime}` : gem.badge || hood.cityName);
    description = joinCompleteSentences([fallbackLead, soundClause || extractCleanClause(gem.desc || '', 88), rateNote || tailClause], 156);
    if (description.length < 100 && rateNote && tailClause) {
      description = joinCompleteSentences([fallbackLead, soundClause || extractCleanClause(gem.desc || '', 88), tailClause, rateNote], 156);
    }
  }
  return { title, description };
}

export function buildComparisonMeta(comparison) {
  if (!comparison) return { title: 'Travelvrse', description: '' };
  return {
    title: pickTitleCandidate([comparison.metaTitle], 62),
    description: joinCompleteSentences([comparison.metaDescription], 156)
  };
}

export function buildVibeMatchMeta(hood) {
  if (!hood) return { title: 'Travelvrse', description: '' };
  const areaCode = hood.shortCode || hood.postcode;
  const hoodLabel = formatHoodDisplayTitle(hood);
  const title = pickTitleCandidate([
    `${hood.cityName} (${areaCode}) Vibe Match (20s) | Travelvrse`,
    `${hood.cityName} Vibe Match (20s) | Travelvrse`
  ], 62);
  const description = joinCompleteSentences([
    `Match ${hoodLabel} to your mood in 4 quick visual trade-offs and unlock verified stays plus non-touristy local gems.`
  ], 156);
  return { title, description };
}

export function buildNonTouristyZonesMeta(hood, zoneProfile) {
  if (!hood || !zoneProfile) return { title: 'Travelvrse', description: '' };
  const title = pickTitleCandidate([
    `Non-Touristy ${hood.cityName} (2026): Skip Crowds | Travelvrse`,
    `Non-Touristy ${hood.cityName} (2026) | Travelvrse`,
    `Non-Touristy ${hood.cityName}: Skip Crowds (2026)`
  ], 62);

  const allZoneNames = (zoneProfile.zones || []).map((z) => z.name);
  let picked = allZoneNames.slice(0, 2).join(', ');
  for (let n = 3; n <= allZoneNames.length; n += 1) {
    const attempt = allZoneNames.slice(0, n).join(', ');
    const cand = `Skip crowds in ${hood.cityName} (${hood.postcode}): explore ${attempt} — ${zoneProfile.crowdEscapeStat}.`;
    if (cand.length <= 156) picked = attempt;
  }
  const primaryDesc = `Skip crowds in ${hood.cityName} (${hood.postcode}): explore ${picked} — ${zoneProfile.crowdEscapeStat}.`;
  const extraTip = 'Honest timing and calm scores.';
  const description = joinCompleteSentences([primaryDesc, extraTip], 156);
  return { title, description };
}

export function buildNonTouristyZonesFaqsList(hood, zoneProfile) {
  if (!hood) return [];
  const resolved = zoneProfile || getNonTouristyZonesBySlug(hood.slug);
  return resolved?.faqs || [];
}

export function getAllLondonNeighbourhoods() {
  return LONDON_HUB_SLUGS
    .map((slug) => getLondonNeighbourhoodBySlug(slug))
    .filter(Boolean);
}

export function getLondonNeighbourhoodBySlug(slug) {
  if (!slug) return null;
  const clean = String(slug).toLowerCase().trim();
  if (clean === 'south-bank' || clean === 'southbank') {
    return ATMOSVIBE_NEIGHBOURHOODS.southbank;
  }
  if (ATMOSVIBE_NEIGHBOURHOODS[clean] && ATMOSVIBE_NEIGHBOURHOODS[clean].citySlug === 'london') {
    return ATMOSVIBE_NEIGHBOURHOODS[clean];
  }
  return (
    Object.values(ATMOSVIBE_NEIGHBOURHOODS).find(
      (h) => h?.citySlug === 'london' && (h.slug === clean || h.neighbourhoodSlug === clean || h.id === clean)
    ) || null
  );
}

export function getStayBySlug(hoodSlug, stayId) {
  const hood = getLondonNeighbourhoodBySlug(hoodSlug);
  if (!hood) return { hood: null, stay: null };
  const stay = (hood.stays || []).find((s) => s.id === stayId) || null;
  return { hood, stay };
}

export function getPlaceBySlug(hoodSlug, gemId) {
  const hood = getLondonNeighbourhoodBySlug(hoodSlug);
  if (!hood) return { hood: null, gem: null };
  const gem = (hood.gems || []).find((g) => g.id === gemId) || null;
  return { hood, gem };
}

export function buildNeighbourhoodFaqsList(hood) {
  if (!hood) return [];
  const topGemNames = (hood.gems || []).slice(0, 3).map((g) => g.name).join(', ');
  const conversationalFaq = {
    q: `What is vibey in ${hood.cityName}, London (${hood.postcode}) right now?`,
    a: `${hood.tagline} Standout independent local gems right now include ${topGemNames || `${hood.cityName}'s zero-chain streets and local spots`}, paired with boutique stays verified on foot by Travelvrse.`
  };
  const quizFaqs = (hood.localVibeQuiz || []).map((q) => ({
    q: q.question,
    a: q.insiderReveal
  }));
  return [conversationalFaq, ...(hood.faqs || []), ...quizFaqs];
}

export function buildStayFaqsList(hood, stay) {
  if (!hood || !stay) return [];
  const faqs = [...(stay.faqs || [])];

  if (faqs.length < 2) {
    const existingQuestions = faqs.map((f) => f.q.toLowerCase());
    const hasSleepFaq = existingQuestions.some((q) => /sleep|quiet|noise|sound/.test(q));

    if (!hasSleepFaq && stay.sleepAndSound) {
      faqs.push({
        q: `How quiet are rooms at ${stay.name} (${stay.postcode || hood.postcode}) at night?`,
        a: `${stay.sleepAndSound.headline}. ${stay.sleepAndSound.bedroomQuiet} ${stay.sleepAndSound.roomTip || ''}`.trim()
      });
    }

    if (faqs.length < 2) {
      const venueList = (stay.onsiteVenues || []).map((v) => v.name).join(', ');
      faqs.push({
        q: `What is the best time of day and walkable vibe around ${stay.name}?`,
        a: `Peak atmosphere hits during ${stay.bestWindow}.${venueList ? ` On-site highlights include ${venueList}.` : ''} Local pairing: ${stay.sixtyMetrePairing || stay.walkability}`
      });
    }
  }

  const scout3D = getScout3DForStay(hood.slug, stay.id);
  const tacticalFaqs = scout3D?.tacticalFaqs || [];
  const seen = new Set(faqs.map((f) => f.q.trim().toLowerCase()));
  for (const tf of tacticalFaqs) {
    const key = tf.q.trim().toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      faqs.push(tf);
    }
  }

  return faqs;
}

const PLACE_TREND_FAQS = {
  'borough-market-morning': {
    q: 'How do you beat the crowds at Borough Market?',
    a: 'Arrive between 08:00 and 09:30 on weekdays or Saturdays before tourist footfall builds under the Victorian ironwork arches. When peak queues form after 11:00, walk 8 minutes east to Maltby Street Ropewalk or Bermondsey Street for independent traders and wine counters.'
  },
  'bermondsey-beer-mile': {
    q: 'When are Bermondsey Beer Mile taprooms open?',
    a: 'Most railway-arch breweries open Friday late afternoon and peak on Saturdays from midday through early evening, with quieter Sunday hours at select arches. Start near Maltby Street and walk east along Druid Street and Enid Street toward South Bermondsey.'
  },
  'columbia-road-e2': {
    q: 'What is the best time to visit Columbia Road Flower Market?',
    a: 'For calm browsing of independent shops and fresh blooms, arrive on Sunday between 08:00 and 09:30 — or visit in December during Columbia Road Christmas Wednesdays when shops stay open late with carols. After 11:00 on Sundays the street becomes tightly packed.'
  },
  'fulham-pier-deck': {
    q: 'What is at Fulham Pier on the Thames?',
    a: 'Fulham Pier brings riverside dining terraces, bars, cafés and public boardwalk seating directly onto the Thames towpath beside Craven Cottage. It is busiest on matchdays and sunny Friday–Sunday evenings; mid-week dusk is calmest.'
  },
  'ronnie-scotts-frith-st': {
    q: "Do you need to book ahead for Ronnie Scott's in Soho?",
    a: "Yes — main basement jazz sets regularly sell out weeks in advance, especially Thursday through Saturday. Late-late sets and the upstairs bar are easier to plan at short notice; pair it with nearby Frith Street dining and Soho Square stays."
  },
  'paved-court-tw9': {
    q: 'What makes Paved Court different from Richmond High Street?',
    a: 'Paved Court is a pedestrianised Georgian passage lined entirely with independent cafés, boutiques and bookshops just off Richmond Green — zero national high-street chains. Pair it with nearby Brewers Lane and Petersham Meadows for a calm TW9 loop.'
  }
};

export function buildPlaceFaqsList(hood, gem) {
  if (!hood || !gem) return [];
  const faqs = [...(gem.faqs || [])];

  if (faqs.length < 2) {
    const existingQuestions = faqs.map((f) => f.q.toLowerCase());
    const hasWindowFaq = existingQuestions.some((q) => /best time|when|crowds|window/.test(q));

    if (!hasWindowFaq) {
      faqs.push({
        q: `When is the best time to visit ${gem.name} in ${hood.cityName} without crowds?`,
        a: `Aim for ${gem.bestWindow}. ${gem.timeOfDayShift?.morning || ''} Sound note: ${gem.soundAndAtmosphere?.headline || gem.desc}`.trim()
      });
    }

    if (faqs.length < 2) {
      faqs.push({
        q: `What should first-time visitors know before heading to ${gem.name}?`,
        a: `Local tip: ${gem.insiderTip} Good to know (skip if): ${gem.skipThisIf}`
      });
    }
  }

  const scout3D = getScout3DForPlace(hood.slug, gem.id);
  const tacticalFaqs = scout3D?.tacticalFaqs || [];
  const seen = new Set(faqs.map((f) => f.q.trim().toLowerCase()));
  for (const tf of tacticalFaqs) {
    const key = tf.q.trim().toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      faqs.push(tf);
    }
  }

  const trendFaq = PLACE_TREND_FAQS[gem.id];
  if (trendFaq && !seen.has(trendFaq.q.trim().toLowerCase())) {
    seen.add(trendFaq.q.trim().toLowerCase());
    faqs.push(trendFaq);
  }

  const hasHotelsBarsFaq = faqs.some((f) => /hotels? and bars|where to stay/i.test(f.q));
  if (!hasHotelsBarsFaq && (hood.stays || []).length > 0) {
    const staySummaries = [...(hood.stays || [])]
      .sort((a, b) => (b.vibeMatchBase || 0) - (a.vibeMatchBase || 0))
      .slice(0, 3)
      .map((s) => `${s.name} (from £${s.indicativeRate}/nt)`);
    const nearbyBars = buildNeighbourhoodDiningAndBars({
      slug: hood.slug,
      stays: hood.stays || [],
      gems: hood.gems || [],
      heroPhoto: hood.heroPhoto
    })
      .filter((v) => v.id !== gem.id)
      .slice(0, 3)
      .map((v) => v.name);
    const stayText = staySummaries.length > 1
      ? `${staySummaries.slice(0, -1).join(', ')} and ${staySummaries[staySummaries.length - 1]}`
      : staySummaries[0];
    const barText = nearbyBars.length
      ? ` Nearby bookable bars and dining include ${nearbyBars.length > 1 ? `${nearbyBars.slice(0, -1).join(', ')} and ${nearbyBars[nearbyBars.length - 1]}` : nearbyBars[0]}.`
      : '';
    const hotelsFaq = {
      q: `What are the best hotels and bars near ${gem.name} in ${hood.cityName}?`,
      a: `Top verified stays nearby include ${stayText}.${barText} All sit within easy walking distance across ${hood.postcode}.`
    };
    if (!seen.has(hotelsFaq.q.trim().toLowerCase())) {
      seen.add(hotelsFaq.q.trim().toLowerCase());
      faqs.push(hotelsFaq);
    }
  }

  return faqs;
}

export function buildComparisonFaqsList(comparison) {
  return comparison?.faqs || [];
}

export function buildNeighbourhoodJsonLd(hood, { trendSignal = null, checklistItems = null } = {}) {
  if (!hood) return null;
  const canonicalUrl = `${SITE_ORIGIN}/destinations/london/${hood.slug}`;
  const sigUrl = `${ATMOSVIBE_ORIGIN}/signatures/london/${hood.slug}`;
  const trend = trendSignal || getDestinationTrendSignal(hood.slug);
  const checklist = checklistItems || ATMOSVIBE_CHECKLIST_POOLS[hood.id] || [];
  const faqsList = buildNeighbourhoodFaqsList(hood);
  const { title, description } = buildHubMeta(hood);
  const dateModified = trend?.auditDate || hood.lastFieldAudit || '2026-12-10';

  const stayNodes = (hood.stays || []).map((s) => {
    const stayUrl = `${canonicalUrl}/stays/${s.id}`;
    const props = [
      s.sleepAndSound && { '@type': 'PropertyValue', name: 'Sleep & Sound', value: s.sleepAndSound.headline },
      s.designAndLight && { '@type': 'PropertyValue', name: 'Design & Light', value: s.designAndLight.headline },
      s.hostVibe && { '@type': 'PropertyValue', name: 'Host Vibe', value: `${s.hostVibe.archetype} — ${s.hostVibe.warmthVerdict}` },
      s.bestWindow && { '@type': 'PropertyValue', name: 'Best Time of Day', value: s.bestWindow },
      s.timeOfDayShift && { '@type': 'PropertyValue', name: 'Time-of-Day Shift', value: `${s.timeOfDayShift.morning} | ${s.timeOfDayShift.afterDark}` }
    ].filter(Boolean);

    return {
      '@type': 'Hotel',
      '@id': `${stayUrl}#hotel`,
      name: s.name,
      description: `${s.bestFor}. ${s.loveThisIf}`,
      url: stayUrl,
      ...(s.officialUrl ? { sameAs: [s.officialUrl] } : {}),
      priceRange: `From £${s.indicativeRate}/night`,
      image: toAbsoluteImageUrl(s.image),
      containedInPlace: { '@id': `${canonicalUrl}#destination` },
      ...(s.address
        ? {
            address: {
              '@type': 'PostalAddress',
              streetAddress: s.address,
              addressLocality: 'London',
              postalCode: s.postcode || hood.postcode,
              addressCountry: 'GB'
            }
          }
        : {}),
      ...(props.length > 0 ? { additionalProperty: props } : {})
    };
  });

  const gemNodes = (hood.gems || []).map((g) => {
    const placeUrl = `${canonicalUrl}/places/${g.id}`;
    const props = [
      g.soundAndAtmosphere && { '@type': 'PropertyValue', name: 'Sound & Atmosphere', value: g.soundAndAtmosphere.headline },
      g.designAndSetting && { '@type': 'PropertyValue', name: 'Design & Setting', value: g.designAndSetting.headline },
      g.hostVibe && { '@type': 'PropertyValue', name: 'Host Vibe', value: `${g.hostVibe.welcomeStyle} — ${g.hostVibe.warmthVerdict}` },
      g.bestWindow && { '@type': 'PropertyValue', name: 'Best Time of Day', value: g.bestWindow }
    ].filter(Boolean);

    return {
      '@type': g.schemaType || 'TouristAttraction',
      '@id': `${placeUrl}#place`,
      name: g.name,
      description: g.desc,
      url: placeUrl,
      image: toAbsoluteImageUrl(g.image),
      containedInPlace: { '@id': `${canonicalUrl}#destination` },
      ...(g.address
        ? {
            address: {
              '@type': 'PostalAddress',
              streetAddress: g.address,
              addressLocality: 'London',
              postalCode: g.postcode || hood.postcode,
              addressCountry: 'GB'
            }
          }
        : {}),
      ...(props.length > 0 ? { additionalProperty: props } : {})
    };
  });

  const tourNodes = (hood.tours || []).map((t) => {
    const tourProps = [
      t.soundAndAtmosphere && { '@type': 'PropertyValue', name: 'Sound & Atmosphere', value: t.soundAndAtmosphere.headline },
      t.designAndSetting && { '@type': 'PropertyValue', name: 'Design & Setting', value: t.designAndSetting.headline },
      t.hostVibe && { '@type': 'PropertyValue', name: 'Host Vibe', value: `${t.hostVibe.welcomeStyle} — ${t.hostVibe.warmthVerdict}` },
      t.bestWindow && { '@type': 'PropertyValue', name: 'Best Time of Day', value: t.bestWindow },
      t.timeOfDayShift && { '@type': 'PropertyValue', name: 'Time-of-Day Shift', value: `${t.timeOfDayShift.morning} | ${t.timeOfDayShift.evening}` },
      t.insiderTip && { '@type': 'PropertyValue', name: 'Local Insider Tip', value: t.insiderTip }
    ].filter(Boolean);

    return {
      '@type': 'TouristTrip',
      '@id': `${canonicalUrl}#tour-${t.id}`,
      name: t.name,
      description: t.whyShort,
      touristType: t.category,
      ...(t.price
        ? {
            offers: {
              '@type': 'Offer',
              price: String(t.price),
              priceCurrency: 'GBP'
            }
          }
        : {}),
      ...(tourProps.length > 0 ? { additionalProperty: tourProps } : {})
    };
  });

  return {
    '@context': 'https://schema.org',
    '@graph': [
      TRAVELVRSE_ORG_NODE,
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: hood.fullTitle, item: canonicalUrl }
        ]
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title,
        description,
        dateModified,
        about: { '@id': `${canonicalUrl}#destination` },
        publisher: { '@id': `${SITE_ORIGIN}/#organization` },
        isBasedOn: { '@id': sigUrl }
      },
      {
        '@type': 'TouristDestination',
        '@id': `${canonicalUrl}#destination`,
        name: hood.fullTitle,
        description,
        url: canonicalUrl,
        image: toAbsoluteImageUrl(hood.heroPhoto),
        ...(hood.geo
          ? {
              geo: {
                '@type': 'GeoCoordinates',
                latitude: hood.geo.latitude,
                longitude: hood.geo.longitude
              }
            }
          : {}),
        containedInPlace: {
          '@type': 'City',
          name: 'London',
          sameAs: 'https://www.wikidata.org/wiki/Q84'
        },
        containsPlace: [
          ...(hood.stays || []).map((s) => ({ '@id': `${canonicalUrl}/stays/${s.id}#hotel` })),
          ...(hood.gems || []).map((g) => ({ '@id': `${canonicalUrl}/places/${g.id}#place` }))
        ]
      },
      ...stayNodes,
      ...gemNodes,
      ...tourNodes,
      {
        '@type': 'ItemList',
        '@id': `${canonicalUrl}#vibe-checklist`,
        name: `${hood.fullTitle} Local Rituals & Vibe Checklist`,
        itemListElement: checklist.map((c, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: c.title,
          description: `${c.timeWindow} (${c.walkFromAnchor}): ${c.why}`
        }))
      },
      ...(faqsList.length > 0
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${canonicalUrl}#faq`,
              mainEntity: faqsList.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a }
              }))
            }
          ]
        : [])
    ]
  };
}

export function buildStayJsonLd(hood, stay) {
  if (!hood || !stay) return null;
  const hubUrl = `${SITE_ORIGIN}/destinations/london/${hood.slug}`;
  const stayUrl = `${hubUrl}/stays/${stay.id}`;
  const sigUrl = `${ATMOSVIBE_ORIGIN}/signatures/london/${hood.slug}`;
  const trend = getDestinationTrendSignal(hood.slug);
  const dateModified = trend?.auditDate || hood.lastFieldAudit || '2026-12-10';
  const { title, description } = buildStayMeta(hood, stay);
  const faqsList = buildStayFaqsList(hood, stay);

  const additionalProps = [
    stay.sleepAndSound && {
      '@type': 'PropertyValue',
      name: 'Sleep & Sound',
      value: `${stay.sleepAndSound.headline}. ${stay.sleepAndSound.bedroomQuiet}`
    },
    stay.designAndLight && {
      '@type': 'PropertyValue',
      name: 'Design & Light',
      value: `${stay.designAndLight.headline}. ${stay.designAndLight.materials}`
    },
    stay.timeOfDayShift && {
      '@type': 'PropertyValue',
      name: 'Time-of-Day Shift',
      value: `${stay.timeOfDayShift.morning} | ${stay.timeOfDayShift.goldenHour} | ${stay.timeOfDayShift.afterDark}`
    },
    stay.hostVibe && {
      '@type': 'PropertyValue',
      name: 'Host Vibe',
      value: `${stay.hostVibe.archetype} — ${stay.hostVibe.warmthVerdict}`
    },
    stay.bestWindow && {
      '@type': 'PropertyValue',
      name: 'Best Time of Day',
      value: stay.bestWindow
    },
    stay.sixtyMetrePairing && {
      '@type': 'PropertyValue',
      name: '60-Metre Local Pairing',
      value: stay.sixtyMetrePairing
    },
    ...(getScout3DForStay(hood.slug, stay.id)?.scenes || []).flatMap((scene) =>
      (scene.pins || []).map((p) => ({
        '@type': 'PropertyValue',
        name: `${p.badge || p.spotLabel || 'Scout Field Note'} — ${p.title}`,
        value: p.summary
      }))
    )
  ].filter(Boolean);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      TRAVELVRSE_ORG_NODE,
      {
        '@type': 'BreadcrumbList',
        '@id': `${stayUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: hood.fullTitle, item: hubUrl },
          { '@type': 'ListItem', position: 3, name: stay.name, item: stayUrl }
        ]
      },
      {
        '@type': 'WebPage',
        '@id': `${stayUrl}#webpage`,
        url: stayUrl,
        name: title,
        description,
        dateModified,
        about: { '@id': `${stayUrl}#hotel` },
        publisher: { '@id': `${SITE_ORIGIN}/#organization` },
        isBasedOn: { '@id': sigUrl }
      },
      {
        '@type': 'Hotel',
        '@id': `${stayUrl}#hotel`,
        name: stay.name,
        description: `${stay.bestFor}. ${stay.loveThisIf} Honest trade-off: ${stay.avoidThisIf}`,
        url: stayUrl,
        ...(stay.officialUrl ? { sameAs: [stay.officialUrl] } : {}),
        image: toAbsoluteImageUrl(stay.image),
        priceRange: `From £${stay.indicativeRate}/night`,
        address: {
          '@type': 'PostalAddress',
          streetAddress: stay.address || hood.cityName,
          addressLocality: 'London',
          postalCode: stay.postcode || hood.postcode,
          addressCountry: 'GB'
        },
        containedInPlace: {
          '@type': 'TouristDestination',
          '@id': `${hubUrl}#destination`,
          name: hood.fullTitle
        },
        amenityFeature: (stay.onsiteVenues || []).map((v) => ({
          '@type': 'LocationFeatureSpecification',
          name: v.name,
          value: true
        })),
        ...(stay.onsiteVenues?.length
          ? {
              containsPlace: stay.onsiteVenues.map((v) => ({
                '@type': 'Place',
                name: v.name,
                description: v.note
              }))
            }
          : {}),
        additionalProperty: additionalProps
      },
      ...(faqsList.length > 0
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${stayUrl}#faq`,
              mainEntity: faqsList.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a }
              }))
            }
          ]
        : [])
    ]
  };
}

export function buildPlaceJsonLd(hood, gem) {
  if (!hood || !gem) return null;
  const hubUrl = `${SITE_ORIGIN}/destinations/london/${hood.slug}`;
  const placeUrl = `${hubUrl}/places/${gem.id}`;
  const sigUrl = `${ATMOSVIBE_ORIGIN}/signatures/london/${hood.slug}`;
  const trend = getDestinationTrendSignal(hood.slug);
  const dateModified = trend?.auditDate || hood.lastFieldAudit || '2026-12-10';
  const { title, description } = buildPlaceMeta(hood, gem);
  const faqsList = buildPlaceFaqsList(hood, gem);

  const additionalProps = [
    gem.soundAndAtmosphere && {
      '@type': 'PropertyValue',
      name: 'Sound & Atmosphere',
      value: `${gem.soundAndAtmosphere.headline}. ${gem.soundAndAtmosphere.conversationEase}`
    },
    gem.designAndSetting && {
      '@type': 'PropertyValue',
      name: 'Design & Setting',
      value: `${gem.designAndSetting.headline}. ${gem.designAndSetting.character}`
    },
    gem.timeOfDayShift && {
      '@type': 'PropertyValue',
      name: 'Time-of-Day Shift',
      value: `${gem.timeOfDayShift.morning} | ${gem.timeOfDayShift.midday} | ${gem.timeOfDayShift.evening}`
    },
    gem.hostVibe && {
      '@type': 'PropertyValue',
      name: 'Host Vibe',
      value: `${gem.hostVibe.welcomeStyle} — ${gem.hostVibe.warmthVerdict}`
    },
    gem.bestWindow && {
      '@type': 'PropertyValue',
      name: 'Best Time of Day',
      value: gem.bestWindow
    },
    gem.insiderTip && {
      '@type': 'PropertyValue',
      name: 'Local Insider Tip',
      value: gem.insiderTip
    },
    ...(getScout3DForPlace(hood.slug, gem.id)?.scenes || []).flatMap((scene) =>
      (scene.pins || []).map((p) => ({
        '@type': 'PropertyValue',
        name: `${p.badge || p.spotLabel || 'Scout Field Note'} — ${p.title}`,
        value: p.summary
      }))
    )
  ].filter(Boolean);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      TRAVELVRSE_ORG_NODE,
      {
        '@type': 'BreadcrumbList',
        '@id': `${placeUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: hood.fullTitle, item: hubUrl },
          { '@type': 'ListItem', position: 3, name: gem.name, item: placeUrl }
        ]
      },
      {
        '@type': 'WebPage',
        '@id': `${placeUrl}#webpage`,
        url: placeUrl,
        name: title,
        description,
        dateModified,
        about: { '@id': `${placeUrl}#place` },
        publisher: { '@id': `${SITE_ORIGIN}/#organization` },
        isBasedOn: { '@id': sigUrl }
      },
      {
        '@type': gem.schemaType || 'TouristAttraction',
        '@id': `${placeUrl}#place`,
        name: gem.name,
        description: `${gem.desc} Best window: ${gem.bestWindow}. Insider tip: ${gem.insiderTip}`,
        url: placeUrl,
        image: toAbsoluteImageUrl(gem.image),
        address: {
          '@type': 'PostalAddress',
          streetAddress: gem.address || hood.cityName,
          addressLocality: 'London',
          postalCode: gem.postcode || hood.postcode,
          addressCountry: 'GB'
        },
        containedInPlace: {
          '@type': 'TouristDestination',
          '@id': `${hubUrl}#destination`,
          name: hood.fullTitle
        },
        additionalProperty: additionalProps
      },
      ...(faqsList.length > 0
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${placeUrl}#faq`,
              mainEntity: faqsList.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a }
              }))
            }
          ]
        : [])
    ]
  };
}

export function buildComparisonJsonLd(comparison, hood, stayA, stayB) {
  if (!comparison || !hood || !stayA || !stayB) return null;
  const hubUrl = `${SITE_ORIGIN}/destinations/london/${hood.slug}`;
  const compareUrl = `${SITE_ORIGIN}/compare/${comparison.slug}`;
  const sigUrl = `${ATMOSVIBE_ORIGIN}/signatures/london/${hood.slug}`;
  const { title, description } = buildComparisonMeta(comparison);
  const faqsList = buildComparisonFaqsList(comparison);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      TRAVELVRSE_ORG_NODE,
      {
        '@type': 'BreadcrumbList',
        '@id': `${compareUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: hood.fullTitle, item: hubUrl },
          { '@type': 'ListItem', position: 3, name: `${stayA.name} vs ${stayB.name}`, item: compareUrl }
        ]
      },
      {
        '@type': 'WebPage',
        '@id': `${compareUrl}#webpage`,
        url: compareUrl,
        name: title,
        description,
        about: { '@id': `${compareUrl}#article` },
        publisher: { '@id': `${SITE_ORIGIN}/#organization` },
        isBasedOn: { '@id': sigUrl }
      },
      {
        '@type': 'Article',
        '@id': `${compareUrl}#article`,
        headline: comparison.headline,
        description,
        image: comparison.ogImage || toAbsoluteImageUrl(stayA.image),
        url: compareUrl,
        mainEntityOfPage: { '@id': `${compareUrl}#webpage` },
        datePublished: '2026-11-18',
        dateModified: '2026-12-13',
        author: { '@id': SCOUT_ALEX_HURD.id },
        publisher: { '@id': `${SITE_ORIGIN}/#organization` },
        isBasedOn: { '@id': sigUrl },
        about: [
          { '@type': 'Hotel', '@id': `${hubUrl}/stays/${stayA.id}#hotel`, name: stayA.name, url: `${hubUrl}/stays/${stayA.id}` },
          { '@type': 'Hotel', '@id': `${hubUrl}/stays/${stayB.id}#hotel`, name: stayB.name, url: `${hubUrl}/stays/${stayB.id}` }
        ]
      },
      {
        '@type': 'Person',
        '@id': SCOUT_ALEX_HURD.id,
        name: SCOUT_ALEX_HURD.name,
        url: SCOUT_ALEX_HURD.url,
        jobTitle: SCOUT_ALEX_HURD.role
      },
      ...(faqsList.length > 0
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${compareUrl}#faq`,
              mainEntity: faqsList.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a }
              }))
            }
          ]
        : [])
    ]
  };
}

export function buildVibeMatchJsonLd(hood, matchUrl) {
  const hubUrl = `${SITE_ORIGIN}/destinations/london/${hood.slug}`;
  const sigUrl = `${ATMOSVIBE_ORIGIN}/signatures/london/${hood.slug}`;
  const { title, description } = buildVibeMatchMeta(hood);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      TRAVELVRSE_ORG_NODE,
      {
        '@type': 'WebPage',
        '@id': `${matchUrl}#webpage`,
        url: matchUrl,
        name: title,
        description,
        about: { '@id': `${matchUrl}#app` },
        publisher: { '@id': `${SITE_ORIGIN}/#organization` },
        isBasedOn: { '@id': sigUrl }
      },
      {
        '@type': 'WebApplication',
        '@id': `${matchUrl}#app`,
        name: `${hood.cityName}, London Vibe Match`,
        applicationCategory: 'TravelApplication',
        operatingSystem: 'Web',
        url: matchUrl,
        description: `20-second interactive visual Vibe Match for ${hood.fullTitle}.`
      },
      {
        '@type': 'TouristDestination',
        '@id': `${hubUrl}#destination`,
        name: hood.fullTitle,
        url: hubUrl
      }
    ]
  };
}

export function buildNonTouristyZonesJsonLd(hood, zoneProfile) {
  if (!hood) return null;
  const profile = zoneProfile || getNonTouristyZonesBySlug(hood.slug);
  if (!profile) return null;

  const hubUrl = `${SITE_ORIGIN}/destinations/london/${hood.slug}`;
  const pageUrl = `${hubUrl}/non-touristy-zones`;
  const sigUrl = `${ATMOSVIBE_ORIGIN}/signatures/london/${hood.slug}`;
  const { title, description } = buildNonTouristyZonesMeta(hood, profile);
  const faqsList = buildNonTouristyZonesFaqsList(hood, profile);
  const dateModified = hood.lastFieldAudit || '2026-12-13';

  return {
    '@context': 'https://schema.org',
    '@graph': [
      TRAVELVRSE_ORG_NODE,
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: hood.fullTitle, item: hubUrl },
          { '@type': 'ListItem', position: 3, name: 'Non-Touristy Zones', item: pageUrl }
        ]
      },
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        dateModified,
        about: { '@id': `${pageUrl}#zones` },
        publisher: { '@id': `${SITE_ORIGIN}/#organization` },
        isBasedOn: { '@id': sigUrl }
      },
      {
        '@type': 'ItemList',
        '@id': `${pageUrl}#zones`,
        name: `Non-Touristy Zones in ${hood.fullTitle}`,
        numberOfItems: (profile.zones || []).length,
        itemListElement: (profile.zones || []).map((z, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: `${z.name} (${z.walkFromPeak})`,
          url: `${hubUrl}/places/${z.placeSlug}`
        }))
      },
      {
        '@type': 'TouristDestination',
        '@id': `${hubUrl}#destination`,
        name: hood.fullTitle,
        url: hubUrl,
        containsPlace: (profile.zones || []).map((z) => ({
          '@type': 'Place',
          name: z.name,
          url: `${hubUrl}/places/${z.placeSlug}`
        }))
      },
      ...(faqsList.length > 0
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${pageUrl}#faq`,
              mainEntity: faqsList.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a }
              }))
            }
          ]
        : [])
    ]
  };
}
