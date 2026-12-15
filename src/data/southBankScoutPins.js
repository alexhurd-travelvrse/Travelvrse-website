// Verified South Bank Atmospheric 3D & Field-Checked Scout Pin Registry (Travelvrse)
// Strictly NO hotel bedrooms in 3D splats — social spaces, lobbies, spas & public streets only.
// Pure ESM (zero browser globals): shared across React pages, buildDestinationJsonLd.js, and scripts/prerender.mjs.

export const SOUTH_BANK_EXPLORE_SCENES = {
  'sea-containers-lobby': {
    id: 'sea-containers-lobby',
    expId: '2',
    partnerId: 'sea-containers',
    name: 'Nautical Lobby',
    tabLabel: 'Nautical Lobby',
    venueName: 'Sea Containers London',
    editionLabel: 'Atmospheric 3D Edition',
    scoutHandle: '@AlexCulture',
    previewImage: '/media/southbank/teleport/sea-containers_experience_2_preview.jpg',
    embedPath: '/play/sea-containers/experience/2?embed=1&mode=explore',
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
        emoji: '🛏️'
      },
      {
        id: 'riverside-door',
        backpackId: 'pin:sea-containers-lobby:riverside-door',
        category: 'Entrance Shortcut',
        shortLabel: 'Riverside Door',
        title: 'Riverside Door Shortcut',
        summary:
          "Exit via the riverfront doors (not Upper Ground) — you're 90 seconds west to Gabriel's Wharf and 4 mins east to Tate Modern without crossing a single road.",
        emoji: '🚪'
      },
      {
        id: 'lobby-rhythm',
        backpackId: 'pin:sea-containers-lobby:lobby-rhythm',
        category: 'Timing & Rhythm',
        shortLabel: 'Pre-09:30 Calm',
        title: 'Pre-09:30 Lobby Calm',
        summary:
          'The Tom Dixon copper-hull atrium is calm for morning espresso before 09:30, then shifts to lively pre-theatre buzz 17:30–20:00 (skip the lobby if you want townhouse quiet).',
        emoji: '☕'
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
    editionLabel: 'Atmospheric 3D Edition',
    scoutHandle: '@AlexCulture',
    previewImage: '/media/southbank/teleport/sea-containers_experience_4_preview.jpg',
    embedPath: '/play/sea-containers/experience/4?embed=1&mode=explore',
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
        emoji: '🫧'
      },
      {
        id: 'booking-lead',
        backpackId: 'pin:sea-containers-agua-spa:booking-lead',
        category: 'Arrival Tip',
        shortLabel: 'Book Ahead',
        title: 'Weekend Treatment Lead Time',
        summary:
          'Reserve Friday and Saturday treatments 7–10 days ahead; hotel guests get the most unhurried pace mid-week.',
        emoji: '🗓️'
      },
      {
        id: 'spa-tradeoff',
        backpackId: 'pin:sea-containers-agua-spa:spa-tradeoff',
        category: 'Honest Trade-Off',
        shortLabel: 'Sanctuary Scale',
        title: 'Treatment Sanctuary, Not Pool Club',
        summary:
          'Compact subterranean treatment sanctuary rather than a sprawling thermal bathhouse — treat it as a 90-minute reset alongside a riverside walk.',
        emoji: '🌿'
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
    editionLabel: 'Atmospheric 3D Edition',
    scoutHandle: '@AlexCulture',
    previewImage: '/media/southbank/teleport/sea-containers_experience_3_preview.jpg',
    embedPath: '/play/sea-containers/experience/3?embed=1&mode=explore',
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
        emoji: '🌅'
      },
      {
        id: 'sumner-entrance',
        backpackId: 'pin:tate-modern:sumner-entrance',
        category: 'Entrance Shortcut',
        shortLabel: 'Sumner St Entry',
        title: 'Blavatnik South Entrance Shortcut',
        summary:
          'Skip the busy riverfront ramp on weekends — enter via the Blavatnik south entrance on Sumner Street and walk straight down into the Turbine Hall.',
        emoji: '🚪'
      },
      {
        id: 'tate-coffee',
        backpackId: 'pin:tate-modern:tate-coffee',
        category: 'Zero-Chain Pairing',
        shortLabel: '4-Min Coffee',
        title: "Skip the Café Queue → Gabriel's Wharf",
        summary:
          "Skip the main gallery café queues — 4 minutes west along the river gets you independent coffee and makers at Gabriel's Wharf.",
        emoji: '☕'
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
    editionLabel: 'Atmospheric 3D Edition',
    scoutHandle: '@AlexCulture',
    previewImage: '/media/southbank/teleport/sea-containers_experience_5_preview.jpg',
    embedPath: '/play/sea-containers/experience/5?embed=1&mode=explore',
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
        emoji: '🎨'
      },
      {
        id: 'lower-marsh-entry',
        backpackId: 'pin:leake-street:lower-marsh-entry',
        category: 'Entrance Shortcut',
        shortLabel: 'Lower Marsh End',
        title: 'Enter via Addington St / Lower Marsh',
        summary:
          'Enter from the Addington Street / Lower Marsh end under Waterloo rather than doubling back from the London Eye — it feeds straight into independent Lower Marsh cafés.',
        emoji: '🗺️'
      },
      {
        id: 'tunnel-tradeoff',
        backpackId: 'pin:leake-street:tunnel-tradeoff',
        category: 'Honest Trade-Off',
        shortLabel: 'Raw Day → Bars PM',
        title: 'Raw Aerosol Day → Arch Bars Night',
        summary:
          'Raw concrete tunnel with fresh spray-paint scent by day; shifts into lively arch bars and board-game hangouts after 18:00 (skip if you want clean-air calm).',
        emoji: '⚡'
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

export function getScout3DForStay(hoodSlug, stayId) {
  if (hoodSlug !== 'south-bank' || stayId !== 'sea-containers') return null;
  const scenes = [
    SOUTH_BANK_EXPLORE_SCENES['sea-containers-lobby'],
    SOUTH_BANK_EXPLORE_SCENES['sea-containers-agua-spa']
  ];
  return {
    context: 'stay',
    heading: 'Step Inside Sea Containers Social Spaces',
    subheading: 'Public Nautical Lobby & subterranean Agua Spa (no bedroom scenes) · Observed on-foot with verified room & timing notes.',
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
      subheading: 'Atmospheric 3D street & hall preview · Paired with crowd-bypass entrances and zero-chain coffee stops nearby.',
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
      subheading: 'Atmospheric 3D tunnel preview · Timed for live mural painting and the best Lower Marsh cut-through.',
      scenes: [scene],
      primaryScene: scene,
      tacticalFaqs: TACTICAL_PLACE_FAQS['south-bank:leake-street'] || []
    };
  }
  return null;
}

export function getScout3DForHub(hoodSlug) {
  if (hoodSlug !== 'south-bank') return null;
  const scenes = [
    SOUTH_BANK_EXPLORE_SCENES['sea-containers-lobby'],
    SOUTH_BANK_EXPLORE_SCENES['tate-modern'],
    SOUTH_BANK_EXPLORE_SCENES['leake-street'],
    SOUTH_BANK_EXPLORE_SCENES['sea-containers-agua-spa']
  ];
  return {
    context: 'hub',
    heading: 'Step Inside South Bank 3D Social & Street Previews',
    subheading: 'Public hotel lobby, spa, Turbine Hall & street arches (zero hotel bedrooms) — every 3D Scout Tip also works right on this page.',
    scenes,
    primaryScene: scenes[0],
    tacticalFaqs: [
      ...(TACTICAL_STAY_FAQS['south-bank:sea-containers'] || []),
      ...(TACTICAL_PLACE_FAQS['south-bank:tate-modern-winter-light'] || []),
      ...(TACTICAL_PLACE_FAQS['south-bank:leake-street'] || [])
    ]
  };
}
