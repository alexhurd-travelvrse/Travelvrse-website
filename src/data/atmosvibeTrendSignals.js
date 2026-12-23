/**
 * Atmosvibe Live Destination Trend Signals — All 6 London Neighbourhoods (Dec 2026)
 *
 * Separated from Canonical Taxonomy (atmosvibeTrendTaxonomy.js).
 * Every neighbourhood's Top 5 vibes & Live Beat 04 are driven by our real 4-pillar CAS audit:
 *   Search (30%) + Gemini GEO (30%) + UK Editorial News RSS (20%) + Social Pulse (20%)
 *   (Zero Spotify analytics, zero Reddit.)
 */

import { getCanonicalTagById } from './atmosvibeTrendTaxonomy.js';

export const ATMOSVIBE_TREND_SIGNALS = {
  richmond: {
    destinationId: 'richmond',
    cityName: 'Richmond',
    auditDate: '2026-12-10',
    periodLabel: 'DEC 2026',
    topTrendingTags: [
      {
        tagId: 'parks_green_spaces',
        casScore: 99,
        isPulse: false,
        velocity: 'steady',
        confidence: 'high',
        tilePhoto: '/seasonal/richmond/richmond-park-deer.jpg',
        photoKeywords: ['garden', 'park', 'view', 'meadow', 'river', 'exterior', 'nature', 'terrace'],
        whisper:
          'Richmond Park’s dawn red deer, Petersham Meadows and Kew Gardens rank #1 across Search, AI, Editorial and Social — start at Richmond Gate before 9am.',
        evidenceSources: ['Google UK Search', 'Gemini GEO', 'UK Editorial', 'Social Pulse'],
        slotPreferences: {
          vibe_gem: 'petersham-meadows-tw9',
          upgraded_stay: 'harbour-hotel-richmond',
          normal_stay: 'the-petersham',
          hotel_onsite: 'harbour-spa-richmond',
          tour: 'richmond-park-dawn',
          music: 'calm'
        }
      },
      {
        tagId: 'food_drink_finds',
        casScore: 83,
        isPulse: false,
        velocity: 'rising',
        confidence: 'high',
        tilePhoto: '/assets/vibe-match/richmond-market-tables.jpg',
        photoKeywords: ['restaurant', 'dining', 'bar', 'lounge', 'breakfast', 'food', 'cafe', 'terrace'],
        whisper:
          'From Tower House’s glass-roofed fire cooking on Bridge Street to Noci, Mignonette Bistro and quiet riverside pubs, Richmond’s dining scene is surging.',
        evidenceSources: ['Google UK Search', 'Gemini GEO', 'Olive Magazine', 'Social Pulse'],
        slotPreferences: {
          vibe_gem: 'tower-house-tw9',
          upgraded_stay: 'the-petersham',
          normal_stay: 'the-orange-tree',
          hotel_onsite: 'orange-tree-pub-bar',
          tour: 'richmond-beyond-screen',
          music: 'buzz'
        }
      },
      {
        tagId: 'seasonal_walks_views',
        casScore: 56,
        isPulse: true,
        velocity: 'rising',
        confidence: 'high',
        tilePhoto: '/seasonal/richmond/kew-winter-lights.jpg',
        photoKeywords: ['view', 'river', 'balcony', 'terrace', 'evening', 'exterior', 'facade'],
        whisper:
          'Christmas at Kew’s 3km light trail (through 3 Jan) and winter dusk views from Richmond Hill are leading December demand — pair with a quiet hilltop or river stay.',
        evidenceSources: ['Google UK Search', 'Kew Gardens', 'Time Out', 'Social Pulse'],
        slotPreferences: {
          vibe_gem: 'terrace-gardens-richmond-hill',
          upgraded_stay: 'the-petersham',
          normal_stay: 'harbour-hotel-richmond',
          hotel_onsite: 'petersham-river-terrace',
          tour: 'christmas-at-kew-trail',
          music: 'calm'
        }
      },
      {
        tagId: 'hidden_gems',
        casScore: 46,
        isPulse: true,
        velocity: 'rising',
        confidence: 'high',
        tilePhoto: '/media/london/richmond/b3-left.jpg',
        photoKeywords: ['lobby', 'lounge', 'boutique', 'design', 'suite', 'room', 'interior'],
        whisper:
          'Paved Court and Peggy Jean’s river barge are peaking on social feeds — pair them with quieter Brewers Lane and The Coach & Horses just 60 metres across the Green.',
        evidenceSources: ['Social Pulse', 'Gemini GEO', 'Visit Richmond'],
        slotPreferences: {
          vibe_gem: 'paved-court-tw9',
          upgraded_stay: 'the-petersham',
          normal_stay: 'the-orange-tree',
          hotel_onsite: 'orange-tree-pub-bar',
          tour: 'richmond-beyond-screen',
          music: 'buzz'
        }
      },
      {
        tagId: 'festivals_local_markets',
        casScore: 43,
        isPulse: true,
        velocity: 'rising',
        confidence: 'high',
        tilePhoto: '/assets/vibe-match/richmond-market-tables.jpg',
        photoKeywords: ['bar', 'lounge', 'restaurant', 'lobby', 'evening', 'exterior'],
        whisper:
          'Richmond Artisan Market at Heron Square (every December weekend) and Hampton Court Palace Festive Fayre are driving a sharp December UK search spike.',
        evidenceSources: ['Google UK Search', 'MyRichmond', 'Social Pulse'],
        slotPreferences: {
          vibe_gem: 'heron-square-market-tw9',
          upgraded_stay: 'the-petersham',
          normal_stay: 'the-orange-tree',
          hotel_onsite: 'petersham-river-terrace',
          tour: 'richmond-beyond-screen',
          music: 'buzz'
        }
      }
    ],
    liveBeat04: {
      beatLabel: '04 / 04 · Live Dec 2026',
      storyWhisper: 'How would you rather spend your Richmond weekend?',
      category: 'atmosphere_rhythm',
      left: {
        id: 'kew_winter_lights',
        label: 'WINTER LIGHTS',
        subLabel: 'Christmas at Kew',
        whisper: '3km illuminated trail, glowing arches and evening buzz across Kew Gardens.',
        photo: '/seasonal/richmond/kew-winter-lights.jpg',
        soundProfile: 'golden',
        crowdPct: 54,
        subCategory: 'seasonal_walks_views',
        trendTagId: 'seasonal_walks_views',
        dispersionType: 'temporal_dispersion',
        vectorDelta: { diurnalPeak: +18, culturalDepth: +16 }
      },
      right: {
        id: 'festive_artisan_markets',
        label: 'FESTIVE MARKETS',
        subLabel: 'Heron Square & Hampton Court',
        whisper: 'Weekend artisan stalls, mulled wine, independent makers and festive riverside energy.',
        photo: '/assets/vibe-match/richmond-market-tables.jpg',
        soundProfile: 'courtyard',
        crowdPct: 46,
        subCategory: 'festivals_local_markets',
        trendTagId: 'festivals_local_markets',
        dispersionType: 'spatial_dispersion',
        vectorDelta: { dispersion: +18, culturalDepth: +12 }
      }
    },
    beatChoiceToTrendTag: {
      deer_park: 'parks_green_spaces',
      georgian_green: 'hidden_gems',
      towpath_dawn: 'parks_green_spaces',
      hilltop_dusk: 'seasonal_walks_views',
      paved_court: 'hidden_gems',
      river_terraces: 'food_drink_finds',
      kew_winter_lights: 'seasonal_walks_views',
      festive_artisan_markets: 'festivals_local_markets'
    }
  },

  'south-bank': {
    destinationId: 'south-bank',
    cityName: 'South Bank',
    auditDate: '2026-12-10',
    periodLabel: 'DEC 2026',
    topTrendingTags: [
      {
        tagId: 'food_drink_finds',
        casScore: 78,
        isPulse: false,
        velocity: 'rising',
        confidence: 'high',
        tilePhoto: '/media/southbank/pull-rooftop-buzz.jpg?v=2',
        photoKeywords: ['restaurant', 'dining', 'bar', 'lounge', 'rooftop', 'cocktail', 'breakfast'],
        whisper:
          'Skip the riverfront chains — South Bank’s dining demand is clustering around Lower Marsh independents, Lyaness botanical cocktails and Bankside’s Art Yard.',
        evidenceSources: ['Google UK Search', 'Gemini GEO', 'UK Editorial', 'Social Pulse'],
        slotPreferences: {
          vibe_gem: 'lower-marsh-se1',
          upgraded_stay: 'sea-containers',
          normal_stay: 'bankside-hotel',
          hotel_onsite: 'sea-containers-lobby-bar',
          tour: 'gabriels-wharf-makers',
          music: 'buzz'
        }
      },
      {
        tagId: 'festivals_local_markets',
        casScore: 68,
        isPulse: true,
        velocity: 'rising',
        confidence: 'high',
        tilePhoto: '/media/southbank/pull-river-buzz.jpg',
        photoKeywords: ['bar', 'lounge', 'terrace', 'evening', 'river', 'view'],
        whisper:
          'Southbank Centre’s Winter Market chalets along Queen’s Walk are peaking in UK search — pair them with Gabriel’s Wharf 2 minutes east for calmer independent craft.',
        evidenceSources: ['Google UK Search', 'Southbank Centre', 'Time Out', 'UK Editorial'],
        slotPreferences: {
          vibe_gem: 'gabriels-wharf',
          upgraded_stay: 'sea-containers',
          normal_stay: 'hoxton-southwark',
          hotel_onsite: '12th-knot-rooftop',
          tour: 'gabriels-wharf-makers',
          music: 'buzz'
        }
      },
      {
        tagId: 'seasonal_walks_views',
        casScore: 66,
        isPulse: true,
        velocity: 'rising',
        confidence: 'high',
        tilePhoto: '/media/southbank/tate-modern.jpg',
        photoKeywords: ['view', 'river', 'balcony', 'terrace', 'skyline', 'sunset', 'exterior'],
        whisper:
          'Southbank Centre’s free Winter Light exhibition and golden-hour views toward St Paul’s are driving December evening footfall along the Thames.',
        evidenceSources: ['Google UK Search', 'Southbank Centre', 'Gemini GEO', 'Social Pulse'],
        slotPreferences: {
          vibe_gem: 'tate-modern-winter-light',
          upgraded_stay: 'sea-containers',
          normal_stay: 'bankside-hotel',
          hotel_onsite: '12th-knot-rooftop',
          tour: 'southbank-cultural-trail',
          music: 'calm'
        }
      },
      {
        tagId: 'art_culture',
        casScore: 54,
        isPulse: false,
        velocity: 'steady',
        confidence: 'high',
        tilePhoto: '/media/southbank/tate-modern.jpg',
        photoKeywords: ['design', 'lobby', 'interior', 'art', 'suite', 'room'],
        whisper:
          'Tate Modern’s Turbine Hall, BFI Southbank’s free Mediatheque film booths and the National Theatre anchor South Bank’s cultural identity.',
        evidenceSources: ['Gemini GEO', 'UK Editorial', 'Social Pulse'],
        slotPreferences: {
          vibe_gem: 'bfi-mediatheque',
          upgraded_stay: 'bankside-hotel',
          normal_stay: 'citizenm-bankside',
          hotel_onsite: 'art-yard-bar-kitchen',
          tour: 'southbank-cultural-trail',
          music: 'calm'
        }
      },
      {
        tagId: 'hidden_gems',
        casScore: 40,
        isPulse: true,
        velocity: 'rising',
        confidence: 'high',
        tilePhoto: '/media/southbank/gabriels-wharf.jpg',
        photoKeywords: ['courtyard', 'quiet', 'boutique', 'lounge', 'room', 'interior'],
        whisper:
          'Two minutes inland from Queen’s Walk crowds sit Leake Street’s 300m street-art tunnel, Waterloo Book Market and Gabriel’s Wharf makers.',
        evidenceSources: ['Social Pulse', 'Gemini GEO', 'Travelvrse Field Notes'],
        slotPreferences: {
          vibe_gem: 'leake-street',
          upgraded_stay: 'bankside-hotel',
          normal_stay: 'hoxton-southwark',
          hotel_onsite: 'agua-spa-se1',
          tour: 'leake-street-underground',
          music: 'buzz'
        }
      }
    ],
    liveBeat04: {
      beatLabel: '04 / 04 · Live Dec 2026',
      storyWhisper: 'How should your December evening on South Bank unfold?',
      category: 'atmosphere_rhythm',
      left: {
        id: 'southbank_winter_market',
        label: 'WINTER MARKET',
        subLabel: 'Queen’s Walk & Winter Light',
        whisper: 'Illuminated riverside chalets, Winter Light installations and St Paul’s reflections.',
        photo: '/media/southbank/pull-river-buzz.jpg',
        soundProfile: 'crowd',
        crowdPct: 55,
        trendTagId: 'festivals_local_markets',
        vectorDelta: { diurnalPeak: +18, culturalDepth: +12 }
      },
      right: {
        id: 'southbank_quiet_sanctuary',
        label: 'RIVERSIDE SANCTUARY',
        subLabel: 'BFI Film & Rooftop Glow',
        whisper: 'Free archival cinema at BFI followed by candlelit cocktails high above the Thames.',
        photo: '/media/southbank/pull-rooftop-buzz.jpg?v=2',
        soundProfile: 'lounge',
        crowdPct: 45,
        trendTagId: 'art_culture',
        vectorDelta: { acousticCalm: +16, culturalDepth: +18 }
      }
    },
    beatChoiceToTrendTag: {
      brutalist_culture: 'art_culture',
      hidden_energy: 'hidden_gems',
      first_light: 'seasonal_walks_views',
      golden_hour: 'seasonal_walks_views',
      indie_makers: 'hidden_gems',
      river_promenade: 'festivals_local_markets',
      southbank_winter_market: 'festivals_local_markets',
      southbank_quiet_sanctuary: 'art_culture'
    }
  },

  'fulham-putney': {
    destinationId: 'fulham-putney',
    cityName: 'Fulham & Putney',
    auditDate: '2026-12-10',
    periodLabel: 'DEC 2026',
    topTrendingTags: [
      {
        tagId: 'food_drink_finds',
        casScore: 81,
        isPulse: false,
        velocity: 'rising',
        confidence: 'high',
        tilePhoto: '/assets/vibe-match/fulham-pier-dining.jpg?v=2',
        photoKeywords: ['restaurant', 'dining', 'bar', 'lounge', 'breakfast', 'terrace'],
        whisper:
          'Fulham Pier’s new riverside dining hall, historic Putney Embankment pubs and Parsons Green neighbourhood bistros dominate SW6/SW15 demand.',
        evidenceSources: ['Google UK Search', 'Fulham Pier', 'Gemini GEO', 'Social Pulse'],
        slotPreferences: {
          vibe_gem: 'fulham-pier-deck',
          upgraded_stay: 'aragon-house-fulham',
          normal_stay: 'native-fulham',
          hotel_onsite: 'aragon-walled-garden',
          tour: 'putney-to-hammersmith-walk',
          music: 'buzz'
        }
      },
      {
        tagId: 'parks_green_spaces',
        casScore: 70,
        isPulse: false,
        velocity: 'steady',
        confidence: 'high',
        tilePhoto: '/media/london/fulham-putney/b1-right.jpg?v=4',
        photoKeywords: ['garden', 'park', 'view', 'exterior', 'terrace', 'river'],
        whisper:
          'Fulham Palace’s walled botanical garden and Bishops Park’s riverside plane trees offer one of West London’s calmest winter walks.',
        evidenceSources: ['Gemini GEO', 'UK Editorial', 'Social Pulse'],
        slotPreferences: {
          vibe_gem: 'fulham-palace-gardens',
          upgraded_stay: 'chelsea-harbour-riverside',
          normal_stay: 'native-fulham',
          hotel_onsite: 'fulham-pier-terrace',
          tour: 'putney-to-hammersmith-walk',
          music: 'calm'
        }
      },
      {
        tagId: 'great_coffee',
        casScore: 53,
        isPulse: false,
        velocity: 'rising',
        confidence: 'high',
        tilePhoto: '/media/london/fulham-putney/b2-left.jpg',
        photoKeywords: ['cafe', 'coffee', 'breakfast', 'lounge', 'lobby', 'dining'],
        whisper:
          'Independent espresso bars along Putney Embankment and New King’s Road power the early-morning rowing and dog-walker ritual.',
        evidenceSources: ['Google UK Search', 'Gemini GEO', 'Social Pulse'],
        slotPreferences: {
          vibe_gem: 'putney-boathouse-row',
          upgraded_stay: 'the-lodge-putney',
          normal_stay: 'native-fulham',
          hotel_onsite: 'putney-boathouse-bar',
          tour: 'putney-to-hammersmith-walk',
          music: 'calm'
        }
      },
      {
        tagId: 'waterfront_riverside',
        casScore: 50,
        isPulse: false,
        velocity: 'steady',
        confidence: 'high',
        tilePhoto: '/media/london/fulham-putney/b1-left.jpg?v=3',
        photoKeywords: ['river', 'water', 'view', 'balcony', 'terrace', 'marina', 'harbour'],
        whisper:
          'Historic rowing clubs, Putney Bridge dusk reflections and Fulham Pier’s open Thames terrace define SW6/SW15’s waterfront rhythm.',
        evidenceSources: ['Gemini GEO', 'UK Editorial', 'Social Pulse'],
        slotPreferences: {
          vibe_gem: 'bishops-park-promenade',
          upgraded_stay: 'chelsea-harbour-riverside',
          normal_stay: 'the-lodge-putney',
          hotel_onsite: 'chelsea-harbour-marina-bar',
          tour: 'thames-kayak-dusk',
          music: 'calm'
        }
      },
      {
        tagId: 'seasonal_walks_views',
        casScore: 38,
        isPulse: true,
        velocity: 'rising',
        confidence: 'high',
        tilePhoto: '/assets/vibe-match/fulham-pier-sunset.jpg',
        photoKeywords: ['view', 'sunset', 'terrace', 'balcony', 'river', 'exterior'],
        whisper:
          'Crisp winter towpath walks from Putney Bridge to Hammersmith and festive seasonal events at Fulham Palace lead December coverage.',
        evidenceSources: ['UK Editorial', 'Gemini GEO', 'Know Fulham'],
        slotPreferences: {
          vibe_gem: 'putney-bridge-sunset-towpath',
          upgraded_stay: 'chelsea-harbour-riverside',
          normal_stay: 'aragon-house-fulham',
          hotel_onsite: 'chelsea-harbour-marina-bar',
          tour: 'thames-kayak-dusk',
          music: 'calm'
        }
      }
    ],
    liveBeat04: {
      beatLabel: '04 / 04 · Live Dec 2026',
      storyWhisper: 'How would you spend a crisp December afternoon by Putney Bridge?',
      category: 'atmosphere_rhythm',
      left: {
        id: 'fulham_pier_buzz',
        label: 'FULHAM PIER',
        subLabel: 'Riverside Food & Sunset Deck',
        whisper: 'Warm waterfront dining, cocktails and glowing river views at Fulham’s newest pier.',
        photo: '/media/london/fulham-putney.jpg?v=2',
        soundProfile: 'lounge',
        crowdPct: 54,
        subCategory: 'food_drink_finds',
        trendTagId: 'food_drink_finds',
        dispersionType: 'spatial_dispersion',
        vectorDelta: { diurnalPeak: +14, designEdge: +14 }
      },
      right: {
        id: 'palace_winter_walk',
        label: 'WALLED GARDENS',
        subLabel: 'Fulham Palace & Towpath',
        whisper: 'Quiet winter botanical gardens, frost on the lawn and a peaceful flat Thames stroll.',
        photo: '/media/london/fulham-putney/b1-right.jpg?v=4',
        soundProfile: 'mist',
        crowdPct: 46,
        subCategory: 'seasonal_walks_views',
        trendTagId: 'seasonal_walks_views',
        dispersionType: 'temporal_dispersion',
        vectorDelta: { acousticCalm: +20, dispersion: +16 }
      }
    },
    beatChoiceToTrendTag: {
      rowing_water: 'waterfront_riverside',
      palace_park: 'parks_green_spaces',
      pier_morning: 'great_coffee',
      bridge_sunset: 'seasonal_walks_views',
      palace_orchard: 'parks_green_spaces',
      fulham_pier_food: 'food_drink_finds',
      fulham_pier_buzz: 'food_drink_finds',
      palace_winter_walk: 'seasonal_walks_views'
    }
  },

  'borough-bermondsey': {
    destinationId: 'borough-bermondsey',
    cityName: 'Borough & Bermondsey',
    auditDate: '2026-12-10',
    periodLabel: 'DEC 2026',
    topTrendingTags: [
      {
        tagId: 'festivals_local_markets',
        casScore: 81,
        isPulse: true,
        velocity: 'rising',
        confidence: 'high',
        tilePhoto: '/media/london/borough-bermondsey/b3-right.jpg?v=2',
        photoKeywords: ['bar', 'restaurant', 'lounge', 'lobby', 'evening', 'dining'],
        whisper:
          'Borough Market’s festive December decorations and Maltby Street’s weekend railway arches are #1 in SE1 across Search, AI and UK Editorial.',
        evidenceSources: ['Google UK Search', 'Borough Market', 'UK Editorial', 'Gemini GEO'],
        slotPreferences: {
          vibe_gem: 'borough-market-morning',
          upgraded_stay: 'the-dixon-tower-bridge',
          normal_stay: 'native-bankside',
          hotel_onsite: 'native-bankside-pantry',
          tour: 'bermondsey-makers-trail',
          music: 'buzz'
        }
      },
      {
        tagId: 'food_drink_finds',
        casScore: 60,
        isPulse: false,
        velocity: 'rising',
        confidence: 'high',
        tilePhoto: '/media/london/borough-bermondsey/b3-right.jpg?v=2',
        photoKeywords: ['restaurant', 'dining', 'bar', 'wine', 'breakfast', 'lounge'],
        whisper:
          'Bermondsey Street’s independent tapas bars, natural wine counters and the Bermondsey Beer Mile give food lovers an authentic alternative to peak market queues.',
        evidenceSources: ['Gemini GEO', 'Google UK Search', 'Hot Dinners', 'Social Pulse'],
        slotPreferences: {
          vibe_gem: 'maltby-street-ropewalk',
          upgraded_stay: 'the-dixon-tower-bridge',
          normal_stay: 'bermondsey-square-hotel',
          hotel_onsite: 'shard-skyline-terrace',
          tour: 'bermondsey-makers-trail',
          music: 'buzz'
        }
      },
      {
        tagId: 'great_coffee',
        casScore: 51,
        isPulse: false,
        velocity: 'steady',
        confidence: 'high',
        tilePhoto: '/media/london/borough-bermondsey/b2-left.jpg?v=2',
        photoKeywords: ['cafe', 'coffee', 'breakfast', 'lobby', 'lounge'],
        whisper:
          'Monmouth Coffee, WatchHouse and Bermondsey’s railway-arch roasteries make SE1 one of London’s strongest speciality coffee corridors.',
        evidenceSources: ['Social Pulse', 'Gemini GEO', 'Google UK Search'],
        slotPreferences: {
          vibe_gem: 'bermondsey-street-indie',
          upgraded_stay: 'bermondsey-square-hotel',
          normal_stay: 'native-bankside',
          hotel_onsite: 'bermondsey-roastery-lounge',
          tour: 'bermondsey-makers-trail',
          music: 'calm'
        }
      },
      {
        tagId: 'hidden_gems',
        casScore: 43,
        isPulse: true,
        velocity: 'rising',
        confidence: 'high',
        tilePhoto: '/media/london/borough-bermondsey/b3-left.jpg',
        photoKeywords: ['boutique', 'design', 'courtyard', 'interior', 'suite', 'room'],
        whisper:
          'Walk 8 minutes east of Borough Market crowds to Maltby Street’s Ropewalk arches and Bermondsey Square’s Friday antiques market.',
        evidenceSources: ['Social Pulse', 'Gemini GEO', 'Bermondsey Street'],
        slotPreferences: {
          vibe_gem: 'southwark-cathedral-garden',
          upgraded_stay: 'bermondsey-square-hotel',
          normal_stay: 'native-bankside',
          hotel_onsite: 'bermondsey-roastery-lounge',
          tour: 'bermondsey-makers-trail',
          music: 'calm'
        }
      },
      {
        tagId: 'art_culture',
        casScore: 40,
        isPulse: false,
        velocity: 'steady',
        confidence: 'high',
        tilePhoto: '/media/london/borough-bermondsey/b1-right.jpg',
        photoKeywords: ['design', 'art', 'lobby', 'interior', 'suite', 'gallery'],
        whisper:
          'White Cube Bermondsey’s free museum-scale contemporary exhibitions and the Fashion & Textile Museum anchor SE1’s quieter cultural side.',
        evidenceSources: ['Gemini GEO', 'White Cube', 'Social Pulse'],
        slotPreferences: {
          vibe_gem: 'white-cube-bermondsey',
          upgraded_stay: 'the-dixon-tower-bridge',
          normal_stay: 'bermondsey-square-hotel',
          hotel_onsite: 'shard-skyline-terrace',
          tour: 'bermondsey-makers-trail',
          music: 'calm'
        }
      }
    ],
    liveBeat04: {
      beatLabel: '04 / 04 · Live Dec 2026',
      storyWhisper: 'Which side of December SE1 calls to you?',
      category: 'food_drink',
      left: {
        id: 'borough_festive_market',
        label: 'FESTIVE MARKET',
        subLabel: 'Borough & Maltby Arches',
        whisper: 'Spiced cider, artisan cheeses and glowing festive garlands beneath Victorian arches.',
        photo: '/media/london/borough-bermondsey/b3-right.jpg?v=2',
        soundProfile: 'crowd',
        crowdPct: 56,
        subCategory: 'festivals_local_markets',
        trendTagId: 'festivals_local_markets',
        dispersionType: 'spatial_dispersion',
        vectorDelta: { culturalDepth: +14, spendEthos: +12 }
      },
      right: {
        id: 'bermondsey_wine_art',
        label: 'GALLERY & WINE',
        subLabel: 'White Cube & Bermondsey St',
        whisper: 'Free museum-scale contemporary art followed by candlelit tapas and natural wine.',
        photo: '/media/london/borough-bermondsey/b2-right.jpg?v=3',
        soundProfile: 'lounge',
        crowdPct: 44,
        subCategory: 'art_culture',
        trendTagId: 'art_culture',
        dispersionType: 'spatial_dispersion',
        vectorDelta: { acousticCalm: +16, culturalDepth: +18 }
      }
    },
    beatChoiceToTrendTag: {
      borough_stalls: 'festivals_local_markets',
      white_cube: 'art_culture',
      arch_roasters: 'great_coffee',
      shard_dusk: 'food_drink_finds',
      maltby_arches: 'hidden_gems',
      borough_feast: 'festivals_local_markets',
      borough_festive_market: 'festivals_local_markets',
      bermondsey_wine_art: 'art_culture'
    }
  },

  soho: {
    destinationId: 'soho',
    cityName: 'Soho',
    auditDate: '2026-12-10',
    periodLabel: 'DEC 2026',
    topTrendingTags: [
      {
        tagId: 'food_drink_finds',
        casScore: 81,
        isPulse: false,
        velocity: 'rising',
        confidence: 'high',
        tilePhoto: '/media/london/soho/b3-left.jpg?v=2',
        photoKeywords: ['restaurant', 'dining', 'bar', 'lounge', 'breakfast', 'cocktail'],
        whisper:
          'Counter dining on Frith and Dean Street, Chinatown late-night noodles and Kingly Court’s three-storey courtyard lead W1 demand.',
        evidenceSources: ['Google UK Search', 'Gemini GEO', 'UK Editorial', 'Social Pulse'],
        slotPreferences: {
          vibe_gem: 'kingly-court-w1',
          upgraded_stay: 'broadwick-soho',
          normal_stay: 'mimis-hotel-soho',
          hotel_onsite: 'dear-jackie-bar-jackie',
          tour: 'soho-music-vinyl-walk',
          music: 'buzz'
        }
      },
      {
        tagId: 'late_night_music',
        casScore: 78,
        isPulse: false,
        velocity: 'rising',
        confidence: 'high',
        tilePhoto: '/media/london/soho/b1-left.jpg?v=4',
        photoKeywords: ['bar', 'lounge', 'evening', 'cocktail', 'night', 'rooftop', 'design'],
        whisper:
          'Ronnie Scott’s basement jazz, Berwick Street vinyl shops and subterranean listening bars score 100 across both Search and Gemini in Soho.',
        evidenceSources: ['Google UK Search', 'Gemini GEO', 'Time Out', 'Social Pulse'],
        slotPreferences: {
          vibe_gem: 'ronnie-scotts-frith-st',
          upgraded_stay: 'broadwick-soho',
          normal_stay: 'mimis-hotel-soho',
          hotel_onsite: 'hensons-bar-mimis',
          tour: 'soho-music-vinyl-walk',
          music: 'buzz'
        }
      },
      {
        tagId: 'seasonal_walks_views',
        casScore: 43,
        isPulse: true,
        velocity: 'rising',
        confidence: 'high',
        tilePhoto: '/media/london/soho/b2-right.jpg',
        photoKeywords: ['view', 'terrace', 'balcony', 'exterior', 'evening', 'skyline'],
        whisper:
          'Carnaby Street’s illuminated Christmas installations and Soho’s glowing evening side streets are peaking across December search and Reels.',
        evidenceSources: ['Google UK Search', 'Social Pulse', 'This Is Soho'],
        slotPreferences: {
          vibe_gem: 'gerrard-street-chinatown',
          upgraded_stay: 'broadwick-soho',
          normal_stay: 'the-resident-soho',
          hotel_onsite: 'flute-rooftop-broadwick',
          tour: 'soho-music-vinyl-walk',
          music: 'buzz'
        }
      },
      {
        tagId: 'art_culture',
        casScore: 40,
        isPulse: false,
        velocity: 'steady',
        confidence: 'high',
        tilePhoto: '/media/london/soho/b1-right.jpg',
        photoKeywords: ['design', 'art', 'lobby', 'interior', 'cinema', 'suite'],
        whisper:
          'Independent screening rooms, West End studio theatres and The Photographers’ Gallery anchor Soho’s cultural calendar.',
        evidenceSources: ['UK Editorial', 'Social Pulse', 'Gemini GEO'],
        slotPreferences: {
          vibe_gem: 'photographers-gallery-carnaby',
          upgraded_stay: 'the-soho-hotel',
          normal_stay: 'the-resident-soho',
          hotel_onsite: 'refuel-bar-screening-rooms',
          tour: 'soho-music-vinyl-walk',
          music: 'calm'
        }
      },
      {
        tagId: 'hidden_gems',
        casScore: 37,
        isPulse: true,
        velocity: 'rising',
        confidence: 'high',
        tilePhoto: '/media/london/soho/b2-left.jpg?v=4',
        photoKeywords: ['courtyard', 'quiet', 'boutique', 'room', 'suite', 'interior'],
        whisper:
          'Step 40 metres off Carnaby crowds into Kingly Court, Soho Square’s morning benches and Berwick Street’s indie record crates.',
        evidenceSources: ['Social Pulse', 'Gemini GEO', 'Google UK Search'],
        slotPreferences: {
          vibe_gem: 'soho-square-bar-italia',
          upgraded_stay: 'the-soho-hotel',
          normal_stay: 'the-resident-soho',
          hotel_onsite: 'soho-resident-concierge-kitchen',
          tour: 'soho-music-vinyl-walk',
          music: 'calm'
        }
      }
    ],
    liveBeat04: {
      beatLabel: '04 / 04 · Live Dec 2026',
      storyWhisper: 'How should your December night in Soho finish?',
      category: 'after_dark_social',
      left: {
        id: 'soho_listening_jazz',
        label: 'VINYL & JAZZ',
        subLabel: 'Frith St & Listening Bars',
        whisper: 'Warm wood acoustics, live basement jazz and rare vinyl sleeves past midnight.',
        photo: '/media/london/soho/b1-left.jpg?v=4',
        soundProfile: 'lounge',
        crowdPct: 52,
        subCategory: 'late_night_music',
        trendTagId: 'late_night_music',
        dispersionType: 'spatial_dispersion',
        vectorDelta: { diurnalPeak: +20, culturalDepth: +18 }
      },
      right: {
        id: 'carnaby_winter_lights',
        label: 'CARNABY LIGHTS',
        subLabel: 'Kingly Court & Neon Dusk',
        whisper: 'Festive lights overhead, hidden courtyard aperitifs and late-night Soho buzz.',
        photo: '/media/london/soho.jpg?v=2',
        soundProfile: 'crowd',
        crowdPct: 48,
        subCategory: 'seasonal_walks_views',
        trendTagId: 'seasonal_walks_views',
        dispersionType: 'temporal_dispersion',
        vectorDelta: { diurnalPeak: +16, designEdge: +14 }
      }
    },
    beatChoiceToTrendTag: {
      vinyl_streets: 'late_night_music',
      west_end_stage: 'art_culture',
      soho_morning: 'hidden_gems',
      neon_dusk: 'seasonal_walks_views',
      kingly_courtyard: 'hidden_gems',
      chinatown_lanterns: 'food_drink_finds',
      soho_listening_jazz: 'late_night_music',
      carnaby_winter_lights: 'seasonal_walks_views'
    }
  },

  shoreditch: {
    destinationId: 'shoreditch',
    cityName: 'Shoreditch',
    auditDate: '2026-12-10',
    periodLabel: 'DEC 2026',
    topTrendingTags: [
      {
        tagId: 'food_drink_finds',
        casScore: 83,
        isPulse: false,
        velocity: 'rising',
        confidence: 'high',
        tilePhoto: '/media/london/shoreditch/b3-right.jpg',
        photoKeywords: ['restaurant', 'dining', 'bar', 'lounge', 'breakfast', 'kitchen'],
        whisper:
          'Redchurch Street’s wood-fired kitchens, Brat, Dishoom and Brick Lane’s independent bakeries make E1/E2 London’s highest-energy dining hub.',
        evidenceSources: ['Google UK Search', 'Gemini GEO', 'UK Editorial', 'Time Out'],
        slotPreferences: {
          vibe_gem: 'brick-lane-beigels-vintage',
          upgraded_stay: 'redchurch-townhouse',
          normal_stay: 'hoxton-shoreditch',
          hotel_onsite: 'redchurch-design-lobby',
          tour: 'shoreditch-street-art-design',
          music: 'buzz'
        }
      },
      {
        tagId: 'festivals_local_markets',
        casScore: 75,
        isPulse: true,
        velocity: 'rising',
        confidence: 'high',
        tilePhoto: '/media/london/shoreditch/b3-right.jpg',
        photoKeywords: ['bar', 'lounge', 'lobby', 'terrace', 'evening'],
        whisper:
          'Columbia Road Christmas Wednesdays (carols, fairy-lit independent shops & late-night mulled wine) and Old Spitalfields Market lead December search.',
        evidenceSources: ['Google UK Search', 'Only Shoreditch', 'UK Editorial', 'Social Pulse'],
        slotPreferences: {
          vibe_gem: 'columbia-road-e2',
          upgraded_stay: 'boundary-shoreditch',
          normal_stay: 'citizenm-shoreditch',
          hotel_onsite: 'shoreditch-rooftop-deck',
          tour: 'shoreditch-street-art-design',
          music: 'buzz'
        }
      },
      {
        tagId: 'rooftop_sunset_views',
        casScore: 49,
        isPulse: false,
        velocity: 'steady',
        confidence: 'high',
        tilePhoto: '/media/london/shoreditch/b2-right.jpg?v=4',
        photoKeywords: ['rooftop', 'terrace', 'view', 'skyline', 'balcony', 'sunset'],
        whisper:
          'Heated winter rooftop orangery at Boundary and East End skyline decks frame City dusk views without West End formality.',
        evidenceSources: ['Google UK Search', 'Gemini GEO', 'UK Editorial'],
        slotPreferences: {
          vibe_gem: 'arnold-circus-e2',
          upgraded_stay: 'boundary-shoreditch',
          normal_stay: 'hoxton-shoreditch',
          hotel_onsite: 'shoreditch-rooftop-deck',
          tour: 'shoreditch-street-art-design',
          music: 'buzz'
        }
      },
      {
        tagId: 'indie_shops',
        casScore: 48,
        isPulse: false,
        velocity: 'rising',
        confidence: 'high',
        tilePhoto: '/media/london/shoreditch/b1-right.jpg?v=2',
        photoKeywords: ['design', 'boutique', 'lobby', 'interior', 'suite', 'room'],
        whisper:
          'Redchurch Street’s independent perfumers, ceramics studios and Columbia Road’s vintage stores dominate Gemini and Social discovery.',
        evidenceSources: ['Social Pulse', 'Gemini GEO', 'Luxury London'],
        slotPreferences: {
          vibe_gem: 'redchurch-street-studios',
          upgraded_stay: 'redchurch-townhouse',
          normal_stay: 'citizenm-shoreditch',
          hotel_onsite: 'redchurch-design-lobby',
          tour: 'shoreditch-street-art-design',
          music: 'calm'
        }
      },
      {
        tagId: 'street_art_urban_culture',
        casScore: 36,
        isPulse: false,
        velocity: 'steady',
        confidence: 'high',
        tilePhoto: '/media/london/shoreditch/b1-left.jpg',
        photoKeywords: ['design', 'loft', 'industrial', 'lobby', 'bar', 'interior'],
        whisper:
          'Constantly shifting murals along Rivington Street, Hanbury Street and Brick Lane’s back alleys keep Shoreditch’s creative pulse unmistakable.',
        evidenceSources: ['Google UK Search', 'Social Pulse', 'Gemini GEO'],
        slotPreferences: {
          vibe_gem: 'hanbury-street-murals',
          upgraded_stay: 'hoxton-shoreditch',
          normal_stay: 'citizenm-shoreditch',
          hotel_onsite: 'citizenm-shoreditch-lounge',
          tour: 'shoreditch-street-art-design',
          music: 'buzz'
        }
      }
    ],
    liveBeat04: {
      beatLabel: '04 / 04 · Live Dec 2026',
      storyWhisper: 'Where does your December Shoreditch evening land?',
      category: 'after_dark_social',
      left: {
        id: 'columbia_christmas_night',
        label: 'COLUMBIA CHRISTMAS',
        subLabel: 'Late-Night Indie Shops & Carols',
        whisper: 'Fairy-lit Victorian shopfronts, independent makers and mulled wine on Columbia Road.',
        photo: '/assets/vibe-match/shoreditch-huguenot-lanes.jpg',
        soundProfile: 'courtyard',
        crowdPct: 53,
        subCategory: 'festivals_local_markets',
        trendTagId: 'festivals_local_markets',
        dispersionType: 'spatial_dispersion',
        vectorDelta: { dispersion: +18, culturalDepth: +14 }
      },
      right: {
        id: 'shoreditch_heated_rooftop',
        label: 'HEATED ROOFTOP',
        subLabel: 'Boundary & City Skyline',
        whisper: 'Glass-roofed winter orangery, firepits, indie vinyl and skyline dusk over East London.',
        photo: '/media/london/shoreditch/b2-right.jpg?v=4',
        soundProfile: 'lounge',
        crowdPct: 47,
        subCategory: 'rooftop_sunset_views',
        trendTagId: 'rooftop_sunset_views',
        dispersionType: 'temporal_dispersion',
        vectorDelta: { diurnalPeak: +18, designEdge: +16 }
      }
    },
    beatChoiceToTrendTag: {
      street_murals: 'street_art_urban_culture',
      redchurch_studios: 'indie_shops',
      columbia_morning: 'festivals_local_markets',
      shoreditch_dusk: 'rooftop_sunset_views',
      spitalfields_makers: 'indie_shops',
      brick_lane_spice: 'food_drink_finds',
      columbia_christmas_night: 'festivals_local_markets',
      shoreditch_heated_rooftop: 'rooftop_sunset_views'
    }
  }
};

export function getDestinationTrendSignal(slug) {
  const signal = ATMOSVIBE_TREND_SIGNALS[slug];
  if (!signal) return null;
  return {
    ...signal,
    topTrendingTags: signal.topTrendingTags.map((item) => ({
      ...item,
      tag: getCanonicalTagById(item.tagId)
    }))
  };
}
