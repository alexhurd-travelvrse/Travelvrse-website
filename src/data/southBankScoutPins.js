// Verified South Bank & Richmond Stylized 3D Vibe Walk & Field-Checked Scout Pin Registry (Travelvrse)
// Strictly NO hotel bedrooms in 3D splats — social spaces, pubs, greens, lanes, museums & public towpaths only.
// Pure ESM (zero browser globals): shared across React pages, StepInside3DModal, buildDestinationJsonLd.js, and scripts/prerender.mjs.
// Uniform Model C Containers on EVERY scene: REAL VIBE (#f59e0b) · HONEST CATCH (#00e5ff) · LOCAL GEM (#a855f7 + linkedPlaceHref).

const R2_MODELS_BASE = 'https://pub-f19beae111f64b1cbb56703962ddb18e.r2.dev/models';

export const SOUTH_BANK_EXPLORE_SCENES = {
  'sea-containers-lobby': {
    id: 'sea-containers-lobby',
    hoodSlug: 'south-bank',
    isOnProperty: true,
    expId: '2',
    partnerId: 'sea-containers',
    name: 'Nautical Lobby',
    tabLabel: 'Nautical Lobby',
    venueName: 'Sea Containers London',
    editionLabel: 'Vibe Walk · Stylized 3D',
    scoutHandle: '@AlexCulture',
    previewImage: '/media/southbank/teleport/sea-containers_experience_2_preview.jpg?v=2',
    splatUrl: `${R2_MODELS_BASE}/Nautical-themed%20Hotel%20Lobby%20(1).spz`,
    splatFileName: 'Nautical-themed Hotel Lobby (1).spz',
    startPos: [0.06795689339861175, 2.012772195915133, 0.5421232196207666],
    startRotDeg: [-23.050579875292495, -34.63489273739003, -13.595398803541496],
    targetPage: '/destinations/london/south-bank/stays/sea-containers',
    ctaLabel: 'Check Dates & Member Rate',
    pins: [
      {
        id: 'floor-noise',
        backpackId: 'pin:sea-containers-lobby:floor-noise',
        category: 'REAL VIBE',
        shortLabel: 'Copper Hull Vibe',
        title: 'Tom Dixon Copper Hull & Morning Atrium',
        summary:
          'Monolithic curved copper ship hull glowing under warm amber pendants — calmest for morning espresso before 09:30 before pre-theatre buzz builds 17:30–20:00.',
        emoji: '✨',
        cameraPos: [-1.5, 1.4, -3.0],
        spotType: 'real_vibe',
        spotLabel: 'REAL VIBE',
        spotEmoji: '✨',
        color: '#f59e0b',
        badge: 'REAL VIBE',
        spotName: 'Tom Dixon Giant Copper Hull',
        subtitle: 'Morning Calm → Pre-Theatre Buzz',
        bestForTitle: 'REAL VIBE',
        bestForReason:
          'Monolithic curved copper ship hull glowing under warm amber pendants — calmest for morning espresso before 09:30 before pre-theatre buzz builds 17:30–20:00.',
        focalPosition: '22% 45%'
      },
      {
        id: 'lobby-rhythm',
        backpackId: 'pin:sea-containers-lobby:lobby-rhythm',
        category: 'HONEST CATCH',
        shortLabel: 'Floors 7–10 Rule',
        title: 'Floors 7–10 Noise Rule',
        summary:
          "Request a River View room on floors 7–10 — high above Queen's Walk foot traffic and safely below 12th Knot rooftop bass on floor 12 (skip if you want quiet townhouse hush).",
        emoji: '⚖️',
        cameraPos: [-0.8, 1.35, -3.6],
        spotType: 'honest_catch',
        spotLabel: 'HONEST CATCH',
        spotEmoji: '⚖️',
        color: '#00e5ff',
        badge: 'HONEST CATCH',
        spotName: 'Floors 7–10 Acoustic Sweet Spot',
        subtitle: 'Above River Footfall · Below Floor 12 Rooftop',
        bestForTitle: 'HONEST CATCH',
        bestForReason:
          "Request a River View room on floors 7–10 — high above Queen's Walk foot traffic and safely below 12th Knot rooftop bass on floor 12 (skip if you want quiet townhouse hush).",
        focalPosition: '65% 40%'
      },
      {
        id: 'riverside-door',
        backpackId: 'pin:sea-containers-lobby:riverside-door',
        category: 'LOCAL GEM',
        shortLabel: 'Riverside Door',
        title: 'Riverside Door Shortcut',
        summary:
          "Exit via the riverfront doors (not Upper Ground) — you're 90 seconds west to independent craft makers at Gabriel's Wharf and 4 mins east to Tate Modern without crossing a single road.",
        emoji: '☕',
        cameraPos: [0.4, 1.3, -2.4],
        spotType: 'local_gem',
        spotLabel: 'LOCAL GEM',
        spotEmoji: '☕',
        color: '#a855f7',
        badge: 'LOCAL GEM',
        spotName: "90s Shortcut to Gabriel's Wharf",
        subtitle: 'Riverfront Doors · Zero Road Crossings',
        bestForTitle: 'LOCAL GEM',
        bestForReason:
          "Exit via the riverfront doors (not Upper Ground) — you're 90 seconds west to independent craft makers at Gabriel's Wharf and 4 mins east to Tate Modern without crossing a single road.",
        linkedPlaceHref: '/destinations/london/south-bank/places/gabriels-wharf',
        linkedPlaceLabel: "Open Gabriel's Wharf Guide",
        focalPosition: '50% 48%'
      }
    ]
  },

  'sea-containers-agua-spa': {
    id: 'sea-containers-agua-spa',
    hoodSlug: 'south-bank',
    isOnProperty: true,
    expId: '4',
    partnerId: 'sea-containers',
    name: 'Agua Spa Sanctuary',
    tabLabel: 'Agua Spa',
    venueName: 'Sea Containers London',
    editionLabel: 'Vibe Walk · Stylized 3D',
    scoutHandle: '@AlexCulture',
    previewImage: '/media/southbank/teleport/sea-containers_experience_4_preview.jpg?v=2',
    splatUrl: `${R2_MODELS_BASE}/world.spz`,
    splatFileName: 'world.spz',
    startPos: [0.5267512682534629, 0.2910365332255327, -0.5019750648851548],
    startRotDeg: [-31.742346432194264, 0, 0],
    targetPage: '/destinations/london/south-bank/stays/sea-containers',
    ctaLabel: 'Check Dates & Member Rate',
    pins: [
      {
        id: 'calm-window',
        backpackId: 'pin:sea-containers-agua-spa:calm-window',
        category: 'REAL VIBE',
        shortLabel: 'Subterranean Calm',
        title: 'Calmest Sanctuary Window',
        summary:
          'Subterranean beneath the lobby buzz with curvilinear white stone and raindrop glass — weekday mornings (09:30–11:30) are the quietest slot for steam rooms and relaxation pods.',
        emoji: '✨',
        cameraPos: [-1.4, 0.4, -3.0],
        spotType: 'real_vibe',
        spotLabel: 'REAL VIBE',
        spotEmoji: '✨',
        color: '#f59e0b',
        badge: 'REAL VIBE',
        spotName: 'Subterranean Thermal Sanctuary',
        subtitle: 'White Curvilinear Stone · Quiet 09:30–11:30',
        bestForTitle: 'REAL VIBE',
        bestForReason:
          'Subterranean beneath the lobby buzz with curvilinear white stone and raindrop glass — weekday mornings (09:30–11:30) are the quietest slot for steam rooms and relaxation pods.',
        focalPosition: '22% 45%'
      },
      {
        id: 'spa-tradeoff',
        backpackId: 'pin:sea-containers-agua-spa:spa-tradeoff',
        category: 'HONEST CATCH',
        shortLabel: 'No Swim Pool',
        title: 'Treatment Sanctuary, Not Pool Club',
        summary:
          'Compact subterranean treatment sanctuary without a lap pool; reserve Friday and Saturday treatments 7–10 days ahead to avoid peak weekend waiting lists.',
        emoji: '⚖️',
        cameraPos: [-0.7, 0.35, -3.8],
        spotType: 'honest_catch',
        spotLabel: 'HONEST CATCH',
        spotEmoji: '⚖️',
        color: '#00e5ff',
        badge: 'HONEST CATCH',
        spotName: 'Book 7–10 Days Ahead',
        subtitle: 'Treatment & Relaxation Suite Only',
        bestForTitle: 'HONEST CATCH',
        bestForReason:
          'Compact subterranean treatment sanctuary without a lap pool; reserve Friday and Saturday treatments 7–10 days ahead to avoid peak weekend waiting lists.',
        focalPosition: '65% 40%'
      },
      {
        id: 'booking-lead',
        backpackId: 'pin:sea-containers-agua-spa:booking-lead',
        category: 'LOCAL GEM',
        shortLabel: 'Book Stalls 4 Min',
        title: 'Post-Spa Walk to Waterloo Book Market',
        summary:
          'Step straight out along Queen’s Walk under Waterloo Bridge (4 mins west) to browse second-hand prints, vinyl and quiet riverside reading benches away from hotel dining prices.',
        emoji: '☕',
        cameraPos: [0.4, 0.3, -2.0],
        spotType: 'local_gem',
        spotLabel: 'LOCAL GEM',
        spotEmoji: '☕',
        color: '#a855f7',
        badge: 'LOCAL GEM',
        spotName: 'Waterloo Bridge Open-Air Book Stalls',
        subtitle: '4 Min West Along Traffic-Free River Walk',
        bestForTitle: 'LOCAL GEM',
        bestForReason:
          'Step straight out along Queen’s Walk under Waterloo Bridge (4 mins west) to browse second-hand prints, vinyl and quiet riverside reading benches away from hotel dining prices.',
        linkedPlaceHref: '/destinations/london/south-bank/places/waterloo-bookmarket',
        linkedPlaceLabel: 'Open Book Market Guide',
        focalPosition: '50% 48%'
      }
    ]
  },

  'tate-modern': {
    id: 'tate-modern',
    hoodSlug: 'south-bank',
    expId: '3',
    partnerId: 'sea-containers',
    name: 'Tate Modern · Turbine Hall',
    tabLabel: 'Tate Modern',
    venueName: 'Tate Modern, Bankside',
    editionLabel: 'Vibe Walk · Stylized 3D',
    scoutHandle: '@AlexCulture',
    previewImage: '/media/southbank/teleport/sea-containers_experience_3_preview.jpg?v=2',
    splatUrl: `${R2_MODELS_BASE}/Tate%20Modern%20Vintage%20Car%20Exhibit.spz`,
    splatFileName: 'Tate Modern Vintage Car Exhibit.spz',
    startPos: [0, 2, 1.8653263936926898],
    startRotDeg: [0, 0, 0],
    targetPage: '/destinations/london/south-bank/places/tate-modern-winter-light',
    ctaLabel: 'Back to Tate Modern Guide',
    pins: [
      {
        id: 'tate-timing',
        backpackId: 'pin:tate-modern:tate-timing',
        category: 'REAL VIBE',
        shortLabel: '10:00 Calm & Dusk',
        title: 'Scale Without Tour Crowds',
        summary:
          'Monumental 1947 brick cathedral of industry converted into free modern art — arrive 10:00–11:00 weekdays for echoing Turbine Hall scale, or Fri/Sat lates as dusk lights Millennium Bridge.',
        emoji: '✨',
        cameraPos: [-1.8, 1.5, -3.5],
        spotType: 'real_vibe',
        spotLabel: 'REAL VIBE',
        spotEmoji: '✨',
        color: '#f59e0b',
        badge: 'REAL VIBE',
        spotName: 'Turbine Hall Monumental Brick',
        subtitle: 'Free Entry · Quiet 10:00–11:00 & Late Fri/Sat',
        bestForTitle: 'REAL VIBE',
        bestForReason:
          'Monumental 1947 brick cathedral of industry converted into free modern art — arrive 10:00–11:00 weekdays for echoing Turbine Hall scale, or Fri/Sat lates as dusk lights Millennium Bridge.',
        focalPosition: '22% 45%'
      },
      {
        id: 'sumner-entrance',
        backpackId: 'pin:tate-modern:sumner-entrance',
        category: 'HONEST CATCH',
        shortLabel: 'Sumner St Bypass',
        title: 'Blavatnik South Entrance Shortcut',
        summary:
          'Main riverfront ramp bottlenecks every weekend afternoon — skip the queue by entering via the Blavatnik south doors on Sumner Street straight into the Turbine Hall and Level 10 view.',
        emoji: '⚖️',
        cameraPos: [0.3, 1.3, -2.2],
        spotType: 'honest_catch',
        spotLabel: 'HONEST CATCH',
        spotEmoji: '⚖️',
        color: '#00e5ff',
        badge: 'HONEST CATCH',
        spotName: 'Sumner Street Crowd Bypass',
        subtitle: 'Skip Riverfront Queue + Rear Lift to L10',
        bestForTitle: 'HONEST CATCH',
        bestForReason:
          'Main riverfront ramp bottlenecks every weekend afternoon — skip the queue by entering via the Blavatnik south doors on Sumner Street straight into the Turbine Hall and Level 10 view.',
        focalPosition: '50% 48%'
      },
      {
        id: 'tate-coffee',
        backpackId: 'pin:tate-modern:tate-coffee',
        category: 'LOCAL GEM',
        shortLabel: '4-Min Coffee',
        title: "Skip the Café Queue → Gabriel's Wharf",
        summary:
          "Skip the main gallery café queues — walk 4 minutes west along traffic-free Queen's Walk for independent espresso, ceramics studios and river tables at Gabriel's Wharf.",
        emoji: '☕',
        cameraPos: [-0.9, 1.4, -4.0],
        spotType: 'local_gem',
        spotLabel: 'LOCAL GEM',
        spotEmoji: '☕',
        color: '#a855f7',
        badge: 'LOCAL GEM',
        spotName: "Independent Makers at Gabriel's Wharf",
        subtitle: '4 Min West · Zero Gallery Café Mark-Ups',
        bestForTitle: 'LOCAL GEM',
        bestForReason:
          "Skip the main gallery café queues — walk 4 minutes west along traffic-free Queen's Walk for independent espresso, ceramics studios and river tables at Gabriel's Wharf.",
        linkedPlaceHref: '/destinations/london/south-bank/places/gabriels-wharf',
        linkedPlaceLabel: "Open Gabriel's Wharf Guide",
        focalPosition: '65% 40%'
      }
    ]
  },

  'leake-street': {
    id: 'leake-street',
    hoodSlug: 'south-bank',
    expId: '5',
    partnerId: 'sea-containers',
    name: 'Leake Street Arches',
    tabLabel: 'Leake Street',
    venueName: 'Leake Street Graffiti Tunnel',
    editionLabel: 'Vibe Walk · Stylized 3D',
    scoutHandle: '@AlexCulture',
    previewImage: '/media/southbank/teleport/sea-containers_experience_5_preview.jpg?v=2',
    splatUrl: `${R2_MODELS_BASE}/Vibrant%20Graffiti%20Art%20Tunnel.spz`,
    splatFileName: 'Vibrant Graffiti Art Tunnel.spz',
    startPos: [-1.4638682363689384, 0.08833015107235881, -0.9850328778961164],
    startRotDeg: [0, 0, 0],
    targetPage: '/destinations/london/south-bank/places/leake-street',
    ctaLabel: 'Back to Leake Street Guide',
    pins: [
      {
        id: 'live-artists',
        backpackId: 'pin:leake-street:live-artists',
        category: 'REAL VIBE',
        shortLabel: 'Live Artists AM',
        title: 'Catch Live Mural Artists Painting',
        summary:
          'A 300-metre legal Victorian railway tunnel where muralists prime and paint daily (Banksy Cans Festival 2008 heritage) — weekday mornings 09:30–11:30 bring active artists and clean sightlines.',
        emoji: '✨',
        cameraPos: [-1.7, 0.3, -3.0],
        spotType: 'real_vibe',
        spotLabel: 'REAL VIBE',
        spotEmoji: '✨',
        color: '#f59e0b',
        badge: 'REAL VIBE',
        spotName: 'Waterloo Legal Graffiti Vaults',
        subtitle: 'Live Muralists · Sharpest 09:30–11:30 Light',
        bestForTitle: 'REAL VIBE',
        bestForReason:
          'A 300-metre legal Victorian railway tunnel where muralists prime and paint daily (Banksy Cans Festival 2008 heritage) — weekday mornings 09:30–11:30 bring active artists and clean sightlines.',
        focalPosition: '22% 45%'
      },
      {
        id: 'tunnel-tradeoff',
        backpackId: 'pin:leake-street:tunnel-tradeoff',
        category: 'HONEST CATCH',
        shortLabel: 'Aerosol & Bars PM',
        title: 'Raw Aerosol Day → Arch Bars Night',
        summary:
          'Expect damp stone echo and fresh spray-paint scent while artists work; after 18:00 the arches pivot to noisy late-night bars and board-game hangouts (skip if you want clean-air calm).',
        emoji: '⚖️',
        cameraPos: [-0.8, 0.25, -3.6],
        spotType: 'honest_catch',
        spotLabel: 'HONEST CATCH',
        spotEmoji: '⚖️',
        color: '#00e5ff',
        badge: 'HONEST CATCH',
        spotName: 'Spray Scent & Evening Arch Hum',
        subtitle: 'Industrial Sub-Road Tunnel Microclimate',
        bestForTitle: 'HONEST CATCH',
        bestForReason:
          'Expect damp stone echo and fresh spray-paint scent while artists work; after 18:00 the arches pivot to noisy late-night bars and board-game hangouts (skip if you want clean-air calm).',
        focalPosition: '65% 40%'
      },
      {
        id: 'lower-marsh-entry',
        backpackId: 'pin:leake-street:lower-marsh-entry',
        category: 'LOCAL GEM',
        shortLabel: 'Lower Marsh Cut',
        title: 'Exit via Addington St into Lower Marsh',
        summary:
          'Skip doubling back toward London Eye crowds — exit the Addington Street end under Waterloo straight into Lower Marsh for independent cafés, street-food stalls and bookshop coffee.',
        emoji: '☕',
        cameraPos: [0.4, 0.2, -2.2],
        spotType: 'local_gem',
        spotLabel: 'LOCAL GEM',
        spotEmoji: '☕',
        color: '#a855f7',
        badge: 'LOCAL GEM',
        spotName: 'Lower Marsh Independent Street',
        subtitle: '2 Min South · Zero Tourist Chains',
        bestForTitle: 'LOCAL GEM',
        bestForReason:
          'Skip doubling back toward London Eye crowds — exit the Addington Street end under Waterloo straight into Lower Marsh for independent cafés, street-food stalls and bookshop coffee.',
        linkedPlaceHref: '/destinations/london/south-bank/places/lower-marsh-se1',
        linkedPlaceLabel: 'Open Lower Marsh Guide',
        focalPosition: '50% 48%'
      }
    ]
  }
};

export const RICHMOND_EXPLORE_SCENES = {
  'richmond-coach-and-horses': {
    id: 'richmond-coach-and-horses',
    hoodSlug: 'richmond',
    expId: 'r1',
    partnerId: 'the-orange-tree',
    name: 'Coach & Horses · North Green',
    tabLabel: 'Coach & Horses',
    venueName: 'The Coach & Horses, 29 The Green',
    editionLabel: 'Vibe Walk · Stylized 3D',
    scoutHandle: '@AlexCulture',
    previewImage: '/media/london/richmond/b1-right.jpg?v=3',
    splatUrl: `${R2_MODELS_BASE}/Classic%20London%20Pub%20Interior.spz`,
    splatFileName: 'Classic London Pub Interior.spz',
    startPos: [-0.40263339096216166, 2, -0.7212130595707541],
    startRotDeg: [0, 0, 0],
    targetPage: '/destinations/london/richmond/places/coach-and-horses-tw9',
    ctaLabel: 'Back to Coach & Horses Guide',
    pins: [
      {
        id: 'north-green-snug',
        backpackId: 'pin:richmond-coach-and-horses:north-green-snug',
        category: 'REAL VIBE',
        shortLabel: 'Unhurried Local',
        title: 'North Green Timber Tables & Cask Ales',
        summary:
          'Sitting 60 metres across the grass from the tourist selfie pinch-point, it keeps warm timber tables, crisp local cellar ales and genuine TW9 regulars.',
        emoji: '✨',
        cameraPos: [-1.2, 1.8, -3.5],
        spotType: 'real_vibe',
        spotLabel: 'REAL VIBE',
        spotEmoji: '✨',
        color: '#f59e0b',
        badge: 'REAL VIBE',
        spotName: 'Original Victorian Taproom Warmth',
        subtitle: '60m Across North Green · Genuine Local Pace',
        bestForTitle: 'REAL VIBE',
        bestForReason:
          'Sitting 60 metres across the grass from the tourist selfie pinch-point, it keeps warm timber tables, crisp local cellar ales and genuine TW9 regulars.',
        focalPosition: '28% 45%'
      },
      {
        id: 'rugby-match-rush',
        backpackId: 'pin:richmond-coach-and-horses:rugby-match-rush',
        category: 'HONEST CATCH',
        shortLabel: 'Rugby Days Full',
        title: '15:00–18:00 Best Before Match Crowds',
        summary:
          'Compact heritage corner pub that fills shoulder-to-shoulder on Twickenham rugby afternoons and Sunday roast lunchtimes — arrive 15:00–18:00 mid-week for quiet fireside seats.',
        emoji: '⚖️',
        cameraPos: [-0.4, 2.0, -5.2],
        spotType: 'honest_catch',
        spotLabel: 'HONEST CATCH',
        spotEmoji: '⚖️',
        color: '#00e5ff',
        badge: 'HONEST CATCH',
        spotName: 'Compact Floorplan · Peak 18:30+',
        subtitle: 'Quiet 15:00–18:00 · Lively Twickenham Fixture Days',
        bestForTitle: 'HONEST CATCH',
        bestForReason:
          'Compact heritage corner pub that fills shoulder-to-shoulder on Twickenham rugby afternoons and Sunday roast lunchtimes — arrive 15:00–18:00 mid-week for quiet fireside seats.',
        focalPosition: '50% 46%'
      },
      {
        id: 'brewers-shortcut',
        backpackId: 'pin:richmond-coach-and-horses:brewers-shortcut',
        category: 'LOCAL GEM',
        shortLabel: 'Brewers Lane',
        title: '90s Flagstone Alley into Brewers Lane',
        summary:
          'Cut south across the east edge of the Green straight into Brewers Lane — a traffic-free Yorkstone passage with independent chocolatiers and artisan espresso.',
        emoji: '☕',
        cameraPos: [0.6, 1.9, -4.0],
        spotType: 'local_gem',
        spotLabel: 'LOCAL GEM',
        spotEmoji: '☕',
        color: '#a855f7',
        badge: 'LOCAL GEM',
        spotName: 'Brewers Lane Traffic-Free Passage',
        subtitle: '90 Sec South · Independent Shops & Coffee',
        bestForTitle: 'LOCAL GEM',
        bestForReason:
          'Cut south across the east edge of the Green straight into Brewers Lane — a traffic-free Yorkstone passage with independent chocolatiers and artisan espresso.',
        linkedPlaceHref: '/destinations/london/richmond/places/brewers-lane-richmond-tw9',
        linkedPlaceLabel: 'Open Brewers Lane Guide',
        focalPosition: '68% 42%'
      }
    ]
  },

  'richmond-paved-court': {
    id: 'richmond-paved-court',
    hoodSlug: 'richmond',
    expId: 'r2',
    partnerId: 'the-orange-tree',
    name: 'Paved Court · Georgian Alley',
    tabLabel: 'Paved Court',
    venueName: 'Paved Court Independent Passage',
    editionLabel: 'Vibe Walk · Stylized 3D',
    scoutHandle: '@AlexCulture',
    previewImage: '/media/london/richmond/b3-left.jpg',
    splatUrl: `${R2_MODELS_BASE}/Ted%20Lasso's%20Richmond%20Terrace.spz`,
    splatFileName: "Ted Lasso's Richmond Terrace.spz",
    startPos: [-0.8188738532440849, 2, 0.49548720472257674],
    startRotDeg: [0, 0, 0],
    targetPage: '/destinations/london/richmond/places/paved-court-tw9',
    ctaLabel: 'Back to Paved Court Guide',
    pins: [
      {
        id: 'georgian-indies',
        backpackId: 'pin:richmond-paved-court:georgian-indies',
        category: 'REAL VIBE',
        shortLabel: 'Zero-Chain Alley',
        title: '3.5m Georgian Corridor of Indie Shops',
        summary:
          'Traffic-free 18th-century passageway linking George Street to Richmond Green, packed with independent bookshops, vintage watchmakers, florists and small cafés.',
        emoji: '✨',
        cameraPos: [-1.1, 1.5, -1.5],
        spotType: 'real_vibe',
        spotLabel: 'REAL VIBE',
        spotEmoji: '✨',
        color: '#f59e0b',
        badge: 'REAL VIBE',
        spotName: 'Historic Paved Court Shopfronts',
        subtitle: 'Independent Bookshops, Watches & Florists',
        bestForTitle: 'REAL VIBE',
        bestForReason:
          'Traffic-free 18th-century passageway linking George Street to Richmond Green, packed with independent bookshops, vintage watchmakers, florists and small cafés.',
        focalPosition: '24% 46%'
      },
      {
        id: 'screen-selfie-bottleneck',
        backpackId: 'pin:richmond-paved-court:screen-selfie-bottleneck',
        category: 'HONEST CATCH',
        shortLabel: 'Arrive Pre-10:45',
        title: 'Midday Tripod Crowds → Go 09:15–10:45',
        summary:
          'Fills fast with photo groups between 12:00 and 15:30 right outside the famous doorway — browse between 09:15 and 10:45 as shutters lift for unhurried flagstones.',
        emoji: '⚖️',
        cameraPos: [0, 1.4, -2.0],
        spotType: 'honest_catch',
        spotLabel: 'HONEST CATCH',
        spotEmoji: '⚖️',
        color: '#00e5ff',
        badge: 'HONEST CATCH',
        spotName: 'Morning Shutter Window (09:15–10:45)',
        subtitle: 'Skip 12:00–15:30 Selfie Pinch-Point',
        bestForTitle: 'HONEST CATCH',
        bestForReason:
          'Fills fast with photo groups between 12:00 and 15:30 right outside the famous doorway — browse between 09:15 and 10:45 as shutters lift for unhurried flagstones.',
        focalPosition: '50% 48%'
      },
      {
        id: 'parallel-brewers-lane',
        backpackId: 'pin:richmond-paved-court:parallel-brewers-lane',
        category: 'LOCAL GEM',
        shortLabel: 'Sibling Alley',
        title: 'Quieter Sibling Cut-Through: Brewers Lane',
        summary:
          'One minute north runs parallel Brewers Lane — identical Yorkstone paving, hanging cottage lanterns and chocolatiers with almost zero tour-group footfall.',
        emoji: '☕',
        cameraPos: [0.7, 1.5, -1.3],
        spotType: 'local_gem',
        spotLabel: 'LOCAL GEM',
        spotEmoji: '☕',
        color: '#a855f7',
        badge: 'LOCAL GEM',
        spotName: 'Parallel Brewers Lane Alternative',
        subtitle: '1 Min North · Zero Tripod Crowds',
        bestForTitle: 'LOCAL GEM',
        bestForReason:
          'One minute north runs parallel Brewers Lane — identical Yorkstone paving, hanging cottage lanterns and chocolatiers with almost zero tour-group footfall.',
        linkedPlaceHref: '/destinations/london/richmond/places/brewers-lane-richmond-tw9',
        linkedPlaceLabel: 'Open Brewers Lane Guide',
        focalPosition: '70% 42%'
      }
    ]
  },

  'richmond-brewers-lane': {
    id: 'richmond-brewers-lane',
    hoodSlug: 'richmond',
    expId: 'r3',
    partnerId: 'the-orange-tree',
    name: 'Brewers Lane · Indie Passage',
    tabLabel: 'Brewers Lane',
    venueName: 'Brewers Lane, TW9',
    editionLabel: 'Vibe Walk · Stylized 3D',
    scoutHandle: '@AlexCulture',
    previewImage: '/media/london/richmond/brewers-lane-tw9.jpg',
    splatUrl: `${R2_MODELS_BASE}/Richmond%20London%20Street%20Scene.spz`,
    splatFileName: 'Richmond London Street Scene.spz',
    startPos: [0, 2, 0.11453789580892154],
    startRotDeg: [0, 0, 0],
    targetPage: '/destinations/london/richmond/places/brewers-lane-richmond-tw9',
    ctaLabel: 'Back to Brewers Lane Guide',
    pins: [
      {
        id: 'lantern-alley-reveal',
        backpackId: 'pin:richmond-brewers-lane:lantern-alley-reveal',
        category: 'REAL VIBE',
        shortLabel: 'Alley to Green',
        title: 'Heritage Flagstones Opening onto The Green',
        summary:
          'Bow-fronted cottage shopfronts, overhead string lanterns and artisan chocolatiers screening out George Street delivery traffic as you walk out onto Richmond Green.',
        emoji: '✨',
        cameraPos: [-1.0, 1.6, -4.5],
        spotType: 'real_vibe',
        spotLabel: 'REAL VIBE',
        spotEmoji: '✨',
        color: '#f59e0b',
        badge: 'REAL VIBE',
        spotName: 'Whitewashed Georgian Alleyway',
        subtitle: 'Chocolatiers · String Lights · Open Green Reveal',
        bestForTitle: 'REAL VIBE',
        bestForReason:
          'Bow-fronted cottage shopfronts, overhead string lanterns and artisan chocolatiers screening out George Street delivery traffic as you walk out onto Richmond Green.',
        focalPosition: '26% 45%'
      },
      {
        id: 'tight-cottage-width',
        backpackId: 'pin:richmond-brewers-lane:tight-cottage-width',
        category: 'HONEST CATCH',
        shortLabel: 'Narrow Cut',
        title: 'Compact Footway (Best 09:30–11:15)',
        summary:
          'Narrow historic pinch-way without pavement cafés — use it for morning pastry pickups (09:30–11:15) and skip rolling heavy station suitcases down the flagstone steps.',
        emoji: '⚖️',
        cameraPos: [1.0, 1.6, -4.5],
        spotType: 'honest_catch',
        spotLabel: 'HONEST CATCH',
        spotEmoji: '⚖️',
        color: '#00e5ff',
        badge: 'HONEST CATCH',
        spotName: 'Narrow Heritage Flagstones',
        subtitle: 'Morning Browse Only · Tight With Luggage',
        bestForTitle: 'HONEST CATCH',
        bestForReason:
          'Narrow historic pinch-way without pavement cafés — use it for morning pastry pickups (09:30–11:15) and skip rolling heavy station suitcases down the flagstone steps.',
        focalPosition: '50% 48%'
      },
      {
        id: 'exit-coach-horses',
        backpackId: 'pin:richmond-brewers-lane:exit-coach-horses',
        category: 'LOCAL GEM',
        shortLabel: 'North Green Pub',
        title: 'Emerge North onto The Coach & Horses',
        summary:
          'Follow the flagstones out to the edge of The Green and bear left along the lime trees straight to The Coach & Horses for local cask ales away from central queues.',
        emoji: '☕',
        cameraPos: [0, 1.6, -3.0],
        spotType: 'local_gem',
        spotLabel: 'LOCAL GEM',
        spotEmoji: '☕',
        color: '#a855f7',
        badge: 'LOCAL GEM',
        spotName: 'The Coach & Horses Across the Grass',
        subtitle: '2 Min Stroll Across North Green',
        bestForTitle: 'LOCAL GEM',
        bestForReason:
          'Follow the flagstones out to the edge of The Green and bear left along the lime trees straight to The Coach & Horses for local cask ales away from central queues.',
        linkedPlaceHref: '/destinations/london/richmond/places/coach-and-horses-tw9',
        linkedPlaceLabel: 'Open Coach & Horses Guide',
        focalPosition: '66% 42%'
      }
    ]
  },

  'richmond-green': {
    id: 'richmond-green',
    hoodSlug: 'richmond',
    expId: 'r4',
    partnerId: 'the-petersham',
    name: 'Richmond Green · Georgian Rows',
    tabLabel: 'Richmond Green',
    venueName: 'Richmond Green & Maids of Honour Row',
    editionLabel: 'Vibe Walk · Stylized 3D',
    scoutHandle: '@AlexCulture',
    previewImage: '/assets/richmond_ted_lasso.jpg',
    splatUrl: `${R2_MODELS_BASE}/Richmond%20Green%20London%20Panoramic%20Park.spz`,
    splatFileName: 'Richmond Green London Panoramic Park.spz',
    startPos: [0, 2, 5],
    startRotDeg: [0, 0, 0],
    targetPage: '/destinations/london/richmond/places/richmond-green-tw9',
    ctaLabel: 'Back to Richmond Green Guide',
    pins: [
      {
        id: 'maids-of-honour-turf',
        backpackId: 'pin:richmond-green:maids-of-honour-turf',
        category: 'REAL VIBE',
        shortLabel: 'Maids of Honour',
        title: '12 Acres of Turf & 1724 Brick Terraces',
        summary:
          'Expansive village cricket turf bordered by Maids of Honour Row (1724) and Old Palace Yard — dusk light hits the red brickwork while buses stay hidden on George Street.',
        emoji: '✨',
        cameraPos: [0, 2.0, 2.5],
        spotType: 'real_vibe',
        spotLabel: 'REAL VIBE',
        spotEmoji: '✨',
        color: '#f59e0b',
        badge: 'REAL VIBE',
        spotName: 'Maids of Honour Row & Lawn',
        subtitle: 'Free 24/7 Open Lawn · Listed Georgian Brick',
        bestForTitle: 'REAL VIBE',
        bestForReason:
          'Expansive village cricket turf bordered by Maids of Honour Row (1724) and Old Palace Yard — dusk light hits the red brickwork while buses stay hidden on George Street.',
        focalPosition: '28% 45%'
      },
      {
        id: 'open-sky-exposure',
        backpackId: 'pin:richmond-green:open-sky-exposure',
        category: 'HONEST CATCH',
        shortLabel: 'No Rain Shelter',
        title: 'No Covered Seating on the Turf',
        summary:
          'Zero indoor cafés or rain cover directly on the open grass — pick up takeaway pastries on Brewers Lane beforehand, and expect damp lawn borders after rain.',
        emoji: '⚖️',
        cameraPos: [1.5, 1.7, -3.5],
        spotType: 'honest_catch',
        spotLabel: 'HONEST CATCH',
        spotEmoji: '⚖️',
        color: '#00e5ff',
        badge: 'HONEST CATCH',
        spotName: 'Exposed Conservation Turf',
        subtitle: 'Bring Takeaway Coffee · Zero On-Lawn Kiosks',
        bestForTitle: 'HONEST CATCH',
        bestForReason:
          'Zero indoor cafés or rain cover directly on the open grass — pick up takeaway pastries on Brewers Lane beforehand, and expect damp lawn borders after rain.',
        focalPosition: '54% 48%'
      },
      {
        id: 'old-palace-to-pub',
        backpackId: 'pin:richmond-green:old-palace-to-pub',
        category: 'LOCAL GEM',
        shortLabel: 'Coach & Horses',
        title: 'Step to North Corner Coach & Horses',
        summary:
          'Walk diagonally to 29 The Green for timber booths and local pours away from Paved Court queues — or slip down Old Palace Lane at the southwest corner to reach the Thames in 4 mins.',
        emoji: '☕',
        cameraPos: [-1.8, 1.8, -2.8],
        spotType: 'local_gem',
        spotLabel: 'LOCAL GEM',
        spotEmoji: '☕',
        color: '#a855f7',
        badge: 'LOCAL GEM',
        spotName: 'Coach & Horses / Old Palace Shortcut',
        subtitle: 'North Corner Pub · SW Path to Thames Towpath',
        bestForTitle: 'LOCAL GEM',
        bestForReason:
          'Walk diagonally to 29 The Green for timber booths and local pours away from Paved Court queues — or slip down Old Palace Lane at the southwest corner to reach the Thames in 4 mins.',
        linkedPlaceHref: '/destinations/london/richmond/places/coach-and-horses-tw9',
        linkedPlaceLabel: 'Open Coach & Horses Guide',
        focalPosition: '68% 40%'
      }
    ]
  },

  'richmond-thames-towpath': {
    id: 'richmond-thames-towpath',
    hoodSlug: 'richmond',
    expId: 'r5',
    partnerId: 'the-petersham',
    name: 'Thames Towpath · Petersham',
    tabLabel: 'Thames Towpath',
    venueName: 'Thames Path to Petersham Meadows',
    editionLabel: 'Vibe Walk · Stylized 3D',
    scoutHandle: '@AlexCulture',
    previewImage: '/media/london/richmond/b2-left.jpg?v=3',
    splatUrl: `${R2_MODELS_BASE}/Riverside%20Promenade%20on%20Sunny%20Day.spz`,
    splatFileName: 'Riverside Promenade on Sunny Day.spz',
    startPos: [0, 2, 2.375437572800739],
    startRotDeg: [0, 0, 0],
    targetPage: '/destinations/london/richmond/places/petersham-meadows-tw9',
    ctaLabel: 'Back to Petersham Meadows Guide',
    pins: [
      {
        id: 'meadow-towpath-calm',
        backpackId: 'pin:richmond-thames-towpath:meadow-towpath-calm',
        category: 'REAL VIBE',
        shortLabel: 'Towpath to Glasshouse',
        title: 'Flat Riverside Path into Grazing Meadows',
        summary:
          'Within 400 metres south of Richmond Bridge, pub music drops away to rowing sculls, weeping willows and the completely flat approach into Petersham Nurseries.',
        emoji: '✨',
        cameraPos: [-1.5, 1.5, -1.6],
        spotType: 'real_vibe',
        spotLabel: 'REAL VIBE',
        spotEmoji: '✨',
        color: '#f59e0b',
        badge: 'REAL VIBE',
        spotName: 'Petersham Meadows Reach',
        subtitle: '95/100 Acoustic Calm · Morning Light 08:30–11:00',
        bestForTitle: 'REAL VIBE',
        bestForReason:
          'Within 400 metres south of Richmond Bridge, pub music drops away to rowing sculls, weeping willows and the completely flat approach into Petersham Nurseries.',
        focalPosition: '26% 46%'
      },
      {
        id: 'bridge-crowd-vs-south',
        backpackId: 'pin:richmond-thames-towpath:bridge-crowd-vs-south',
        category: 'HONEST CATCH',
        shortLabel: 'Walk 400m South',
        title: 'Skip the Richmond Bridge Picnic Pinch-Point',
        summary:
          'The first 250m under Richmond Bridge packs weekend brunch queues onto narrow steps; keep walking south past Buccleuch Gardens for open towpath space (watch tidal high-water puddles in winter).',
        emoji: '⚖️',
        cameraPos: [0.3, 1.6, -1.2],
        spotType: 'honest_catch',
        spotLabel: 'HONEST CATCH',
        spotEmoji: '⚖️',
        color: '#00e5ff',
        badge: 'HONEST CATCH',
        spotName: 'Bypass Richmond Bridge Crowds',
        subtitle: 'Clear South of Buccleuch Gardens · Check Winter Tide',
        bestForTitle: 'HONEST CATCH',
        bestForReason:
          'The first 250m under Richmond Bridge packs weekend brunch queues onto narrow steps; keep walking south past Buccleuch Gardens for open towpath space (watch tidal high-water puddles in winter).',
        focalPosition: '52% 48%'
      },
      {
        id: 'terrace-gardens-hill',
        backpackId: 'pin:richmond-thames-towpath:terrace-gardens-hill',
        category: 'LOCAL GEM',
        shortLabel: 'Protected Dusk View',
        title: 'Climb Nightingale Lane to Terrace Gardens',
        summary:
          'Turn left off the towpath beside The Petersham up Nightingale Lane to reach England’s only Act of Parliament protected view at golden hour (15:30–17:00).',
        emoji: '☕',
        cameraPos: [-2.1, 1.4, -1.8],
        spotType: 'local_gem',
        spotLabel: 'LOCAL GEM',
        spotEmoji: '☕',
        color: '#a855f7',
        badge: 'LOCAL GEM',
        spotName: 'Terrace Gardens Protected Sunset Bench',
        subtitle: '5 Min Up Nightingale Lane · Zero Tower Blocks',
        bestForTitle: 'LOCAL GEM',
        bestForReason:
          'Turn left off the towpath beside The Petersham up Nightingale Lane to reach England’s only Act of Parliament protected view at golden hour (15:30–17:00).',
        linkedPlaceHref: '/destinations/london/richmond/places/terrace-gardens-richmond-hill',
        linkedPlaceLabel: 'Open Terrace Gardens Guide',
        focalPosition: '68% 42%'
      }
    ]
  }
};

export const ALL_EXPLORE_SCENES = {
  ...SOUTH_BANK_EXPLORE_SCENES,
  ...RICHMOND_EXPLORE_SCENES
};

export const SOUTH_BANK_WALK_ORDER = [
  'sea-containers-lobby',
  'sea-containers-agua-spa',
  'tate-modern',
  'leake-street'
];

export const RICHMOND_WALK_ORDER = [
  'richmond-coach-and-horses',
  'richmond-paved-court',
  'richmond-brewers-lane',
  'richmond-green',
  'richmond-thames-towpath'
];

export const EXPLORE_WALK_ORDERS = {
  'south-bank': SOUTH_BANK_WALK_ORDER,
  richmond: RICHMOND_WALK_ORDER
};

export function getNextExploreScene(currentSceneId, hoodSlug = 'south-bank') {
  const sceneObj = ALL_EXPLORE_SCENES[currentSceneId];
  const resolvedHood = sceneObj?.hoodSlug || hoodSlug || 'south-bank';
  const order = EXPLORE_WALK_ORDERS[resolvedHood] || SOUTH_BANK_WALK_ORDER;
  const idx = order.indexOf(currentSceneId);
  const nextId = idx >= 0 ? order[(idx + 1) % order.length] : order[0];
  return ALL_EXPLORE_SCENES[nextId] || ALL_EXPLORE_SCENES[order[0]];
}

export const TACTICAL_STAY_FAQS = {
  'south-bank:sea-containers': [
    {
      q: 'Which floor is quietest at Sea Containers London?',
      a: "Request a River View room on floors 7–10 — high enough to clear Queen's Walk riverside footfall below while staying safely beneath the 12th Knot rooftop bar bass on floor 12."
    },
    {
      q: "What is the quickest walking route from Sea Containers London to Tate Modern and Gabriel's Wharf?",
      a: "Exit through Sea Containers' riverfront doors rather than Upper Ground — Gabriel's Wharf is 90 seconds west and Tate Modern is a 4-minute flat walk east without crossing a single road."
    }
  ],
  'richmond:the-petersham': [
    {
      q: 'What is the quietest morning walk directly outside The Petersham Hotel?',
      a: 'Step down Nightingale Lane beside the hotel onto the flat Thames towpath at Petersham Meadows — within 400 metres south of Richmond Bridge you get mirror-calm river benches and cattle-grazed pastures.'
    }
  ],
  'richmond:harbour-hotel-richmond': [
    {
      q: 'How close is Harbour Hotel Richmond to Richmond Green and non-touristy lanes?',
      a: 'It is an 8-minute stroll downhill along Ormond Road or Nightingale Lane onto the Thames towpath and Richmond Green — far quieter than staying beside main-road bus stops on George Street.'
    }
  ],
  'richmond:the-orange-tree': [
    {
      q: 'Which quiet pedestrian lanes sit steps from The Orange Tree Boutique Rooms?',
      a: 'Walk two minutes west across George Street into Brewers Lane or Paved Court, emerging onto the northern edge of Richmond Green around The Coach & Horses.'
    }
  ]
};

export const TACTICAL_PLACE_FAQS = {
  'south-bank:tate-modern-winter-light': [
    {
      q: 'Which entrance to Tate Modern avoids weekend crowds?',
      a: 'Skip the busy riverfront ramp on weekends and enter via the Blavatnik south entrance on Sumner Street, which feeds directly into the Turbine Hall.'
    }
  ],
  'south-bank:leake-street': [
    {
      q: 'When can you actually see street artists painting at Leake Street Arches?',
      a: 'Weekday mornings between 09:30 and 11:30 are the best window — artists regularly prime and paint fresh murals with empty arches and clean sightlines before afternoon foot traffic builds.'
    }
  ],
  'richmond:coach-and-horses-tw9': [
    {
      q: 'When is The Coach & Horses quietest compared with the main tourist pub on Richmond Green?',
      a: 'Late afternoons between 15:00 and 18:00 mid-week are calmest, with timber tables 60 metres north across the grass from the Paved Court selfie queues.'
    }
  ],
  'richmond:brewers-lane-richmond-tw9': [
    {
      q: 'Is Brewers Lane quieter than Paved Court in Richmond?',
      a: 'Yes — Brewers Lane runs parallel one minute north of Paved Court with similar Yorkstone flags and independent shops, making it the cleanest cut-through from George Street to Richmond Green.'
    }
  ],
  'richmond:richmond-green-tw9': [
    {
      q: 'How do you walk cleanly from Richmond Green to the Thames Path without passing the busy bridge?',
      a: 'Exit from the south-west corner of Richmond Green beside Old Palace Yard and follow Old Palace Lane directly down to the river towpath in under four minutes.'
    }
  ],
  'richmond:petersham-meadows-tw9': [
    {
      q: 'When should you check tidal conditions along the Richmond-to-Petersham Thames towpath?',
      a: 'At spring high tides in winter months, brief shallow puddles can lap onto lower edges of the gravel path — walk the drier upper meadow track along Nightingale Lane if tides peak.'
    }
  ]
};

export function getExploreScenesForContext(context = 'hub', hoodSlug = 'south-bank') {
  if (hoodSlug === 'richmond') {
    if (context === 'stay') {
      return [
        RICHMOND_EXPLORE_SCENES['richmond-thames-towpath'],
        RICHMOND_EXPLORE_SCENES['richmond-coach-and-horses'],
        RICHMOND_EXPLORE_SCENES['richmond-green']
      ];
    }
    if (context === 'place') {
      return [
        RICHMOND_EXPLORE_SCENES['richmond-coach-and-horses'],
        RICHMOND_EXPLORE_SCENES['richmond-paved-court'],
        RICHMOND_EXPLORE_SCENES['richmond-brewers-lane'],
        RICHMOND_EXPLORE_SCENES['richmond-green'],
        RICHMOND_EXPLORE_SCENES['richmond-thames-towpath']
      ];
    }
    return [
      RICHMOND_EXPLORE_SCENES['richmond-coach-and-horses'],
      RICHMOND_EXPLORE_SCENES['richmond-paved-court'],
      RICHMOND_EXPLORE_SCENES['richmond-brewers-lane'],
      RICHMOND_EXPLORE_SCENES['richmond-green'],
      RICHMOND_EXPLORE_SCENES['richmond-thames-towpath']
    ];
  }

  if (context === 'stay') {
    return [
      SOUTH_BANK_EXPLORE_SCENES['sea-containers-lobby'],
      SOUTH_BANK_EXPLORE_SCENES['sea-containers-agua-spa']
    ];
  }
  if (context === 'place') {
    return [
      SOUTH_BANK_EXPLORE_SCENES['tate-modern'],
      SOUTH_BANK_EXPLORE_SCENES['leake-street'],
      SOUTH_BANK_EXPLORE_SCENES['sea-containers-lobby']
    ];
  }
  return [
    SOUTH_BANK_EXPLORE_SCENES['sea-containers-lobby'],
    SOUTH_BANK_EXPLORE_SCENES['tate-modern'],
    SOUTH_BANK_EXPLORE_SCENES['leake-street'],
    SOUTH_BANK_EXPLORE_SCENES['sea-containers-agua-spa']
  ];
}

export function getScout3DForStay(hoodSlug, stayId) {
  if (hoodSlug === 'south-bank' && stayId === 'sea-containers') {
    const scenes = getExploreScenesForContext('stay', 'south-bank');
    return {
      context: 'stay',
      heading: 'Step Inside Sea Containers Social Spaces',
      subheading: 'Public Nautical Lobby & subterranean Agua Spa · Observed on-foot with verified room & timing notes.',
      scenes,
      primaryScene: scenes[0],
      tacticalFaqs: TACTICAL_STAY_FAQS['south-bank:sea-containers'] || []
    };
  }

  if (hoodSlug === 'richmond') {
    if (stayId === 'the-petersham') {
      const scenes = [
        RICHMOND_EXPLORE_SCENES['richmond-thames-towpath'],
        RICHMOND_EXPLORE_SCENES['richmond-green']
      ];
      return {
        context: 'stay',
        heading: 'Step Inside The Petersham Thames Surroundings',
        subheading: 'Public Thames Path towpath & Richmond Green walks steps from Nightingale Lane — zero hotel bedrooms in 3D.',
        scenes,
        primaryScene: scenes[0],
        tacticalFaqs: TACTICAL_STAY_FAQS['richmond:the-petersham'] || []
      };
    }
    if (stayId === 'harbour-hotel-richmond') {
      const scenes = [
        RICHMOND_EXPLORE_SCENES['richmond-thames-towpath'],
        RICHMOND_EXPLORE_SCENES['richmond-coach-and-horses']
      ];
      return {
        context: 'stay',
        heading: 'Step Inside Richmond Hill & River Surroundings',
        subheading: 'Flat Thames towpath reach & classic North Green pub corner — stylized public-space previews.',
        scenes,
        primaryScene: scenes[0],
        tacticalFaqs: TACTICAL_STAY_FAQS['richmond:harbour-hotel-richmond'] || []
      };
    }
    if (stayId === 'the-orange-tree') {
      const scenes = [
        RICHMOND_EXPLORE_SCENES['richmond-coach-and-horses'],
        RICHMOND_EXPLORE_SCENES['richmond-brewers-lane'],
        RICHMOND_EXPLORE_SCENES['richmond-paved-court']
      ];
      return {
        context: 'stay',
        heading: 'Step Inside TW9 Lanes & North Green Pubs',
        subheading: 'Explore the traffic-free alleys and traditional North Green pub corners steps from Clarence Street.',
        scenes,
        primaryScene: scenes[0],
        tacticalFaqs: TACTICAL_STAY_FAQS['richmond:the-orange-tree'] || []
      };
    }
  }

  return null;
}

export function getScout3DForPlace(hoodSlug, gemId) {
  if (hoodSlug === 'south-bank') {
    if (gemId === 'tate-modern-winter-light') {
      const scene = SOUTH_BANK_EXPLORE_SCENES['tate-modern'];
      return {
        context: 'place',
        heading: 'Step Inside Tate Modern & Turbine Hall',
        subheading: 'Stylized 3D street & hall preview · Paired with crowd-bypass entrances and zero-chain coffee stops nearby.',
        scenes: [scene],
        primaryScene: scene,
        tacticalFaqs: TACTICAL_PLACE_FAQS['south-bank:tate-modern-winter-light'] || []
      };
    }
    if (gemId === 'leake-street') {
      const scene = SOUTH_BANK_EXPLORE_SCENES['leake-street'];
      return {
        context: 'place',
        heading: 'Step Inside Leake Street Arches',
        subheading: 'Stylized 3D tunnel preview · Timed for live mural painting and the best Lower Marsh cut-through.',
        scenes: [scene],
        primaryScene: scene,
        tacticalFaqs: TACTICAL_PLACE_FAQS['south-bank:leake-street'] || []
      };
    }
  }

  if (hoodSlug === 'richmond') {
    const richmondPlaceMap = {
      'coach-and-horses-tw9': {
        sceneKey: 'richmond-coach-and-horses',
        heading: 'Step Inside The Coach & Horses (29 The Green)',
        subheading: 'Stylized 3D pub taproom preview · Unhurried North Green alternative 60m from the selfie pinch-point.'
      },
      'paved-court-tw9': {
        sceneKey: 'richmond-paved-court',
        heading: 'Step Inside Paved Court Georgian Passage',
        subheading: 'Stylized 3D passage preview · Timed 09:15–10:45 before midday camera groups fill the flagstones.'
      },
      'brewers-lane-richmond-tw9': {
        sceneKey: 'richmond-brewers-lane',
        heading: 'Step Inside Brewers Lane Independent Passage',
        subheading: 'Stylized 3D alley preview · Quiet Yorkstone link from George Street straight onto Richmond Green.'
      },
      'richmond-green-tw9': {
        sceneKey: 'richmond-green',
        heading: 'Step Inside Richmond Green & Georgian Terraces',
        subheading: 'Stylized 3D green preview · Framed by Maids of Honour Row and Old Palace Yard.'
      },
      'petersham-meadows-tw9': {
        sceneKey: 'richmond-thames-towpath',
        heading: 'Step Inside Thames Towpath & Petersham Reach',
        subheading: 'Stylized 3D riverfront preview · Flat morning trail linking Richmond Bridge to Petersham Nurseries.'
      },
      'terrace-gardens-richmond-hill': {
        sceneKey: 'richmond-thames-towpath',
        heading: 'Step Inside Thames Reach Below Terrace Gardens',
        subheading: 'Stylized 3D riverside preview · Climb Nightingale Lane from the towpath for the protected sunset panorama.'
      }
    };
    const cfg = richmondPlaceMap[gemId];
    if (cfg) {
      const scene = RICHMOND_EXPLORE_SCENES[cfg.sceneKey];
      return {
        context: 'place',
        heading: cfg.heading,
        subheading: cfg.subheading,
        scenes: [scene],
        primaryScene: scene,
        tacticalFaqs: TACTICAL_PLACE_FAQS[`richmond:${gemId}`] || []
      };
    }
  }

  return null;
}

export function getScout3DForHub(hoodSlug) {
  if (hoodSlug === 'south-bank') {
    const scenes = getExploreScenesForContext('hub', 'south-bank');
    return {
      context: 'hub',
      heading: 'Step Inside South Bank 3D Social & Street Previews',
      subheading: 'Public hotel lobby, spa, Turbine Hall & street arches — every 3D Scout Tip also works right on this page.',
      scenes,
      primaryScene: scenes[0],
      tacticalFaqs: [
        ...(TACTICAL_STAY_FAQS['south-bank:sea-containers'] || []),
        ...(TACTICAL_PLACE_FAQS['south-bank:tate-modern-winter-light'] || []),
        ...(TACTICAL_PLACE_FAQS['south-bank:leake-street'] || [])
      ]
    };
  }

  if (hoodSlug === 'richmond') {
    const scenes = getExploreScenesForContext('hub', 'richmond');
    return {
      context: 'hub',
      heading: 'Step Inside Richmond 3D Pub, Lanes, Green & Towpath Previews',
      subheading: 'Classic North Green pub interior, Paved Court, Brewers Lane, Richmond Green & Thames Path — zero hotel bedrooms, every 3D tip works on this page too.',
      scenes,
      primaryScene: scenes[0],
      tacticalFaqs: [
        ...(TACTICAL_STAY_FAQS['richmond:the-petersham'] || []),
        ...(TACTICAL_PLACE_FAQS['richmond:coach-and-horses-tw9'] || []),
        ...(TACTICAL_PLACE_FAQS['richmond:brewers-lane-richmond-tw9'] || []),
        ...(TACTICAL_PLACE_FAQS['richmond:richmond-green-tw9'] || [])
      ]
    };
  }

  return null;
}
