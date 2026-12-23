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
    matchSlug: 'south-bank',
    citySlug: 'london',
    neighbourhoodSlug: 'south-bank',
    postcode: 'SE1',
    cityName: 'South Bank',
    fullTitle: 'South Bank, London (SE1)',
    shortCode: 'SE1',
    badge: 'RIVERFRONT CULTURE',
    seasonLabel: 'Winter 2026 Edition',
    lastFieldAudit: '2026-12-10',
    geo: { latitude: 51.5055, longitude: -0.1047 },
    heroPhoto: '/media/southbank/southbank-hero-sunlit.jpg?v=3',
    tagline: 'Brutalist riverfront culture, independent maker courtyards, archival cinema and golden-hour terraces.',
    loveThisIf: 'You want world-class modern art (Tate Modern, BFI Southbank), Thames skyline walks and design-led riverfront hotels within 5 minutes of hidden maker courtyards like Gabriel’s Wharf.',
    skipThisIf: 'You want sleepy residential village streets at midday — Queen’s Walk gets busy between 12:00 and 18:00, especially on weekends and summer afternoons.',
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

    // Consumer 5-Pillar Vibe Signature Synthesis
    destinationVibeSignature: {
      sleepAndSound: {
        headline: 'Energetic river promenade, whisper-quiet inland mews',
        summary: 'Queen’s Walk carries lively gallery and market hum by day (64–68 dB), while Great Suffolk Street and acoustically glazed river suites drop to restful 34–37 dB after 22:00.'
      },
      designAndLight: {
        headline: 'Brutalist concrete landmarks meets Tom Dixon maritime copper',
        summary: 'Giles Gilbert Scott’s Bankside Power Station and National Theatre concrete terraces catch north/east Thames water reflections, peaking in warm amber dusk toward St Paul’s.'
      },
      hostVibe: {
        headline: 'Art-school makers, repertory film buffs & zero-snobbery concierges',
        summary: 'Independent studio craftspeople at Gabriel’s Wharf, vinyl selectors at 12th Knot and cultural concierges at Bankside treat guests like curious Londoners rather than tour groups.'
      },
      bestTimeOfDay: '08:30–10:15 for empty Thames benches and Tate Turbine Hall calm, then 17:00–19:30 for St Paul’s golden-hour glow and Winter Light.',
      timeOfDayShift: {
        morning: '08:30–10:30 · Misty Thames towpath, single-origin flat whites on Lower Marsh and quiet benches opposite St Paul’s.',
        goldenHour: '16:30–19:30 · Amber skyline reflections, Winter Light outdoor installations and rooftop aperitifs at 12th Knot or Seabird.',
        afterDark: '20:00–Late · Archival screenings at BFI, late-night street art under Leake Street vaults and serene inland mews sleep.'
      }
    },

    // Secondary Zero-Chain Corridors for Dispersion Tracking
    dispersionCorridors: [
      { id: 'gabriels-wharf', name: "Gabriel's Wharf Makers", walkFromPeak: '2 min inland (120m)', category: 'makers_retail', subCategory: 'zero_chain_courtyard' },
      { id: 'lower-marsh', name: 'Lower Marsh Market & Cafés', walkFromPeak: '5 min inland (400m)', category: 'food_drink', subCategory: 'railway_arch_dining' },
      { id: 'leake-street', name: 'Leake Street Arches & Tunnel', walkFromPeak: '6 min inland (480m)', category: 'culture_art', subCategory: 'underground_street_art' },
      { id: 'bfi-mediatheque', name: 'BFI Mediatheque & Wilder Season', walkFromPeak: '3 min walk', category: 'culture_art', subCategory: 'repertory_cinema' }
    ],

    // 4-Beat V7 Orthogonal Vibe Match (Scene -> Energy -> Experience -> Stay Aesthetic)
    storyBeats: {
      culture: {
        beatLabel: '01 / 04 · Scene',
        storyWhisper: 'Which South Bank scene draws you first?',
        category: 'culture_art',
        left: {
          id: 'brutalist_culture',
          label: 'ICONIC HIGHLIGHT',
          subLabel: 'Tate Modern & Riverfront',
          whisper: 'Turbine Hall scale, riverfront brutalism and world-class modern art.',
          photo: '/media/southbank/tate-modern.jpg',
          subCategory: 'blockbuster_exhibition',
          dispersionType: 'honey_pot',
          sceneLean: 'iconic',
          trendTagId: 'art_culture',
          vectorDelta: { culturalDepth: +18, dispersion: -10, designEdge: +10 }
        },
        right: {
          id: 'hidden_energy',
          label: 'INDIE DISCOVERY',
          subLabel: "Leake Street & Gabriel's Wharf",
          whisper: '300m street-art arches and independent workshops tucked 2–6 minutes inland.',
          photo: '/media/southbank/pull-hidden-walls.jpg',
          subCategory: 'underground_street_art',
          dispersionType: 'spatial_dispersion',
          sceneLean: 'insider',
          trendTagId: 'hidden_gems',
          corridorId: 'leake-street',
          vectorDelta: { culturalDepth: +14, dispersion: +20, designEdge: +12 }
        }
      },
      time: {
        beatLabel: '02 / 04 · Energy',
        storyWhisper: 'What pace of energy do you want?',
        category: 'atmosphere_rhythm',
        left: {
          id: 'first_light',
          label: 'STILL & SPACIOUS',
          subLabel: 'Quiet walks & room to breathe',
          whisper: 'Open riverside benches, calm archive spaces and unhurried pacing.',
          photo: '/media/southbank/pull-misty-morning.jpg?v=3',
          subCategory: 'morning_river_calm',
          dispersionType: 'temporal_dispersion',
          arousalPref: 'low',
          trendTagId: 'seasonal_walks_views',
          vectorDelta: { diurnalPeak: -22, acousticCalm: +16, dispersion: +12 }
        },
        right: {
          id: 'golden_hour',
          label: 'LIVELY & STIMULATING',
          subLabel: 'Skyline buzz & vibrant streets',
          whisper: 'Electric gallery footfall, dusk river reflections and animated atmosphere.',
          photo: '/media/southbank/pull-rooftop-buzz.jpg?v=2',
          subCategory: 'twilight_waterfront',
          dispersionType: 'temporal_dispersion',
          arousalPref: 'high',
          trendTagId: 'food_drink_finds',
          vectorDelta: { diurnalPeak: +24, designEdge: +8, spendEthos: +10 }
        }
      },
      wander: {
        beatLabel: '03 / 04 · Experience',
        storyWhisper: 'Would you rather explore or join in?',
        category: 'makers_retail',
        left: {
          id: 'indie_makers',
          label: 'EXPLORE AT YOUR PACE',
          subLabel: "Gabriel's Wharf & BFI Archives",
          whisper: 'Independent craft studios, open-air antique books and free film booths.',
          photo: '/media/southbank/pull-hidden-lanes.jpg?v=2',
          subCategory: 'zero_chain_courtyard',
          dispersionType: 'spatial_dispersion',
          experienceStyle: 'explore',
          trendTagId: 'hidden_gems',
          corridorId: 'gabriels-wharf',
          vectorDelta: { dispersion: +28, culturalDepth: +10, acousticCalm: +10 }
        },
        right: {
          id: 'river_promenade',
          label: 'JOIN IN THE BUZZ',
          subLabel: 'Lower Marsh Food & Markets',
          whisper: 'Independent street-food lunches, market energy and shared social tables.',
          photo: '/media/southbank/pull-river-buzz.jpg',
          subCategory: 'seasonal_street_market',
          dispersionType: 'honey_pot',
          experienceStyle: 'participate',
          trendTagId: 'festivals_local_markets',
          vectorDelta: { dispersion: -16, diurnalPeak: +10, acousticCalm: -14 }
        }
      },
      sleep: {
        beatLabel: '04 / 04 · Stay Aesthetic',
        storyWhisper: 'Which room aesthetic feels like you?',
        category: 'stay_sanctuary',
        left: {
          id: 'southbank_quiet_sanctuary',
          label: 'MINIMAL & REFINED',
          subLabel: 'Calm timber & gallery lines',
          whisper: 'Clean architectural clarity, warm natural tones and serene interior poise.',
          photo: 'https://static.cupid.travel/hotels/538272651.jpg',
          subCategory: 'acoustic_quiet_retreat',
          dispersionType: 'spatial_dispersion',
          stayAesthetic: 'minimal_refined',
          trendTagId: 'art_culture',
          corridorId: 'bfi-mediatheque',
          vectorDelta: { acousticCalm: +26, culturalDepth: +12, spendEthos: +6 }
        },
        right: {
          id: 'southbank_winter_market',
          label: 'CHARACTERFUL & LAYERED',
          subLabel: 'Copper, brick & tactile design',
          whisper: 'Sculptural copper detail, rich leather accents and bold expressive rooms.',
          photo: 'https://static.cupid.travel/hotels/577437431.jpg',
          subCategory: 'craft_cocktail_bar',
          dispersionType: 'honey_pot',
          stayAesthetic: 'characterful_layered',
          trendTagId: 'food_drink_finds',
          vectorDelta: { acousticCalm: -20, diurnalPeak: +18, spendEthos: +16, designEdge: +12 }
        }
      }
    },

    stays: [
      {
        id: 'sea-containers',
        nuiteeHotelId: 'lp73eb3',
        name: 'Sea Containers London',
        address: '20 Upper Ground, South Bank, London',
        postcode: 'SE1 9PD',
        officialUrl: 'https://www.seacontainerslondon.com/',
        stayFormat: 'Design Hotel',
        walkability: '2 min to Gabriel’s Wharf • 4 min to Tate Modern',
        bestFor: 'Tom Dixon Design & 12th Knot Rooftop Sunsets',
        indicativeRate: 247,
        vibeMatchBase: 97,
        image: 'https://static.cupid.travel/hotels/37817004.jpg',
        loveThisIf: 'You want iconic riverfront design, sunset cocktails at 12th Knot rooftop, Lyaness mixology and an on-site Curzon cinema.',
        avoidThisIf: 'You want a whisper-quiet residential lane — weekend evenings in the lobby and rooftop bar are lively.',
        moodTags: ['expressive', 'awe', 'play', 'connect'],
        iconicFit: 95,
        localCharacterFit: 78,
        stayAesthetic: 'characterful_layered',
        nostalgiaStayFit: 45,
        exclusionTraits: ['lively_street'],
        whoYoullMeet: 'London design creatives, theatre-goers grabbing golden-hour cocktails at 12th Knot and weekend couples drawn by Thames views.',
        bestWindow: '17:00–19:30 · St Paul’s Sunset Glow at 12th Knot Rooftop',
        sensoryScores: { acousticCalm: 66, localCharacter: 90, designEdge: 96 },
        sixtyMetrePairing: 'Step out onto Upper Ground → 2 min to Gabriel’s Wharf independent makers → 4 min riverfront walk to Tate Modern.',
        sleepAndSound: {
          headline: 'Lively riverfront bars downstairs, 34 dB glazed calm upstairs',
          bedroomQuiet: 'Upper-floor river and courtyard suites carry heavy acoustic glazing and blackout blinds for restful sleep.',
          socialNoise: 'Friday–Saturday evenings bring DJ vinyl sets at 12th Knot and vibrant cocktail conversation inside Lyaness.',
          roomTip: 'Request a high-floor river-facing room well above the ground-floor terrace if you turn in before 23:00.'
        },
        designAndLight: {
          headline: 'Tom Dixon transatlantic ocean-liner copper & amber skyline light',
          materials: 'Hammered copper reception hull, custom Italian leather, warm oak and floor-to-ceiling Thames glass.',
          lightingMood: 'Bright reflected river daylight until 15:30, shifting to dramatic 2200K candlelit reflections over St Paul’s at dusk.'
        },
        timeOfDayShift: {
          morning: '08:00–11:00 · Calm riverfront espresso outside, dog walkers and scullers slipping past the windows.',
          goldenHour: '16:30–19:30 · St Paul’s turns amber across the Thames as 12th Knot rooftop opens for sunset cocktails.',
          afterDark: '20:00–Late · Experimental botanical pours at Lyaness, late screenings at Curzon Sea Containers and quiet upper-floor rest.'
        },
        hostVibe: {
          archetype: 'Creative South Bank insiders & Lyaness mixology storytellers',
          warmthVerdict: 'Sharp, welcoming & unpretentious — zero stiff concierge formality',
          servicePacing: 'Smooth and upbeat in bars; attentive and relaxed across reception.',
          arrivalTip: 'Ask the Lyaness bar team which house-fermented botanical cordial they are testing that week.'
        },
        onsiteVenues: [
          {
            id: '12th-knot-rooftop',
            name: '12th Knot Rooftop Bar',
            tag: 'Rooftop & Views',
            bestWindow: '17:00–21:00 · Golden Hour & Vinyl',
            note: '12th-floor wrap-around Thames terrace with unobstructed St Paul’s views and late-evening vinyl sets.',
            photo: 'https://static.cupid.travel/hotels/96912856.jpg'
          },
          {
            id: 'sea-containers-lobby-bar',
            name: 'Lyaness Cocktail Bar & Curzon Cinema',
            tag: 'Mixology & Film',
            bestWindow: '19:30–23:30 · Cocktail & Screening Night',
            note: 'World-acclaimed botanical cocktail bar beside a private 56-seat Curzon cinema inside the building.',
            photo: 'https://static.cupid.travel/hotels/209696632.jpg'
          },
          {
            id: 'agua-spa-se1',
            name: 'Agua Spa Sanctuary',
            tag: 'Wellness & Calm',
            bestWindow: '10:00–15:00 · Quiet Midday Reset',
            note: 'Subterranean Tom Dixon spa with steam rooms and low-lit relaxation pods beneath the bustle.',
            photo: 'https://static.cupid.travel/hotels/37483771.jpg'
          }
        ],
        faqs: [
          {
            q: 'Are bedrooms at Sea Containers London quiet at night?',
            a: 'Yes — while Lyaness and 12th Knot rooftop stay lively on Friday and Saturday evenings, upper-floor rooms are fitted with heavy acoustic glazing keeping night noise around 34 dB.'
          },
          {
            q: 'What is the best time to visit 12th Knot rooftop at Sea Containers?',
            a: 'Arrive between 17:00 and 19:00 to catch golden-hour reflections across St Paul’s Cathedral and Blackfriars Bridge before evening crowds peak.'
          },
          {
            q: 'What independent spots are within a 5-minute walk of Sea Containers?',
            a: 'Gabriel’s Wharf zero-chain craft courtyard is just 2 minutes (120m) along Upper Ground, Tate Modern is a 4-minute riverfront walk, and Lower Marsh cafés sit 6 minutes inland.'
          }
        ],
        vibeWalk: { enabled: true, url: '/destinations/london/south-bank/stays/sea-containers#step-inside-3d', ctaLabel: 'Step Inside 3D' }
      },
      {
        id: 'bankside-hotel',
        nuiteeHotelId: 'lpfc870',
        name: 'Bankside Hotel, Autograph Collection',
        address: '2–8 Great Suffolk St, London',
        postcode: 'SE1 0UG',
        officialUrl: 'https://www.banksidehotel.com/',
        stayFormat: 'Boutique Hotel',
        walkability: '3 min to Tate Modern • 4 min to Blackfriars',
        bestFor: 'Quiet Tree-Lined Mews & Art-Filled Calm',
        indicativeRate: 292,
        vibeMatchBase: 95,
        image: 'https://static.cupid.travel/hotels/560813397.jpg',
        loveThisIf: 'You want an intimate, design-led boutique stay tucked on a peaceful cultural street with a live Makers Studio.',
        avoidThisIf: 'You want direct Thames frontage from your bedroom window.',
        moodTags: ['curiosity', 'unwind', 'expressive', 'awe'],
        iconicFit: 74,
        localCharacterFit: 92,
        interestTags: ['food_drink'],
        stayAesthetic: 'minimal_refined',
        nostalgiaStayFit: 40,
        exclusionTraits: [],
        whoYoullMeet: 'Gallery curators, visiting architects, quiet weekend couples and travellers borrowing Pashley bikes for early Thames loops.',
        bestWindow: '08:30–11:00 · Sunlit Art Yard Coffee & Quiet Cultural Mews',
        sensoryScores: { acousticCalm: 90, localCharacter: 91, designEdge: 89 },
        sixtyMetrePairing: 'Step onto peaceful Great Suffolk St → 3 min flat walk to Tate Modern Turbine Hall → 5 min to Gabriel’s Wharf makers.',
        sleepAndSound: {
          headline: 'One of SE1’s quietest cultural mews after 22:00',
          bedroomQuiet: 'Tucked off riverfront footfall on tree-lined Great Suffolk Street — bedroom ambient levels settle around 36–37 dB at night.',
          socialNoise: 'Gentle clink of plates in Art Yard Kitchen downstairs; zero late-night club spill or busker noise.',
          roomTip: 'Suites facing the courtyard trees are whisper-quiet even on weekend nights.'
        },
        designAndLight: {
          headline: 'Warm mid-century timber, curated British artworks & airy ground atrium',
          materials: 'Hand-loomed textiles, warm walnut panelling, whitewashed brick and rotating pieces by emerging artists in residence.',
          lightingMood: 'Soft, natural daylight pouring through Art Yard’s floor-to-ceiling windows and cosy reading-lamp warmth after dusk.'
        },
        timeOfDayShift: {
          morning: '08:00–10:30 · Peaceful courtyard breakfast, locals reading art books and cyclists setting out along Bankside.',
          goldenHour: '16:30–19:00 · Quiet pre-dinner aperitivo inside Art Yard after Tate Modern galleries close.',
          afterDark: '20:30–Late · Unhurried neighbourhood dining followed by deep, undisturbed residential quiet upstairs.'
        },
        hostVibe: {
          archetype: 'Warm art-house hosts & resident Makers Studio creatives',
          warmthVerdict: 'Thoughtful, unhurried & deeply personal hospitality',
          servicePacing: 'Relaxed boutique rhythm — staff gladly share gallery picks and hidden Borough side streets.',
          arrivalTip: 'Peek into the ground-floor Makers Studio to meet the current resident printmaker or sculptor, and ask for a free Pashley bike.'
        },
        onsiteVenues: [
          {
            id: 'art-yard-bar-kitchen',
            name: 'Art Yard Bar & Kitchen + Makers Studio',
            tag: 'Art & Neighbourhood Dining',
            bestWindow: '09:00–11:30 or 18:00–21:30',
            note: 'Glass-walled neighbourhood kitchen displaying live work from Bankside’s artist-in-residence studio.',
            photo: 'https://static.cupid.travel/hotels/560149734.jpg'
          }
        ],
        faqs: [
          {
            q: 'Is Bankside Hotel quieter than Sea Containers London?',
            a: 'Yes — tucked on tree-lined Great Suffolk Street one block behind the river promenade, Bankside Hotel avoids Queen’s Walk weekend footfall and delivers genuinely tranquil bedrooms.'
          },
          {
            q: 'How close is Bankside Hotel to Tate Modern?',
            a: 'It is a flat 3-minute walk (240 metres) straight up Sumner Street to Tate Modern’s entrance and 5 minutes to Blackfriars Station.'
          },
          {
            q: 'Does Bankside Hotel have river views?',
            a: 'No — its strength is peaceful cultural-mews calm and art-filled interiors rather than direct Thames frontage.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'hoxton-southwark',
        nuiteeHotelId: 'lp20e425',
        name: 'The Hoxton, Southwark',
        address: '40 Blackfriars Rd, London',
        postcode: 'SE1 8NY',
        officialUrl: 'https://thehoxton.com/london/southwark/',
        stayFormat: 'Design Hotel',
        walkability: '5 min to Tate Modern • 6 min to Borough Market',
        bestFor: 'Creative Lobby Buzz & Seabird Rooftop Views',
        indicativeRate: 218,
        vibeMatchBase: 93,
        image: 'https://static.cupid.travel/hotels/217788443.jpg',
        loveThisIf: 'You want an industrial-chic neighbourhood hangout with Seabird rooftop seafood and quick walks to both South Bank and Borough.',
        avoidThisIf: 'You prefer oversized luxury suites over smart compact boutique rooms.',
        moodTags: ['connect', 'play', 'expressive', 'awe'],
        iconicFit: 78,
        localCharacterFit: 88,
        interestTags: ['food_drink'],
        stayAesthetic: 'characterful_layered',
        nostalgiaStayFit: 42,
        exclusionTraits: ['compact_rooms', 'lively_street'],
        whoYoullMeet: 'Southwark studio founders on laptops by morning, raw-bar diners heading up to Seabird’s 14th-floor terrace at dusk.',
        bestWindow: '17:30–21:30 · Seabird 14th-Floor Sunset Terrace & Lobby Aperitivo',
        sensoryScores: { acousticCalm: 68, localCharacter: 87, designEdge: 91 },
        sixtyMetrePairing: 'Cut through Southwark backstreets → 5 min to Tate Modern or 6 min east to Borough Market & Bermondsey coffee roasters.',
        sleepAndSound: {
          headline: 'Sociable lobby buzz downstairs, Crittall-glazed quiet bedrooms upstairs',
          bedroomQuiet: 'Thick industrial Crittall double-glazing seals out Blackfriars Road traffic cleanly for solid urban sleep.',
          socialNoise: 'Albie lobby bar stays lively with local workers and evening cocktails until late.',
          roomTip: 'Pick a "Biggy" room on a higher floor if you want extra breathing room and City skyline light.'
        },
        designAndLight: {
          headline: 'Raw concrete, exposed brick & arched Crittall industrial windows',
          materials: 'Terracotta leather, industrial steel-framed windows, bespoke botanical wallpaper and tiled seafood raw bar upstairs.',
          lightingMood: 'Bright south-facing light through tall industrial panes by day; warm table-lamp cosiness inside Albie at night.'
        },
        timeOfDayShift: {
          morning: '08:00–11:30 · Albie lobby hums with locals grabbing flat whites, pastries and morning meetings.',
          goldenHour: '17:00–20:00 · Elevator ride up to 14th-floor Seabird for London’s largest oyster menu and golden skyline views.',
          afterDark: '20:30–Late · Candlelit cocktails in the lobby or quick nightcap stroll to Southwark’s historic pubs.'
        },
        hostVibe: {
          archetype: 'Easygoing Southwark locals & neighbourhood lobby hosts',
          warmthVerdict: 'Friendly, casual & effortlessly local — zero hotel-lobby stiffness',
          servicePacing: 'Relaxed neighbourhood hangout pace; you are encouraged to treat the lobby like your own living room.',
          arrivalTip: 'Book a late-afternoon table at Seabird ahead of time so you catch the transition from daylight to glowing City lights.'
        },
        onsiteVenues: [
          {
            id: 'seabird-rooftop',
            name: 'Seabird 14th-Floor Rooftop & Raw Bar',
            tag: 'Skyline Seafood & Cocktails',
            bestWindow: '17:00–22:00 · Panorama & Oysters',
            note: 'Portuguese-Spanish seafood bar on the 14th floor with one of South London’s widest rooftop terraces.',
            photo: '/media/southbank/seabird-rooftop-terrace.jpg?v=1'
          },
          {
            id: 'albie-lobby-bar',
            name: 'Albie All-Day Lobby & Terrace',
            tag: 'Neighbourhood Living Room',
            bestWindow: '08:30–11:30 · Coffee & Workspace',
            note: 'French-Italian Riviera inspired ground-floor hangout buzzing with Southwark locals all day.',
            photo: 'https://static.cupid.travel/hotels/217787300.jpg'
          }
        ],
        faqs: [
          {
            q: 'Is The Hoxton Southwark noisy given its busy lobby?',
            a: 'The ground-floor Albie bar and workspace are lively all day, while upstairs bedrooms feature thick industrial Crittall glazing that blocks out Blackfriars Road noise.'
          },
          {
            q: 'Can you walk to both South Bank and Borough Market from The Hoxton Southwark?',
            a: 'Yes — it sits right on the hinge between both neighbourhoods, 5 minutes on foot to Tate Modern and 6 minutes to Borough Market.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'citizenm-bankside',
        nuiteeHotelId: 'lp70f2e',
        name: 'citizenM London Bankside',
        address: '20 Lavington St, London',
        postcode: 'SE1 0NZ',
        officialUrl: 'https://www.citizenm.com/hotels/europe/london/london-bankside-hotel',
        stayFormat: 'Design Hotel',
        walkability: '2 min to Tate Modern • 5 min to Borough Market',
        bestFor: 'Smart Design Value & Art-Book Living Room',
        indicativeRate: 189,
        vibeMatchBase: 91,
        image: 'https://static.cupid.travel/hotels/ex_c66bbaca_z.jpg',
        loveThisIf: 'You want museum-steps location, Vitra-furnished lounges and crisp soundproofed rooms at a sharper nightly rate.',
        avoidThisIf: 'You need large wardrobes or traditional full-service bellhop luxury.',
        moodTags: ['curiosity', 'unwind', 'play'],
        iconicFit: 72,
        localCharacterFit: 82,
        interestTags: ['food_drink'],
        stayAesthetic: 'minimal_refined',
        nostalgiaStayFit: 25,
        exclusionTraits: ['compact_rooms'],
        whoYoullMeet: 'Solo museum hoppers, design-minded travellers wanting maximum Tate proximity and smart-value European weekenders.',
        bestWindow: '08:30–10:30 · Morning Coffee in the Vitra Lounge Before Tate Opens',
        sensoryScores: { acousticCalm: 84, localCharacter: 80, designEdge: 88 },
        sixtyMetrePairing: 'Turn onto quiet Lavington St → 2 min (170m) to Tate Modern → 5 min east straight into Borough Market.',
        sleepAndSound: {
          headline: 'Soundproofed modular king cabins on a tucked-away Bankside lane',
          bedroomQuiet: 'Prefabricated acoustic pod walls, triple-glazed windows and total blackout blinds deliver crisp, quiet sleep.',
          socialNoise: 'Minimal hallway carry; Lavington Street sits quietly off Southwark Street traffic.',
          roomTip: 'Use the bedside iPad mood settings to switch lighting to warm amber before sleep.'
        },
        designAndLight: {
          headline: 'Vitra museum-grade living room filled with art books & colour-tuned cabins',
          materials: 'Iconic Vitra armchairs, curated contemporary photography books, sleek monochrome surfaces and warm courtyard skylights.',
          lightingMood: 'Bright gallery-like atrium downstairs paired with fully customisable RGB/warm lighting upstairs.'
        },
        timeOfDayShift: {
          morning: '07:30–10:00 · Calm espresso around courtyard bookshelves before walking 2 minutes into Tate Modern.',
          goldenHour: '17:00–19:00 · Quick refresh in your cabin before stepping out to Borough’s evening wine bars.',
          afterDark: '21:30–Late · 24/7 canteenM nightcap or total blackout, silent sleep steps from Southwark Street.'
        },
        hostVibe: {
          archetype: 'Tech-fluent ambassadors who keep check-in under 60 seconds',
          warmthVerdict: 'Breezy, helpful & refreshingly zero-fuss',
          servicePacing: 'Self-directed check-in kiosks backed by friendly human ambassadors ready with coffee or local tips 24/7.',
          arrivalTip: 'Grab an armchair in the inner atrium courtyard rather than the street-facing tables for quiet morning reading.'
        },
        onsiteVenues: [
          {
            id: 'citizenm-vitra-living-room',
            name: 'Vitra Art-Book Living Room & 24/7 canteenM',
            tag: 'Design Lounge & All-Hour Bar',
            bestWindow: '08:00–11:00 or 22:00–Late',
            note: 'Quiet interior courtyard lounge furnished with Vitra classics and floor-to-ceiling art books.',
            photo: 'https://static.cupid.travel/hotels/ex_3e7a827a_z.jpg'
          }
        ],
        faqs: [
          {
            q: 'Is citizenM Bankside good for light sleepers?',
            a: 'Yes — its modular cabin construction, triple glazing and total-blackout blinds on quiet Lavington Street make sleep surprisingly silent.'
          },
          {
            q: 'How far is citizenM Bankside from Tate Modern and Borough Market?',
            a: 'Tate Modern is a 2-minute walk (170 metres) and Borough Market is 5 minutes on foot.'
          }
        ],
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
        moodTags: ['awe', 'curiosity', 'expressive'],
        iconicFit: 94,
        localCharacterFit: 82,
        interestTags: ['art_culture', 'parks_water'],
        sensoryScores: { acousticCalm: 74, localCharacter: 91, designEdge: 93 },
        bestWindow: '15:30–17:30 · Daylight Brutalism Shifting Into Illuminated Dusk',
        whoYoullMeet: 'Architecture enthusiasts, design travellers and photographers chasing St Paul’s riverfront geometry.',
        hostVibe: {
          archetype: 'Architectural historian & South Bank cultural insider',
          warmthVerdict: 'Visual storytelling without dry textbook dates',
          localTip: 'Ask the guide how to enter Tate Modern’s Blavatnik terrace for free 360-degree St Paul’s views.'
        },
        timeOfDayShift: {
          morning: 'Architectural lines and uncrowded concrete terraces in crisp morning light.',
          goldenHour: 'Waterfront transitions to amber reflections across St Paul’s and outdoor Winter Light installations.'
        },
        insiderTip: 'Bring a warm layer — the wind off Waterloo Bridge sharpens quickly after 16:30.',
        skipThisIf: 'You hate walking outdoors for two hours or prefer pub-crawl social tours.',
        image: '/media/southbank/tate-modern.jpg',
        whyShort: 'Connects brutalist riverfront landmarks, Tate Modern’s Turbine Hall and Southbank Centre’s Winter Light trail with local stories.'
      },
      {
        id: 'gabriels-wharf-makers',
        name: 'Gabriel’s Wharf & Lower Marsh Independent Makers Trail',
        category: 'Hidden Lanes Walk',
        duration: '90 mins • Self-Guided',
        price: 16,
        moodTags: ['connect', 'curiosity', 'unwind'],
        iconicFit: 64,
        localCharacterFit: 96,
        interestTags: ['indie_shops', 'food_drink'],
        sensoryScores: { acousticCalm: 82, localCharacter: 96, designEdge: 86 },
        bestWindow: '10:30–14:30 · Studio Doors Open & Zero-Chain Lunch Vibe',
        whoYoullMeet: 'Independent craft collectors, coffee purists and travellers escaping Queen’s Walk chain cafés.',
        hostVibe: {
          archetype: 'Audio-guided local maker trail curated by @AlexCulture',
          warmthVerdict: 'Self-paced discovery at your own rhythm',
          localTip: 'Pause at Lower Marsh’s independent coffee counters around noon when local film-unit crews pop out for lunch.'
        },
        timeOfDayShift: {
          morning: 'Studio shutters roll up at Gabriel’s Wharf while Lower Marsh serves early espresso.',
          midday: 'Independent street food and vintage book browsing 5 minutes inland from river crowds.'
        },
        insiderTip: 'Time it Tuesday–Saturday before 17:00 while every independent workshop at Gabriel’s Wharf is open.',
        skipThisIf: 'You are walking after 18:00 when small craft studios close for the evening.',
        image: '/media/southbank/gabriels-wharf.jpg',
        whyShort: 'Steps 2–5 minutes inland from Queen’s Walk crowds into independent craft studios, printmakers and Lower Marsh cafés.'
      },
      {
        id: 'leake-street-underground',
        name: 'Leake Street Graffiti Tunnel & Waterloo Vaults Walk',
        category: 'Urban Culture Walk',
        duration: '90 mins • Small Group',
        price: 24,
        moodTags: ['play', 'curiosity', 'expressive'],
        iconicFit: 72,
        localCharacterFit: 94,
        interestTags: ['art_culture'],
        sensoryScores: { acousticCalm: 52, localCharacter: 94, designEdge: 92 },
        bestWindow: '16:30–19:30 · Fresh Spray Art & Subterranean Vault Bars Awakening',
        whoYoullMeet: 'Street-art photographers, urban explorers and curious travellers stepping beneath Waterloo Station.',
        hostVibe: {
          archetype: 'Active London street-culture chronicler',
          warmthVerdict: 'Energetic, insider-led & deeply plugged into SE1 underground art',
          localTip: 'Notice how walls painted last week are already layered over — look for artists spraying live under the ceiling lights.'
        },
        timeOfDayShift: {
          midday: 'Clear daylight at tunnel entrances highlights intricate mural detail.',
          evening: 'Neon arch bars light up under the railway tracks for late-evening drinks and comedy.'
        },
        insiderTip: 'Wear comfortable shoes and expect faint spray-paint scent inside the working 300-metre legal graffiti vault.',
        skipThisIf: 'You prefer quiet heritage gardens or are sensitive to aerosol paint smells.',
        image: '/media/southbank/leake-street.jpg',
        whyShort: 'Explores London’s 300-metre legal street-art tunnel beneath Waterloo Station and the independent arch bars around it.'
      }
    ],

    gems: [
      {
        id: 'gabriels-wharf',
        name: "Gabriel's Wharf Artisan Courtyard",
        address: '56 Upper Ground, South Bank, London',
        postcode: 'SE1 9PP',
        schemaType: 'LocalBusiness',
        walkTime: '2 min off Queen’s Walk',
        badge: 'Independent Courtyard',
        moodTags: ['curiosity', 'connect', 'unwind'],
        iconicFit: 68,
        localCharacterFit: 96,
        interestTags: ['indie_shops', 'food_drink'],
        nostalgiaDiscoveryFit: 72,
        desc: 'Riverside courtyard of independent craft workshops, leatherworkers, printmakers and courtyard cafés with no high-street chains.',
        whoYoullMeet: 'Local printmakers, bespoke jewellery designers, neighbourhood office regulars and calm coffee drinkers escaping Queen’s Walk.',
        bestWindow: '11:00–16:00 · Indie Studios Open & Quiet River Courtyard',
        insiderTip: 'Step just 120 metres east of Southbank Centre’s main promenade — look for the painted trompe-l’oeil walls and independent wood-fired kitchen.',
        skipThisIf: 'You visit after 18:30 expecting artisan shops to stay open late.',
        sensoryScores: { acousticCalm: 81, localCharacter: 96, designEdge: 85 },
        soundAndAtmosphere: {
          headline: 'Quiet courtyard murmur just 2 minutes off bustling Queen’s Walk',
          conversationEase: 'Easy, relaxed courtyard conversation at outdoor café tables.',
          acousticNote: 'Congestion drops sharply the moment you duck behind the riverfront trees.'
        },
        designAndSetting: {
          headline: 'Painted brick workshops, cobbled courtyard & handmade maker studios',
          character: 'Protected under an independent zero-chain charter with studio windows you can peek straight into.',
          lightingMood: 'Open daylight courtyard turning warm and strung with festoon bulbs at dusk.'
        },
        timeOfDayShift: {
          morning: '10:30–12:00 · Shutters open, quiet espresso in the sun and makers setting up workbenches.',
          midday: '12:30–15:30 · Lively lunch chatter among independent craft buyers and South Bank creatives.',
          evening: '17:30–21:00 · Studios close; courtyard restaurants and pizza ovens turn warm and intimate.'
        },
        hostVibe: {
          welcomeStyle: 'Owner-makers and independent studio hosts behind every counter',
          warmthVerdict: 'Genuine neighbourhood craft pride — zero tourist pressure',
          localTip: 'Ask the printmakers about limited-edition South Bank architectural screenprints.'
        },
        faqs: [
          {
            q: "Is Gabriel's Wharf free to enter and away from chains?",
            a: "Yes — Gabriel's Wharf is completely free to wander and operates under a strict zero-chain charter featuring independent designers, leatherworkers and courtyard cafés."
          },
          {
            q: "When are the independent studios at Gabriel's Wharf open?",
            a: "Most craft studios are open Tuesday through Sunday roughly 11:00–17:30, while the courtyard cafés and restaurants remain open into the evening."
          }
        ],
        image: '/media/southbank/gabriels-wharf.jpg'
      },
      {
        id: 'bfi-mediatheque',
        name: 'BFI Southbank Mediatheque',
        address: 'Belvedere Rd, South Bank, London',
        postcode: 'SE1 8XT',
        schemaType: 'TouristAttraction',
        walkTime: '3 min from Waterloo Bridge',
        badge: 'Free Archival Cinema',
        moodTags: ['curiosity', 'nostalgia', 'unwind'],
        iconicFit: 76,
        localCharacterFit: 93,
        interestTags: ['art_culture'],
        nostalgiaDiscoveryFit: 90,
        desc: 'Free private viewing booths with 10,000+ archived British films inside BFI Southbank — calm cultural shelter on rainy afternoons.',
        whoYoullMeet: 'British film buffs, quiet solo travellers ducking out of rain and locals waiting for evening repertory screenings.',
        bestWindow: '12:00–17:30 · Quiet Tue–Sun Cultural Sanctuary',
        insiderTip: 'Walk straight through BFI’s foyer past the cinema screens — no ticket or booking is needed for a private 2-person Mediatheque booth.',
        skipThisIf: 'You visit on a Monday when the Mediatheque booths are closed.',
        sensoryScores: { acousticCalm: 94, localCharacter: 93, designEdge: 84 },
        soundAndAtmosphere: {
          headline: 'Sound-dampened private film booths in a hush-quiet archive room',
          conversationEase: 'Whisper-quiet library calm with studio headphones on every screen.',
          acousticNote: 'One of the most serene indoor spots anywhere in central London during rainy afternoons.'
        },
        designAndSetting: {
          headline: 'Tucked-away Brutalist concrete screening lounge with glowing booths',
          character: 'Retro-modern viewing pods stocked with restored London street footage, rare TV plays and British cinema classics.',
          lightingMood: 'Soft, low-lit cinema-lounge warmth shielded completely from outdoor glare.'
        },
        timeOfDayShift: {
          morning: '11:00–13:00 · Almost zero wait for booths — ideal slow morning immersion.',
          midday: '13:30–17:00 · Cosy shelter when Queen’s Walk peaks with afternoon rain or crowds.',
          evening: '18:00–20:00 · Transition easily into BFI’s riverside foyer or an evening Billy Wilder retrospective screening.'
        },
        hostVibe: {
          welcomeStyle: 'Passionate BFI archivist desk & film-loving front-of-house team',
          warmthVerdict: 'Welcoming, deeply knowledgeable & completely free to use',
          localTip: 'Search the curated "London on Film" collections inside the booth terminal to watch 1950s–1970s footage of Soho and South Bank.'
        },
        faqs: [
          {
            q: 'Do you need a ticket or membership for the BFI Mediatheque?',
            a: 'No — all private viewing booths at BFI Southbank Mediatheque are 100% free and walk-in (Tuesday to Sunday).'
          },
          {
            q: 'What day is the BFI Mediatheque closed?',
            a: 'The Mediatheque archive booths are closed on Mondays; Tuesday through Sunday afternoons offer the quietest walk-in access.'
          }
        ],
        image: '/media/southbank/bfi-southbank.jpg'
      },
      {
        id: 'leake-street',
        name: 'Leake Street Graffiti Tunnel',
        address: 'Leake St, South Bank, London',
        postcode: 'SE1 7NN',
        schemaType: 'TouristAttraction',
        walkTime: '6 min inland from the river',
        badge: 'Street Art Vaults',
        moodTags: ['play', 'expressive', 'awe', 'curiosity'],
        iconicFit: 75,
        localCharacterFit: 95,
        interestTags: ['art_culture'],
        nostalgiaDiscoveryFit: 55,
        desc: 'Constantly evolving 300-metre street-art tunnel beneath Waterloo arches surrounded by independent bars and coffee spots.',
        whoYoullMeet: 'Spray-paint muralists wearing respirators, curious travellers detouring from Waterloo and evening crowd heading into vault bars.',
        bestWindow: '15:00–20:30 · Live Muralists & Neon Arch Bars',
        insiderTip: 'Look up inside the brick railway vaults — some of the finest murals cover the curved ceiling arches where paint lasts longer.',
        skipThisIf: 'You dislike urban grit, strong aerosol spray-paint smells or dimly lit underpasses.',
        sensoryScores: { acousticCalm: 48, localCharacter: 95, designEdge: 91 },
        soundAndAtmosphere: {
          headline: 'Echoing concrete arches, rattling cans & subterranean bar hum',
          conversationEase: 'Rattling train rumbles overhead and active spray artists create unmistakable urban texture.',
          acousticNote: 'High raw street energy by late afternoon; dramatic and echoey at dawn.'
        },
        designAndSetting: {
          headline: '300-metre living graffiti canvas inside Victorian Waterloo railway arches',
          character: 'Legal graffiti wall first launched by Banksy’s Cans Festival in 2008 — repainted almost daily.',
          lightingMood: 'Moody tunnel fluorescents mixed with bright neon spray layers and warm arch-bar glow.'
        },
        timeOfDayShift: {
          morning: '08:30–11:00 · Quiet atmospheric photo walk with fresh overnight murals and almost no pedestrians.',
          midday: '12:30–16:30 · Street artists arrive with ladders and fresh aerosol crates.',
          evening: '17:30–22:30 · Independent arch bars, board-game cafés and comedy rooms spill lively glow onto the cobbles.'
        },
        hostVibe: {
          welcomeStyle: 'Open public street gallery beside indie vault bartenders',
          warmthVerdict: 'Creative, raw & welcoming if you respect artists working at the wall',
          localTip: 'Pair a quick tunnel walk with independent coffee on nearby Lower Marsh just 2 minutes away.'
        },
        faqs: [
          {
            q: 'Is Leake Street Graffiti Tunnel free and always open?',
            a: 'Yes — Leake Street Tunnel is a free, open 24/7 public pedestrian passage beneath Waterloo Station.'
          },
          {
            q: 'When is the best time to see artists painting live at Leake Street?',
            a: 'Mid-to-late afternoon (15:00–19:00) almost always features live spray-paint muralists working on fresh sections of the tunnel.'
          }
        ],
        image: '/media/southbank/leake-street.jpg'
      },
      {
        id: 'waterloo-bookmarket',
        name: 'Southbank Centre Book Market',
        address: 'Queen’s Walk under Waterloo Bridge, London',
        postcode: 'SE1 8XX',
        schemaType: 'LocalBusiness',
        walkTime: '1 min under Waterloo Bridge',
        badge: 'Daily Open-Air',
        moodTags: ['nostalgia', 'curiosity', 'unwind'],
        iconicFit: 78,
        localCharacterFit: 93,
        interestTags: ['indie_shops', 'art_culture'],
        nostalgiaDiscoveryFit: 95,
        desc: 'Sheltered outdoor stalls selling second-hand classics, vintage prints and antique London maps right beside the Thames.',
        whoYoullMeet: 'Book collectors, rainy-day browser regulars, theatre-goers filling 30 minutes before curtain and vintage map hunters.',
        bestWindow: '10:30–13:30 · Fresh Table Stock Before Riverfront Crush',
        insiderTip: 'Check the wooden print crates at the river end of the trestle tables for original 19th-century London engraving maps under £25.',
        skipThisIf: 'You expect glossy new hardcovers — this is strictly second-hand treasures, classics and prints.',
        sensoryScores: { acousticCalm: 74, localCharacter: 93, designEdge: 78 },
        soundAndAtmosphere: {
          headline: 'Sheltered concrete acoustics, rustling pages & distant river wash',
          conversationEase: 'Calm open-air browsing; rain patters cleanly on the river beside dry trestle tables.',
          acousticNote: 'Buskers occasionally play nearby under the bridge span, adding gentle South Bank soundtrack.'
        },
        designAndSetting: {
          headline: 'Trestle tables of weathered spines beneath Brutalist concrete span',
          character: 'One of London’s last daily outdoor riverside book markets, completely sheltered from rain by Waterloo Bridge.',
          lightingMood: 'Soft bounced river daylight by morning and warm bridge uplighting after 16:30.'
        },
        timeOfDayShift: {
          morning: '10:00–12:30 · Peaceful unhurried browsing as booksellers uncover the crates.',
          midday: '13:00–16:30 · Steady literary crowd picking up paperbacks and prints.',
          evening: '17:00–19:00 · Atmospheric late browsing beside Winter Light installations along Queen’s Walk.'
        },
        hostVibe: {
          welcomeStyle: 'Old-school London booksellers who leave you happily undisturbed',
          warmthVerdict: 'Zero pushiness — ask if you are hunting a specific Penguin classic or London map',
          localTip: 'Keep both cash and contactless ready; most traders accept cards now, though a £10 note speeds up print finds.'
        },
        faqs: [
          {
            q: 'Is Southbank Centre Book Market open when it rains?',
            a: 'Yes — the stalls sit directly beneath the wide concrete span of Waterloo Bridge, making it one of London’s best rain-sheltered outdoor markets.'
          },
          {
            q: 'What days is the Southbank Book Market open?',
            a: 'Independent traders typically set up daily from late morning until around 19:00, weather permitting.'
          }
        ],
        image: '/media/southbank/waterloo-books.jpg'
      },
      {
        id: 'lower-marsh-se1',
        name: 'Lower Marsh Market & Indie Coffee Corridor',
        address: 'Lower Marsh, Waterloo, London',
        postcode: 'SE1 7RJ',
        schemaType: 'LocalBusiness',
        walkTime: '5 min inland from riverfront',
        badge: 'Zero-Chain Street',
        moodTags: ['connect', 'curiosity', 'play'],
        iconicFit: 58,
        localCharacterFit: 97,
        interestTags: ['food_drink', 'indie_shops'],
        nostalgiaDiscoveryFit: 78,
        desc: 'Waterloo’s historic independent lunch, vintage-shop and speciality espresso street hiding 5 minutes behind the South Bank tourist strip.',
        whoYoullMeet: 'Old Vic theatre staff, local journalists, independent roastery regulars and Londoners bypassing Waterloo Station chains.',
        bestWindow: '08:30–14:00 · Morning Flat Whites & Weekday Street Food Stalls',
        insiderTip: 'Step just past Greensmiths and Scooter Caffè — the small roasteries and independent record/vintage shops keep real SE1 village character.',
        skipThisIf: 'You visit late on a Sunday afternoon when market stalls and most independent cafés have closed.',
        sensoryScores: { acousticCalm: 78, localCharacter: 97, designEdge: 82 },
        soundAndAtmosphere: {
          headline: 'Local street chatter, espresso grinders & zero riverfront megaphone clutter',
          conversationEase: 'Relaxed neighbourhood street cadence — genuinely local rather than tourist-packed.',
          acousticNote: 'Calmest from 08:30–10:30 before weekday lunchtime market stalls spark to life.'
        },
        designAndSetting: {
          headline: 'Victorian brick shopfronts, scooter-part café interiors & independent street banners',
          character: 'Named a high-street conservation pocket linking independent cafés, bookshops and The Old Vic.',
          lightingMood: 'Crisp morning light along sheltered brick terraces shifting to cosy café-window glow after 16:00.'
        },
        timeOfDayShift: {
          morning: '08:30–10:30 · Single-origin flat whites and warm sourdough pastries among Waterloo locals.',
          midday: '11:30–14:30 · Weekday market stalls sizzling with street food, zero tourist-strip markups.',
          evening: '17:30–22:00 · Pre-theatre cocktails and classic espresso-bar aperitifs steps from Leake Street.'
        },
        hostVibe: {
          welcomeStyle: 'Independent shopkeepers, baristas & neighbourhood stalwarts',
          warmthVerdict: 'Authentic South London street warmth — zero chain script',
          localTip: 'Duck into Scooter Caffè for an espresso or vintage-inspired evening drink surrounded by Vespa memorabilia.'
        },
        faqs: [
          {
            q: 'When is Lower Marsh Market open for street food?',
            a: 'The Lower Marsh street food market runs Monday to Friday at lunchtime (roughly 11:30–14:30), while independent cafés and Scooter Caffè open daily.'
          },
          {
            q: 'How far is Lower Marsh from the South Bank riverfront?',
            a: 'It sits just a 5-minute walk (400m) inland behind Waterloo Station and steps from Leake Street Arches.'
          }
        ],
        image: '/media/venues/lower-marsh-waterloo.jpg?v=1'
      },
      {
        id: 'tate-modern-winter-light',
        name: 'Tate Modern Turbine Hall & Queen’s Walk Dusk',
        address: 'Bankside, South Bank, London',
        postcode: 'SE1 9TG',
        schemaType: 'ArtGallery',
        walkTime: '2–4 min from Bankside & Sea Containers',
        badge: 'Iconic Art & Winter Light',
        moodTags: ['awe', 'expressive', 'curiosity'],
        iconicFit: 98,
        localCharacterFit: 76,
        interestTags: ['art_culture', 'parks_water'],
        nostalgiaDiscoveryFit: 45,
        desc: 'Colossal former power-station Turbine Hall paired with Southbank Centre’s free outdoor Winter Light trail and unobstructed St Paul’s river views.',
        whoYoullMeet: 'Global art lovers, late-Friday gallery wanderers, riverside joggers at dawn and couples crossing Millennium Bridge at dusk.',
        bestWindow: '10:00–11:00 (Turbine Hall Calm) or 17:00–19:30 (Winter Light & Dusk)',
        insiderTip: 'Even without exhibition tickets, the colossal Turbine Hall, Switch House viewing ramp and riverfront Winter Light trail are completely free.',
        skipThisIf: 'You dislike Saturday afternoon museum crowds — go right at 10am or during Friday/Saturday late openings.',
        sensoryScores: { acousticCalm: 60, localCharacter: 92, designEdge: 97 },
        soundAndAtmosphere: {
          headline: 'Cathedral-scale Turbine Hall echo & gentle Thames tidal murmur outside',
          conversationEase: 'Spacious indoor volume downstairs; breezy riverfront acoustics along the benches outside.',
          acousticNote: 'Weekday mornings feel remarkably contemplative inside the Switch House.'
        },
        designAndSetting: {
          headline: 'Giles Gilbert Scott industrial brick & raw concrete meeting illuminated Millennium Bridge',
          character: 'Architectural heavyweight framing direct sightlines across the Thames into St Paul’s Cathedral dome.',
          lightingMood: 'Dramatic industrial skylights by day; glowing riverside Winter Light sculptures after 16:00.'
        },
        timeOfDayShift: {
          morning: '08:30–10:30 · Empty riverfront benches facing St Paul’s mist before gallery doors swing open.',
          midday: '12:00–16:00 · Peak exhibition energy inside Turbine Hall and Southbank Centre.',
          evening: '17:00–20:30 · Illuminated Thames bridges, Winter Light outdoor artworks and golden-hour strolls.'
        },
        hostVibe: {
          welcomeStyle: 'Free public cultural landmark with friendly gallery guides',
          warmthVerdict: 'Open, inspiring & genuinely democratic — anyone can wander straight in',
          localTip: 'Stand halfway across Millennium Bridge at 16:45 in winter to watch St Paul’s dome light up behind the Thames fog.'
        },
        faqs: [
          {
            q: 'Is entry to Tate Modern Turbine Hall free?',
            a: 'Yes — entry to the permanent collection and the massive Turbine Hall is completely free daily; only special ticketed exhibitions charge admission.'
          },
          {
            q: 'When can you see Southbank Centre Winter Light in December 2026?',
            a: 'The free outdoor Winter Light artworks along Queen’s Walk illuminate from dusk nightly through 10 January 2027.'
          }
        ],
        image: '/media/southbank/tate-modern.jpg'
      },
      {
        id: 'the-cut-roupell-street-se1',
        name: 'The Cut & Roupell Street Indie Eats',
        address: 'The Cut & Roupell St, Waterloo, London',
        postcode: 'SE1 8LP',
        schemaType: 'FoodEstablishment',
        walkTime: '4 min inland from Queen’s Walk',
        badge: 'Zero-Chain Dining',
        moodTags: ['connect', 'curiosity', 'nostalgia', 'unwind'],
        iconicFit: 56,
        localCharacterFit: 97,
        nonTouristy: true,
        interestTags: ['food_drink', 'indie_shops'],
        nostalgiaDiscoveryFit: 93,
        desc: 'Independent gastropubs, tapas counters and artisanal bakeries along The Cut tucked right beside preserved 1820s brick artisan cottages on Roupell Street.',
        whoYoullMeet: 'Old Vic & Young Vic theatre regulars, local architects, long-time SE1 residents and chefs grabbing lunch tables away from river crowds.',
        bestWindow: '12:00–14:30 (Indie Lunch) or 18:00–21:30 (Tavern & Wine Calm)',
        insiderTip: 'Turn north off The Cut down Roupell Street for two tranquil Georgian terraced blocks, pausing at independent gastropub The Anchor & Hope or historic corner pubs along the way.',
        skipThisIf: 'You want fast riverfront souvenir kiosks or predictable hotel-strip chains.',
        sensoryScores: { acousticCalm: 80, localCharacter: 97, designEdge: 82 },
        soundAndAtmosphere: {
          headline: 'Village-quiet Georgian brick cottages one block behind an animated theatre dining strip',
          conversationEase: 'Relaxed neighbourhood table chatter along The Cut; whisper-calm residential footsteps down Roupell Street.',
          acousticNote: 'Dramatically quieter than Queen’s Walk promenade and Waterloo Station concourse at every hour.'
        },
        designAndSetting: {
          headline: '1820s Grade II brick weavers’ cottages meeting honest timber gastropubs & indie storefronts',
          character: 'Authentic working Waterloo neighbourhood preserving two centuries of South London street grain.',
          lightingMood: 'Soft afternoon brick glow down Roupell Street shifting to warm lamp-lit pub panes along The Cut at dusk.'
        },
        timeOfDayShift: {
          morning: '08:30–11:00 · Morning bakeries opening along The Cut beside empty cobbled-vibe Georgian lanes.',
          midday: '12:00–15:00 · Neighbourhood bistros and local lunch tables filling cleanly without tourist queues.',
          evening: '17:30–22:30 · Pre- and post-theatre wine bars, independent pub kitchens and calm late strolls.'
        },
        hostVibe: {
          welcomeStyle: 'Independent front-of-house owners, neighbourhood chefs & proper pub landlords',
          warmthVerdict: 'Grounded, characterful & 100% free of chain scripts',
          localTip: 'Arrive around 17:30 or weekday lunchtimes for walk-in counter seats before pre-theatre tables fill.'
        },
        faqs: [
          {
            q: 'Where can you eat like a local near South Bank without tourist crowds?',
            a: 'Walk 4 minutes inland from Queen’s Walk to The Cut (SE1 8LP) for independent bistros and gastropubs like The Anchor & Hope, then wander parallel Georgian Roupell Street.'
          },
          {
            q: 'How far is Roupell Street from Waterloo and South Bank?',
            a: 'Roupell Street connects directly off Cornwall Road and The Cut — roughly 4 minutes (340 metres) inland from Gabriel’s Wharf and 3 minutes from Waterloo Station.'
          }
        ],
        image: '/media/southbank/the-cut-roupell.jpg?v=2'
      }
    ],

    whoYoullMeetTribes: [
      {
        window: '08:30 – 10:30 · Misty River Dawn',
        title: 'Thames Scullers, Museum Early Birds & Lower Marsh Baristas',
        acousticFeel: 'Calm & Spacious · 84/100',
        crowd: 'Rowers gliding past Blackfriars, dog walkers along Queen’s Walk benches and studio creatives grabbing flat whites on Lower Marsh before gallery queues form.',
        localMove: 'Grab an 08:45 coffee on Lower Marsh or walk the empty promenade opposite St Paul’s before Tate doors open at 10:00.'
      },
      {
        window: '12:00 – 16:30 · Makers & Exhibition Buzz',
        title: 'Printmakers, Film Archivists & Gallery Hoppers',
        acousticFeel: 'Energetic Promenade · 62/100',
        crowd: 'Independent makers open at Gabriel’s Wharf, browsers rifling antique maps under Waterloo Bridge and quiet film lovers slipping into BFI Mediatheque.',
        localMove: 'Step 120 metres inland from Queen’s Walk crowds into Gabriel’s Wharf or BFI’s free private film booths.'
      },
      {
        window: '17:00 – 22:30 · Golden Hour & Neon Arches',
        title: 'Rooftop Cocktail Crowds, Theatre-Goers & Street Artists',
        acousticFeel: 'Warm & Buzzing · 56/100',
        crowd: 'Sunset drinkers watching St Paul’s glow from 12th Knot and Seabird, repertory cinema audiences at BFI and muralists spraying under Leake Street vaults.',
        localMove: 'Walk Winter Light along the river at 17:30, then retreat 3 minutes inland to Great Suffolk Street for quiet sleep.'
      }
    ],

    localVibeQuiz: [
      {
        id: 'sb-q1',
        question: 'How far inland from Queen’s Walk crowds do you walk to reach Gabriel’s Wharf’s zero-chain makers courtyard?',
        options: [
          'About 2 minutes (120 metres)',
          '20 minutes past London Bridge',
          'Across the river via Blackfriars'
        ],
        correctIndex: 0,
        insiderReveal: 'Just 2 minutes (120 metres)! Ducking behind the river trees at 56 Upper Ground lands you in an independent zero-chain courtyard of printmakers and cafes.'
      },
      {
        id: 'sb-q2',
        question: 'Where on South Bank can you walk in and watch 10,000+ archived British films in a private booth for £0?',
        options: [
          'Curzon Sea Containers',
          'BFI Southbank Mediatheque',
          'National Theatre Foyer'
        ],
        correctIndex: 1,
        insiderReveal: 'BFI Southbank Mediatheque! Tuesday through Sunday, you can walk straight into sound-dampened private viewing booths completely free.'
      },
      {
        id: 'sb-q3',
        question: 'Which South Bank street 5 minutes behind Waterloo Station is packed with independent cafés instead of station chains?',
        options: [
          'Lower Marsh',
          'York Road',
          'The Cut Roundabout'
        ],
        correctIndex: 0,
        insiderReveal: 'Lower Marsh (SE1 7RJ) — home to Scooter Caffè, weekday street-food stalls and independent espresso counters minutes from Leake Street.'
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
