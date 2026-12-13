/**
 * Atmosvibe Canonical Mood Taxonomy (v1.0.0)
 *
 * Architectural distinction:
 *   - 20 Canonical Vibe Trend Tags (atmosvibeTrendTaxonomy.js) = WHAT travellers discover (cultural attention / CAS)
 *   - 8 Canonical Moods (this file) = HOW travellers want their experience to FEEL (personalisation lens)
 *
 * Every tag relevance key is reconciled strictly against the locked 20-tag v1.0.0 dictionary.
 * Each destination dynamically surfaces only its strongest 4–5 Moods based on sensory signature,
 * active trending tags and verified inventory — never all 8 on every neighbourhood.
 */

export const ATMOSVIBE_MOOD_VERSION = '1.0.0';

export const CANONICAL_MOODS = {
  quiet_time: {
    id: 'quiet_time',
    label: 'Quiet Time',
    motivation: 'restore',
    description: 'A slower, calmer experience with room to breathe.',
    musicMood: 'calm',
    commercialHypothesis: 'quiet_rooms_and_off_peak_dispersion',
    sensoryTargets: { acousticCalm: 85, diurnalPeak: 35, dispersion: 75 },
    tagRelevance: {
      parks_green_spaces: 0.95,
      quiet_escapes: 0.95,
      slow_mornings: 0.92,
      waterfront_riverside: 0.88,
      seasonal_walks_views: 0.85,
      wellness_reset: 0.85,
      hidden_courtyards: 0.80,
      great_coffee: 0.65,
      design_led_hotels: 0.55
    }
  },
  good_company: {
    id: 'good_company',
    label: 'Good Company',
    motivation: 'connect',
    description: 'Sociable, welcoming places where spending time together is the point.',
    musicMood: 'buzz',
    commercialHypothesis: 'group_dining_and_neighbourhood_dispersion',
    sensoryTargets: { acousticCalm: 45, diurnalPeak: 70, dispersion: 65 },
    tagRelevance: {
      food_drink_finds: 0.95,
      festivals_local_markets: 0.88,
      rooftop_sunset_views: 0.85,
      popups_supper_clubs: 0.85,
      late_night_music: 0.80,
      indie_shops: 0.65,
      hidden_gems: 0.65
    }
  },
  date_night: {
    id: 'date_night',
    label: 'Date Night',
    motivation: 'romance',
    description: 'Intimate, atmospheric and memorable experiences for two.',
    musicMood: 'buzz',
    commercialHypothesis: 'premium_rooms_upgrades_and_dining_ancillaries',
    sensoryTargets: { acousticCalm: 65, diurnalPeak: 75, designEdge: 80 },
    tagRelevance: {
      food_drink_finds: 0.95,
      design_led_hotels: 0.92,
      rooftop_sunset_views: 0.90,
      late_night_music: 0.85,
      popups_supper_clubs: 0.82,
      hidden_courtyards: 0.78,
      hidden_gems: 0.75,
      seasonal_walks_views: 0.70
    }
  },
  fresh_perspective: {
    id: 'fresh_perspective',
    label: 'Fresh Perspective',
    motivation: 'inspire',
    description: 'Experiences that stimulate creativity, imagination and inspiration.',
    musicMood: 'calm',
    commercialHypothesis: 'cultural_tours_and_design_led_stays',
    sensoryTargets: { culturalDepth: 85, designEdge: 82, dispersion: 75 },
    tagRelevance: {
      art_culture: 0.95,
      whats_on_art_exhibitions: 0.95,
      street_art_urban_culture: 0.90,
      indie_shops: 0.85,
      design_led_hotels: 0.82,
      hidden_gems: 0.80,
      new_noteworthy: 0.75
    }
  },
  full_of_energy: {
    id: 'full_of_energy',
    label: 'Full of Energy',
    motivation: 'stimulate',
    description: 'Busy, vibrant, stimulating experiences with plenty happening.',
    musicMood: 'buzz',
    commercialHypothesis: 'evening_hospitality_and_central_stays',
    sensoryTargets: { acousticCalm: 25, diurnalPeak: 88, designEdge: 78 },
    tagRelevance: {
      late_night_music: 0.95,
      rooftop_sunset_views: 0.90,
      food_drink_finds: 0.85,
      street_art_urban_culture: 0.85,
      festivals_local_markets: 0.80,
      new_noteworthy: 0.80,
      popups_supper_clubs: 0.78
    }
  },
  little_escape: {
    id: 'little_escape',
    label: 'A Little Escape',
    motivation: 'escape',
    description: 'A change of scene and a feeling of getting away without travelling far.',
    musicMood: 'calm',
    commercialHypothesis: 'leisure_overnight_stays_and_longer_breaks',
    sensoryTargets: { acousticCalm: 82, dispersion: 80, spendEthos: 75 },
    tagRelevance: {
      parks_green_spaces: 0.95,
      waterfront_riverside: 0.95,
      seasonal_walks_views: 0.92,
      quiet_escapes: 0.90,
      wellness_reset: 0.85,
      slow_mornings: 0.80,
      hidden_gems: 0.75
    }
  },
  something_different: {
    id: 'something_different',
    label: 'Something Different',
    motivation: 'discover',
    description: 'Unexpected discoveries, distinctive experiences and places outside the obvious.',
    musicMood: 'calm',
    commercialHypothesis: 'dmo_dispersion_and_independent_discovery',
    sensoryTargets: { dispersion: 85, culturalDepth: 78, designEdge: 75 },
    tagRelevance: {
      hidden_gems: 0.95,
      indie_shops: 0.92,
      hidden_courtyards: 0.90,
      popups_supper_clubs: 0.85,
      street_art_urban_culture: 0.82,
      art_culture: 0.80,
      new_noteworthy: 0.78,
      food_drink_finds: 0.72
    }
  },
  treat_yourself: {
    id: 'treat_yourself',
    label: 'Treat Yourself',
    motivation: 'indulge',
    description: 'A more indulgent experience where quality, comfort and little luxuries matter.',
    musicMood: 'calm',
    commercialHypothesis: 'highest_room_upgrade_and_spa_propensity',
    sensoryTargets: { spendEthos: 85, designEdge: 82, acousticCalm: 72 },
    tagRelevance: {
      design_led_hotels: 0.95,
      wellness_reset: 0.95,
      food_drink_finds: 0.90,
      rooftop_sunset_views: 0.85,
      new_noteworthy: 0.80,
      quiet_escapes: 0.78,
      popups_supper_clubs: 0.75
    }
  }
};

export const ALL_CANONICAL_MOODS = Object.values(CANONICAL_MOODS);

export const MOOD_SURFACING = {
  minMoods: 4,
  maxMoods: 5,
  minEvidenceScore: 0.50
};

export const MOOD_SCORING = {
  tagRelevanceWeight: 0.35,
  sensoryFitWeight: 0.35,
  inventoryFitWeight: 0.20,
  currentAttentionWeight: 0.10
};

export const MOOD_INTENT_EVENTS = {
  preference: 'mood_selected',
  qualified: 'mood_with_trip_context',
  hotelIntent: 'mood_room_engagement',
  upgradeIntent: 'mood_upgrade_engagement',
  bookingIntent: 'mood_booking_click',
  dispersionIntent: 'mood_local_gem_saved'
};

export function getCanonicalMoodById(id) {
  return CANONICAL_MOODS[id] || null;
}

/**
 * Derive the best-fitting starting Mood from a completed 4-beat Vibe Match
 * (restricted to the neighbourhood's dynamically surfaced 4–5 moods).
 */
export function deriveMoodFromVibeMatchPicks(picks = [], surfacedMoods = []) {
  const pool = surfacedMoods.length > 0 ? surfacedMoods : ALL_CANONICAL_MOODS;
  if (!Array.isArray(picks) || picks.length === 0) return pool[0]?.id || null;

  let bestId = pool[0]?.id || null;
  let bestScore = -1;

  pool.forEach((mood) => {
    let score = 0;
    picks.forEach((p, idx) => {
      const tagId = p?.trendTagId;
      if (tagId && mood.tagRelevance?.[tagId]) {
        score += mood.tagRelevance[tagId] * (idx === 3 ? 1.35 : 1);
      }
    });
    // Slight tie-breaker toward neighbourhood's natural mood fit
    score += (mood.moodFitScore || 0.5) * 0.25;
    if (score > bestScore) {
      bestScore = score;
      bestId = mood.id;
    }
  });

  return bestId;
}

/**
 * Dynamically surfaces the strongest 4–5 Moods for a given neighbourhood
 * using its verified Atmosvibe sensory signature, active trending tags and inventory fit.
 */
export function getSurfacedMoodsForNeighbourhood(hood, trendSignal) {
  const sig = hood?.supplySignature || {};
  const topTags = trendSignal?.topTrendingTags || [];
  const allInventory = [
    ...(hood?.stays || []),
    ...(hood?.gems || []),
    ...(hood?.tours || [])
  ];

  const scored = ALL_CANONICAL_MOODS.map((mood) => {
    // 1. Tag Relevance against active neighbourhood trending tags (0..1)
    let tagSum = 0;
    let tagCount = 0;
    topTags.forEach((t) => {
      const rel = mood.tagRelevance[t.tagId] || 0;
      if (rel > 0) {
        tagSum += rel;
        tagCount += 1;
      }
    });
    const tagFit = tagCount > 0 ? Math.min(1, tagSum / Math.min(3, topTags.length || 1)) : 0.35;

    // 2. Sensory Signature Fit (0..1) — how closely the neighbourhood's verified axes match this mood
    const targetEntries = Object.entries(mood.sensoryTargets || {});
    let sensoryFit = 0.5;
    if (targetEntries.length > 0) {
      const closenessSum = targetEntries.reduce((acc, [axis, targetVal]) => {
        const actual = typeof sig[axis] === 'number' ? sig[axis] : 50;
        const diff = Math.abs(actual - targetVal);
        return acc + Math.max(0, 1 - diff / 85);
      }, 0);
      sensoryFit = closenessSum / targetEntries.length;
    }

    // 3. Inventory Fit (0..1) — how many verified items carry this moodId
    const taggedItems = allInventory.filter((item) => Array.isArray(item?.moodTags) && item.moodTags.length > 0);
    let inventoryFit = 0.55;
    if (taggedItems.length > 0) {
      const matchingItems = taggedItems.filter((item) => item.moodTags.includes(mood.id));
      inventoryFit = Math.min(1, matchingItems.length / Math.min(4, taggedItems.length));
    }

    // 4. Current Attention Fit (CAS weighted)
    let attentionFit = 0.4;
    if (topTags.length > 0) {
      const weightedCas = topTags.reduce((acc, t) => acc + ((mood.tagRelevance[t.tagId] || 0) * (t.casScore || 50)) / 100, 0);
      attentionFit = Math.min(1, weightedCas / 2.2);
    }

    const totalScore = Number(
      (
        tagFit * MOOD_SCORING.tagRelevanceWeight +
        sensoryFit * MOOD_SCORING.sensoryFitWeight +
        inventoryFit * MOOD_SCORING.inventoryFitWeight +
        attentionFit * MOOD_SCORING.currentAttentionWeight
      ).toFixed(3)
    );

    return { ...mood, moodFitScore: totalScore };
  });

  const sorted = scored.sort((a, b) => b.moodFitScore - a.moodFitScore);
  const eligible = sorted.filter((m) => m.moodFitScore >= MOOD_SURFACING.minEvidenceScore);
  const count = Math.max(MOOD_SURFACING.minMoods, Math.min(MOOD_SURFACING.maxMoods, eligible.length));
  return sorted.slice(0, count);
}
