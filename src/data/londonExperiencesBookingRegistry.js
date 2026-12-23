// Unified Registry for Hotel & Non-Hotel Bars, Restaurants, and Tours across all 6 London hubs.
// Pure ESM — enriches existing stay.onsiteVenues, dining/bar gems, and tours cleanly by ID
// with Vibe Mode tags, Atmosvibe CAS Trending tags, sceneLean, and verified booking metadata.
// Zero duplicated photos: always reuses existing verified real photos from the registry.

export const DINING_AND_BAR_PROFILES = {
  // ===== SOUTH BANK — HOTEL =====
  '12th-knot-rooftop': {
    venueScope: 'hotel',
    kind: 'rooftop',
    moodTags: ['awe', 'play'],
    trendTags: ['rooftop_sunset_views', 'late_night_music'],
    sceneLean: 'iconic',
    booking: { provider: 'sevenrooms', url: 'https://www.seacontainerslondon.com/eat-drink/12th-knot/', ctaLabel: 'Book a Table' }
  },
  'sea-containers-lobby-bar': {
    venueScope: 'hotel',
    kind: 'bar',
    moodTags: ['play', 'curiosity'],
    trendTags: ['food_drink_finds', 'late_night_music'],
    sceneLean: 'balanced',
    booking: { provider: 'sevenrooms', url: 'https://www.seacontainerslondon.com/eat-drink/lyaness/', ctaLabel: 'Book a Table' }
  },
  'art-yard-bar-kitchen': {
    venueScope: 'hotel',
    kind: 'restaurant',
    moodTags: ['connect', 'curiosity'],
    trendTags: ['food_drink_finds'],
    sceneLean: 'insider',
    booking: { provider: 'sevenrooms', url: 'https://www.artyardbarandkitchen.com/', ctaLabel: 'Book a Table' }
  },
  'seabird-rooftop': {
    venueScope: 'hotel',
    kind: 'rooftop',
    moodTags: ['awe', 'connect'],
    trendTags: ['rooftop_sunset_views', 'food_drink_finds'],
    sceneLean: 'iconic',
    booking: { provider: 'sevenrooms', url: 'https://seabirdlondon.com/', ctaLabel: 'Book a Table' }
  },
  'albie-lobby-bar': {
    venueScope: 'hotel',
    kind: 'restaurant',
    moodTags: ['connect', 'unwind'],
    trendTags: ['slow_mornings', 'food_drink_finds'],
    sceneLean: 'insider',
    booking: { provider: 'sevenrooms', url: 'https://thehoxton.com/london/southwark/albie-restaurant/', ctaLabel: 'Book a Table' }
  },

  // ===== RICHMOND — HOTEL =====
  'petersham-river-terrace': {
    venueScope: 'hotel',
    kind: 'restaurant',
    moodTags: ['unwind', 'awe', 'nostalgia'],
    trendTags: ['waterfront_riverside', 'food_drink_finds'],
    sceneLean: 'iconic',
    booking: { provider: 'sevenrooms', url: 'https://www.petershamhotel.co.uk/dining/', ctaLabel: 'Book a Table' }
  },
  'harbour-spa-richmond': {
    venueScope: 'hotel',
    kind: 'restaurant',
    moodTags: ['unwind', 'connect'],
    trendTags: ['food_drink_finds'],
    sceneLean: 'balanced',
    booking: { provider: 'direct', url: 'https://www.harbourhotels.co.uk/richmond/eat-and-drink', ctaLabel: 'Book a Table' }
  },
  'orange-tree-pub-bar': {
    venueScope: 'hotel',
    kind: 'pub',
    moodTags: ['nostalgia', 'connect', 'play'],
    trendTags: ['food_drink_finds'],
    sceneLean: 'insider',
    booking: { provider: 'designmynight', url: 'https://www.orangetreerichmond.co.uk/', ctaLabel: 'Book a Table' }
  },
  'bingham-riverhouse-restaurant': {
    venueScope: 'hotel',
    kind: 'restaurant',
    moodTags: ['unwind', 'awe', 'connect'],
    trendTags: ['waterfront_riverside', 'food_drink_finds'],
    sceneLean: 'balanced',
    booking: { provider: 'sevenrooms', url: 'https://www.binghamriverhouse.com/restaurant/', ctaLabel: 'Book a Table' }
  },
  '144-on-the-hill': {
    venueScope: 'hotel',
    kind: 'bar',
    moodTags: ['unwind', 'awe'],
    trendTags: ['seasonal_walks_views', 'food_drink_finds'],
    sceneLean: 'balanced',
    booking: { provider: 'sevenrooms', url: 'https://www.144onthehill.co.uk/', ctaLabel: 'Book a Table' }
  },
  'coach-kew-dining': {
    venueScope: 'hotel',
    kind: 'pub',
    moodTags: ['nostalgia', 'unwind'],
    trendTags: ['hidden_gems', 'food_drink_finds'],
    sceneLean: 'insider',
    booking: { provider: 'designmynight', url: 'https://www.coachhotelkew.co.uk/', ctaLabel: 'Book a Table' }
  },

  // ===== FULHAM PIER & PUTNEY — HOTEL =====
  'lighthouse-social-brasserie': {
    venueScope: 'hotel',
    kind: 'restaurant',
    moodTags: ['awe', 'connect'],
    trendTags: ['waterfront_riverside', 'food_drink_finds', 'new_noteworthy'],
    sceneLean: 'iconic',
    booking: { provider: 'sevenrooms', url: 'https://www.fulhampier.co.uk/eat-and-drink/brasserie-constance', ctaLabel: 'Book a Table' }
  },
  'chelsea-harbour-marina-bar': {
    venueScope: 'hotel',
    kind: 'bar',
    moodTags: ['unwind', 'awe'],
    trendTags: ['waterfront_riverside'],
    sceneLean: 'balanced',
    booking: { provider: 'direct', url: 'https://www.millenniumhotels.com/en/london/the-chelsea-harbour-hotel/', ctaLabel: 'View & Book' }
  },
  'putney-boathouse-bar': {
    venueScope: 'hotel',
    kind: 'bar',
    moodTags: ['unwind', 'connect'],
    trendTags: ['slow_mornings', 'hidden_gems'],
    sceneLean: 'insider',
    booking: { provider: 'direct', url: 'https://www.thelodgehotellondon.com/dining', ctaLabel: 'Book a Table' }
  },
  'aragon-walled-garden': {
    venueScope: 'hotel',
    kind: 'pub',
    moodTags: ['nostalgia', 'connect', 'unwind'],
    trendTags: ['hidden_gems', 'food_drink_finds'],
    sceneLean: 'insider',
    booking: { provider: 'direct', url: 'https://www.aragonhousesw6.com/', ctaLabel: 'Book a Table' }
  },
  'alma-tavern-dining': {
    venueScope: 'hotel',
    kind: 'pub',
    moodTags: ['nostalgia', 'play', 'connect'],
    trendTags: ['food_drink_finds'],
    sceneLean: 'balanced',
    booking: { provider: 'designmynight', url: 'https://www.almawandsworth.com/', ctaLabel: 'Book a Table' }
  },

  // ===== BOROUGH & BERMONDSEY — HOTEL =====
  'bermondsey-roastery-lounge': {
    venueScope: 'hotel',
    kind: 'cafe',
    moodTags: ['connect', 'unwind'],
    trendTags: ['slow_mornings', 'hidden_gems'],
    sceneLean: 'insider',
    booking: { provider: 'direct', url: 'https://www.bermondseysquarehotel.co.uk/food-drink/', ctaLabel: 'View & Book' }
  },
  'shard-skyline-terrace': {
    venueScope: 'hotel',
    kind: 'bar',
    moodTags: ['curiosity', 'play', 'connect'],
    trendTags: ['food_drink_finds'],
    sceneLean: 'balanced',
    booking: { provider: 'sevenrooms', url: 'https://www.thedixon.co.uk/eat-drink/', ctaLabel: 'Book a Table' }
  },
  'bermonds-locke-bar': {
    venueScope: 'hotel',
    kind: 'cafe',
    moodTags: ['connect', 'unwind'],
    trendTags: ['slow_mornings'],
    sceneLean: 'insider',
    booking: { provider: 'direct', url: 'https://www.lockeliving.com/en/london/bermonds-locke', ctaLabel: 'View Spot' }
  },
  'baluchi-great-hall': {
    venueScope: 'hotel',
    kind: 'restaurant',
    moodTags: ['awe', 'curiosity', 'connect'],
    trendTags: ['food_drink_finds'],
    sceneLean: 'balanced',
    booking: { provider: 'direct', url: 'https://www.thelalit.com/the-lalit-london/eat-and-drink/baluchi/', ctaLabel: 'Book a Table' }
  },
  'gong-sky-bar-shard': {
    venueScope: 'hotel',
    kind: 'rooftop',
    moodTags: ['awe', 'play'],
    trendTags: ['rooftop_sunset_views', 'late_night_music'],
    sceneLean: 'iconic',
    booking: { provider: 'sevenrooms', url: 'https://www.gong-shangri-la.com/', ctaLabel: 'Book a Table' }
  },
  'the-ned-bandstand': {
    venueScope: 'hotel',
    kind: 'bar',
    moodTags: ['play', 'nostalgia', 'awe'],
    trendTags: ['late_night_music'],
    sceneLean: 'iconic',
    booking: { provider: 'walkin', url: 'https://www.thened.com/london/restaurants/nickel-bar', ctaLabel: 'Walk-in · Menu' }
  },
  'quarter-bar-se1': {
    venueScope: 'hotel',
    kind: 'bar',
    moodTags: ['connect', 'unwind'],
    trendTags: ['food_drink_finds'],
    sceneLean: 'insider',
    booking: { provider: 'direct', url: 'https://www.londonbridgehotel.com/quarter-bar-lounge/', ctaLabel: 'View & Book' }
  },

  // ===== SOHO — HOTEL =====
  'refuel-bar-screening-rooms': {
    venueScope: 'hotel',
    kind: 'restaurant',
    moodTags: ['connect', 'curiosity'],
    trendTags: ['food_drink_finds'],
    sceneLean: 'balanced',
    booking: { provider: 'sevenrooms', url: 'https://www.firmdalehotels.com/hotels/london/the-soho-hotel/refuel-bar-and-restaurant/', ctaLabel: 'Book a Table' }
  },
  'flute-rooftop-broadwick': {
    venueScope: 'hotel',
    kind: 'rooftop',
    moodTags: ['awe', 'play'],
    trendTags: ['rooftop_sunset_views', 'late_night_music'],
    sceneLean: 'iconic',
    booking: { provider: 'sevenrooms', url: 'https://www.broadwicksoho.com/flute', ctaLabel: 'Book a Table' }
  },
  'dear-jackie-bar-jackie': {
    venueScope: 'hotel',
    kind: 'restaurant',
    moodTags: ['connect', 'play', 'awe'],
    trendTags: ['food_drink_finds', 'new_noteworthy'],
    sceneLean: 'iconic',
    booking: { provider: 'sevenrooms', url: 'https://www.broadwicksoho.com/dear-jackie', ctaLabel: 'Book a Table' }
  },
  'hensons-bar-mimis': {
    venueScope: 'hotel',
    kind: 'bar',
    moodTags: ['curiosity', 'play'],
    trendTags: ['hidden_gems', 'late_night_music'],
    sceneLean: 'insider',
    booking: { provider: 'direct', url: 'https://www.mimishotelsoho.com/hensons-bar', ctaLabel: 'View & Book' }
  },
  'ham-yard-courtyard-roof': {
    venueScope: 'hotel',
    kind: 'restaurant',
    moodTags: ['connect', 'unwind', 'awe'],
    trendTags: ['food_drink_finds', 'hidden_courtyards'],
    sceneLean: 'balanced',
    booking: { provider: 'sevenrooms', url: 'https://www.firmdalehotels.com/hotels/london/ham-yard-hotel/ham-yard-bar-and-restaurant/', ctaLabel: 'Book a Table' }
  },
  'thirteen-bar-denmark-st': {
    venueScope: 'hotel',
    kind: 'bar',
    moodTags: ['play', 'curiosity', 'nostalgia'],
    trendTags: ['late_night_music'],
    sceneLean: 'insider',
    booking: { provider: 'designmynight', url: 'https://www.chateaudenmark.com/thirteen', ctaLabel: 'Book a Table' }
  },
  'berners-tavern-w1': {
    venueScope: 'hotel',
    kind: 'restaurant',
    moodTags: ['awe', 'connect'],
    trendTags: ['food_drink_finds'],
    sceneLean: 'iconic',
    booking: { provider: 'direct', url: 'https://www.bernerstavern.com/', ctaLabel: 'Book a Table' }
  },
  'sanctum-rooftop-w1': {
    venueScope: 'hotel',
    kind: 'rooftop',
    moodTags: ['play', 'awe'],
    trendTags: ['rooftop_sunset_views', 'late_night_music'],
    sceneLean: 'balanced',
    booking: { provider: 'direct', url: 'https://www.sanctumsoho.com/roof-terrace', ctaLabel: 'Book a Table' }
  },

  // ===== SHOREDITCH — HOTEL =====
  'redchurch-design-lobby': {
    venueScope: 'hotel',
    kind: 'restaurant',
    moodTags: ['connect', 'awe'],
    trendTags: ['food_drink_finds'],
    sceneLean: 'iconic',
    booking: { provider: 'direct', url: 'https://www.cecconisshoreditch.com/', ctaLabel: 'Book a Table' }
  },
  'shoreditch-rooftop-deck': {
    venueScope: 'hotel',
    kind: 'rooftop',
    moodTags: ['awe', 'play', 'connect'],
    trendTags: ['rooftop_sunset_views', 'food_drink_finds'],
    sceneLean: 'iconic',
    booking: { provider: 'sevenrooms', url: 'https://boundary.london/rooftop/', ctaLabel: 'Book a Table' }
  },
  'hoxton-shoreditch-courtyard': {
    venueScope: 'hotel',
    kind: 'restaurant',
    moodTags: ['connect', 'play'],
    trendTags: ['food_drink_finds'],
    sceneLean: 'balanced',
    booking: { provider: 'sevenrooms', url: 'https://thehoxton.com/london/shoreditch/', ctaLabel: 'Book a Table' }
  },
  'seed-library-rooftop': {
    venueScope: 'hotel',
    kind: 'bar',
    moodTags: ['play', 'curiosity'],
    trendTags: ['late_night_music', 'hidden_gems'],
    sceneLean: 'insider',
    booking: { provider: 'sevenrooms', url: 'https://www.seedlibraryshoreditch.com/', ctaLabel: 'Book a Table' }
  },
  'the-brush-level-25': {
    venueScope: 'hotel',
    kind: 'restaurant',
    moodTags: ['awe', 'play', 'connect'],
    trendTags: ['food_drink_finds', 'rooftop_sunset_views'],
    sceneLean: 'balanced',
    booking: { provider: 'designmynight', url: 'https://artotellondonhoxton.com/eat-drink/', ctaLabel: 'Book a Table' }
  },
  'blue-marlin-bibo-shoreditch': {
    venueScope: 'hotel',
    kind: 'rooftop',
    moodTags: ['play', 'awe'],
    trendTags: ['rooftop_sunset_views', 'food_drink_finds'],
    sceneLean: 'iconic',
    booking: { provider: 'direct', url: 'https://virginhotels.com/london-shoreditch/', ctaLabel: 'View & Book' }
  },
  'culpeper-rooftop-e1': {
    venueScope: 'hotel',
    kind: 'pub',
    moodTags: ['connect', 'nostalgia', 'awe'],
    trendTags: ['rooftop_sunset_views', 'food_drink_finds'],
    sceneLean: 'insider',
    booking: { provider: 'sevenrooms', url: 'https://www.theculpeper.com/', ctaLabel: 'Book a Table' }
  },
  'hart-bar-ec2': {
    venueScope: 'hotel',
    kind: 'bar',
    moodTags: ['connect', 'unwind'],
    trendTags: ['food_drink_finds'],
    sceneLean: 'insider',
    booking: { provider: 'direct', url: 'https://www.hartshoreditch.com/dining/', ctaLabel: 'View & Book' }
  },
  'sun-street-orangery': {
    venueScope: 'hotel',
    kind: 'restaurant',
    moodTags: ['unwind', 'nostalgia', 'connect'],
    trendTags: ['hidden_gems', 'food_drink_finds'],
    sceneLean: 'insider',
    booking: { provider: 'direct', url: 'https://www.sunstreethotel.com/dining/', ctaLabel: 'Book a Table' }
  },

  // ===== NON-HOTEL (LOCAL) DINING & BARS =====
  'the-cut-roupell-street-se1': {
    venueScope: 'local',
    kind: 'restaurant',
    moodTags: ['connect', 'curiosity', 'nostalgia'],
    trendTags: ['food_drink_finds', 'hidden_gems'],
    sceneLean: 'insider',
    booking: { provider: 'walkin', url: null, ctaLabel: 'Walk-in Strip' }
  },
  'lower-marsh-se1': {
    venueScope: 'local',
    kind: 'cafe',
    moodTags: ['connect', 'unwind', 'curiosity'],
    trendTags: ['slow_mornings', 'food_drink_finds'],
    sceneLean: 'insider',
    booking: { provider: 'walkin', url: null, ctaLabel: 'Walk-in Market' }
  },
  'tower-house-tw9': {
    venueScope: 'local',
    kind: 'restaurant',
    moodTags: ['connect', 'awe'],
    trendTags: ['food_drink_finds', 'new_noteworthy'],
    sceneLean: 'balanced',
    booking: { provider: 'direct', url: 'https://www.towerhouserichmond.com/', ctaLabel: 'Book a Table' }
  },
  'coach-and-horses-tw9': {
    venueScope: 'local',
    kind: 'pub',
    moodTags: ['nostalgia', 'connect', 'unwind'],
    trendTags: ['food_drink_finds', 'hidden_gems'],
    sceneLean: 'insider',
    booking: { provider: 'designmynight', url: 'https://www.coachandhorsesrichmond.co.uk/', ctaLabel: 'Book a Table' }
  },
  'borough-market-morning': {
    venueScope: 'local',
    kind: 'restaurant',
    moodTags: ['connect', 'play'],
    trendTags: ['food_drink_finds', 'festivals_local_markets'],
    sceneLean: 'iconic',
    booking: { provider: 'walkin', url: 'https://boroughmarket.org.uk/', ctaLabel: 'Walk-in · Hours' }
  },
  'bermondsey-beer-mile': {
    venueScope: 'local',
    kind: 'bar',
    moodTags: ['play', 'curiosity'],
    trendTags: ['food_drink_finds', 'hidden_gems'],
    sceneLean: 'insider',
    booking: { provider: 'walkin', url: 'https://www.bermondsey-beer-mile.co.uk/', ctaLabel: 'Walk-in · Map' }
  },
  'ronnie-scotts-frith-st': {
    venueScope: 'local',
    kind: 'bar',
    moodTags: ['play', 'nostalgia', 'curiosity'],
    trendTags: ['late_night_music'],
    sceneLean: 'iconic',
    booking: { provider: 'direct', url: 'https://www.ronniescotts.co.uk/', ctaLabel: 'Book Jazz Table' }
  },
  'soho-square-bar-italia': {
    venueScope: 'local',
    kind: 'cafe',
    moodTags: ['nostalgia', 'unwind', 'connect'],
    trendTags: ['slow_mornings', 'hidden_gems'],
    sceneLean: 'insider',
    booking: { provider: 'walkin', url: 'https://baritaliasoho.co.uk/', ctaLabel: 'Walk-in · View Spot' }
  },
  'brick-lane-beigels-vintage': {
    venueScope: 'local',
    kind: 'restaurant',
    moodTags: ['play', 'nostalgia', 'connect'],
    trendTags: ['food_drink_finds', 'festivals_local_markets'],
    sceneLean: 'balanced',
    booking: { provider: 'walkin', url: null, ctaLabel: 'Walk-in Strip' }
  }
};

export const TOUR_EXPERIENCE_PROFILES = {
  'southbank-cultural-trail': {
    trendTags: ['seasonal_walks_views', 'art_culture', 'waterfront_riverside'],
    sceneLean: 'iconic',
    booking: { provider: 'getyourguide', query: 'South Bank Tate Modern walking tour London', ctaLabel: 'Book Experience' }
  },
  'gabriels-wharf-makers': {
    trendTags: ['hidden_gems', 'indie_shops', 'slow_mornings'],
    sceneLean: 'insider',
    booking: { provider: 'getyourguide', query: 'South Bank hidden gems walking tour London', ctaLabel: 'Book Experience' }
  },
  'leake-street-underground': {
    trendTags: ['street_art_urban_culture', 'hidden_gems'],
    sceneLean: 'insider',
    booking: { provider: 'getyourguide', query: 'Leake Street Waterloo street art tour London', ctaLabel: 'Book Experience' }
  },
  'christmas-at-kew-trail': {
    trendTags: ['seasonal_walks_views', 'parks_green_spaces'],
    sceneLean: 'iconic',
    booking: { provider: 'direct', directUrl: 'https://www.kew.org/kew-gardens/whats-on/christmas', ctaLabel: 'Book Timed Entry' }
  },
  'richmond-beyond-screen': {
    trendTags: ['hidden_gems', 'waterfront_riverside', 'food_drink_finds'],
    sceneLean: 'insider',
    booking: { provider: 'getyourguide', query: 'Richmond London walking tour Ted Lasso', ctaLabel: 'Book Experience' }
  },
  'richmond-park-dawn': {
    trendTags: ['parks_green_spaces', 'quiet_escapes', 'slow_mornings'],
    sceneLean: 'insider',
    booking: { provider: 'getyourguide', query: 'Richmond Park guided walking tour London', ctaLabel: 'Book Experience' }
  },
  'putney-to-hammersmith-walk': {
    trendTags: ['waterfront_riverside', 'quiet_escapes', 'hidden_gems'],
    sceneLean: 'insider',
    booking: { provider: 'getyourguide', query: 'Thames Path Putney Fulham walking tour London', ctaLabel: 'Book Experience' }
  },
  'thames-kayak-dusk': {
    trendTags: ['waterfront_riverside', 'rooftop_sunset_views'],
    sceneLean: 'balanced',
    booking: { provider: 'getyourguide', query: 'Thames kayaking sunset London', ctaLabel: 'Book Experience' }
  },
  'bermondsey-makers-trail': {
    trendTags: ['food_drink_finds', 'hidden_gems', 'festivals_local_markets'],
    sceneLean: 'insider',
    booking: { provider: 'getyourguide', query: 'Borough Market food tour London', ctaLabel: 'Book Experience' }
  },
  'soho-music-vinyl-walk': {
    trendTags: ['late_night_music', 'indie_shops', 'hidden_gems'],
    sceneLean: 'insider',
    booking: { provider: 'getyourguide', query: 'Soho music rock walking tour London', ctaLabel: 'Book Experience' }
  },
  'shoreditch-street-art-design': {
    trendTags: ['street_art_urban_culture', 'indie_shops', 'hidden_gems'],
    sceneLean: 'insider',
    booking: { provider: 'getyourguide', query: 'Shoreditch Brick Lane street art tour London', ctaLabel: 'Book Experience' }
  }
};

export function getDiningProfileById(id) {
  return DINING_AND_BAR_PROFILES[id] || null;
}

export function buildNeighbourhoodDiningAndBars({ slug, stays = [], gems = [], heroPhoto = '' } = {}) {
  const out = [];
  const seen = new Set();

  for (const stay of stays || []) {
    for (const v of stay.onsiteVenues || []) {
      const profile = DINING_AND_BAR_PROFILES[v.id];
      if (!profile || seen.has(v.id)) continue;
      seen.add(v.id);
      out.push({
        id: v.id,
        name: v.name,
        tag: v.tag || 'Bar & Dining',
        note: v.note || '',
        bestWindow: v.bestWindow || '',
        photo: v.photo || stay.image || heroPhoto,
        venueScope: 'hotel',
        kind: profile.kind,
        hotelName: stay.name,
        stayHref: `/destinations/london/${slug}/stays/${stay.id}`,
        gemHref: null,
        moodTags: profile.moodTags,
        trendTags: profile.trendTags,
        sceneLean: profile.sceneLean,
        booking: profile.booking
      });
    }
  }

  for (const gem of gems || []) {
    const profile = DINING_AND_BAR_PROFILES[gem.id];
    if (!profile || seen.has(gem.id)) continue;
    seen.add(gem.id);
    out.push({
      id: gem.id,
      name: gem.name,
      tag: gem.badge || 'Local Spot',
      note: gem.desc || gem.tagline || '',
      bestWindow: gem.bestWindow || gem.walkTime || '',
      photo: gem.photo || gem.image || heroPhoto,
      venueScope: 'local',
      kind: profile.kind,
      hotelName: null,
      stayHref: null,
      gemHref: `/destinations/london/${slug}/places/${gem.id}`,
      moodTags: profile.moodTags,
      trendTags: profile.trendTags,
      sceneLean: profile.sceneLean,
      booking: profile.booking
    });
  }

  return out;
}

export function enrichToursWithBookingAndTrends(tours = []) {
  return (tours || []).map((t) => {
    const profile = TOUR_EXPERIENCE_PROFILES[t.id];
    if (!profile) return t;
    return {
      ...t,
      trendTags: Array.from(new Set([...(t.trendTags || []), ...(profile.trendTags || [])])),
      sceneLean: t.sceneLean || profile.sceneLean,
      booking: t.booking || profile.booking
    };
  });
}
