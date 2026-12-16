// Verified South Bank Atmospheric 3D & Field-Checked Scout Pin Registry (Travelvrse)
// Strictly NO hotel bedrooms in 3D splats — social spaces, lobbies, spas & public streets only.
// Pure ESM (zero browser globals): shared across React pages, StepInside3DModal, buildDestinationJsonLd.js, and scripts/prerender.mjs.

const R2_MODELS_BASE = 'https://pub-f19beae111f64b1cbb56703962ddb18e.r2.dev/models';

export const SOUTH_BANK_EXPLORE_SCENES = {
  'sea-containers-lobby': {
    id: 'sea-containers-lobby',
    expId: '2',
    partnerId: 'sea-containers',
    name: 'Nautical Lobby',
    tabLabel: 'Nautical Lobby',
    venueName: 'Sea Containers London',
    editionLabel: 'Vibe Walk · Stylized 3D',
    scoutHandle: '@AlexCulture',
    previewImage: '/media/southbank/teleport/sea-containers_experience_2_preview.jpg',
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
        category: 'Floor & Noise',
        shortLabel: 'Floors 7–10 Rule',
        title: 'Floors 7–10 Noise Rule',
        summary:
          "Request a River View room on floors 7–10 — high above Queen's Walk foot traffic and safely below 12th Knot rooftop bass on floor 12.",
        emoji: '🛏️',
        cameraPos: [-1.5, 1.4, -3.0],
        spotType: 'authentic',
        color: '#00e5ff',
        focalPosition: '22% 45%'
      },
      {
        id: 'riverside-door',
        backpackId: 'pin:sea-containers-lobby:riverside-door',
        category: 'Entrance Shortcut',
        shortLabel: 'Riverside Door',
        title: 'Riverside Door Shortcut',
        summary:
          "Exit via the riverfront doors (not Upper Ground) — you're 90 seconds west to Gabriel's Wharf and 4 mins east to Tate Modern without crossing a single road.",
        emoji: '🚪',
        cameraPos: [0.4, 1.3, -2.4],
        spotType: 'content',
        color: '#f59e0b',
        focalPosition: '50% 48%'
      },
      {
        id: 'lobby-rhythm',
        backpackId: 'pin:sea-containers-lobby:lobby-rhythm',
        category: 'Timing & Rhythm',
        shortLabel: 'Pre-09:30 Calm',
        title: 'Pre-09:30 Lobby Calm',
        summary:
          'The Tom Dixon copper-hull atrium is calm for morning espresso before 09:30, then shifts to lively pre-theatre buzz 17:30–20:00 (skip the lobby if you want townhouse quiet).',
        emoji: '☕',
        cameraPos: [-0.8, 1.35, -3.6],
        spotType: 'insider',
        color: '#a855f7',
        focalPosition: '65% 40%'
      }
    ]
  },
  'sea-containers-agua-spa': {
    id: 'sea-containers-agua-spa',
    expId: '4',
    partnerId: 'sea-containers',
    name: 'Agua Spa Sanctuary',
    tabLabel: 'Agua Spa',
    venueName: 'Sea Containers London',
    editionLabel: 'Vibe Walk · Stylized 3D',
    scoutHandle: '@AlexCulture',
    previewImage: '/media/southbank/teleport/sea-containers_experience_4_preview.jpg',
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
        category: 'Quiet Window',
        shortLabel: 'Weekday Mornings',
        title: 'Calmest Sanctuary Window',
        summary:
          'Subterranean below the lobby buzz — weekday mornings (09:30–11:30) are the quietest slot for steam rooms and relaxation pods.',
        emoji: '🫧',
        cameraPos: [-1.0, 0.4, -2.6],
        spotType: 'authentic',
        color: '#00e5ff',
        focalPosition: '22% 45%'
      },
      {
        id: 'booking-lead',
        backpackId: 'pin:sea-containers-agua-spa:booking-lead',
        category: 'Arrival Tip',
        shortLabel: 'Book Ahead',
        title: 'Weekend Treatment Lead Time',
        summary:
          'Reserve Friday and Saturday treatments 7–10 days ahead; hotel guests get the most unhurried pace mid-week.',
        emoji: '🗓️',
        cameraPos: [0.7, 0.3, -2.8],
        spotType: 'content',
        color: '#f59e0b',
        focalPosition: '50% 48%'
      },
      {
        id: 'spa-tradeoff',
        backpackId: 'pin:sea-containers-agua-spa:spa-tradeoff',
        category: 'Honest Trade-Off',
        shortLabel: 'Sanctuary Scale',
        title: 'Treatment Sanctuary, Not Pool Club',
        summary:
          'Compact subterranean treatment sanctuary rather than a sprawling thermal bathhouse — treat it as a 90-minute reset alongside a riverside walk.',
        emoji: '🌿',
        cameraPos: [-0.2, 0.35, -3.2],
        spotType: 'insider',
        color: '#10b981',
        focalPosition: '65% 40%'
      }
    ]
  },
  'tate-modern': {
    id: 'tate-modern',
    expId: '3',
    partnerId: 'sea-containers',
    name: 'Tate Modern · Turbine Hall',
    tabLabel: 'Tate Modern',
    venueName: 'Tate Modern, Bankside',
    editionLabel: 'Vibe Walk · Stylized 3D',
    scoutHandle: '@AlexCulture',
    previewImage: '/media/southbank/tate-modern.jpg',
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
        category: 'Timing & Light',
        shortLabel: '10:00 Calm & Dusk',
        title: 'Scale Without Tour Crowds',
        summary:
          'Visit 10:00–11:00 on weekdays for echoing Turbine Hall scale without tour groups, or Friday/Saturday late openings when dusk hits Millennium Bridge.',
        emoji: '🌅',
        cameraPos: [-1.8, 1.5, -3.5],
        spotType: 'authentic',
        color: '#00e5ff',
        focalPosition: '22% 45%'
      },
      {
        id: 'sumner-entrance',
        backpackId: 'pin:tate-modern:sumner-entrance',
        category: 'Entrance Shortcut',
        shortLabel: 'Sumner St Entry',
        title: 'Blavatnik South Entrance Shortcut',
        summary:
          'Skip the busy riverfront ramp on weekends — enter via the Blavatnik south entrance on Sumner Street and walk straight down into the Turbine Hall.',
        emoji: '🚪',
        cameraPos: [0.3, 1.3, -2.2],
        spotType: 'content',
        color: '#f59e0b',
        focalPosition: '50% 48%'
      },
      {
        id: 'tate-coffee',
        backpackId: 'pin:tate-modern:tate-coffee',
        category: 'Zero-Chain Pairing',
        shortLabel: '4-Min Coffee',
        title: "Skip the Café Queue → Gabriel's Wharf",
        summary:
          "Skip the main gallery café queues — 4 minutes west along the river gets you independent coffee and makers at Gabriel's Wharf.",
        emoji: '☕',
        cameraPos: [-0.9, 1.4, -4.0],
        spotType: 'insider',
        color: '#a855f7',
        focalPosition: '65% 40%'
      }
    ]
  },
  'leake-street': {
    id: 'leake-street',
    expId: '5',
    partnerId: 'sea-containers',
    name: 'Leake Street Arches',
    tabLabel: 'Leake Street',
    venueName: 'Leake Street Graffiti Tunnel',
    editionLabel: 'Vibe Walk · Stylized 3D',
    scoutHandle: '@AlexCulture',
    previewImage: '/media/southbank/leake-street.jpg',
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
        category: 'Best Window',
        shortLabel: 'Live Artists AM',
        title: 'Catch Live Mural Artists Painting',
        summary:
          'Street artists regularly repaint fresh walls weekday mornings (09:30–11:30) — sharpest colours, empty arches, and clean photo sightlines.',
        emoji: '🎨',
        cameraPos: [-2.0, 0.3, -3.6],
        spotType: 'authentic',
        color: '#00e5ff',
        focalPosition: '22% 45%'
      },
      {
        id: 'lower-marsh-entry',
        backpackId: 'pin:leake-street:lower-marsh-entry',
        category: 'Entrance Shortcut',
        shortLabel: 'Lower Marsh End',
        title: 'Enter via Addington St / Lower Marsh',
        summary:
          'Enter from the Addington Street / Lower Marsh end under Waterloo rather than doubling back from the London Eye — it feeds straight into independent Lower Marsh cafés.',
        emoji: '🗺️',
        cameraPos: [-1.1, 0.2, -2.6],
        spotType: 'content',
        color: '#f59e0b',
        focalPosition: '50% 48%'
      },
      {
        id: 'tunnel-tradeoff',
        backpackId: 'pin:leake-street:tunnel-tradeoff',
        category: 'Honest Trade-Off',
        shortLabel: 'Raw Day → Bars PM',
        title: 'Raw Aerosol Day → Arch Bars Night',
        summary:
          'Raw concrete tunnel with fresh spray-paint scent by day; shifts into lively arch bars and board-game hangouts after 18:00 (skip if you want clean-air calm).',
        emoji: '⚡',
        cameraPos: [-1.5, 0.25, -4.5],
        spotType: 'insider',
        color: '#ec4899',
        focalPosition: '65% 40%'
      }
    ]
  }
};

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
  ]
};

export function getExploreScenesForContext(context = 'hub') {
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
  if (hoodSlug !== 'south-bank' || stayId !== 'sea-containers') return null;
  const scenes = getExploreScenesForContext('stay');
  return {
    context: 'stay',
    heading: 'Step Inside Sea Containers Social Spaces',
    subheading: 'Public Nautical Lobby & subterranean Agua Spa · Observed on-foot with verified room & timing notes.',
    scenes,
    primaryScene: scenes[0],
    tacticalFaqs: TACTICAL_STAY_FAQS['south-bank:sea-containers'] || []
  };
}

export function getScout3DForPlace(hoodSlug, gemId) {
  if (hoodSlug !== 'south-bank') return null;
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
  return null;
}

export function getScout3DForHub(hoodSlug) {
  if (hoodSlug !== 'south-bank') return null;
  const scenes = getExploreScenesForContext('hub');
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
