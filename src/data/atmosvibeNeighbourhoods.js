/**
 * Atmosvibe Canonical Neighbourhood & Sensory Schema (v1.0)
 *
 * Separates:
 *  - Universal 8-Category Taxonomy & 6-Axis Sensory Vector (0-100)
 *  - Supply Truth (field-verified Destination Vibe Signature)
 *  - Dynamic 4-Beat Story Deck (3 Neighbourhood DNA + 1 Live Seasonal/Trending)
 *  - 3-Tier Distribution Modes (Tier 1 Solo | Tier 2 Non-Exclusive Creator | Tier 3 Partner)
 */

import { ATMOSVIBE_LONDON_EXPANSION } from './atmosvibeLondonRegistry.js';
import { SOUTHBANK_INSIDER_FAQS } from './southBankCanonicalData.js';

export const ATMOSVIBE_SCHEMA_VERSION = 'atmosvibe.intent.v1';

export const ATMOSVIBE_AXES = [
  { key: 'dispersion', label: 'Dispersion', lowLabel: 'Iconic Honey-Pots', highLabel: 'Hidden Zero-Chain Lanes' },
  { key: 'acousticCalm', label: 'Acoustic Calm', lowLabel: 'Lively Social Buzz', highLabel: 'Deep Quiet Sanctuary' },
  { key: 'culturalDepth', label: 'Cultural Depth', lowLabel: 'Light Scenic Stroll', highLabel: 'Deep Art, Film & Craft' },
  { key: 'diurnalPeak', label: 'Evening Peak', lowLabel: 'Morning Flâneur (08:30)', highLabel: 'Golden Hour & After-Dark' },
  { key: 'designEdge', label: 'Design Edge', lowLabel: 'Classic Heritage', highLabel: 'Bold Contemporary Design' },
  { key: 'spendEthos', label: 'Spend Ethos', lowLabel: 'Smart Design Value', highLabel: 'High-Craft Experiential' }
];

export const ATMOSVIBE_CATEGORIES = {
  culture_art: { id: 'culture_art', label: 'Culture & Art', color: '#38bdf8' },
  food_drink: { id: 'food_drink', label: 'Food & Drink', color: '#f59e0b' },
  makers_retail: { id: 'makers_retail', label: 'Makers & Indie Retail', color: '#10b981' },
  after_dark_social: { id: 'after_dark_social', label: 'After-Dark & Social', color: '#a78bfa' },
  atmosphere_rhythm: { id: 'atmosphere_rhythm', label: 'Atmosphere & Rhythm', color: '#60a5fa' },
  stay_sanctuary: { id: 'stay_sanctuary', label: 'Stay & Sanctuary', color: '#34d399' },
  wellness_restore: { id: 'wellness_restore', label: 'Wellness & Restore', color: '#2dd4bf' },
  nature_water: { id: 'nature_water', label: 'Nature & Water', color: '#38bdf8' }
};

export const ATMOSVIBE_ARCHETYPES = {
  cultural_counter_current: {
    id: 'cultural_counter_current',
    name: 'The Cultural Counter-Current',
    summary: 'Bypasses crowded tourist chains for independent maker courtyards, free archival culture, and quiet architectural sanctuaries.'
  },
  skyline_social_flaneur: {
    id: 'skyline_social_flaneur',
    name: 'The Skyline Social Flâneur',
    summary: 'Drawn to golden-hour riverfront reflections, contemporary design hotels, and vibrant evening cocktail & dining energy.'
  },
  mindful_sanctuary_seeker: {
    id: 'mindful_sanctuary_seeker',
    name: 'The Mindful Sanctuary Seeker',
    summary: 'Prioritises uncrowded 08:30 river walks, deep acoustic sleep calm, and unhurried neighbourhood rituals.'
  },
  curious_all_rounder: {
    id: 'curious_all_rounder',
    name: 'The Curious Neighbourhood Explorer',
    summary: 'Blends one iconic cultural highlight with independent side-street food and smart boutique design.'
  }
};

export const ATMOSVIBE_NEIGHBOURHOODS = {
  southbank: {
    id: 'southbank',
    slug: 'south-bank',
    matchSlug: 'southbank',
    citySlug: 'london',
    neighbourhoodSlug: 'south-bank',
    postcode: 'SE1',
    cityName: 'South Bank',
    fullTitle: 'South Bank, London (SE1)',
    shortCode: 'SE1',
    badge: 'RIVERFRONT CULTURE',
    seasonLabel: 'Winter 2026 Edition',
    lastFieldAudit: '2026-12-10',
    heroPhoto: '/media/southbank/southbank-hero-sunlit.jpg',
    tagline: 'Brutalist riverfront culture, independent maker courtyards, archival cinema and golden-hour terraces.',
    creator: {
      name: 'Alex Hurd',
      firstName: 'Alex',
      handle: '@AlexCulture',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
    },

    // SUPPLY TRUTH: Field-verified Destination Vibe Signature (0-100)
    supplySignature: {
      dispersion: 74,
      acousticCalm: 68,
      culturalDepth: 92,
      diurnalPeak: 78,
      designEdge: 86,
      spendEthos: 79
    },

    // Secondary Zero-Chain Corridors for Dispersion Tracking
    dispersionCorridors: [
      { id: 'gabriels-wharf', name: "Gabriel's Wharf Makers", walkFromPeak: '2 min inland (120m)', category: 'makers_retail', subCategory: 'zero_chain_courtyard' },
      { id: 'lower-marsh', name: 'Lower Marsh Market & Cafés', walkFromPeak: '5 min inland (400m)', category: 'food_drink', subCategory: 'railway_arch_dining' },
      { id: 'leake-street', name: 'Leake Street Arches & Tunnel', walkFromPeak: '6 min inland (480m)', category: 'culture_art', subCategory: 'underground_street_art' },
      { id: 'bfi-mediatheque', name: 'BFI Mediatheque & Wilder Season', walkFromPeak: '3 min walk', category: 'culture_art', subCategory: 'repertory_cinema' }
    ],

    // 4-Beat Day Story Arc (Identity -> Atmosphere -> Discovery -> Mood)
    storyBeats: {
      culture: {
        beatLabel: '01 / 04 · Identity',
        storyWhisper: 'Which side of South Bank draws you in?',
        category: 'culture_art',
        left: {
          id: 'brutalist_culture',
          label: 'ICONIC CULTURE',
          subLabel: 'Tate Modern',
          whisper: 'Turbine Hall scale, riverfront brutalism and world-class modern art.',
          photo: '/media/southbank/tate-modern.jpg',
          subCategory: 'blockbuster_exhibition',
          dispersionType: 'honey_pot',
          vectorDelta: { culturalDepth: +18, dispersion: -10, designEdge: +10 }
        },
        right: {
          id: 'hidden_energy',
          label: 'HIDDEN ENERGY',
          subLabel: 'Leake Street',
          whisper: '300m underground street-art vaults and independent arches 6 minutes inland.',
          photo: '/media/southbank/leake-street.jpg',
          subCategory: 'underground_street_art',
          dispersionType: 'spatial_dispersion',
          corridorId: 'leake-street',
          vectorDelta: { culturalDepth: +14, dispersion: +20, designEdge: +12 }
        }
      },
      time: {
        beatLabel: '02 / 04 · Atmosphere',
        storyWhisper: 'When would you want the river to be yours?',
        category: 'atmosphere_rhythm',
        left: {
          id: 'first_light',
          label: 'FIRST LIGHT',
          subLabel: '8:30am mist',
          whisper: 'Uncrowded Thames walkways, rowers and single-origin flat whites.',
          photo: '/media/southbank/southbank-hero-sunlit.jpg',
          subCategory: 'morning_river_calm',
          dispersionType: 'temporal_dispersion',
          vectorDelta: { diurnalPeak: -22, acousticCalm: +16, dispersion: +12 }
        },
        right: {
          id: 'golden_hour',
          label: 'CITY GLOW',
          subLabel: '6pm winter light',
          whisper: 'Amber reflections over St Paul’s and golden-hour riverfront terraces.',
          photo: '/media/southbank/pull-rooftop-buzz.jpg',
          subCategory: 'twilight_waterfront',
          dispersionType: 'temporal_dispersion',
          vectorDelta: { diurnalPeak: +24, designEdge: +8, spendEthos: +10 }
        }
      },
      wander: {
        beatLabel: '03 / 04 · Discovery',
        storyWhisper: 'Where would you rather lose an hour?',
        category: 'makers_retail',
        left: {
          id: 'indie_makers',
          label: 'HIDDEN LANES',
          subLabel: "Gabriel's Wharf",
          whisper: 'Independent craft studios and courtyard cafés 2 minutes off Queen’s Walk.',
          photo: '/media/southbank/gabriels-wharf.jpg',
          subCategory: 'zero_chain_courtyard',
          dispersionType: 'spatial_dispersion',
          corridorId: 'gabriels-wharf',
          vectorDelta: { dispersion: +28, culturalDepth: +10, acousticCalm: +10 }
        },
        right: {
          id: 'river_promenade',
          label: 'WINTER BUZZ',
          subLabel: 'Southbank Winter Market',
          whisper: 'Festive riverfront chalets, antique bookstalls and lively Thames energy.',
          photo: '/seasonal/richmond/richmond-festive-market.jpg',
          subCategory: 'seasonal_street_market',
          dispersionType: 'honey_pot',
          vectorDelta: { dispersion: -16, diurnalPeak: +10, acousticCalm: -14 }
        }
      },
      sleep: {
        beatLabel: '04 / 04 · Mood',
        storyWhisper: 'How should your evening feel?',
        category: 'stay_sanctuary',
        isTrendingSlot: true,
        left: {
          id: 'southbank_quiet_sanctuary',
          label: 'QUIET & FILM',
          subLabel: 'Slow moments',
          whisper: 'Free archival cinema at BFI followed by deep acoustic sleep calm.',
          photo: '/media/southbank/bfi-mediatheque.jpg',
          subCategory: 'acoustic_quiet_retreat',
          dispersionType: 'spatial_dispersion',
          corridorId: 'bfi-mediatheque',
          vectorDelta: { acousticCalm: +26, culturalDepth: +12, spendEthos: +6 }
        },
        right: {
          id: 'southbank_winter_market',
          label: 'FIRESIDE & BAR',
          subLabel: 'Warm company',
          whisper: 'Candlelit cocktails at 12th Knot rooftop and glowing winter river views.',
          photo: '/media/southbank/pull-rooftop-buzz.jpg',
          subCategory: 'craft_cocktail_bar',
          dispersionType: 'honey_pot',
          vectorDelta: { acousticCalm: -20, diurnalPeak: +18, spendEthos: +16, designEdge: +12 }
        }
      }
    },

    stays: [
      {
        id: 'sea-containers',
        nuiteeHotelId: 'lp73eb3',
        name: 'Sea Containers London',
        walkability: '2 min to Gabriel’s Wharf • 4 min to Tate Modern',
        bestFor: 'Tom Dixon Design & 12th Knot Rooftop Sunsets',
        indicativeRate: 247,
        vibeMatchBase: 97,
        image: '/media/southbank/pull-rooftop-buzz.jpg',
        loveThisIf: 'You want iconic riverfront design, sunset cocktails at 12th Knot rooftop, Lyaness mixology and an on-site Curzon cinema.',
        avoidThisIf: 'You want a whisper-quiet residential lane — weekend evenings in the lobby and rooftop bar are lively.',
        vibeWalk: { enabled: true, url: '/play/sea-containers' }
      },
      {
        id: 'bankside-hotel',
        nuiteeHotelId: 'lpfc870',
        name: 'Bankside Hotel, Autograph Collection',
        walkability: '3 min to Tate Modern • 4 min to Blackfriars',
        bestFor: 'Quiet Tree-Lined Mews & Art-Filled Calm',
        indicativeRate: 292,
        vibeMatchBase: 95,
        image: '/media/southbank/tate-modern.jpg',
        loveThisIf: 'You want an intimate, design-led boutique stay tucked on a peaceful cultural street with a live Makers Studio.',
        avoidThisIf: 'You want direct Thames frontage from your bedroom window.',
        vibeWalk: null
      },
      {
        id: 'hoxton-southwark',
        nuiteeHotelId: 'lp20e425',
        name: 'The Hoxton, Southwark',
        walkability: '5 min to Tate Modern • 6 min to Borough Market',
        bestFor: 'Creative Lobby Buzz & Seabird Rooftop Views',
        indicativeRate: 218,
        vibeMatchBase: 93,
        image: '/media/southbank/southbank-hero-sunlit.jpg',
        loveThisIf: 'You want an industrial-chic neighbourhood hangout with Seabird rooftop seafood and quick walks to both South Bank and Borough.',
        avoidThisIf: 'You prefer oversized luxury suites over smart compact boutique rooms.',
        vibeWalk: null
      },
      {
        id: 'citizenm-bankside',
        nuiteeHotelId: 'lp70f2e',
        name: 'citizenM London Bankside',
        walkability: '2 min to Tate Modern • 5 min to Borough Market',
        bestFor: 'Smart Design Value & Art-Book Living Room',
        indicativeRate: 189,
        vibeMatchBase: 91,
        image: '/media/southbank/gabriels-wharf.jpg',
        loveThisIf: 'You want museum-steps location, Vitra-furnished lounges and crisp soundproofed rooms at a sharper nightly rate.',
        avoidThisIf: 'You need large wardrobes or traditional full-service bellhop luxury.',
        vibeWalk: null
      }
    ],

    tours: [
      {
        id: 'southbank-cultural-trail',
        name: 'South Bank Architecture, Tate & Winter Light Walk',
        category: 'Curator Cultural Walk',
        duration: '2 hrs • Small Group',
        price: 28,
        image: '/media/southbank/tate-modern.jpg',
        whyShort: 'Connects brutalist riverfront landmarks, Tate Modern’s Turbine Hall and Southbank Centre’s Winter Light trail with local stories.'
      },
      {
        id: 'gabriels-wharf-makers',
        name: 'Gabriel’s Wharf & Lower Marsh Independent Makers Trail',
        category: 'Hidden Lanes Walk',
        duration: '90 mins • Self-Guided',
        price: 16,
        image: '/media/southbank/gabriels-wharf.jpg',
        whyShort: 'Steps 2–5 minutes inland from Queen’s Walk crowds into independent craft studios, printmakers and Lower Marsh cafés.'
      },
      {
        id: 'leake-street-underground',
        name: 'Leake Street Graffiti Tunnel & Waterloo Vaults Walk',
        category: 'Urban Culture Walk',
        duration: '90 mins • Small Group',
        price: 24,
        image: '/media/southbank/leake-street.jpg',
        whyShort: 'Explores London’s 300-metre legal street-art tunnel beneath Waterloo Station and the independent arch bars around it.'
      }
    ],

    gems: [
      {
        id: 'gabriels-wharf',
        name: "Gabriel's Wharf Artisan Courtyard",
        walkTime: '2 min off Queen’s Walk',
        badge: 'Independent Courtyard',
        desc: 'Riverside courtyard of independent craft workshops, leatherworkers, printmakers and courtyard cafés with no high-street chains.',
        image: '/media/southbank/gabriels-wharf.jpg'
      },
      {
        id: 'bfi-mediatheque',
        name: 'BFI Southbank Mediatheque',
        walkTime: '3 min from Waterloo Bridge',
        badge: 'Free Archival Cinema',
        desc: 'Free private viewing booths with 10,000+ archived British films inside BFI Southbank — calm cultural shelter on rainy afternoons.',
        image: '/media/southbank/bfi-mediatheque.jpg'
      },
      {
        id: 'leake-street',
        name: 'Leake Street Graffiti Tunnel',
        walkTime: '6 min inland from the river',
        badge: 'Street Art Vaults',
        desc: 'Constantly evolving 300-metre street-art tunnel beneath Waterloo arches surrounded by independent bars and coffee spots.',
        image: '/media/southbank/leake-street.jpg'
      },
      {
        id: 'waterloo-bookmarket',
        name: 'Southbank Centre Book Market',
        walkTime: '1 min under Waterloo Bridge',
        badge: 'Daily Open-Air',
        desc: 'Sheltered outdoor stalls selling second-hand classics, vintage prints and antique London maps right beside the Thames.',
        image: '/media/southbank/southbank-hero-sunlit.jpg'
      }
    ],

    faqs: SOUTHBANK_INSIDER_FAQS,

    // Illustrative 30-Day Benchmark (clearly labelled in Dashboard — never presented as live count!)
    illustrativeBenchmark: {
      sampleSizeLabel: '30-Day Field Benchmark (Illustrative)',
      demandVector: {
        dispersion: 81,
        acousticCalm: 79,
        culturalDepth: 88,
        diurnalPeak: 82,
        designEdge: 84,
        spendEthos: 76
      },
      spatialDispersionPct: 68,
      temporalDispersionPct: 54,
      avgConviction: 0.82,
      avgDecisionMs: 2350,
      topCategoryPulse: [
        { category: 'makers_retail', subCategory: 'zero_chain_courtyard', label: 'Zero-Chain Maker Courtyards', sharePct: 68, conviction: 0.85, actionRatePct: 44 },
        { category: 'stay_sanctuary', subCategory: 'acoustic_quiet_retreat', label: 'Quiet Sanctuary + BFI Film', sharePct: 61, conviction: 0.84, actionRatePct: 39 },
        { category: 'atmosphere_rhythm', subCategory: 'twilight_waterfront', label: 'Winter Light 6PM & St Paul’s', sharePct: 66, conviction: 0.88, actionRatePct: 52 },
        { category: 'culture_art', subCategory: 'blockbuster_exhibition', label: 'Tate Modern (Frida & Le Parc)', sharePct: 59, conviction: 0.81, actionRatePct: 47 },
        { category: 'food_drink', subCategory: 'seasonal_street_market', label: 'Winter Market & Fire Pits', sharePct: 32, conviction: 0.76, actionRatePct: 31 }
      ]
    }
  },

  copenhagen: {
    id: 'copenhagen',
    citySlug: 'copenhagen',
    neighbourhoodSlug: 'indre-by',
    postcode: '1115',
    cityName: 'Indre By',
    fullTitle: 'Indre By, Copenhagen',
    seasonLabel: 'Winter 2026 Edition',
    lastFieldAudit: '2026-11-20',
    supplySignature: {
      dispersion: 78,
      acousticCalm: 82,
      culturalDepth: 88,
      diurnalPeak: 64,
      designEdge: 94,
      spendEthos: 84
    },
    dispersionCorridors: [
      { id: 'latin-quarter', name: 'Latin Quarter Indie Courtyards', walkFromPeak: '2 min off Strøget', category: 'makers_retail', subCategory: 'zero_chain_courtyard' },
      { id: 'torvehallerne', name: 'TorvehallerneKBH Producers', walkFromPeak: '6 min walk', category: 'food_drink', subCategory: 'artisan_market' }
    ],
    storyBeats: {
      culture: {
        beatLabel: 'Beat 1 · Arrival',
        storyWhisper: 'You arrive in Indre By. First pull?',
        category: 'culture_art',
        left: { label: 'NORDIC CLASSIC', subLabel: 'Glyptoteket & Rundetaarn', subCategory: 'blockbuster_exhibition', dispersionType: 'honey_pot', vectorDelta: { culturalDepth: +18, designEdge: +12 } },
        right: { label: 'HIDDEN COURTYARDS', subLabel: 'Latin Quarter studios', subCategory: 'zero_chain_courtyard', dispersionType: 'spatial_dispersion', corridorId: 'latin-quarter', vectorDelta: { dispersion: +22, culturalDepth: +14 } }
      },
      time: {
        beatLabel: 'Beat 2 · The Light',
        storyWhisper: 'When does Copenhagen feel most alive?',
        category: 'atmosphere_rhythm',
        left: { label: 'BAKERY 8:30', subLabel: 'Cardamom buns & canals', subCategory: 'morning_river_calm', dispersionType: 'temporal_dispersion', vectorDelta: { diurnalPeak: -20, acousticCalm: +14 } },
        right: { label: 'HYGGE 6PM', subLabel: 'Candlelit canal glow', subCategory: 'twilight_waterfront', dispersionType: 'temporal_dispersion', vectorDelta: { diurnalPeak: +20, spendEthos: +12 } }
      },
      wander: {
        beatLabel: 'Beat 3 · The Detour',
        storyWhisper: 'Strøget gets crowded. Where next?',
        category: 'makers_retail',
        left: { label: 'CERAMIC LANES', subLabel: 'Independent Nordic makers', subCategory: 'zero_chain_courtyard', dispersionType: 'spatial_dispersion', corridorId: 'latin-quarter', vectorDelta: { dispersion: +26, designEdge: +16 } },
        right: { label: 'NYHAVN BUZZ', subLabel: 'Harbourfront cafés', subCategory: 'seasonal_street_market', dispersionType: 'honey_pot', vectorDelta: { dispersion: -14, acousticCalm: -12 } }
      },
      sleep: {
        beatLabel: 'Beat 4 · Tonight',
        storyWhisper: 'How do you unwind tonight?',
        category: 'wellness_restore',
        isTrendingSlot: true,
        left: { label: 'SAUNA & CALM', subLabel: 'Nordic steam & quiet room', subCategory: 'acoustic_quiet_retreat', dispersionType: 'spatial_dispersion', vectorDelta: { acousticCalm: +24, spendEthos: +10 } },
        right: { label: 'VINYL LOUNGE', subLabel: '25hours bar & records', subCategory: 'craft_cocktail_bar', dispersionType: 'honey_pot', vectorDelta: { acousticCalm: -16, diurnalPeak: +18, designEdge: +16 } }
      }
    },
    illustrativeBenchmark: {
      sampleSizeLabel: '30-Day Field Benchmark (Illustrative)',
      demandVector: { dispersion: 84, acousticCalm: 85, culturalDepth: 86, diurnalPeak: 68, designEdge: 92, spendEthos: 81 },
      spatialDispersionPct: 73,
      temporalDispersionPct: 62,
      avgConviction: 0.84,
      avgDecisionMs: 2180,
      topCategoryPulse: [
        { category: 'makers_retail', subCategory: 'zero_chain_courtyard', label: 'Latin Quarter Makers', sharePct: 73, conviction: 0.86, actionRatePct: 48 },
        { category: 'wellness_restore', subCategory: 'acoustic_quiet_retreat', label: 'Sauna & Quiet Retreat', sharePct: 64, conviction: 0.85, actionRatePct: 42 }
      ]
    }
  },
  ...ATMOSVIBE_LONDON_EXPANSION
};

/**
 * Compute a normalized 6-axis Atmosvibe Demand Vector (0-100) from a traveller's 4 Vibe Match picks
 */
export function computeAtmosvibeVector(neighbourhoodId = 'southbank', picks = []) {
  const hood = ATMOSVIBE_NEIGHBOURHOODS[neighbourhoodId] || ATMOSVIBE_NEIGHBOURHOODS.southbank;
  const base = {
    dispersion: 55,
    acousticCalm: 55,
    culturalDepth: 60,
    diurnalPeak: 55,
    designEdge: 65,
    spendEthos: 60
  };

  const selectedCorridors = [];
  const categorySignals = [];
  let willingToDisperse = false;

  picks.forEach((p) => {
    const beat = hood.storyBeats[p.stepId];
    if (!beat) return;
    const pole = p.side === 'left' ? beat.left : beat.right;
    if (!pole) return;
    const weight = Math.max(0.5, Math.min(1.0, Number(p.intensity) || 0.75));

    if (pole.vectorDelta) {
      Object.entries(pole.vectorDelta).forEach(([axis, delta]) => {
        if (typeof base[axis] === 'number') {
          base[axis] = Math.max(10, Math.min(99, Math.round(base[axis] + delta * weight)));
        }
      });
    }
    if (pole.corridorId) selectedCorridors.push(pole.corridorId);
    if (pole.dispersionType === 'spatial_dispersion') willingToDisperse = true;

    categorySignals.push({
      stepId: p.stepId,
      category: beat.category,
      subCategory: pole.subCategory,
      label: pole.label,
      dispersionType: pole.dispersionType,
      intensity: Number(weight.toFixed(2))
    });
  });

  // Determine portable cross-city archetype
  let archetypeKey = 'curious_all_rounder';
  if (base.dispersion >= 72 && base.culturalDepth >= 72) {
    archetypeKey = 'cultural_counter_current';
  } else if (base.diurnalPeak >= 72 && base.acousticCalm <= 52) {
    archetypeKey = 'skyline_social_flaneur';
  } else if (base.acousticCalm >= 72 && base.diurnalPeak <= 52) {
    archetypeKey = 'mindful_sanctuary_seeker';
  }

  return {
    vibeVector: base,
    archetypeKey,
    archetype: ATMOSVIBE_ARCHETYPES[archetypeKey],
    willingToDisperse,
    selectedCorridors: [...new Set(selectedCorridors)],
    categorySignals
  };
}
