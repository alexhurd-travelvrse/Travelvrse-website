/**
 * Atmosvibe Canonical Vibe Modes & Preference Dictionary (v2.0.0)
 *
 * Evidence-backed V7 architecture for Gen Z & Millennial city breaks (18–42):
 *  - Separates internal push Experience Modes (7 Canonical Vibe Modes)
 *    from Scene Preference (Iconic <-> Balanced <-> Insider),
 *    Discovery Interests (Food & Drink, Art & Culture, Indie & Vintage, Parks & River),
 *    Stay Aesthetics (Characterful & Layered vs Minimal & Refined),
 *    Acoustics, and neutral "Not for me" stay exclusions.
 *  - Never equates traveller Scene Preference with DMO dispersionPotential.
 *  - Decouples nostalgiaDiscoveryFit from nostalgiaStayFit so heritage discovery
 *    does not force dated hotel rooms.
 */

export const ATMOSVIBE_MOOD_VERSION = '2.0.0';

export const CANONICAL_MOODS = {
  unwind: {
    id: 'unwind',
    label: 'Unwind',
    shortCue: 'Calm & Parks',
    motivation: 'restore',
    description: 'Restore energy, slow down and escape everyday pressure.',
    musicMood: 'calm',
    commercialHypothesis: 'quiet_rooms_spa_and_restorative_dispersion',
    sensoryTargets: { acousticCalm: 85, diurnalPeak: 35, dispersion: 75 },
    photoKeywords: ['quiet', 'courtyard', 'garden', 'spa', 'suite', 'bath', 'sanctuary', 'room'],
    tagRelevance: {
      parks_green_spaces: 0.95,
      quiet_escapes: 0.95,
      slow_mornings: 0.92,
      waterfront_riverside: 0.88,
      seasonal_walks_views: 0.85,
      wellness_reset: 0.90,
      hidden_courtyards: 0.82,
      great_coffee: 0.65
    }
  },
  awe: {
    id: 'awe',
    label: 'Awe',
    shortCue: 'Skyline & Views',
    motivation: 'wonder',
    description: 'Scale, skyline views, landmark moments and genuine emotional impact.',
    musicMood: 'buzz',
    commercialHypothesis: 'view_suites_architectural_icons_and_skylines',
    sensoryTargets: { culturalDepth: 88, designEdge: 86, diurnalPeak: 72 },
    photoKeywords: ['view', 'skyline', 'rooftop', 'sunset', 'terrace', 'river', 'balcony', 'panoramic'],
    tagRelevance: {
      rooftop_sunset_views: 0.95,
      seasonal_walks_views: 0.92,
      art_culture: 0.90,
      whats_on_art_exhibitions: 0.88,
      waterfront_riverside: 0.85,
      design_led_hotels: 0.82
    }
  },
  play: {
    id: 'play',
    label: 'Play',
    shortCue: 'Street & Buzz',
    motivation: 'participate',
    description: 'Lively markets, street culture, spontaneous fun and participatory energy.',
    musicMood: 'buzz',
    commercialHypothesis: 'social_hotels_markets_and_participatory_culture',
    sensoryTargets: { acousticCalm: 35, diurnalPeak: 82, designEdge: 78 },
    photoKeywords: ['bar', 'lounge', 'terrace', 'rooftop', 'lobby', 'evening', 'social'],
    tagRelevance: {
      festivals_local_markets: 0.95,
      street_art_urban_culture: 0.92,
      food_drink_finds: 0.88,
      popups_supper_clubs: 0.85,
      late_night_music: 0.85,
      new_noteworthy: 0.80
    }
  },
  connect: {
    id: 'connect',
    label: 'Connect',
    shortCue: 'Social & Food',
    motivation: 'belong',
    description: 'Warm neighbourhood life, sociable cafés, shared tables and human welcome.',
    musicMood: 'buzz',
    commercialHypothesis: 'communal_dining_sociable_lobbies_and_neighbourhood_life',
    sensoryTargets: { acousticCalm: 52, diurnalPeak: 68, dispersion: 70 },
    photoKeywords: ['restaurant', 'dining', 'bar', 'lounge', 'lobby', 'courtyard', 'breakfast'],
    tagRelevance: {
      food_drink_finds: 0.95,
      festivals_local_markets: 0.88,
      popups_supper_clubs: 0.85,
      great_coffee: 0.82,
      indie_shops: 0.72,
      hidden_gems: 0.68,
      rooftop_sunset_views: 0.72
    }
  },
  nostalgia: {
    id: 'nostalgia',
    label: 'Nostalgia',
    shortCue: 'Heritage & Pubs',
    motivation: 'heritage',
    description: 'Patina, vintage finds, historic pubs, vinyl and enduring local character.',
    musicMood: 'calm',
    stayWeightMultiplier: 0.70,
    surfacingWeightMultiplier: 0.82,
    commercialHypothesis: 'heritage_discovery_and_verified_character_stays',
    sensoryTargets: { culturalDepth: 85, dispersion: 82, acousticCalm: 68 },
    photoKeywords: ['heritage', 'classic', 'library', 'fireplace', 'courtyard', 'interior', 'suite'],
    tagRelevance: {
      hidden_courtyards: 0.85,
      indie_shops: 0.82,
      late_night_music: 0.68,
      art_culture: 0.60
    }
  },
  curiosity: {
    id: 'curiosity',
    label: 'Curiosity',
    shortCue: 'Hidden Gems',
    motivation: 'discover',
    description: 'Discover something unexpected — indie makers, galleries and lesser-known streets.',
    musicMood: 'calm',
    commercialHypothesis: 'cultural_walks_galleries_and_insider_gems',
    sensoryTargets: { dispersion: 86, culturalDepth: 84, designEdge: 78 },
    photoKeywords: ['gallery', 'art', 'studio', 'boutique', 'courtyard', 'interior', 'design'],
    tagRelevance: {
      hidden_gems: 0.95,
      art_culture: 0.92,
      whats_on_art_exhibitions: 0.92,
      indie_shops: 0.90,
      hidden_courtyards: 0.88,
      street_art_urban_culture: 0.85,
      new_noteworthy: 0.78
    }
  },
  expressive: {
    id: 'expressive',
    label: 'Design-Led',
    shortCue: 'Bold & Stylish',
    motivation: 'identity_expression',
    description: 'Distinctive design, strong visual identity and places with unmistakable atmosphere.',
    musicMood: 'buzz',
    commercialHypothesis: 'design_led_boutique_conversion_and_premium_suites',
    sensoryTargets: { designEdge: 92, spendEthos: 82, diurnalPeak: 75 },
    photoKeywords: ['design', 'suite', 'rooftop', 'interior', 'bar', 'cocktail', 'lobby', 'balcony'],
    tagRelevance: {
      design_led_hotels: 0.98,
      rooftop_sunset_views: 0.90,
      food_drink_finds: 0.88,
      new_noteworthy: 0.88,
      art_culture: 0.82,
      popups_supper_clubs: 0.80,
      late_night_music: 0.78
    }
  }
};

export const ALL_CANONICAL_MOODS = Object.values(CANONICAL_MOODS);

export const SCENE_PREFERENCES = {
  insider: {
    id: 'insider',
    label: 'Non-Touristy',
    shortLabel: 'Non-Touristy',
    description: 'Hide crowded tourist honey-pots — surface zero-chain streets, local pubs & hidden spots.',
    iconicWeight: 0.15,
    localWeight: 0.85
  },
  balanced: {
    id: 'balanced',
    label: 'Balanced',
    shortLabel: 'Balanced',
    description: 'Combine signature landmarks with independent neighbourhood discoveries.',
    iconicWeight: 0.50,
    localWeight: 0.50
  },
  iconic: {
    id: 'iconic',
    label: 'Must-See Icons',
    shortLabel: 'Must-See Icons',
    description: 'Prioritise recognisable landmarks and signature highlights alongside local picks.',
    iconicWeight: 0.85,
    localWeight: 0.15
  }
};

export const STAY_AESTHETICS = {
  characterful_layered: {
    id: 'characterful_layered',
    label: 'Characterful & Layered',
    shortLabel: 'Characterful',
    description: 'Rich textures, heritage character, bold colour or eclectic warmth.',
    photoKeywords: ['velvet', 'lounge', 'bar', 'rooftop', 'heritage', 'terrace', 'fireplace', 'suite']
  },
  minimal_refined: {
    id: 'minimal_refined',
    label: 'Minimal & Refined',
    shortLabel: 'Minimal',
    description: 'Clean architectural lines, daylight calm, tactile timber and uncluttered poise.',
    photoKeywords: ['light', 'clean', 'modern', 'suite', 'courtyard', 'studio', 'king', 'room']
  }
};

export const ACOUSTIC_PREFERENCES = {
  quiet_sleep: {
    id: 'quiet_sleep',
    label: 'Quieter Sleep',
    description: 'Side-street calm and verified acoustic buffering prioritised (property-level score).',
    targetCalm: 86
  },
  buzz_fine: {
    id: 'buzz_fine',
    label: 'Some Buzz Fine',
    description: 'Comfortable with lively lobby bars or walkable energy when triple/double glazed.',
    targetCalm: 68
  },
  lively_location: {
    id: 'lively_location',
    label: 'Lively Location',
    description: 'Right beside evening dining, music and street energy.',
    targetCalm: 52
  }
};

export const STAY_EXCLUSION_TRAITS = {
  compact_rooms: {
    id: 'compact_rooms',
    label: 'Compact rooms',
    shortLabel: 'No compact rooms'
  },
  lively_street: {
    id: 'lively_street',
    label: 'Lively street / bar buzz',
    shortLabel: 'Avoid lively street buzz'
  },
  no_onsite_dining: {
    id: 'no_onsite_dining',
    label: 'No on-site bar / dining',
    shortLabel: 'Must have bar / dining'
  }
};

export const DISCOVERY_INTERESTS = {
  food_drink: {
    id: 'food_drink',
    label: 'Where Locals Eat',
    shortLabel: 'Where Locals Eat'
  },
  art_culture: {
    id: 'art_culture',
    label: 'Art & Culture'
  },
  indie_shops: {
    id: 'indie_shops',
    label: 'Indie & Vintage'
  },
  parks_water: {
    id: 'parks_water',
    label: 'Parks & River'
  }
};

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

export const INTENT_EVENTS = {
  // Discovery / preference evidence (CVIS)
  VIBE_MATCH_STARTED: 'vibe_match_started',
  VIBE_MATCH_BEAT_SELECTED: 'vibe_match_beat_selected',
  MODE_INFERRED: 'mode_inferred',
  MODE_CONFIRMED: 'mode_confirmed',
  SCENE_PREFERENCE_SELECTED: 'scene_preference_selected',
  INTEREST_TAG_SELECTED: 'interest_tag_selected',
  STAY_AESTHETIC_SELECTED: 'stay_aesthetic_selected',
  ACOUSTIC_PREFERENCE_SELECTED: 'acoustic_preference_selected',
  STAY_EXCLUSION_TOGGLED: 'stay_exclusion_toggled',
  INVENTORY_ITEM_SAVED: 'inventory_item_saved',

  // Commercial intent (CIS)
  TRAVEL_CONTEXT_COMPLETED: 'travel_context_completed',
  STAY_DETAIL_VIEWED: 'stay_detail_viewed',
  ROOM_PHOTO_VIEWED: 'room_photo_viewed',
  ROOM_CATEGORY_SELECTED: 'room_category_selected',
  UPGRADE_ENGAGED: 'upgrade_engaged',
  BOOKING_CLICKED: 'booking_clicked',

  // Destination dispersion (DISPERSION)
  LOCAL_GEM_VIEWED: 'local_gem_viewed',
  LOCAL_GEM_SAVED: 'local_gem_saved',
  LOCAL_ROUTE_STARTED: 'local_route_started',
  DIRECTIONS_CLICKED: 'directions_clicked'
};

export const INTENT_CLASSIFICATION = {
  CVIS: [
    INTENT_EVENTS.VIBE_MATCH_BEAT_SELECTED,
    INTENT_EVENTS.MODE_INFERRED,
    INTENT_EVENTS.MODE_CONFIRMED,
    INTENT_EVENTS.SCENE_PREFERENCE_SELECTED,
    INTENT_EVENTS.INTEREST_TAG_SELECTED,
    INTENT_EVENTS.STAY_AESTHETIC_SELECTED,
    INTENT_EVENTS.ACOUSTIC_PREFERENCE_SELECTED,
    INTENT_EVENTS.STAY_EXCLUSION_TOGGLED,
    INTENT_EVENTS.INVENTORY_ITEM_SAVED
  ],
  CIS: [
    INTENT_EVENTS.TRAVEL_CONTEXT_COMPLETED,
    INTENT_EVENTS.STAY_DETAIL_VIEWED,
    INTENT_EVENTS.ROOM_PHOTO_VIEWED,
    INTENT_EVENTS.ROOM_CATEGORY_SELECTED,
    INTENT_EVENTS.UPGRADE_ENGAGED,
    INTENT_EVENTS.BOOKING_CLICKED
  ],
  DISPERSION: [
    INTENT_EVENTS.LOCAL_GEM_SAVED,
    INTENT_EVENTS.LOCAL_ROUTE_STARTED,
    INTENT_EVENTS.DIRECTIONS_CLICKED
  ]
};

export const MOOD_INTENT_EVENTS = {
  preference: INTENT_EVENTS.MODE_CONFIRMED,
  inferred: INTENT_EVENTS.MODE_INFERRED,
  qualified: INTENT_EVENTS.TRAVEL_CONTEXT_COMPLETED,
  hotelIntent: INTENT_EVENTS.ROOM_PHOTO_VIEWED,
  upgradeIntent: INTENT_EVENTS.UPGRADE_ENGAGED,
  bookingIntent: INTENT_EVENTS.BOOKING_CLICKED,
  dispersionIntent: INTENT_EVENTS.LOCAL_GEM_SAVED
};

const LEGACY_TO_V2_MOOD_MAP = {
  quiet_time: 'unwind',
  little_escape: 'unwind',
  good_company: 'connect',
  date_night: 'connect',
  fresh_perspective: 'curiosity',
  something_different: 'curiosity',
  full_of_energy: 'play',
  treat_yourself: 'expressive'
};

export function normaliseMoodId(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const clean = raw.trim().toLowerCase();
  if (CANONICAL_MOODS[clean]) return clean;
  return LEGACY_TO_V2_MOOD_MAP[clean] || null;
}

export function getCanonicalMoodById(id) {
  const norm = normaliseMoodId(id);
  return norm ? CANONICAL_MOODS[norm] : null;
}

export const DEFAULT_MOOD_ACCENT = {
  hex: '#FF5733',
  soft: '#FFF1EE',
  border: '#FDBA74',
  text: '#111318',
  gradient: 'linear-gradient(135deg, #FF5733 0%, #E11D74 52%, #4F46E5 100%)',
  glow: 'rgba(255, 87, 51, 0.16)'
};

export const MOOD_ACCENTS = {
  unwind: {
    hex: '#059669',
    soft: '#ECFDF5',
    border: '#6EE7B7',
    text: '#065F46',
    gradient: 'linear-gradient(135deg, #10B981, #059669)',
    glow: 'rgba(16, 185, 129, 0.14)'
  },
  awe: {
    hex: '#4F46E5',
    soft: '#EEF2FF',
    border: '#A5B4FC',
    text: '#3730A3',
    gradient: 'linear-gradient(135deg, #6366F1, #4F46E5)',
    glow: 'rgba(79, 70, 229, 0.14)'
  },
  play: {
    hex: '#FF5733',
    soft: '#FFF1EE',
    border: '#FDBA74',
    text: '#C2410C',
    gradient: 'linear-gradient(135deg, #FF5733, #F97316)',
    glow: 'rgba(255, 87, 51, 0.14)'
  },
  connect: {
    hex: '#E11D74',
    soft: '#FDF2F8',
    border: '#F9A8D4',
    text: '#9D174D',
    gradient: 'linear-gradient(135deg, #EC4899, #E11D74)',
    glow: 'rgba(225, 29, 116, 0.14)'
  },
  curiosity: {
    hex: '#D97706',
    soft: '#FFFBEB',
    border: '#FCD34D',
    text: '#92400E',
    gradient: 'linear-gradient(135deg, #F59E0B, #D97706)',
    glow: 'rgba(217, 119, 6, 0.15)'
  },
  nostalgia: {
    hex: '#7C3AED',
    soft: '#F5F3FF',
    border: '#C4B5FD',
    text: '#5B21B6',
    gradient: 'linear-gradient(135deg, #8B5CF6, #7C3AED)',
    glow: 'rgba(124, 58, 237, 0.14)'
  },
  expressive: {
    hex: '#7C3AED',
    soft: '#F4FCE3',
    border: '#84CC16',
    text: '#1A2E05',
    gradient: 'linear-gradient(135deg, #7C3AED, #EC4899)',
    glow: 'rgba(132, 204, 22, 0.22)'
  }
};

export function getMoodAccent(moodId) {
  const norm = normaliseMoodId(moodId);
  return (norm && MOOD_ACCENTS[norm]) || DEFAULT_MOOD_ACCENT;
}

/**
 * Only show "Not for me" stay exclusion chips that genuinely differentiate this hub's stays
 * (i.e. 1+ stays have the trait AND 1+ stays do not, so we never flag 100% of a hub's hotels).
 */
export function getAvailableStayExclusions(stays = []) {
  if (!Array.isArray(stays) || stays.length < 2) return [];
  return Object.values(STAY_EXCLUSION_TRAITS).filter((trait) => {
    const count = stays.filter(
      (s) => Array.isArray(s?.exclusionTraits) && s.exclusionTraits.includes(trait.id)
    ).length;
    return count > 0 && count < stays.length;
  });
}

/**
 * Derive an honest, provisional V7 profile from the 4 orthogonal Vibe Match beats:
 *  - Beat 01 (Scene): Iconic highlight vs Independent discovery (sceneLean)
 *  - Beat 02 (Energy): Still & Spacious vs Lively & Stimulating (arousalPref)
 *  - Beat 03 (Experience): Join In vs Explore (experienceStyle)
 *  - Beat 04 (Stay Aesthetic): Characterful & Layered vs Minimal & Refined (stayAesthetic)
 *
 * Returns provisional top mode + top 2 secondary modes without inventing uncalibrated % scores.
 * Defaults Scene preference to Balanced until the user explicitly chooses Iconic or Insider.
 */
export function deriveVibeMatchProfile(picks = [], surfacedMoods = []) {
  const pool = surfacedMoods.length > 0 ? surfacedMoods : ALL_CANONICAL_MOODS;
  if (!Array.isArray(picks) || picks.length === 0) {
    return {
      provisionalMode: pool[0] || null,
      secondaryModes: pool.slice(1, 3),
      sceneLean: 'balanced',
      scenePreference: 'balanced',
      arousalPreference: null,
      experienceStyle: null,
      stayAesthetic: null
    };
  }

  let sceneLean = 'balanced';
  let arousalPreference = null;
  let experienceStyle = null;
  let stayAesthetic = null;

  picks.forEach((p) => {
    if (p?.sceneLean) sceneLean = p.sceneLean;
    else if (p?.stepId === 'culture') sceneLean = p.side === 'left' ? 'iconic' : 'insider';

    if (p?.arousalPref) arousalPreference = p.arousalPref;
    else if (p?.stepId === 'time') arousalPreference = p.side === 'left' ? 'low' : 'high';

    if (p?.experienceStyle) experienceStyle = p.experienceStyle;
    else if (p?.stepId === 'wander') experienceStyle = p.side === 'left' ? 'participate' : 'explore';

    if (p?.stayAesthetic) stayAesthetic = p.stayAesthetic;
    else if (p?.stepId === 'sleep') {
      stayAesthetic = p.side === 'left' ? 'characterful_layered' : 'minimal_refined';
    }
  });

  const weights = {
    low_arousal: { unwind: 2.3, nostalgia: 1.2, curiosity: 0.9, connect: 0.4 },
    high_arousal: { play: 2.0, awe: 1.9, expressive: 1.7, connect: 1.2 },
    participate: { play: 2.2, connect: 2.0, expressive: 0.9 },
    explore: { curiosity: 2.2, nostalgia: 1.6, awe: 1.3, unwind: 0.9 },
    iconic: { awe: 1.8, expressive: 1.2, connect: 0.7 },
    insider: { curiosity: 1.8, nostalgia: 1.4, unwind: 0.9, play: 0.7 },
    characterful_layered: { expressive: 1.3, nostalgia: 1.1, connect: 0.7, play: 0.4 },
    minimal_refined: { unwind: 1.3, curiosity: 0.9, awe: 0.7 }
  };

  const ranked = pool
    .map((mood) => {
      let score = 0;
      if (arousalPreference === 'low') score += weights.low_arousal[mood.id] || 0;
      if (arousalPreference === 'high') score += weights.high_arousal[mood.id] || 0;
      if (experienceStyle === 'participate') score += weights.participate[mood.id] || 0;
      if (experienceStyle === 'explore') score += weights.explore[mood.id] || 0;
      if (sceneLean === 'iconic') score += weights.iconic[mood.id] || 0;
      if (sceneLean === 'insider') score += weights.insider[mood.id] || 0;
      if (stayAesthetic === 'characterful_layered') score += weights.characterful_layered[mood.id] || 0;
      if (stayAesthetic === 'minimal_refined') score += weights.minimal_refined[mood.id] || 0;

      // Secondary supporting signal from mapped trend tags
      picks.forEach((p) => {
        if (p?.trendTagId && mood.tagRelevance?.[p.trendTagId]) {
          score += mood.tagRelevance[p.trendTagId] * 0.45;
        }
      });

      // Slight neighbourhood evidence tie-breaker
      score += (mood.moodFitScore || 0.5) * 0.25;
      return { mood, score };
    })
    .sort((a, b) => b.score - a.score);

  return {
    provisionalMode: ranked[0]?.mood || pool[0] || null,
    secondaryModes: ranked.slice(1, 3).map((r) => r.mood),
    sceneLean,
    scenePreference: 'balanced',
    arousalPreference,
    experienceStyle,
    stayAesthetic
  };
}

export function deriveMoodFromVibeMatchPicks(picks = [], surfacedMoods = []) {
  return deriveVibeMatchProfile(picks, surfacedMoods)?.provisionalMode?.id || null;
}

/**
 * Scores all 7 Canonical Vibe Modes against a neighbourhood's sensory signature,
 * active trending tags, and verified inventory depth.
 */
export function scoreAllMoodsForNeighbourhood(hood, trendSignal) {
  const sig = hood?.supplySignature || {};
  const topTags = trendSignal?.topTrendingTags || [];
  const stays = hood?.stays || [];
  const gems = hood?.gems || [];
  const tours = hood?.tours || [];
  const allInventory = [...stays, ...gems, ...tours];
  const hasHubInventory = stays.length > 0 && gems.length > 0;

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

    // 2. Sensory Signature Fit (0..1)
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

    // 3. Inventory Fit (0..1) + destination-depth gate
    const taggedItems = allInventory.filter((item) => Array.isArray(item?.moodTags) && item.moodTags.length > 0);
    let inventoryFit = 0.55;
    let matchingStaysCount = stays.length;
    let matchingGemsCount = gems.length;
    if (taggedItems.length > 0) {
      const matchingItems = taggedItems.filter((item) => item.moodTags.includes(mood.id));
      inventoryFit = Math.min(1, matchingItems.length / Math.min(4, taggedItems.length));
      matchingStaysCount = stays.filter(
        (s) =>
          Array.isArray(s?.moodTags) &&
          s.moodTags.includes(mood.id) &&
          (mood.id !== 'nostalgia' || (s?.nostalgiaStayFit ?? 0) >= 75)
      ).length;
      matchingGemsCount = gems.filter((g) => Array.isArray(g?.moodTags) && g.moodTags.includes(mood.id)).length;
    }

    // Require genuine multi-slot support in hubs that have full inventory
    const hasDestinationSupport =
      !hasHubInventory || (matchingStaysCount >= 1 && matchingGemsCount >= Math.min(2, gems.length));

    // 4. Current Attention Fit (CAS weighted)
    let attentionFit = 0.4;
    if (topTags.length > 0) {
      const weightedCas = topTags.reduce(
        (acc, t) => acc + ((mood.tagRelevance[t.tagId] || 0) * (t.casScore || 50)) / 100,
        0
      );
      attentionFit = Math.min(1, weightedCas / 2.2);
    }

    const surfacingWeight = typeof mood.surfacingWeightMultiplier === 'number' ? mood.surfacingWeightMultiplier : 1.0;
    const totalScore = Number(
      (
        (tagFit * MOOD_SCORING.tagRelevanceWeight +
          sensoryFit * MOOD_SCORING.sensoryFitWeight +
          inventoryFit * MOOD_SCORING.inventoryFitWeight +
          attentionFit * MOOD_SCORING.currentAttentionWeight) *
        surfacingWeight
      ).toFixed(3)
    );

    return {
      ...mood,
      hasDestinationSupport,
      moodFitScore: totalScore
    };
  });

  return scored.sort(
    (a, b) =>
      Number(b.hasDestinationSupport) - Number(a.hasDestinationSupport) ||
      b.moodFitScore - a.moodFitScore
  );
}

/**
 * Dynamically surfaces the strongest 4–5 Canonical Vibe Modes for a given neighbourhood
 * using sensory signature, active trending tags and verified destination inventory depth.
 */
export function getSurfacedMoodsForNeighbourhood(hood, trendSignal) {
  const sorted = scoreAllMoodsForNeighbourhood(hood, trendSignal);

  const supportedEligible = sorted.filter(
    (m) => m.hasDestinationSupport && m.moodFitScore >= MOOD_SURFACING.minEvidenceScore
  );
  if (supportedEligible.length >= MOOD_SURFACING.minMoods) {
    return supportedEligible.slice(0, MOOD_SURFACING.maxMoods);
  }

  const eligible = sorted.filter((m) => m.moodFitScore >= MOOD_SURFACING.minEvidenceScore);
  const count = Math.max(MOOD_SURFACING.minMoods, Math.min(MOOD_SURFACING.maxMoods, eligible.length));
  return sorted.slice(0, count);
}

export function isNonTouristyGem(gem, nonTouristySlugs = null) {
  if (!gem) return false;
  if (gem.nonTouristy === true) return true;
  if (nonTouristySlugs && typeof nonTouristySlugs.has === 'function' && nonTouristySlugs.has(gem.id)) {
    return true;
  }
  return (
    typeof gem.localCharacterFit === 'number' &&
    gem.localCharacterFit >= 91 &&
    (typeof gem.iconicFit !== 'number' || gem.iconicFit <= 80)
  );
}

export function isLocalEatItem(item) {
  return Boolean(Array.isArray(item?.interestTags) && item.interestTags.includes('food_drink'));
}

/**
 * Score a single verified inventory item against the active V7 preference lenses:
 * Mood + Scene Preference + Interest Tag + Stay Aesthetic + Acoustic Preference + Soft "Not for me" exclusions.
 */
export function scoreItemForMood(
  item,
  mood,
  {
    preferredTrendId = null,
    scenePreference = 'balanced',
    interestTag = null,
    stayAesthetic = null,
    acousticPreference = null,
    excludedTraits = [],
    slotType = 'gem'
  } = {}
) {
  const resolvedMood =
    typeof mood === 'string'
      ? CANONICAL_MOODS[normaliseMoodId(mood)] || null
      : mood?.id
        ? CANONICAL_MOODS[normaliseMoodId(mood.id)] || mood
        : null;

  const tags = Array.isArray(item?.moodTags) ? item.moodTags : [];
  const tagIdx = resolvedMood ? tags.indexOf(resolvedMood.id) : -1;
  const isNostalgiaWeakStay =
    resolvedMood?.id === 'nostalgia' && slotType === 'stay' && (item?.nostalgiaStayFit ?? 0) < 75;
  const isMoodMatch = tagIdx >= 0 && !isNostalgiaWeakStay;

  // 1. Primary vs secondary moodTag fit
  let modeScore = 0;
  if (resolvedMood) {
    if (isMoodMatch) {
      const posScore = Math.max(0.35, 1 - tagIdx * 0.22);
      let sensoryScore = 0.5;
      const s = item?.sensoryScores;
      const targets = resolvedMood?.sensoryTargets;
      if (s && targets) {
        const scores = [];
        if (typeof s.acousticCalm === 'number' && typeof targets.acousticCalm === 'number') {
          scores.push(Math.max(0, 1 - Math.abs(s.acousticCalm - targets.acousticCalm) / 85));
        }
        if (typeof s.designEdge === 'number' && typeof targets.designEdge === 'number') {
          scores.push(
            s.designEdge >= targets.designEdge
              ? Math.min(1, 0.85 + (s.designEdge - targets.designEdge) / 120)
              : Math.max(0, 0.85 - (targets.designEdge - s.designEdge) / 85)
          );
        }
        if (typeof s.localCharacter === 'number') {
          const charTarget = targets.dispersion ?? targets.culturalDepth ?? null;
          if (typeof charTarget === 'number') {
            scores.push(
              s.localCharacter >= charTarget
                ? Math.min(1, 0.85 + (s.localCharacter - charTarget) / 120)
                : Math.max(0, 0.85 - (charTarget - s.localCharacter) / 85)
            );
          }
        }
        if (scores.length > 0) {
          sensoryScore = scores.reduce((a, b) => a + b, 0) / scores.length;
        }
      }
      modeScore = 100 + posScore * 10 + sensoryScore * 4;
    } else if (tagIdx >= 0 && isNostalgiaWeakStay) {
      modeScore = 35;
    }
  }

  // 2. Scene Preference (Non-Touristy <-> Balanced <-> Must-See Icons), independent of DMO dispersion
  let sceneScore = 0;
  if (scenePreference && scenePreference !== 'balanced' && SCENE_PREFERENCES[scenePreference]) {
    const weights = SCENE_PREFERENCES[scenePreference];
    const iconicFit = typeof item?.iconicFit === 'number' ? item.iconicFit : 70;
    const localFit =
      typeof item?.localCharacterFit === 'number'
        ? item.localCharacterFit
        : (item?.sensoryScores?.localCharacter ?? 80);
    sceneScore = ((iconicFit * weights.iconicWeight + localFit * weights.localWeight) / 100) * 34;
  }

  // 3. Discovery Interest Tag (Food & Drink, Art & Culture, Indie & Vintage, Parks & River)
  const interestScore =
    interestTag && Array.isArray(item?.interestTags) && item.interestTags.includes(interestTag) ? 36 : 0;

  // 4. Stay Aesthetic Preference (Characterful & Layered vs Minimal & Refined)
  const aestheticScore =
    slotType === 'stay' && stayAesthetic && item?.stayAesthetic === stayAesthetic ? 38 : 0;

  // 5. Stay Acoustic Preference (Quieter Sleep / Some Buzz Fine / Lively Location)
  let acousticScore = 0;
  if (slotType === 'stay' && acousticPreference && ACOUSTIC_PREFERENCES[acousticPreference]) {
    const targetCalm = ACOUSTIC_PREFERENCES[acousticPreference].targetCalm;
    const actualCalm = item?.sensoryScores?.acousticCalm ?? 75;
    acousticScore = Math.max(0, 1 - Math.abs(actualCalm - targetCalm) / 60) * 20;
  }

  // 6. Soft "Not for me" Exclusions (demote cleanly, NEVER hide)
  const itemExclusions = Array.isArray(item?.exclusionTraits) ? item.exclusionTraits : [];
  const matchedExclusions = Array.isArray(excludedTraits)
    ? excludedTraits.filter((t) => itemExclusions.includes(t))
    : [];
  const exclusionPenalty = matchedExclusions.length * 1000;

  // 7. Cultural Attention Trending intersection boost
  const trendBonus = preferredTrendId && item?.id === preferredTrendId ? 3.0 : 0;

  const total =
    modeScore + sceneScore + interestScore + aestheticScore + acousticScore + trendBonus - exclusionPenalty;

  return {
    isMoodMatch,
    isFlagged: matchedExclusions.length > 0,
    matchedExclusions,
    score: Number(total.toFixed(3))
  };
}

/**
 * Deterministically rank an inventory array for the active V7 preference lenses
 * (supports single or multi-select moods and trending vibes) while preserving
 * exact original order when all lenses are at default.
 */
export function rankItemsForLens(
  items = [],
  {
    mood = null,
    moods = null,
    preferredTrendId = null,
    preferredTrendIds = null,
    activeTrendTagIds = [],
    scenePreference = 'balanced',
    interestTag = null,
    stayAesthetic = null,
    acousticPreference = null,
    excludedTraits = [],
    slotType = 'gem',
    nonTouristySlugs = null,
    hybridFilterGems = true
  } = {}
) {
  if (!Array.isArray(items) || items.length === 0) {
    return { items: [], matchedCount: 0, flaggedIds: [], totalBeforeFilter: 0 };
  }

  let working = items;
  if (slotType === 'gem' && hybridFilterGems) {
    if (scenePreference === 'insider') {
      const ntFiltered = working.filter((g) => isNonTouristyGem(g, nonTouristySlugs));
      if (ntFiltered.length > 0) {
        working = ntFiltered;
      }
    }
    if (interestTag === 'food_drink') {
      const eatFiltered = working.filter((g) => isLocalEatItem(g));
      if (eatFiltered.length > 0) {
        working = eatFiltered;
      } else {
        const anyEats = items.filter((g) => isLocalEatItem(g));
        if (anyEats.length > 0) {
          working = anyEats;
        }
      }
    }
  }

  const resolveSingleMood = (m) =>
    typeof m === 'string'
      ? CANONICAL_MOODS[normaliseMoodId(m)] || null
      : m?.id
        ? CANONICAL_MOODS[normaliseMoodId(m.id)] || m
        : null;

  const resolvedMoods = [];
  const seenMoodIds = new Set();
  const rawMoodList = Array.isArray(moods) && moods.length > 0 ? moods : (mood ? [mood] : []);
  rawMoodList.forEach((entry) => {
    const res = resolveSingleMood(entry);
    if (res && !seenMoodIds.has(res.id)) {
      seenMoodIds.add(res.id);
      resolvedMoods.push(res);
    }
  });

  const resolvedTrendIds = Array.from(
    new Set([
      ...(Array.isArray(preferredTrendIds) ? preferredTrendIds.filter(Boolean) : []),
      ...(preferredTrendId ? [preferredTrendId] : [])
    ])
  );

  const resolvedTrendTagIds = Array.isArray(activeTrendTagIds) ? activeTrendTagIds.filter(Boolean) : [];

  const hasActiveFilter =
    resolvedMoods.length > 0 ||
    resolvedTrendIds.length > 0 ||
    resolvedTrendTagIds.length > 0 ||
    (Boolean(scenePreference) && scenePreference !== 'balanced') ||
    Boolean(interestTag) ||
    Boolean(stayAesthetic && slotType === 'stay') ||
    Boolean(acousticPreference && slotType === 'stay') ||
    (slotType === 'stay' && Array.isArray(excludedTraits) && excludedTraits.length > 0);

  if (!hasActiveFilter) {
    return { items: working, matchedCount: 0, flaggedIds: [], totalBeforeFilter: items.length };
  }

  const scored = working.map((item, origIdx) => {
    const trendHitCount = resolvedTrendIds.filter((id) => id === item?.id).length;
    const trendTagHitCount = Array.isArray(item?.trendTags)
      ? item.trendTags.filter((tag) => resolvedTrendTagIds.includes(tag)).length
      : 0;
    const trendBoost = trendHitCount * 24 + trendTagHitCount * 14;

    if (resolvedMoods.length <= 1) {
      const singleScore = scoreItemForMood(item, resolvedMoods[0] || null, {
        preferredTrendId: null,
        scenePreference,
        interestTag,
        stayAesthetic,
        acousticPreference,
        excludedTraits,
        slotType
      });
      return {
        item,
        origIdx,
        ...singleScore,
        score: Number((singleScore.score + trendBoost).toFixed(3))
      };
    }

    const perMood = resolvedMoods.map((m) =>
      scoreItemForMood(item, m, {
        preferredTrendId: null,
        scenePreference,
        interestTag,
        stayAesthetic,
        acousticPreference,
        excludedTraits,
        slotType
      })
    );
    const matchedMoodCount = perMood.filter((r) => r.isMoodMatch).length;
    const avgScore = perMood.reduce((acc, r) => acc + r.score, 0) / perMood.length;
    const multiMoodOverlapBonus = matchedMoodCount > 1 ? (matchedMoodCount - 1) * 14 : 0;

    return {
      item,
      origIdx,
      isMoodMatch: matchedMoodCount > 0,
      isFlagged: perMood[0].isFlagged,
      matchedExclusions: perMood[0].matchedExclusions,
      score: Number((avgScore + multiMoodOverlapBonus + trendBoost).toFixed(3))
    };
  });

  const sorted = [...scored].sort(
    (a, b) => Number(a.isFlagged) - Number(b.isFlagged) || b.score - a.score || a.origIdx - b.origIdx
  );
  return {
    items: sorted.map((x) => x.item),
    matchedCount: resolvedMoods.length > 0 ? sorted.filter((x) => x.isMoodMatch).length : 0,
    flaggedIds: sorted.filter((x) => x.isFlagged).map((x) => x.item?.id || x.item?.name),
    totalBeforeFilter: items.length
  };
}

/**
 * Score a London neighbourhood for homepage discovery filters
 * (Non-Touristy / Balanced / Must-See Icons and Where Locals Eat).
 */
export function scoreNeighbourhoodForDiscovery(
  hood,
  { scenePreference = 'balanced', localEatsOnly = false, nonTouristySlugs = null } = {}
) {
  const stays = hood?.stays || [];
  const gems = hood?.gems || [];
  const sig = hood?.supplySignature || {};

  const nonTouristyGems = gems.filter((g) => isNonTouristyGem(g, nonTouristySlugs));
  const localEatGems = gems.filter((g) => isLocalEatItem(g));
  const nonTouristyLocalEats = localEatGems.filter((g) => isNonTouristyGem(g, nonTouristySlugs));
  const localEatStays = stays.filter((s) => isLocalEatItem(s));

  const nonTouristyRatio = gems.length > 0 ? nonTouristyGems.length / gems.length : 0;
  const avgStayLocal =
    stays.length > 0
      ? stays.reduce((acc, s) => acc + (s.localCharacterFit ?? 75), 0) / (stays.length * 100)
      : 0.75;
  const avgGemIconic =
    gems.length > 0
      ? gems.reduce((acc, g) => acc + (g.iconicFit ?? 70), 0) / (gems.length * 100)
      : 0.7;
  const avgStayIconic =
    stays.length > 0
      ? stays.reduce((acc, s) => acc + (s.iconicFit ?? 70), 0) / (stays.length * 100)
      : 0.7;

  let sceneFit = 0.5;
  if (scenePreference === 'insider') {
    const dispersionNorm = typeof sig.dispersion === 'number' ? sig.dispersion / 100 : 0.72;
    sceneFit = dispersionNorm * 0.4 + nonTouristyRatio * 0.35 + avgStayLocal * 0.25;
  } else if (scenePreference === 'iconic') {
    const culturalNorm = typeof sig.culturalDepth === 'number' ? sig.culturalDepth / 100 : 0.78;
    sceneFit = avgGemIconic * 0.42 + avgStayIconic * 0.38 + culturalNorm * 0.2;
  }

  let eatsFit = 0;
  if (localEatsOnly) {
    const gemEatShare = gems.length > 0 ? localEatGems.length / gems.length : 0;
    const ntEatCountNorm = Math.min(1, nonTouristyLocalEats.length / 4);
    const stayEatShare = stays.length > 0 ? localEatStays.length / stays.length : 0;
    eatsFit = gemEatShare * 0.4 + ntEatCountNorm * 0.4 + stayEatShare * 0.2;
  }

  const hasScene = Boolean(scenePreference && scenePreference !== 'balanced');
  let score = 0.5;
  if (hasScene && localEatsOnly) {
    score = sceneFit * 0.48 + eatsFit * 0.52;
  } else if (hasScene) {
    score = sceneFit;
  } else if (localEatsOnly) {
    score = eatsFit;
  }

  return {
    score: Number(score.toFixed(4)),
    nonTouristyCount: nonTouristyGems.length,
    localEatsCount: localEatGems.length,
    nonTouristyLocalEatsCount: nonTouristyLocalEats.length
  };
}
