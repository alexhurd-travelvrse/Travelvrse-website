/**
 * Client-side Atmosvibe Intent Write-Back & Aggregation Service
 * Writes verified `atmosvibe.intent.v1` payloads to /api/atmosvibe-intent
 * AND mirrors them in localStorage so live pitches always reflect real sessions immediately.
 */

import { ATMOSVIBE_SCHEMA_VERSION, ATMOSVIBE_AXES } from '../data/atmosvibeNeighbourhoods';
import { ATMOSVIBE_CAS_SNAPSHOTS } from '../data/atmosvibeCasSnapshots';
import { VIBE_TAG_BY_ID } from '../data/atmosvibeTrendTaxonomy';
import { getCanonicalMoodById, INTENT_EVENTS, normaliseMoodId } from '../data/atmosvibeMoodTaxonomy';
import { ATMOSVIBE_LONDON_EXPANSION } from '../data/atmosvibeLondonRegistry';

const LOCAL_STREAM_KEY = 'atmosvibe_live_intent_stream_v1';
const SESSION_ID_KEY = 'atmosvibe_anon_session_v1';
const AUTOMATED_UA_RE = /(headlesschrome|phantomjs|playwright|puppeteer|selenium|webdriver|lighthouse|pagespeed|ptst|bot|crawler|spider|scrapy|curl|wget|python-requests|httpclient|gptbot|oai-searchbot|perplexitybot|claudebot|anthropic-ai)/i;

export function isAutomatedBrowserClient() {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false;
  try {
    if (navigator.webdriver === true) return true;
    const ua = String(navigator.userAgent || '');
    if (!ua || AUTOMATED_UA_RE.test(ua)) return true;
    if (
      window.__playwright ||
      window.__pw_manual ||
      window.__nightmare ||
      window._phantom ||
      window.callPhantom ||
      window.domAutomation ||
      window.domAutomationController
    ) {
      return true;
    }
    if (window.outerWidth === 0 && window.outerHeight === 0) return true;
  } catch {
    return false;
  }
  return false;
}

export function normaliseNeighbourhoodId(raw) {
  const clean = String(raw || 'south-bank')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-_]/g, '');
  if (clean === 'southbank' || clean === 'south_bank' || clean === 'south-bank') return 'south-bank';
  if (clean === 'fulham' || clean === 'putney' || clean === 'fulham_putney') return 'fulham-putney';
  if (clean === 'borough' || clean === 'bermondsey' || clean === 'borough_bermondsey') return 'borough-bermondsey';
  return clean || 'south-bank';
}

export function getOrCreateSessionId() {
  if (typeof window === 'undefined') return 'ssr_session';
  try {
    let existing = sessionStorage.getItem(SESSION_ID_KEY);
    if (!existing) {
      existing = `sess_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
      sessionStorage.setItem(SESSION_ID_KEY, existing);
    }
    return existing;
  } catch {
    return `sess_${Date.now().toString(36)}`;
  }
}

export function readLocalAtmosvibeStream(neighbourhoodId = 'south-bank') {
  if (typeof window === 'undefined') return [];
  try {
    const target = normaliseNeighbourhoodId(neighbourhoodId);
    const raw = localStorage.getItem(LOCAL_STREAM_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((r) => {
      const recId = normaliseNeighbourhoodId(
        r?.location?.neighbourhoodId || r?.neighbourhoodSlug || r?.cityKey || 'south-bank'
      );
      return recId === target;
    });
  } catch {
    return [];
  }
}

export function clearLocalAtmosvibeStream(neighbourhoodId = null) {
  if (typeof window === 'undefined') return;
  try {
    if (!neighbourhoodId) {
      localStorage.removeItem(LOCAL_STREAM_KEY);
      return;
    }
    const target = normaliseNeighbourhoodId(neighbourhoodId);
    const raw = JSON.parse(localStorage.getItem(LOCAL_STREAM_KEY) || '[]');
    if (!Array.isArray(raw)) return;
    const kept = raw.filter((r) => {
      const recId = normaliseNeighbourhoodId(
        r?.location?.neighbourhoodId || r?.neighbourhoodSlug || r?.cityKey || 'south-bank'
      );
      return recId !== target;
    });
    localStorage.setItem(LOCAL_STREAM_KEY, JSON.stringify(kept));
  } catch {
    // Ignore storage errors
  }
}

export async function writeAtmosvibeIntent(payload) {
  // Never let headless crawlers or automated browsers pollute CVIS / CIS commercial intent metrics
  if (isAutomatedBrowserClient()) {
    return { ok: true, quarantined: true, reason: 'automated_browser' };
  }

  const normId = normaliseNeighbourhoodId(
    payload?.location?.neighbourhoodId || payload?.neighbourhoodSlug || payload?.cityKey || 'south-bank'
  );
  const record = {
    schemaVersion: ATMOSVIBE_SCHEMA_VERSION,
    eventId: `av_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    sessionId: payload?.sessionId || getOrCreateSessionId(),
    timestamp: new Date().toISOString(),
    ...payload,
    verification: {
      ...(payload?.verification || {}),
      humanSignals: {
        webdriverDetected: typeof navigator !== 'undefined' && navigator.webdriver === true,
        ...(payload?.verification?.humanSignals || {})
      }
    },
    location: {
      city: 'london',
      neighbourhood: normId,
      ...(payload?.location || {}),
      neighbourhoodId: normId
    }
  };

  // Mirror locally for instant live demo feedback
  if (typeof window !== 'undefined') {
    try {
      const existing = JSON.parse(localStorage.getItem(LOCAL_STREAM_KEY) || '[]');
      const next = [record, ...(Array.isArray(existing) ? existing : [])].slice(0, 300);
      localStorage.setItem(LOCAL_STREAM_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota issues
    }
  }

  // Write back to /api/atmosvibe-intent (skip network call on bare localhost Vite preview where serverless /api isn't mounted)
  const isLocalViteOnly =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
  if (!isLocalViteOnly) {
    try {
      const res = await fetch('/api/atmosvibe-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record)
      });
      if (res.ok) {
        return await res.json();
      }
    } catch {
      // Non-blocking in offline/local preview
    }
  }
  return { ok: true, localOnly: true, eventId: record.eventId };
}

export async function fetchAtmosvibeLiveRecords(neighbourhoodId = 'south-bank') {
  const normId = normaliseNeighbourhoodId(neighbourhoodId);
  const localRecords = readLocalAtmosvibeStream(normId);
  const isLocalViteOnly =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
  if (isLocalViteOnly) {
    return { records: localRecords, storageMode: 'local_browser' };
  }
  try {
    const res = await fetch(`/api/atmosvibe-intent?neighbourhood=${encodeURIComponent(normId)}`);
    if (!res.ok) return { records: localRecords, storageMode: 'local_browser' };
    const data = await res.json();
    const serverRecords = Array.isArray(data?.records) ? data.records : [];

    // Merge deduplicated by eventId (newest first)
    const byId = new Map();
    [...serverRecords, ...localRecords].forEach((r) => {
      if (r?.eventId && !byId.has(r.eventId)) byId.set(r.eventId, r);
    });
    const merged = [...byId.values()].sort(
      (a, b) => new Date(b.timestamp || 0).getTime() - new Date(a.timestamp || 0).getTime()
    );
    return { records: merged, storageMode: data.storageMode || 'edge_memory' };
  } catch {
    return { records: localRecords, storageMode: 'local_browser' };
  }
}

/**
 * Aggregate raw `atmosvibe.intent.v1` records into Supply vs. Demand dashboard metrics
 */
export function aggregateAtmosvibeRecords(records = []) {
  const vectorRecords = records.filter((r) => r?.vibeVector && typeof r.vibeVector === 'object');
  const n = vectorRecords.length;
  if (n === 0) {
    return null;
  }

  const axisSums = {};
  ATMOSVIBE_AXES.forEach((a) => { axisSums[a.key] = 0; });

  let disperseCount = 0;
  let temporalMorningCount = 0;
  let convictionSum = 0;
  let decisionMsSum = 0;
  const corridorCounts = {};
  const categoryCounts = {};
  const partyCounts = { solo: 0, couple: 0, friends: 0, family: 0 };
  const windowCounts = { this_weekend: 0, next_month: 0, in_2_months: 0, custom: 0 };

  vectorRecords.forEach((r) => {
    ATMOSVIBE_AXES.forEach((a) => {
      axisSums[a.key] += Number(r?.vibeVector?.[a.key] ?? 50);
    });
    if (r?.dispersionSignal?.willingToDisperse) disperseCount += 1;
    if (Number(r?.vibeVector?.diurnalPeak ?? 55) < 50) temporalMorningCount += 1;
    convictionSum += Number(r?.verification?.dragIntensityAvg ?? 0.78);
    decisionMsSum += Number(r?.verification?.avgDecisionMs ?? 2200);

    (r?.dispersionSignal?.selectedCorridors || []).forEach((cid) => {
      corridorCounts[cid] = (corridorCounts[cid] || 0) + 1;
    });

    (r?.categorySignals || []).forEach((sig) => {
      const k = `${sig.category}::${sig.subCategory}`;
      if (!categoryCounts[k]) {
        categoryCounts[k] = {
          category: sig.category,
          subCategory: sig.subCategory,
          label: sig.label,
          count: 0,
          convictionSum: 0
        };
      }
      categoryCounts[k].count += 1;
      categoryCounts[k].convictionSum += Number(sig.intensity ?? 0.75);
    });

    const pType = r?.tripIntent?.partyType;
    if (pType && typeof partyCounts[pType] === 'number') partyCounts[pType] += 1;
    const win = r?.tripIntent?.travelWindow;
    if (win && typeof windowCounts[win] === 'number') windowCounts[win] += 1;
  });

  const demandVector = {};
  ATMOSVIBE_AXES.forEach((a) => {
    demandVector[a.key] = Math.round(axisSums[a.key] / n);
  });

  const topCategoryPulse = Object.values(categoryCounts)
    .map((item) => ({
      category: item.category,
      subCategory: item.subCategory,
      label: item.label,
      sharePct: Math.round((item.count / n) * 100),
      conviction: Number((item.convictionSum / item.count).toFixed(2)),
      actionRatePct: Math.min(85, Math.round(28 + (item.convictionSum / item.count) * 30))
    }))
    .sort((a, b) => b.sharePct - a.sharePct)
    .slice(0, 6);

  return {
    totalSessions: n,
    demandVector,
    spatialDispersionPct: Math.round((disperseCount / n) * 100),
    temporalDispersionPct: Math.round((temporalMorningCount / n) * 100),
    avgConviction: Number((convictionSum / n).toFixed(2)),
    avgDecisionMs: Math.round(decisionMsSum / n),
    corridorCounts,
    topCategoryPulse,
    partyCounts,
    windowCounts
  };
}

const EVENT_WEIGHTS = {
  vibe_tile_select: { scoreType: 'cvis', weight: 0.15, level: 1 },
  card_swap: { scoreType: 'cvis', weight: 0.25, level: 2 },
  card_like: { scoreType: 'cvis', weight: 0.35, level: 3 },
  card_save: { scoreType: 'cvis', weight: 0.50, level: 4 },
  inline_vibe_match_complete: { scoreType: 'cvis', weight: 0.45, level: 3 },
  vibe_match_complete: { scoreType: 'cvis', weight: 0.45, level: 3 },
  [INTENT_EVENTS.VIBE_MATCH_BEAT_SELECTED]: { scoreType: 'cvis', weight: 0.15, level: 1 },
  [INTENT_EVENTS.MODE_INFERRED]: { scoreType: 'cvis', weight: 0.35, level: 2 },
  [INTENT_EVENTS.MODE_CONFIRMED]: { scoreType: 'cvis', weight: 0.50, level: 3 },
  [INTENT_EVENTS.SCENE_PREFERENCE_SELECTED]: { scoreType: 'cvis', weight: 0.25, level: 2 },
  [INTENT_EVENTS.INTEREST_TAG_SELECTED]: { scoreType: 'cvis', weight: 0.25, level: 2 },
  [INTENT_EVENTS.STAY_AESTHETIC_SELECTED]: { scoreType: 'cvis', weight: 0.35, level: 3 },
  [INTENT_EVENTS.ACOUSTIC_PREFERENCE_SELECTED]: { scoreType: 'cvis', weight: 0.35, level: 3 },
  [INTENT_EVENTS.STAY_EXCLUSION_TOGGLED]: { scoreType: 'cvis', weight: 0.30, level: 3 },
  [INTENT_EVENTS.INVENTORY_ITEM_SAVED]: { scoreType: 'cvis', weight: 0.50, level: 4 },
  [INTENT_EVENTS.TRAVEL_CONTEXT_COMPLETED]: { scoreType: 'cis', weight: 0.65, level: 5 },
  [INTENT_EVENTS.STAY_DETAIL_VIEWED]: { scoreType: 'cis', weight: 0.70, level: 5 },
  [INTENT_EVENTS.ROOM_PHOTO_VIEWED]: { scoreType: 'cis', weight: 0.75, level: 6 },
  [INTENT_EVENTS.ROOM_CATEGORY_SELECTED]: { scoreType: 'cis', weight: 0.78, level: 6 },
  [INTENT_EVENTS.UPGRADE_ENGAGED]: { scoreType: 'cis', weight: 0.80, level: 6 },
  [INTENT_EVENTS.BOOKING_CLICKED]: { scoreType: 'cis', weight: 0.85, level: 7 },
  [INTENT_EVENTS.LOCAL_GEM_VIEWED]: { scoreType: 'cvis', weight: 0.30, level: 3 },
  [INTENT_EVENTS.LOCAL_GEM_SAVED]: { scoreType: 'cvis', weight: 0.45, level: 4 },
  [INTENT_EVENTS.LOCAL_ROUTE_STARTED]: { scoreType: 'cvis', weight: 0.50, level: 4 },
  [INTENT_EVENTS.DIRECTIONS_CLICKED]: { scoreType: 'cvis', weight: 0.50, level: 4 },
  add_dates: { scoreType: 'cis', weight: 0.65, level: 5 },
  view_availability: { scoreType: 'cis', weight: 0.75, level: 6 },
  booking_click: { scoreType: 'cis', weight: 0.85, level: 7 },
  completed_booking: { scoreType: 'cis', weight: 1.00, level: 8 }
};

/**
 * Compute live CAS x CVIS x CIS Partner & DMO Flywheel Metrics
 * Combines real 4-pillar CAS snapshot with live captured Travelvrse behavioural events.
 */
export function computePartnerFlywheelMetrics(slug = 'richmond', records = []) {
  const normSlug = normaliseNeighbourhoodId(slug);
  const snapshot = ATMOSVIBE_CAS_SNAPSHOTS[normSlug] || ATMOSVIBE_CAS_SNAPSHOTS.richmond;
  const hood = ATMOSVIBE_LONDON_EXPANSION[normSlug] || null;

  const funnel = {
    vibeTileSelects: 0,
    vibeMatchCompletions: 0,
    swaps: 0,
    likes: 0,
    saves: 0,
    addDates: 0,
    roomViews: 0,
    bookingClicks: 0,
    completedBookings: 0,
    totalEvents: records.length
  };

  const sessionSet = new Set();
  const tagStats = {};
  (snapshot?.rankedTags || []).forEach((t) => {
    tagStats[t.tagId] = {
      tagId: t.tagId,
      label: VIBE_TAG_BY_ID[t.tagId]?.label || t.label,
      type: t.type,
      category: t.category,
      casScore: t.casScore || 0,
      cvisRaw: 0,
      cisRaw: 0,
      cvisEvents: 0,
      cisEvents: 0,
      tileSelects: 0,
      likes: 0,
      swaps: 0,
      addDates: 0,
      roomViews: 0,
      bookingClicks: 0,
      completedBookings: 0
    };
  });

  // Pre-seed Hotel Partner Stay Matrix with all curated stays in this neighbourhood
  const stayMap = {};
  (hood?.stays || []).forEach((s) => {
    const id = s.id || s.name;
    stayMap[id] = {
      id,
      name: s.name,
      likes: 0,
      swapsTo: 0,
      swapsAway: 0,
      roomViews: 0,
      addDates: 0,
      bookingClicks: 0,
      completedBookings: 0,
      vibeCounts: {}
    };
  });

  const ensureStay = (id, name) => {
    if (!id && !name) return null;
    const cleanId = String(id || name).trim();
    const cleanName = String(name || id).replace(/\s*\((upgraded|normal|stay)\)\s*$/i, '').trim();
    if (!stayMap[cleanId]) {
      stayMap[cleanId] = {
        id: cleanId,
        name: cleanName,
        likes: 0,
        swapsTo: 0,
        swapsAway: 0,
        roomViews: 0,
        addDates: 0,
        bookingClicks: 0,
        completedBookings: 0,
        vibeCounts: {}
      };
    }
    return stayMap[cleanId];
  };

  const beat4Map = {};
  const moodStats = {};
  const scenePreferenceCounts = { iconic: 0, balanced: 0, insider: 0 };
  const stayAestheticCounts = { characterful_layered: 0, minimal_refined: 0 };

  records.forEach((rec) => {
    if (rec?.sessionId) sessionSet.add(rec.sessionId);
    const evType = rec?.eventType || (rec?.vibeVector ? 'vibe_match_complete' : 'card_like');
    const inter = rec?.interaction || {};
    const activeTag = rec?.activeTrendTag || inter.activeTrendTag || null;
    const rawMood = rec?.activeMood || inter.activeMood || null;
    const recMood = rawMood ? (normaliseMoodId(rawMood) || rawMood) : null;
    const slot = rec?.slot || inter.slot || null;
    const entityId = rec?.entityId || inter.entityId || null;
    const entityName = rec?.entityName || inter.entityName || null;
    const fromEntityId = rec?.fromEntityId || inter.fromEntityId || null;
    const fromEntityName = rec?.fromEntityName || inter.fromEntityName || null;
    const liked = typeof rec?.liked === 'boolean' ? rec.liked : inter.liked;
    const picks = rec?.picks || inter.picks || null;
    const recScene = rec?.scenePreference || inter.scenePreference || null;
    const recAesthetic = rec?.stayAesthetic || inter.stayAesthetic || null;

    if (
      (evType === INTENT_EVENTS.SCENE_PREFERENCE_SELECTED || evType === 'completed_booking' || evType === 'booking_click') &&
      recScene &&
      Object.prototype.hasOwnProperty.call(scenePreferenceCounts, recScene)
    ) {
      scenePreferenceCounts[recScene] += 1;
    }

    if (
      (evType === INTENT_EVENTS.STAY_AESTHETIC_SELECTED || evType === INTENT_EVENTS.MODE_INFERRED || evType === 'completed_booking' || evType === 'booking_click') &&
      recAesthetic &&
      Object.prototype.hasOwnProperty.call(stayAestheticCounts, recAesthetic)
    ) {
      stayAestheticCounts[recAesthetic] += 1;
    }

    if (recMood && !(evType === 'card_like' && liked === false)) {
      if (!moodStats[recMood]) {
        moodStats[recMood] = {
          moodId: recMood,
          label: getCanonicalMoodById(recMood)?.label || recMood,
          selects: 0,
          inferredCount: 0,
          confirmedCount: 0,
          likes: 0,
          swaps: 0,
          roomViews: 0,
          addDates: 0,
          bookingClicks: 0,
          completedBookings: 0,
          totalEvents: 0
        };
      }
      const ms = moodStats[recMood];
      ms.totalEvents += 1;
      if (evType === INTENT_EVENTS.MODE_INFERRED) {
        ms.inferredCount += 1;
      } else if (evType === INTENT_EVENTS.MODE_CONFIRMED || (evType === 'vibe_tile_select' && slot === 'mood_lens')) {
        ms.selects += 1;
        ms.confirmedCount += 1;
      } else if (evType === 'card_like') ms.likes += 1;
      else if (evType === 'card_swap') ms.swaps += 1;
      else if (evType === 'view_availability' || evType === INTENT_EVENTS.ROOM_PHOTO_VIEWED) ms.roomViews += 1;
      else if (evType === 'add_dates' || evType === INTENT_EVENTS.TRAVEL_CONTEXT_COMPLETED) ms.addDates += 1;
      else if (evType === 'booking_click' || evType === INTENT_EVENTS.BOOKING_CLICKED) ms.bookingClicks += 1;
      else if (evType === 'completed_booking') ms.completedBookings += 1;
    }

    // 1. Funnel counts
    if (evType === 'vibe_tile_select' || evType === INTENT_EVENTS.MODE_CONFIRMED) funnel.vibeTileSelects += 1;
    else if (evType === 'inline_vibe_match_complete' || evType === 'vibe_match_complete' || evType === INTENT_EVENTS.MODE_INFERRED) funnel.vibeMatchCompletions += 1;
    else if (evType === 'card_swap') funnel.swaps += 1;
    else if (evType === 'card_like') {
      if (liked !== false) funnel.likes += 1;
    } else if (evType === 'card_save' || evType === INTENT_EVENTS.INVENTORY_ITEM_SAVED || evType === INTENT_EVENTS.LOCAL_GEM_SAVED) funnel.saves += 1;
    else if (evType === 'add_dates' || evType === INTENT_EVENTS.TRAVEL_CONTEXT_COMPLETED) funnel.addDates += 1;
    else if (evType === 'view_availability' || evType === INTENT_EVENTS.ROOM_PHOTO_VIEWED) funnel.roomViews += 1;
    else if (evType === 'booking_click' || evType === INTENT_EVENTS.BOOKING_CLICKED) funnel.bookingClicks += 1;
    else if (evType === 'completed_booking') funnel.completedBookings += 1;

    // 2. Tag-level CVIS / CIS attribution
    const rule = EVENT_WEIGHTS[evType];
    const targetTagIds = [];
    if (activeTag && tagStats[activeTag]) targetTagIds.push(activeTag);
    if (Array.isArray(picks)) {
      picks.forEach((p, idx) => {
        if (p?.trendTagId && tagStats[p.trendTagId] && !targetTagIds.includes(p.trendTagId)) {
          targetTagIds.push(p.trendTagId);
        }
        // Track Beat 04 live showdown split
        if (idx === 3 || p?.stepId === 'sleep') {
          const bKey = p?.label || p?.choiceId || 'Choice';
          beat4Map[bKey] = (beat4Map[bKey] || 0) + 1;
        }
      });
    }

    if (rule && targetTagIds.length > 0 && !(evType === 'card_like' && liked === false)) {
      targetTagIds.forEach((tid) => {
        const ts = tagStats[tid];
        if (!ts) return;
        if (rule.scoreType === 'cvis') {
          ts.cvisRaw += rule.weight;
          ts.cvisEvents += 1;
        } else {
          ts.cisRaw += rule.weight;
          ts.cisEvents += 1;
        }
        if (evType === 'vibe_tile_select') ts.tileSelects += 1;
        if (evType === 'card_like') ts.likes += 1;
        if (evType === 'card_swap') ts.swaps += 1;
        if (evType === 'add_dates') ts.addDates += 1;
        if (evType === 'view_availability') ts.roomViews += 1;
        if (evType === 'booking_click') ts.bookingClicks += 1;
        if (evType === 'completed_booking') ts.completedBookings += 1;
      });
    }

    // 3. Hotel Partner Stay Swap & Commercial Matrix
    const isStaySlot = slot === 'stay' || slot === 'upgraded_stay' || slot === 'normal_stay';
    if (isStaySlot || evType === 'view_availability' || evType === 'add_dates' || evType === 'booking_click' || evType === 'completed_booking') {
      const targetStay = ensureStay(entityId, entityName);
      if (targetStay) {
        if (evType === 'card_like' && liked !== false) targetStay.likes += 1;
        if (evType === 'card_swap') targetStay.swapsTo += 1;
        if (evType === 'view_availability') targetStay.roomViews += 1;
        if (evType === 'add_dates') targetStay.addDates += 1;
        if (evType === 'booking_click') targetStay.bookingClicks += 1;
        if (evType === 'completed_booking') targetStay.completedBookings += 1;
        if (activeTag) {
          targetStay.vibeCounts[activeTag] = (targetStay.vibeCounts[activeTag] || 0) + 1;
        }
      }
      if (evType === 'card_swap' && (fromEntityId || fromEntityName)) {
        const lostStay = ensureStay(fromEntityId, fromEntityName);
        if (lostStay) lostStay.swapsAway += 1;
      }
    }
  });

  // Normalise CVIS and CIS to 0-100 across active tags (null when 0 live events)
  const tagList = Object.values(tagStats);
  const maxCvisRaw = Math.max(0, ...tagList.map((t) => t.cvisRaw));
  const maxCisRaw = Math.max(0, ...tagList.map((t) => t.cisRaw));

  const tagMetrics = tagList.map((t) => {
    const cvisScore = maxCvisRaw > 0 && t.cvisRaw > 0 ? Math.min(100, Math.round((t.cvisRaw / maxCvisRaw) * 100)) : null;
    const cisScore = maxCisRaw > 0 && t.cisRaw > 0 ? Math.min(100, Math.round((t.cisRaw / maxCisRaw) * 100)) : null;
    const totalTagEvents = t.cvisEvents + t.cisEvents;
    const commercialRatePct = totalTagEvents > 0 ? Math.round((t.cisEvents / totalTagEvents) * 100) : null;

    // Determine Hype vs. Intent 2x2 Quadrant
    const combinedIntent = cisScore !== null && cvisScore !== null
      ? Math.round(cisScore * 0.65 + cvisScore * 0.35)
      : (cisScore ?? cvisScore);

    let quadrant = 'awaiting_live_intent';
    if (combinedIntent !== null) {
      const highHype = t.casScore >= 45;
      const highIntent = combinedIntent >= 50;
      if (highHype && highIntent) quadrant = 'proven_demand';
      else if (highHype && !highIntent) quadrant = 'hype_without_conversion';
      else if (!highHype && highIntent) quadrant = 'under_the_radar';
      else quadrant = 'weak_demand';
    }

    return {
      ...t,
      cvisScore,
      cisScore,
      combinedIntent,
      totalTagEvents,
      commercialRatePct,
      quadrant
    };
  }).sort((a, b) => {
    const cisDiff = (b.cisScore ?? -1) - (a.cisScore ?? -1);
    if (cisDiff !== 0) return cisDiff;
    const cvisDiff = (b.cvisScore ?? -1) - (a.cvisScore ?? -1);
    if (cvisDiff !== 0) return cvisDiff;
    return b.casScore - a.casScore;
  });

  const stayMatrix = Object.values(stayMap).map((s) => {
    const totalSwaps = s.swapsTo + s.swapsAway;
    const netSwapWinPct = totalSwaps > 0 ? Math.round((s.swapsTo / totalSwaps) * 100) : null;
    const topVibeEntry = Object.entries(s.vibeCounts).sort((a, b) => b[1] - a[1])[0];
    const topVibeTag = topVibeEntry ? (VIBE_TAG_BY_ID[topVibeEntry[0]]?.label || topVibeEntry[0]) : null;
    const commercialSignals = s.roomViews + s.addDates + s.bookingClicks + s.completedBookings;
    const totalSignals = s.likes + s.swapsTo + commercialSignals;
    return {
      ...s,
      netSwapWinPct,
      topVibeTag,
      commercialSignals,
      totalSignals
    };
  }).sort((a, b) => b.commercialSignals - a.commercialSignals || b.totalSignals - a.totalSignals);

  const beat4Total = Object.values(beat4Map).reduce((s, n) => s + n, 0);
  const beat4Picks = Object.entries(beat4Map)
    .map(([label, count]) => ({
      label,
      count,
      pct: beat4Total > 0 ? Math.round((count / beat4Total) * 100) : 0
    }))
    .sort((a, b) => b.count - a.count);

  const quadrants = {
    proven_demand: tagMetrics.filter((t) => t.quadrant === 'proven_demand'),
    hype_without_conversion: tagMetrics.filter((t) => t.quadrant === 'hype_without_conversion'),
    under_the_radar: tagMetrics.filter((t) => t.quadrant === 'under_the_radar'),
    weak_demand: tagMetrics.filter((t) => t.quadrant === 'weak_demand')
  };

  const moodMetrics = Object.values(moodStats).sort((a, b) => {
    const aComm = a.roomViews + a.addDates + a.bookingClicks + a.completedBookings;
    const bComm = b.roomViews + b.addDates + b.bookingClicks + b.completedBookings;
    return bComm - aComm || b.totalEvents - a.totalEvents;
  });

  return {
    neighbourhoodSlug: normSlug,
    totalEvents: records.length,
    uniqueSessions: sessionSet.size || (records.length > 0 ? 1 : 0),
    commercialEventsTotal: funnel.addDates + funnel.roomViews + funnel.bookingClicks + funnel.completedBookings,
    funnel,
    tagMetrics,
    moodMetrics,
    scenePreferenceCounts,
    stayAestheticCounts,
    quadrants,
    stayMatrix,
    beat4Split: { total: beat4Total, picks: beat4Picks },
    recentEvents: records.slice(0, 12)
  };
}
