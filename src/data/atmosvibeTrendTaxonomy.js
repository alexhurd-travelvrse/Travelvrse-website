/**
 * Atmosvibe Canonical Vibe Trend Taxonomy (v1.0.0)
 *
 * Pure ESM single source of truth shared by:
 *   - Travelvrse consumer destination pages & 6-Slot Confirmation Board
 *   - Vibe Match dynamic Beat 04 & preference telemetry
 *   - Static SEO/GEO prerendering (scripts/prerender.mjs)
 *   - Atmosvibe B2B intelligence & Hype vs. Intent reporting
 *
 * Architectural contract:
 *   - Layer 1 (Public): Consumer-friendly, natural English label + searchAliases[]
 *   - Layer 2 (Canonical): Permanent snake_case id (never renamed across versions)
 *   - Layer 3 (Intelligence): Fixed Category, default Sensory Axes & 6-Slot Affinities
 *
 * Live per-destination observations live separately in atmosvibeTrendSignals.js.
 */

export const TREND_TAXONOMY_VERSION = '1.0.0';

export const CORE_VIBE_TAGS = [
  {
    id: 'slow_mornings',
    label: 'Slow Mornings',
    description: 'Quiet cafes, relaxed breakfasts, uncrowded streets and peaceful early walks.',
    type: 'core',
    category: 'atmosphere_rhythm',
    searchAliases: ['quiet cafes', 'slow mornings', 'peaceful breakfast spots', 'relaxed morning walks'],
    sensoryAxes: ['acousticCalm', 'diurnalPeak'],
    slotAffinity: { a: 0.9, b: 0.4, c: 0.4, d: 0.2, e: 0.7, f: 0.3 }
  },
  {
    id: 'independent_finds',
    label: 'Independent Finds',
    description: 'Independent shops, local makers, vintage stores, craft studios and unusual finds.',
    type: 'core',
    category: 'makers_retail',
    searchAliases: ['independent shops', 'local makers', 'vintage shops', 'hidden local gems'],
    sensoryAxes: ['dispersion', 'culturalDepth'],
    slotAffinity: { a: 0.95, b: 0.3, c: 0.4, d: 0.2, e: 0.75, f: 0.2 }
  },
  {
    id: 'rooftop_sunset_views',
    label: 'Rooftop & Sunset Views',
    description: 'Rooftop bars, skyline terraces, golden-hour viewpoints and sunset drinks.',
    type: 'core',
    category: 'after_dark_social',
    searchAliases: ['rooftop bars', 'sunset views', 'best terraces', 'skyline drinks'],
    sensoryAxes: ['diurnalPeak', 'designEdge'],
    slotAffinity: { a: 0.5, b: 0.85, c: 0.3, d: 0.95, e: 0.4, f: 0.8 }
  },
  {
    id: 'quiet_escapes',
    label: 'Quiet Escapes',
    description: 'Peaceful boutique hotels, restful interiors, calm streets and escape from tourist crowds.',
    type: 'core',
    category: 'stay_sanctuary',
    searchAliases: ['quiet hotels', 'peaceful places to stay', 'calm neighbourhood', 'escape the crowds'],
    sensoryAxes: ['acousticCalm', 'spendEthos'],
    slotAffinity: { a: 0.5, b: 0.9, c: 0.85, d: 0.6, e: 0.4, f: 0.5 }
  },
  {
    id: 'late_night_music',
    label: 'Late-Night Music',
    description: 'Listening bars, live music, vinyl lounges, intimate venues and after-dark culture.',
    type: 'core',
    category: 'after_dark_social',
    searchAliases: ['listening bars', 'live music venues', 'vinyl bars', 'late night music'],
    sensoryAxes: ['diurnalPeak', 'culturalDepth'],
    slotAffinity: { a: 0.75, b: 0.4, c: 0.3, d: 0.7, e: 0.3, f: 0.95 }
  },
  {
    id: 'great_coffee',
    label: 'Great Coffee',
    description: 'Speciality coffee roasteries, independent cafes, artisan bakeries and morning rituals.',
    type: 'core',
    category: 'food_drink',
    searchAliases: ['best coffee shops', 'speciality coffee', 'independent cafes', 'artisan bakery'],
    sensoryAxes: ['dispersion', 'diurnalPeak'],
    slotAffinity: { a: 0.95, b: 0.3, c: 0.4, d: 0.3, e: 0.4, f: 0.3 }
  },
  {
    id: 'art_culture',
    label: 'Art & Culture',
    description: 'Galleries, exhibitions, independent cinemas, architecture and living cultural heritage.',
    type: 'core',
    category: 'culture_art',
    searchAliases: ['contemporary art', 'galleries', 'exhibitions', 'cultural landmarks'],
    sensoryAxes: ['culturalDepth', 'dispersion'],
    slotAffinity: { a: 0.85, b: 0.5, c: 0.4, d: 0.4, e: 0.9, f: 0.3 }
  },
  {
    id: 'design_led_hotels',
    label: 'Design-Led Hotels',
    description: 'Independent boutique hotels with architectural character, crafted interiors and distinctive stays.',
    type: 'core',
    category: 'stay_sanctuary',
    searchAliases: ['boutique hotels', 'design hotels', 'unique places to stay', 'architectural hotels'],
    sensoryAxes: ['designEdge', 'spendEthos'],
    slotAffinity: { a: 0.3, b: 0.95, c: 0.7, d: 0.8, e: 0.2, f: 0.4 }
  },
  {
    id: 'waterfront_riverside',
    label: 'Waterfront & Riverside',
    description: 'River walks, canals, harbours, towpaths, waterside dining and open promenades.',
    type: 'core',
    category: 'nature_water',
    searchAliases: ['riverside walks', 'waterfront restaurants', 'towpath stroll', 'canal walks'],
    sensoryAxes: ['acousticCalm', 'dispersion'],
    slotAffinity: { a: 0.8, b: 0.75, c: 0.5, d: 0.65, e: 0.9, f: 0.6 }
  },
  {
    id: 'hidden_courtyards',
    label: 'Hidden Courtyards',
    description: 'Secret gardens, tucked-away courtyards, historic passageways and intimate alleys.',
    type: 'core',
    category: 'makers_retail',
    searchAliases: ['hidden courtyards', 'secret gardens', 'quiet alleys', 'off the beaten path'],
    sensoryAxes: ['dispersion', 'acousticCalm'],
    slotAffinity: { a: 0.95, b: 0.4, c: 0.5, d: 0.4, e: 0.8, f: 0.3 }
  },
  {
    id: 'food_drink_finds',
    label: 'Food & Drink Finds',
    description: 'Neighbourhood pubs, independent restaurants, food markets and authentic local dining.',
    type: 'core',
    category: 'food_drink',
    searchAliases: ['best local restaurants', 'neighbourhood pubs', 'hidden food spots', 'local dining'],
    sensoryAxes: ['culturalDepth', 'dispersion'],
    slotAffinity: { a: 0.95, b: 0.4, c: 0.5, d: 0.6, e: 0.7, f: 0.4 }
  },
  {
    id: 'street_art_urban_culture',
    label: 'Street Art & Urban Culture',
    description: 'Murals, creative districts, alternative studios, skate spots and urban exploration.',
    type: 'core',
    category: 'culture_art',
    searchAliases: ['street art', 'creative neighbourhoods', 'urban culture', 'alternative districts'],
    sensoryAxes: ['designEdge', 'dispersion'],
    slotAffinity: { a: 0.9, b: 0.4, c: 0.4, d: 0.3, e: 0.85, f: 0.6 }
  },
  {
    id: 'wellness_reset',
    label: 'Wellness & Reset',
    description: 'Spas, saunas, yoga studios, sound baths, treatments and restorative experiences.',
    type: 'core',
    category: 'wellness_restore',
    searchAliases: ['wellness retreats', 'spa hotels', 'sauna', 'relaxing weekend'],
    sensoryAxes: ['acousticCalm', 'spendEthos'],
    slotAffinity: { a: 0.5, b: 0.9, c: 0.4, d: 0.95, e: 0.4, f: 0.6 }
  },
  {
    id: 'parks_green_spaces',
    label: 'Parks & Green Spaces',
    description: 'Royal parks, botanical gardens, woodland trails, meadows and urban nature escapes.',
    type: 'core',
    category: 'nature_water',
    searchAliases: ['best parks', 'green spaces', 'nature walks', 'botanical gardens'],
    sensoryAxes: ['acousticCalm', 'dispersion'],
    slotAffinity: { a: 0.85, b: 0.6, c: 0.6, d: 0.3, e: 0.95, f: 0.5 }
  }
];

export const PULSE_VIBE_TAGS = [
  {
    id: 'hidden_gems',
    label: 'Hidden Gems',
    description: 'Less obvious local alternatives, tucked-away spots and quieter counter-currents to viral hotspots.',
    type: 'pulse',
    lifecycle: 'active',
    category: 'atmosphere_rhythm',
    searchAliases: ['hidden gems', 'hidden gems near', 'less crowded alternatives', 'local secrets', 'film locations'],
    sensoryAxes: ['dispersion', 'culturalDepth'],
    slotAffinity: { a: 0.95, b: 0.4, c: 0.5, d: 0.3, e: 0.9, f: 0.4 }
  },
  {
    id: 'seasonal_walks_views',
    label: 'Seasonal Walks & Views',
    description: 'Winter light trails, autumn foliage, spring blossom and weather-timed scenic walks.',
    type: 'pulse',
    lifecycle: 'active',
    category: 'atmosphere_rhythm',
    searchAliases: ['winter light trail', 'seasonal walks', 'best autumn views', 'scenic walk'],
    sensoryAxes: ['diurnalPeak', 'dispersion'],
    slotAffinity: { a: 0.75, b: 0.7, c: 0.5, d: 0.5, e: 0.95, f: 0.6 }
  },
  {
    id: 'new_noteworthy',
    label: 'New & Noteworthy',
    description: 'Freshly opened restaurants, boutique hotels, cafes and local neighbourhood launches.',
    type: 'pulse',
    lifecycle: 'active',
    category: 'food_drink',
    searchAliases: ['new openings', 'new restaurants', 'hottest new spots', 'just opened'],
    sensoryAxes: ['designEdge', 'diurnalPeak'],
    slotAffinity: { a: 0.95, b: 0.7, c: 0.4, d: 0.75, e: 0.4, f: 0.5 }
  },
  {
    id: 'whats_on_art_exhibitions',
    label: "What's On: Art & Exhibitions",
    description: 'Current gallery exhibitions, temporary installations, theatre runs and cultural openings.',
    type: 'pulse',
    lifecycle: 'active',
    category: 'culture_art',
    searchAliases: ['whats on', 'art exhibitions now', 'gallery shows', 'things to do this month'],
    sensoryAxes: ['culturalDepth', 'dispersion'],
    slotAffinity: { a: 0.8, b: 0.5, c: 0.4, d: 0.3, e: 0.9, f: 0.3 }
  },
  {
    id: 'popups_supper_clubs',
    label: 'Pop-Ups & Supper Clubs',
    description: 'Temporary dining concepts, chef residencies, seasonal menus and intimate food events.',
    type: 'pulse',
    lifecycle: 'active',
    category: 'after_dark_social',
    searchAliases: ['supper clubs', 'pop up restaurants', 'chef residency', 'food pop ups'],
    sensoryAxes: ['dispersion', 'spendEthos'],
    slotAffinity: { a: 0.9, b: 0.4, c: 0.3, d: 0.6, e: 0.7, f: 0.5 }
  },
  {
    id: 'festivals_local_markets',
    label: 'Festivals & Local Markets',
    description: 'Weekend artisan markets, seasonal fairs, street festivals and neighbourhood events.',
    type: 'pulse',
    lifecycle: 'active',
    category: 'atmosphere_rhythm',
    searchAliases: ['weekend markets', 'artisan market', 'local festival', 'christmas market'],
    sensoryAxes: ['diurnalPeak', 'dispersion'],
    slotAffinity: { a: 0.85, b: 0.4, c: 0.5, d: 0.3, e: 0.85, f: 0.5 }
  }
];

export const ALL_VIBE_TAGS = [...CORE_VIBE_TAGS, ...PULSE_VIBE_TAGS];

export const VIBE_TAG_BY_ID = ALL_VIBE_TAGS.reduce((acc, tag) => {
  acc[tag.id] = tag;
  return acc;
}, {});

export function getCanonicalTagById(id) {
  return VIBE_TAG_BY_ID[id] || null;
}

/**
 * Three distinct Atmosvibe intelligence scores:
 *   - CAS: External cultural attention
 *   - CVIS: First-party confirmed traveller preference
 *   - CIS: First-party commercial / booking intent
 */
export const TREND_SIGNAL_TYPES = {
  culturalAttention: 'cultural_attention',
  confirmedIntent: 'confirmed_intent',
  commercialIntent: 'commercial_intent'
};

export const TREND_VELOCITY = ['rising', 'steady', 'cooling'];
export const TREND_CONFIDENCE = ['low', 'medium', 'high'];

/**
 * 8-Level Behavioural Evidence Hierarchy (never equate a click or like with a booking)
 */
export const BEHAVIOURAL_EVIDENCE_HIERARCHY = [
  { level: 1, action: 'impression', weight: 0.05, scoreType: 'confirmed_intent', interpretation: 'Exposure' },
  { level: 2, action: 'swap', weight: 0.25, scoreType: 'confirmed_intent', interpretation: 'Comparative preference (X beats Y)' },
  { level: 3, action: 'like', weight: 0.35, scoreType: 'confirmed_intent', interpretation: 'Positive preference' },
  { level: 4, action: 'save', weight: 0.50, scoreType: 'confirmed_intent', interpretation: 'Stronger consideration' },
  { level: 5, action: 'add_dates', weight: 0.65, scoreType: 'commercial_intent', interpretation: 'Time-qualified travel intent' },
  { level: 6, action: 'view_availability', weight: 0.75, scoreType: 'commercial_intent', interpretation: 'Commercial exploration' },
  { level: 7, action: 'booking_click', weight: 0.85, scoreType: 'commercial_intent', interpretation: 'High commercial intent' },
  { level: 8, action: 'completed_booking', weight: 1.00, scoreType: 'commercial_intent', interpretation: 'Observed conversion' }
];

export const HYPE_VS_INTENT_QUADRANTS = {
  proven_demand: { id: 'proven_demand', label: 'High Hype / High Intent', action: 'Help hotels and local partners capture proven demand.' },
  hype_without_conversion: { id: 'hype_without_conversion', label: 'High Hype / Low Intent', action: 'Investigate friction, crowds or unmet expectations.' },
  under_the_radar: { id: 'under_the_radar', label: 'Low Hype / High Intent', action: 'Promote hidden gems and secondary dispersion corridors.' },
  weak_demand: { id: 'weak_demand', label: 'Low Hype / Low Intent', action: 'Do not prioritise.' }
};

/**
 * Governance & Compliance Notes:
 *   - Spotify is excluded from commercial trend analytics (used strictly for Slot f consumer playback).
 *   - Reddit is held out of commercial B2B intelligence feeds pending explicit commercial API approval.
 *   - OpenAI GEO monitoring uses the current Responses API web_search tool.
 */
export const SOURCE_WATCHLIST = {
  tier1_search_demand: ['Google Search Console', 'Google Trends', 'TikTok Creative Center'],
  tier2_editorial_validation: [
    'Time Out London',
    'Eater London',
    'Condé Nast Traveller UK',
    'The Infatuation London',
    'Vittles (Substack)',
    'Londonist',
    'IanVisits',
    'SquareMeal',
    'Olive Magazine'
  ],
  tier3_video_creator: ['YouTube Data API v3', 'Curated London Creator Watchlist (TikTok / Instagram)'],
  tier4_llm_geo_benchmarks: [
    'OpenAI Responses API (web_search)',
    'Perplexity API (sonar)',
    'Anthropic Claude (web_search)',
    'Google Gemini (Google Search grounding)'
  ],
  separate_event_layer: ['Kew Gardens', 'Visit Richmond', 'MyRichmond', 'Orleans House Gallery', 'Tate Modern', 'BFI Southbank', 'Southbank Centre']
};

export const TAXONOMY_GOVERNANCE_CADENCE = {
  weekly: 'Editorial feeds, venue calendars, openings, closures and seasonal event checks.',
  monthly_external: 'Search demand, TikTok Creative Center, creator watchlists and 4-LLM GEO citation benchmarks.',
  monthly_behavioural: 'Travelvrse CVIS (swaps, likes, Vibe Match) and CIS (Add Dates, availability, bookings).',
  quarterly: 'External attention vs. first-party intent reconciliation + human review of Pulse tag promotion/retirement.',
  annual: 'Controlled versioned taxonomy & measurement methodology review (preserving historical tag IDs).'
};
