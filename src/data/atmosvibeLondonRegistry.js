/**
 * Atmosvibe Verified Neighbourhood Signatures — London Expansion Registry (v1.0)
 * Canonical Single Source of Truth for:
 *   1. Richmond (TW9)
 *   2. Fulham Pier & Putney (SW6 / SW15)
 *   3. Borough & Bermondsey (SE1)
 *   4. Soho (W1)
 *   5. Shoreditch (E1 / E2)
 *
 * Merged into ATMOSVIBE_NEIGHBOURHOODS in atmosvibeNeighbourhoods.js so
 * Vibe Match, Editorial Guides, SEO/GEO Prerender, Dashboard & future 3D Vibe Walks
 * all sync from one canonical Atmosvibe registry.
 */

export const ATMOSVIBE_LONDON_EXPANSION = {
  richmond: {
    id: 'richmond',
    slug: 'richmond',
    citySlug: 'london',
    neighbourhoodSlug: 'richmond',
    postcode: 'TW9',
    cityName: 'Richmond',
    fullTitle: 'Richmond, London',
    shortCode: 'TW9',
    badge: 'RIVERSIDE VILLAGE',
    seasonLabel: 'Winter 2026 Edition',
    lastFieldAudit: '2026-11-30',
    heroPhoto: '/media/london/richmond.jpg',
    tagline: 'Deer-park dawn walks, towpath pubs, Georgian lanes and slow Sunday terraces.',
    creator: {
      name: 'Alex Hurd',
      firstName: 'Alex',
      handle: '@AlexCulture',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
    },
    supplySignature: {
      dispersion: 86,
      acousticCalm: 88,
      culturalDepth: 79,
      diurnalPeak: 58,
      designEdge: 74,
      spendEthos: 84
    },
    dispersionCorridors: [
      { id: 'coach-and-horses', name: 'The Coach & Horses & North Green', walkFromPeak: '60m across Richmond Green', category: 'food_drink', subCategory: 'independent_pub' },
      { id: 'petersham-meadows', name: 'Petersham Meadows & Nurseries', walkFromPeak: '15 min flat towpath walk', category: 'nature_water', subCategory: 'morning_river_calm' },
      { id: 'paved-court', name: 'Paved Court Independent Alley', walkFromPeak: '2 min off George Street', category: 'makers_retail', subCategory: 'zero_chain_courtyard' }
    ],
    storyBeats: {
      culture: {
        beatLabel: '01 / 04 · Identity',
        storyWhisper: 'Which side of Richmond draws you in?',
        category: 'nature_water',
        left: {
          id: 'deer_park',
          label: 'DEER PARK',
          subLabel: 'Richmond Park',
          whisper: 'Ancient oaks, red deer in the mist, zero traffic.',
          photo: '/media/london/richmond/b1-left.jpg',
          soundProfile: 'mist',
          crowdPct: 58,
          subCategory: 'morning_river_calm',
          dispersionType: 'spatial_dispersion',
          vectorDelta: { acousticCalm: +20, dispersion: +14 }
        },
        right: {
          id: 'georgian_green',
          label: 'GEORGIAN GREEN',
          subLabel: 'Richmond Green',
          whisper: '18th-century townhouses, cricket grass and quiet pub doorways.',
          photo: '/media/london/richmond/b1-right.jpg',
          soundProfile: 'courtyard',
          crowdPct: 42,
          subCategory: 'zero_chain_courtyard',
          dispersionType: 'spatial_dispersion',
          corridorId: 'coach-and-horses',
          vectorDelta: { culturalDepth: +18, dispersion: +18 }
        },
        creatorSide: 'right',
        creatorIntensity: 0.85
      },
      time: {
        beatLabel: '02 / 04 · Atmosphere',
        storyWhisper: 'When would you want the Thames to be yours?',
        category: 'atmosphere_rhythm',
        type: 'sun',
        left: {
          id: 'towpath_dawn',
          label: 'TOWPATH 8:30',
          subLabel: 'Flat river path',
          whisper: 'Steam off a flat white while the rowers slip past.',
          photo: '/media/london/richmond/b2-left.jpg',
          soundProfile: 'mist',
          crowdPct: 46,
          subCategory: 'morning_river_calm',
          dispersionType: 'temporal_dispersion',
          corridorId: 'petersham-meadows',
          vectorDelta: { diurnalPeak: -20, acousticCalm: +18 }
        },
        right: {
          id: 'hilltop_dusk',
          label: 'HILLTOP DUSK',
          subLabel: 'Richmond Hill View',
          whisper: 'The only view in England protected by an Act of Parliament.',
          photo: '/media/london/richmond/b2-right.jpg',
          soundProfile: 'golden',
          crowdPct: 54,
          subCategory: 'twilight_waterfront',
          dispersionType: 'temporal_dispersion',
          vectorDelta: { diurnalPeak: +18, culturalDepth: +12 }
        },
        creatorSide: 'left',
        creatorIntensity: 0.84
      },
      wander: {
        beatLabel: '03 / 04 · Discovery',
        storyWhisper: 'Where would you rather lose an hour?',
        category: 'makers_retail',
        left: {
          id: 'paved_court',
          label: 'HIDDEN ALLEY',
          subLabel: 'Paved Court',
          whisper: 'Independent bookshops and tailors on a 3.5-metre Georgian lane.',
          photo: '/media/london/richmond/b3-left.jpg',
          soundProfile: 'courtyard',
          crowdPct: 52,
          subCategory: 'zero_chain_courtyard',
          dispersionType: 'spatial_dispersion',
          corridorId: 'paved-court',
          vectorDelta: { dispersion: +24, designEdge: +14 }
        },
        right: {
          id: 'river_terraces',
          label: 'RIVER TERRACES',
          subLabel: 'Richmond Bridge',
          whisper: 'Wooden skiffs, stone arches and long riverside tables.',
          photo: '/media/london/richmond/b3-right.jpg',
          soundProfile: 'crowd',
          crowdPct: 48,
          subCategory: 'twilight_waterfront',
          dispersionType: 'honey_pot',
          vectorDelta: { dispersion: -10, spendEthos: +12 }
        },
        creatorSide: 'left',
        creatorIntensity: 0.88
      },
      sleep: {
        beatLabel: '04 / 04 · Mood',
        storyWhisper: 'How should your evening feel?',
        category: 'stay_sanctuary',
        holdBackCreator: true,
        left: {
          id: 'glasshouse_calm',
          label: 'GARDEN & CALM',
          subLabel: 'Petersham sanctuary',
          whisper: 'Candlelit glasshouses, quiet lanes and river air.',
          photo: '/media/london/richmond/b4-left.jpg',
          soundProfile: 'rain',
          crowdPct: 51,
          subCategory: 'acoustic_quiet_retreat',
          dispersionType: 'spatial_dispersion',
          corridorId: 'petersham-meadows',
          vectorDelta: { acousticCalm: +24, spendEthos: +14 }
        },
        right: {
          id: 'fireside_pub',
          label: 'FIRESIDE PUB',
          subLabel: 'The Green & Towpath',
          whisper: 'A proper pint 60 metres away from the tourist queues.',
          photo: '/media/london/richmond/b4-right.jpg',
          soundProfile: 'lounge',
          crowdPct: 49,
          subCategory: 'craft_cocktail_bar',
          dispersionType: 'spatial_dispersion',
          corridorId: 'coach-and-horses',
          vectorDelta: { acousticCalm: -10, diurnalPeak: +14, culturalDepth: +10 }
        },
        creatorSide: 'right',
        creatorIntensity: 0.82
      }
    },
    stays: [
      {
        id: 'the-petersham',
        nuiteeHotelId: 'lp93f3b',
        name: 'The Petersham Hotel',
        walkability: '3 min to Petersham Meadows • 10 min to Richmond Bridge',
        bestFor: 'Hilltop River Views & Classic Calm',
        indicativeRate: 235,
        vibeMatchBase: 96,
        image: '/media/london/richmond/b2-right.jpg',
        loveThisIf: 'You want sweeping Thames bend views from a Victorian hilltop landmark right beside the flat towpath walk to Petersham Nurseries.',
        avoidThisIf: 'You want late-night central London bars outside your front door — Richmond is peacefully quiet after 11pm.',
        vibeWalk: null
      },
      {
        id: 'harbour-hotel-richmond',
        nuiteeHotelId: 'lp4fa39',
        name: 'Harbour Hotel Richmond',
        walkability: '2 min to Richmond Park Gate • 8 min to the Green',
        bestFor: 'Deer-Park Mornings & Spa Restore',
        indicativeRate: 215,
        vibeMatchBase: 94,
        image: '/media/london/richmond/b1-left.jpg',
        loveThisIf: 'You want to step straight into Richmond Park at 8am for mist and deer, then unwind in an indoor spa.',
        avoidThisIf: 'You prefer being down on the flat riverside rather than up on Richmond Hill.',
        vibeWalk: null
      },
      {
        id: 'the-orange-tree',
        nuiteeHotelId: 'lp655a58f7',
        name: 'The Orange Tree Boutique Rooms',
        walkability: '4 min to Richmond Station • 6 min to Richmond Green',
        bestFor: 'Village Pub Warmth & Easy Tube Access',
        indicativeRate: 175,
        vibeMatchBase: 92,
        image: '/media/london/richmond/b4-right.jpg',
        loveThisIf: 'You want a lively independent pub downstairs and a 20-minute District Line / Overground hop into central London.',
        avoidThisIf: 'You want river views from your bedroom window.',
        vibeWalk: null
      }
    ],
    tours: [
      {
        id: 'christmas-at-kew-trail',
        name: 'Christmas at Kew 3km Winter Light Trail',
        category: 'Seasonal Evening Walk',
        duration: '90 mins • Timed Entry (Dec – 3 Jan)',
        price: 32,
        image: '/seasonal/richmond/kew-winter-lights.jpg',
        whyShort: 'Over one million lights and 30 installations including Squidsoup’s Infinite Choir at the Treetop Walkway and the Palm House Pond finale.'
      },
      {
        id: 'richmond-beyond-screen',
        name: 'Richmond Green, Paved Court & Petersham Towpath Walk',
        category: 'Curator Audio Trail',
        duration: '90 mins • Self-Guided',
        price: 16,
        image: '/media/london/richmond/b3-left.jpg',
        whyShort: 'Links Georgian lanes, The Coach & Horses (60m off the tourist pinch-point) and the flat river path to Petersham Meadows.'
      },
      {
        id: 'richmond-park-dawn',
        name: 'Richmond Park Dawn Wildlife & Photography Walk',
        category: 'Morning Nature Walk',
        duration: '2 hrs • Small Group',
        price: 34,
        image: '/media/london/richmond/b1-left.jpg',
        whyShort: 'Catches the ancient oak woodland and red deer herds at first light before weekend cyclists arrive.'
      }
    ],
    gems: [
      {
        id: 'tower-house-tw9',
        name: 'Tower House (Bridge Street Riverside)',
        walkTime: '2 min from Richmond Bridge',
        badge: 'New Opening',
        desc: 'From the team behind Notting Hill’s Gold — plant-filled riverside dining room with a retracting glass roof and Mediterranean sharing plates cooked over fire.',
        image: '/media/london/richmond/b3-right.jpg'
      },
      {
        id: 'coach-and-horses-tw9',
        name: 'The Coach & Horses (29 The Green)',
        walkTime: '60m across Richmond Green',
        badge: 'Local Alternative',
        desc: 'Tucked 60 metres across the Green from the busiest screen-tourism queues — proper pints, quiet tables and local character.',
        image: '/media/london/richmond/b1-right.jpg'
      },
      {
        id: 'paved-court-tw9',
        name: 'Paved Court Independent Passage',
        walkTime: '2 min off George Street',
        badge: 'Independent Lane',
        desc: 'A 3.5-metre Georgian walkway packed with independent bookshops, vintage watches and small cafes — zero high-street chains.',
        image: '/media/london/richmond/b3-left.jpg'
      },
      {
        id: 'heron-square-market-tw9',
        name: 'Richmond Artisan Market at Heron Square',
        walkTime: '2 min from Richmond Bridge',
        badge: 'Dec Weekends',
        desc: 'Open every Saturday and Sunday in December (10:30–16:00) with ethical small businesses, winter skincare, artisan jewellery, street food and fresh bakes.',
        image: '/seasonal/richmond/richmond-festive-market.jpg'
      },
      {
        id: 'petersham-meadows-tw9',
        name: 'Petersham Meadows & Nurseries Path',
        walkTime: '15 min flat towpath walk',
        badge: 'Protected View',
        desc: 'Cattle-grazed river meadows beneath Richmond Hill leading straight to Petersham Nurseries’ glasshouse tea room.',
        image: '/media/london/richmond/b2-left.jpg'
      }
    ],
    faqs: [
      {
        q: 'How do I enjoy Richmond without getting stuck in the Ted Lasso crowds?',
        a: 'Walk Paved Court at 9:30am as independent shutters open, cross 60 metres over Richmond Green to The Coach & Horses for a quieter pint, explore Brewers Lane and Golden Court, and follow the flat 15-minute Thames Path to Petersham Meadows.'
      },
      {
        q: 'Where should I stay in Richmond for Christmas at Kew?',
        a: 'Stay at The Petersham Hotel or Harbour Hotel on Richmond Hill for quiet park-and-river mornings before heading to Kew Gardens (10 minutes by car or one District Line / Overground stop from Richmond Station) for the 3km illuminated winter light trail running through 3 January 2027.'
      },
      {
        q: 'When are the Richmond Christmas markets and festive fairs in December 2026?',
        a: 'Richmond Artisan Market at Heron Square runs every Saturday and Sunday in December (10:30–16:00) beside Richmond Bridge with independent makers, winter crafts and street food, alongside Hampton Court Palace Festive Fayre (11–13 December) and Kew Village Market.'
      },
      {
        q: 'What are the best restaurants and new openings in Richmond right now?',
        a: 'Standouts right now include Tower House on Bridge Street (Mediterranean fire cooking under a retracting glass roof), Noci on Hill Rise for fresh handmade pasta, Michelin Bib Gourmand Mignonette Bistro on Kew Road, plus classics like Petersham Nurseries and The Dysart Petersham.'
      },
      {
        q: 'Is Richmond Hill or Richmond Riverside better to stay in?',
        a: 'Stay on Richmond Hill (The Petersham or Harbour Hotel) for park mornings and elevated river views; stay near Richmond Green if you want flat walking access to pubs, cafes and the station.'
      },
      {
        q: 'What is the best time of day to see deer in Richmond Park?',
        a: 'Between 07:45 and 09:00 via Richmond Gate — the red and fallow deer graze near the open meadows in morning mist before weekend cyclists and cars arrive.'
      },
      {
        q: 'What are the best free things to do in Richmond?',
        a: 'Stand at Terrace Gardens for England’s only legally protected view, stroll the flat towpath to Petersham Meadows, browse 3.5m-wide Paved Court and Brewers Lane, and watch the Thames tide rise at Richmond Bridge.'
      },
      {
        q: 'How easy is it to reach Central London from Richmond?',
        a: 'Direct South Western Railway trains reach London Waterloo in 19 minutes, plus the District Line and London Overground run directly from Richmond Station.'
      }
    ],
    illustrativeBenchmark: {
      sampleSizeLabel: '30-Day Field Benchmark (Illustrative)',
      demandVector: { dispersion: 86, acousticCalm: 84, culturalDepth: 78, diurnalPeak: 54, designEdge: 72, spendEthos: 82 },
      spatialDispersionPct: 74,
      temporalDispersionPct: 61,
      avgConviction: 0.85,
      avgDecisionMs: 2240,
      topCategoryPulse: [
        { category: 'nature_water', subCategory: 'morning_river_calm', label: 'Towpath & Petersham Meadows', sharePct: 68, conviction: 0.86, actionRatePct: 49 },
        { category: 'makers_retail', subCategory: 'zero_chain_courtyard', label: 'Paved Court Independent Shops', sharePct: 62, conviction: 0.84, actionRatePct: 43 }
      ]
    }
  },

  'fulham-putney': {
    id: 'fulham-putney',
    slug: 'fulham-putney',
    citySlug: 'london',
    neighbourhoodSlug: 'fulham-putney',
    postcode: 'SW6 / SW15',
    cityName: 'Fulham Pier & Putney',
    fullTitle: 'Fulham Pier & Putney, London',
    shortCode: 'SW6',
    badge: 'THAMES LIFESTYLE',
    seasonLabel: 'Winter 2026 Edition',
    lastFieldAudit: '2026-11-30',
    heroPhoto: '/media/london/fulham-putney.jpg',
    tagline: 'Rowing-club mornings, riverside dining piers, bridge sunsets and local wine bars.',
    creator: {
      name: 'Alex Hurd',
      firstName: 'Alex',
      handle: '@AlexCulture',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
    },
    supplySignature: {
      dispersion: 82,
      acousticCalm: 78,
      culturalDepth: 72,
      diurnalPeak: 68,
      designEdge: 83,
      spendEthos: 85
    },
    dispersionCorridors: [
      { id: 'putney-embankment', name: 'Putney Embankment Boathouses', walkFromPeak: '2 min west of Putney Bridge', category: 'nature_river', subCategory: 'morning_river_calm' },
      { id: 'bishops-park', name: 'Bishop’s Park & Fulham Palace Gardens', walkFromPeak: '4 min north along the river', category: 'culture_art', subCategory: 'zero_chain_courtyard' }
    ],
    storyBeats: {
      culture: {
        beatLabel: '01 / 04 · Identity',
        storyWhisper: 'Which side of the river draws you in?',
        category: 'nature_river',
        left: {
          id: 'rowing_water',
          label: 'ROWING CLUBS',
          subLabel: 'Putney Embankment',
          whisper: 'Oars hitting flat water beside historic Victorian boathouses.',
          photo: '/media/london/fulham-putney/b1-left.jpg',
          soundProfile: 'mist',
          crowdPct: 55,
          subCategory: 'morning_river_calm',
          dispersionType: 'spatial_dispersion',
          corridorId: 'putney-embankment',
          vectorDelta: { acousticCalm: +16, dispersion: +18 }
        },
        right: {
          id: 'palace_park',
          label: 'WALLED GARDENS',
          subLabel: "Bishop's Park & Palace",
          whisper: 'A hidden Tudor palace garden two minutes off the Thames path.',
          photo: '/media/london/fulham-putney/b1-right.jpg',
          soundProfile: 'courtyard',
          crowdPct: 45,
          subCategory: 'zero_chain_courtyard',
          dispersionType: 'spatial_dispersion',
          corridorId: 'bishops-park',
          vectorDelta: { culturalDepth: +18, dispersion: +20 }
        },
        creatorSide: 'left',
        creatorIntensity: 0.84
      },
      time: {
        beatLabel: '02 / 04 · Atmosphere',
        storyWhisper: 'When does this stretch feel most yours?',
        category: 'atmosphere_rhythm',
        type: 'sun',
        left: {
          id: 'pier_morning',
          label: 'PIER ESPRESSO',
          subLabel: '8:30am riverfront',
          whisper: 'Quiet timber decks, fresh pastry and the tide turning.',
          photo: '/media/london/fulham-putney/b2-left.jpg',
          soundProfile: 'mist',
          crowdPct: 44,
          subCategory: 'morning_river_calm',
          dispersionType: 'temporal_dispersion',
          vectorDelta: { diurnalPeak: -18, acousticCalm: +16 }
        },
        right: {
          id: 'bridge_sunset',
          label: 'BRIDGE SUNSET',
          subLabel: 'Putney Bridge dusk',
          whisper: 'Amber light across the arches as riverside tables fill up.',
          photo: '/media/london/fulham-putney/b2-right.jpg',
          soundProfile: 'golden',
          crowdPct: 56,
          subCategory: 'twilight_waterfront',
          dispersionType: 'temporal_dispersion',
          vectorDelta: { diurnalPeak: +20, spendEthos: +12 }
        },
        creatorSide: 'right',
        creatorIntensity: 0.87
      },
      wander: {
        beatLabel: '03 / 04 · Discovery',
        storyWhisper: 'Where would you rather spend your afternoon?',
        category: 'food_drink',
        left: {
          id: 'palace_orchard',
          label: 'PALACE COURTYARD',
          subLabel: 'Fulham Palace',
          whisper: 'Botanical walled borders and quiet museum rooms by the water.',
          photo: '/media/london/fulham-putney/b3-left.jpg',
          soundProfile: 'courtyard',
          crowdPct: 47,
          subCategory: 'zero_chain_courtyard',
          dispersionType: 'spatial_dispersion',
          corridorId: 'bishops-park',
          vectorDelta: { dispersion: +22, culturalDepth: +14 }
        },
        right: {
          id: 'fulham_pier_food',
          label: 'RIVERSIDE PIER',
          subLabel: 'Fulham Pier dining',
          whisper: 'Chef-led riverfront food hall and open Thames views.',
          photo: '/media/london/fulham-putney/b3-right.jpg',
          soundProfile: 'crowd',
          crowdPct: 53,
          subCategory: 'seasonal_street_market',
          dispersionType: 'honey_pot',
          vectorDelta: { spendEthos: +16, designEdge: +14 }
        },
        creatorSide: 'right',
        creatorIntensity: 0.83
      },
      sleep: {
        beatLabel: '04 / 04 · Mood',
        storyWhisper: 'How should your evening feel?',
        category: 'stay_sanctuary',
        holdBackCreator: true,
        left: {
          id: 'quiet_waterfront',
          label: 'RIVER CALM',
          subLabel: 'Slow evening walk',
          whisper: 'Lanterns reflecting on the Thames, unhurried and local.',
          photo: '/media/london/fulham-putney/b4-left.jpg',
          soundProfile: 'rain',
          crowdPct: 48,
          subCategory: 'acoustic_quiet_retreat',
          dispersionType: 'spatial_dispersion',
          vectorDelta: { acousticCalm: +22, dispersion: +10 }
        },
        right: {
          id: 'boathouse_bar',
          label: 'BOATHOUSE BAR',
          subLabel: 'Putney riverside pubs',
          whisper: 'Warm wood, river terraces and live acoustic nights.',
          photo: '/media/london/fulham-putney/b4-right.jpg',
          soundProfile: 'lounge',
          crowdPct: 52,
          subCategory: 'craft_cocktail_bar',
          dispersionType: 'honey_pot',
          vectorDelta: { diurnalPeak: +16, spendEthos: +14 }
        },
        creatorSide: 'right',
        creatorIntensity: 0.85
      }
    },
    stays: [
      {
        id: 'chelsea-harbour-riverside',
        nuiteeHotelId: 'lp2152d',
        name: 'The Chelsea Harbour Hotel & Spa',
        walkability: 'Direct on the Thames Riverside • Easy hop to Fulham Pier & Putney',
        bestFor: 'All-Suite Thames Waterfront & Spa',
        indicativeRate: 255,
        vibeMatchBase: 96,
        image: '/media/london/fulham-putney.jpg',
        loveThisIf: 'You want all-suite marina and Thames views, an indoor spa and effortless Uber Boat / river path access to Fulham Pier and Putney.',
        avoidThisIf: 'You want to be in the middle of Soho’s theatre district — this is a calm West London waterfront base.',
        vibeWalk: null
      },
      {
        id: 'the-lodge-putney',
        nuiteeHotelId: 'lp1c794',
        name: 'The Lodge Hotel Putney',
        walkability: '8 min to Putney Embankment • 5 min to East Putney',
        bestFor: 'Boutique Village Calm & Leafy Streets',
        indicativeRate: 185,
        vibeMatchBase: 93,
        image: '/media/london/fulham-putney/b1-left.jpg',
        loveThisIf: 'You want individually styled rooms, a quiet residential street and quick access to Putney’s rowing clubs and District Line.',
        avoidThisIf: 'You want direct river views from your room.',
        vibeWalk: null
      }
    ],
    tours: [
      {
        id: 'putney-to-hammersmith-walk',
        name: 'Putney Boathouses to Fulham Palace River Trail',
        category: 'Curator Audio Trail',
        duration: '75 mins • Self-Guided',
        price: 15,
        image: '/media/london/fulham-putney/b1-left.jpg',
        whyShort: 'Crosses Putney Bridge linking historic Boat Race clubs, Bishop’s Park and Fulham Palace’s walled garden.'
      },
      {
        id: 'thames-kayak-dusk',
        name: 'Sunset Thames Paddle from Putney Embankment',
        category: 'Waterfront Experience',
        duration: '90 mins • Guided',
        price: 45,
        image: '/media/london/fulham-putney/b2-right.jpg',
        whyShort: 'See Putney and Hammersmith bridges from water level as the river goes glassy at dusk.'
      }
    ],
    gems: [
      {
        id: 'fulham-palace-gardens',
        name: 'Fulham Palace Walled Garden',
        walkTime: '4 min from Fulham Pier',
        badge: 'Free Heritage Gem',
        desc: 'Historic walled botanical garden and quiet courtyard cafe tucked directly inside Bishop’s Park.',
        image: '/media/london/fulham-putney/b3-left.jpg'
      },
      {
        id: 'putney-boathouse-row',
        name: 'Putney Embankment Boathouse Row',
        walkTime: '2 min west of Putney Bridge',
        badge: 'Rowing Heritage',
        desc: 'The starting line of the Oxford–Cambridge Boat Race — calmest at 8am with independent riverside coffee spots.',
        image: '/media/london/fulham-putney/b1-left.jpg'
      }
    ],
    faqs: [
      {
        q: 'Why stay in Fulham Pier & Putney instead of Central London?',
        a: 'You get open Thames views, morning rowing-club calm, chef-led waterfront dining at Fulham Pier and direct District Line or Uber Boat links into central London without West End crowds.'
      },
      {
        q: 'When is Putney Embankment at its best?',
        a: 'Between 07:45 and 09:15 as historic Boat Race rowing clubs launch onto flat water, or at sunset when Putney Bridge and Fulham Pier light up.'
      },
      {
        q: 'What are the best free hidden gems near Fulham Pier?',
        a: 'Walk 4 minutes north into Bishop’s Park to step inside Fulham Palace’s free walled botanical garden, then continue along the plane-tree Thames Path toward Hammersmith.'
      },
      {
        q: 'Which side of Putney Bridge is better for hotels — Fulham or Putney?',
        a: 'Choose Fulham Pier for modern riverfront design and dining right on the water; choose Putney (The Lodge) for leafy residential streets and quick access to Putney Embankment.'
      },
      {
        q: 'What is worth eating and drinking at Fulham Pier and Putney Embankment right now?',
        a: 'Fulham Pier’s riverside dining hall and sunset terrace sit right on the Thames path, paired with historic Putney Embankment pubs, Parsons Green neighbourhood bistros and independent morning coffee spots along New King’s Road.'
      },
      {
        q: 'What are the best winter walks and seasonal spots in Fulham & Putney in December?',
        a: 'Start with a quiet morning loop through Fulham Palace’s walled botanical garden and Bishops Park, then follow the flat Thames towpath from Putney Bridge west toward Hammersmith Bridge for golden-hour river reflections.'
      },
      {
        q: 'Can you take the river boat into central London from Putney?',
        a: 'Yes — Uber Boat by Thames Clippers runs from Putney Pier straight down the Thames past Chelsea, Westminster and South Bank.'
      }
    ],
    illustrativeBenchmark: {
      sampleSizeLabel: '30-Day Field Benchmark (Illustrative)',
      demandVector: { dispersion: 80, acousticCalm: 79, culturalDepth: 70, diurnalPeak: 66, designEdge: 82, spendEthos: 84 },
      spatialDispersionPct: 69,
      temporalDispersionPct: 58,
      avgConviction: 0.83,
      avgDecisionMs: 2190,
      topCategoryPulse: [
        { category: 'nature_river', subCategory: 'morning_river_calm', label: 'Putney Embankment & Bishop’s Park', sharePct: 64, conviction: 0.85, actionRatePct: 46 }
      ]
    }
  },

  'borough-bermondsey': {
    id: 'borough-bermondsey',
    slug: 'borough-bermondsey',
    citySlug: 'london',
    neighbourhoodSlug: 'borough-bermondsey',
    postcode: 'SE1',
    cityName: 'Borough & Bermondsey',
    fullTitle: 'Borough & Bermondsey, London',
    shortCode: 'SE1',
    badge: 'MAKERS & MARKETS',
    seasonLabel: 'Winter 2026 Edition',
    lastFieldAudit: '2026-11-30',
    heroPhoto: '/media/london/borough-bermondsey.jpg',
    tagline: 'Railway-arch roasters, Borough Market buzz, Bermondsey Street galleries and craft beer mile.',
    creator: {
      name: 'Alex Hurd',
      firstName: 'Alex',
      handle: '@AlexCulture',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
    },
    supplySignature: {
      dispersion: 84,
      acousticCalm: 68,
      culturalDepth: 86,
      diurnalPeak: 74,
      designEdge: 88,
      spendEthos: 86
    },
    dispersionCorridors: [
      { id: 'bermondsey-street', name: 'Bermondsey Street Galleries & Dining', walkFromPeak: '6 min east of Borough Market', category: 'culture_art', subCategory: 'zero_chain_courtyard' },
      { id: 'maltby-street', name: 'Maltby Street Ropewalk Arches', walkFromPeak: '10 min east under the railway arches', category: 'food_drink', subCategory: 'railway_arch_dining' }
    ],
    storyBeats: {
      culture: {
        beatLabel: '01 / 04 · Identity',
        storyWhisper: 'Which side of SE1 pulls you in first?',
        category: 'food_drink',
        left: {
          id: 'borough_stalls',
          label: 'MARKET BUZZ',
          subLabel: 'Borough Market',
          whisper: 'Sizzling pans, Victorian ironwork and 1,000 years of traders.',
          photo: '/media/london/borough-bermondsey/b1-left.jpg',
          soundProfile: 'crowd',
          crowdPct: 57,
          subCategory: 'seasonal_street_market',
          dispersionType: 'honey_pot',
          vectorDelta: { culturalDepth: +14, spendEthos: +14 }
        },
        right: {
          id: 'white_cube',
          label: 'GALLERY STREET',
          subLabel: 'Bermondsey Street',
          whisper: 'White Cube exhibitions, wine bars and independent ateliers.',
          photo: '/media/london/borough-bermondsey/b1-right.jpg',
          soundProfile: 'cavern',
          crowdPct: 43,
          subCategory: 'zero_chain_courtyard',
          dispersionType: 'spatial_dispersion',
          corridorId: 'bermondsey-street',
          vectorDelta: { dispersion: +24, designEdge: +18, culturalDepth: +16 }
        },
        creatorSide: 'right',
        creatorIntensity: 0.89
      },
      time: {
        beatLabel: '02 / 04 · Atmosphere',
        storyWhisper: 'When does Bermondsey feel best?',
        category: 'atmosphere_rhythm',
        type: 'sun',
        left: {
          id: 'arch_roasters',
          label: 'ROASTERY 8:30',
          subLabel: 'Bermondsey Street',
          whisper: 'Fresh-ground espresso drifting out of Victorian brick arches.',
          photo: '/media/london/borough-bermondsey/b2-left.jpg',
          soundProfile: 'courtyard',
          crowdPct: 49,
          subCategory: 'morning_river_calm',
          dispersionType: 'temporal_dispersion',
          corridorId: 'bermondsey-street',
          vectorDelta: { diurnalPeak: -18, acousticCalm: +16 }
        },
        right: {
          id: 'shard_dusk',
          label: 'SKYLINE DUSK',
          subLabel: 'London Bridge glow',
          whisper: 'Glass towers catching the last light above old pub roofs.',
          photo: '/media/london/borough-bermondsey/b2-right.jpg',
          soundProfile: 'golden',
          crowdPct: 51,
          subCategory: 'twilight_waterfront',
          dispersionType: 'temporal_dispersion',
          vectorDelta: { diurnalPeak: +18, designEdge: +10 }
        },
        creatorSide: 'left',
        creatorIntensity: 0.85
      },
      wander: {
        beatLabel: '03 / 04 · Discovery',
        storyWhisper: 'Where would you rather eat and wander?',
        category: 'makers_retail',
        left: {
          id: 'maltby_arches',
          label: 'RAILWAY ARCHES',
          subLabel: 'Maltby Street',
          whisper: 'Bunting, narrow ropewalk stalls and tiny natural wine vaults.',
          photo: '/media/london/borough-bermondsey/b3-left.jpg',
          soundProfile: 'courtyard',
          crowdPct: 54,
          subCategory: 'railway_arch_dining',
          dispersionType: 'spatial_dispersion',
          corridorId: 'maltby-street',
          vectorDelta: { dispersion: +28, spendEthos: +12 }
        },
        right: {
          id: 'borough_feast',
          label: 'CLASSIC STALLS',
          subLabel: 'Borough High St',
          whisper: 'Artisan cheese, oysters and warm sourdough right off the bridge.',
          photo: '/media/london/borough-bermondsey/b3-right.jpg',
          soundProfile: 'crowd',
          crowdPct: 46,
          subCategory: 'seasonal_street_market',
          dispersionType: 'honey_pot',
          vectorDelta: { dispersion: -12, spendEthos: +14 }
        },
        creatorSide: 'left',
        creatorIntensity: 0.90
      },
      sleep: {
        beatLabel: '04 / 04 · Mood',
        storyWhisper: 'How should your evening end?',
        category: 'stay_sanctuary',
        holdBackCreator: true,
        left: {
          id: 'cathedral_calm',
          label: 'LOFT & QUIET',
          subLabel: 'Side-street sanctuary',
          whisper: 'Exposed brick, quiet courtyards and zero high-street noise.',
          photo: '/media/london/borough-bermondsey/b4-left.jpg',
          soundProfile: 'rain',
          crowdPct: 47,
          subCategory: 'acoustic_quiet_retreat',
          dispersionType: 'spatial_dispersion',
          vectorDelta: { acousticCalm: +24, designEdge: +12 }
        },
        right: {
          id: 'beer_mile',
          label: 'TAPROOM & WINE',
          subLabel: 'Bermondsey Arches',
          whisper: 'Small-batch breweries and candlelit Spanish tapas counters.',
          photo: '/media/london/borough-bermondsey/b4-right.jpg',
          soundProfile: 'lounge',
          crowdPct: 53,
          subCategory: 'craft_cocktail_bar',
          dispersionType: 'spatial_dispersion',
          corridorId: 'maltby-street',
          vectorDelta: { diurnalPeak: +18, spendEthos: +14 }
        },
        creatorSide: 'right',
        creatorIntensity: 0.84
      }
    },
    stays: [
      {
        id: 'bermondsey-square-hotel',
        nuiteeHotelId: 'lp4c3d6',
        name: 'Bermondsey Square Hotel',
        walkability: '2 min to White Cube • 8 min to Maltby Street',
        bestFor: 'Independent Galleries & Rooftop Lofts',
        indicativeRate: 195,
        vibeMatchBase: 96,
        image: '/media/london/borough-bermondsey/b1-right.jpg',
        loveThisIf: 'You want an independent, art-friendly hotel right on Bermondsey Street with Friday antique markets outside.',
        avoidThisIf: 'You want a formal 5-star marble lobby — this is relaxed, creative SE1.',
        vibeWalk: null
      },
      {
        id: 'the-dixon-tower-bridge',
        nuiteeHotelId: 'lpfc1e6',
        name: 'The Dixon, Tower Bridge',
        walkability: '5 min to Shad Thames • 8 min to Maltby Street',
        bestFor: 'Edwardian Architecture & Design Character',
        indicativeRate: 230,
        vibeMatchBase: 94,
        image: '/media/london/borough-bermondsey/b2-right.jpg',
        loveThisIf: 'You love converted historic architecture (a former 1906 magistrates’ court) with bold interiors and easy walks to Bermondsey.',
        avoidThisIf: 'You want a tiny 20-room townhouse feel.',
        vibeWalk: null
      }
    ],
    tours: [
      {
        id: 'bermondsey-makers-trail',
        name: 'Borough to Maltby Street Independent Food & Arch Walk',
        category: 'Food & Makers Trail',
        duration: '2 hrs • Small Group',
        price: 38,
        image: '/media/london/borough-bermondsey/b3-left.jpg',
        whyShort: 'Skips the tourist pinch-points and threads through Bermondsey Street roasters, galleries and railway-arch vaults.'
      }
    ],
    gems: [
      {
        id: 'maltby-street-ropewalk',
        name: 'Maltby Street Ropewalk Arches',
        walkTime: '10 min east of Borough Market',
        badge: 'Railway Arch Gems',
        desc: 'Independent food makers, sherry bars and craft bakeries tucked under narrow Victorian railway arches.',
        image: '/media/london/borough-bermondsey/b3-left.jpg'
      },
      {
        id: 'white-cube-bermondsey',
        name: 'White Cube Bermondsey',
        walkTime: '6 min from London Bridge',
        badge: 'Free Gallery',
        desc: 'One of Europe’s largest contemporary art spaces, anchored right on independent-packed Bermondsey Street.',
        image: '/media/london/borough-bermondsey/b1-right.jpg'
      }
    ],
    faqs: [
      {
        q: 'How do I avoid peak weekend crowds at Borough Market?',
        a: 'Visit Borough Market before 10am on weekdays, then walk 6 minutes east to Bermondsey Street and Maltby Street’s railway arches for independent coffee, galleries and lunch.'
      },
      {
        q: 'Is Bermondsey Street worth staying on over London Bridge?',
        a: 'Yes — Bermondsey Street feels like an independent design village with White Cube gallery, wine bars and Friday antique markets, while staying just 6 minutes from London Bridge station.'
      },
      {
        q: 'What is Maltby Street Market and when is it open?',
        a: 'Maltby Street is a narrow railway-arch ropewalk 10 minutes east of Borough Market, home to small-batch bakers, tapas counters and natural wine vaults (busiest Saturday 10am–5pm and Sunday 11am–4pm).'
      },
      {
        q: 'What are the best free things to do in Borough & Bermondsey SE1?',
        a: 'Visit White Cube Bermondsey (free museum-scale contemporary art), step into Southwark Cathedral’s quiet courtyard garden 30 seconds off Borough Market, and walk Shad Thames at dusk.'
      },
      {
        q: 'When is Borough Market best to visit in December 2026?',
        a: 'Visit Borough Market between 09:30 and 11:00 on Wednesday or Thursday to see the festive garlands and artisan stalls before midday crowds build, then walk 8 minutes east to Maltby Street’s Ropewalk arches or Bermondsey Street’s natural wine bars.'
      },
      {
        q: 'Where can I find the best speciality coffee and contemporary art in Bermondsey SE1?',
        a: 'Pair morning espresso at Monmouth Coffee, WatchHouse or Bermondsey’s railway-arch roasteries with free museum-scale contemporary exhibitions at White Cube Bermondsey (144–152 Bermondsey Street).'
      },
      {
        q: 'Which hotel fits quiet design travellers in Bermondsey?',
        a: 'Bermondsey Square Hotel puts you right beside White Cube and independent roasters; The Dixon offers bold Edwardian architecture 5 minutes from Shad Thames.'
      }
    ],
    illustrativeBenchmark: {
      sampleSizeLabel: '30-Day Field Benchmark (Illustrative)',
      demandVector: { dispersion: 85, acousticCalm: 66, culturalDepth: 84, diurnalPeak: 75, designEdge: 88, spendEthos: 86 },
      spatialDispersionPct: 76,
      temporalDispersionPct: 55,
      avgConviction: 0.86,
      avgDecisionMs: 2150,
      topCategoryPulse: [
        { category: 'food_drink', subCategory: 'railway_arch_dining', label: 'Maltby Street & Bermondsey Arches', sharePct: 72, conviction: 0.88, actionRatePct: 51 }
      ]
    }
  },

  soho: {
    id: 'soho',
    slug: 'soho',
    citySlug: 'london',
    neighbourhoodSlug: 'soho',
    postcode: 'W1',
    cityName: 'Soho',
    fullTitle: 'Soho, London',
    shortCode: 'W1',
    badge: 'NEON & SOUND',
    seasonLabel: 'Winter 2026 Edition',
    lastFieldAudit: '2026-11-30',
    heroPhoto: '/media/london/soho.jpg',
    tagline: 'Vinyl basements, late-night jazz bars, tucked-away courtyards and West End theatre energy.',
    creator: {
      name: 'Alex Hurd',
      firstName: 'Alex',
      handle: '@AlexCulture',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
    },
    supplySignature: {
      dispersion: 72,
      acousticCalm: 52,
      culturalDepth: 92,
      diurnalPeak: 94,
      designEdge: 91,
      spendEthos: 90
    },
    dispersionCorridors: [
      { id: 'berwick-street', name: 'Berwick Street Vinyl & Indie Tailors', walkFromPeak: '2 min off Oxford Street', category: 'makers_retail', subCategory: 'zero_chain_courtyard' },
      { id: 'kingly-court', name: 'Kingly Court Three-Storey Courtyard', walkFromPeak: '1 min off Carnaby Street', category: 'food_drink', subCategory: 'zero_chain_courtyard' }
    ],
    storyBeats: {
      culture: {
        beatLabel: '01 / 04 · Identity',
        storyWhisper: 'Which side of Soho draws you in?',
        category: 'culture_art',
        left: {
          id: 'vinyl_streets',
          label: 'VINYL & INDIE',
          subLabel: 'Berwick Street',
          whisper: 'Crate-digging in Soho’s independent record shops since the 80s.',
          photo: '/media/london/soho/b1-left.jpg',
          soundProfile: 'courtyard',
          crowdPct: 52,
          subCategory: 'zero_chain_courtyard',
          dispersionType: 'spatial_dispersion',
          corridorId: 'berwick-street',
          vectorDelta: { dispersion: +22, culturalDepth: +18, designEdge: +14 }
        },
        right: {
          id: 'west_end_stage',
          label: 'STAGE & LIGHTS',
          subLabel: 'Shaftesbury Avenue',
          whisper: 'Velvet curtains, marquee lights and pre-theatre buzz.',
          photo: '/media/london/soho/b1-right.jpg',
          soundProfile: 'crowd',
          crowdPct: 48,
          subCategory: 'blockbuster_exhibition',
          dispersionType: 'honey_pot',
          vectorDelta: { culturalDepth: +16, diurnalPeak: +14 }
        },
        creatorSide: 'left',
        creatorIntensity: 0.88
      },
      time: {
        beatLabel: '02 / 04 · Atmosphere',
        storyWhisper: 'When do you want Soho to yourself?',
        category: 'atmosphere_rhythm',
        type: 'sun',
        left: {
          id: 'soho_morning',
          label: 'QUIET SQUARE',
          subLabel: '9am Soho Square',
          whisper: 'Italian espresso counters before the West End wakes up.',
          photo: '/media/london/soho/b2-left.jpg',
          soundProfile: 'mist',
          crowdPct: 38,
          subCategory: 'morning_river_calm',
          dispersionType: 'temporal_dispersion',
          vectorDelta: { diurnalPeak: -20, acousticCalm: +18 }
        },
        right: {
          id: 'neon_dusk',
          label: 'NEON DUSK',
          subLabel: 'Carnaby & Old Compton',
          whisper: 'Rain on the pavement, glowing signs and shoulder-to-shoulder energy.',
          photo: '/media/london/soho/b2-right.jpg',
          soundProfile: 'golden',
          crowdPct: 62,
          subCategory: 'twilight_waterfront',
          dispersionType: 'honey_pot',
          vectorDelta: { diurnalPeak: +24, spendEthos: +12 }
        },
        creatorSide: 'right',
        creatorIntensity: 0.90
      },
      wander: {
        beatLabel: '03 / 04 · Discovery',
        storyWhisper: 'Where would you rather slip away for dinner?',
        category: 'food_drink',
        left: {
          id: 'kingly_courtyard',
          label: 'COURTYARD DINING',
          subLabel: 'Kingly Court',
          whisper: 'Three storeys of independent kitchens tucked behind Carnaby.',
          photo: '/media/london/soho/b3-left.jpg',
          soundProfile: 'courtyard',
          crowdPct: 54,
          subCategory: 'zero_chain_courtyard',
          dispersionType: 'spatial_dispersion',
          corridorId: 'kingly-court',
          vectorDelta: { dispersion: +20, spendEthos: +14 }
        },
        right: {
          id: 'chinatown_lanterns',
          label: 'LANTERN LANES',
          subLabel: 'Gerrard Street',
          whisper: 'Steaming dim sum, red lanterns and late-night noodle steam.',
          photo: '/media/london/soho/b3-right.jpg',
          soundProfile: 'crowd',
          crowdPct: 46,
          subCategory: 'seasonal_street_market',
          dispersionType: 'honey_pot',
          vectorDelta: { culturalDepth: +14, diurnalPeak: +14 }
        },
        creatorSide: 'left',
        creatorIntensity: 0.85
      },
      sleep: {
        beatLabel: '04 / 04 · Mood',
        storyWhisper: 'How should your Soho night sound?',
        category: 'stay_sanctuary',
        holdBackCreator: true,
        left: {
          id: 'basement_jazz',
          label: 'BASEMENT JAZZ',
          subLabel: "Ronnie Scott's & vinyl",
          whisper: 'Low ceilings, upright bass and a dark corner table.',
          photo: '/media/london/soho/b4-left.jpg',
          soundProfile: 'lounge',
          crowdPct: 56,
          subCategory: 'repertory_cinema',
          dispersionType: 'spatial_dispersion',
          vectorDelta: { culturalDepth: +20, designEdge: +14 }
        },
        right: {
          id: 'old_compton_bars',
          label: 'NEON NIGHTCAP',
          subLabel: 'Old Compton Street',
          whisper: 'Spilling onto the pavement with late-night Negronis.',
          photo: '/media/london/soho/b4-right.jpg',
          soundProfile: 'crowd',
          crowdPct: 44,
          subCategory: 'craft_cocktail_bar',
          dispersionType: 'honey_pot',
          vectorDelta: { diurnalPeak: +24, acousticCalm: -18 }
        },
        creatorSide: 'left',
        creatorIntensity: 0.86
      }
    },
    stays: [
      {
        id: 'the-soho-hotel',
        nuiteeHotelId: 'lp36a51',
        name: 'The Soho Hotel (Firmdale)',
        walkability: '2 min to Berwick Street • 4 min to Dean Street',
        bestFor: 'Private Screening Rooms & Quiet Mews Luxury',
        indicativeRate: 395,
        vibeMatchBase: 97,
        image: '/media/london/soho/b2-left.jpg',
        loveThisIf: 'You want Kit Kemp design character, two private screening rooms and a surprisingly quiet cobbled mews right inside W1.',
        avoidThisIf: 'You are looking for a budget crash-pad.',
        vibeWalk: null
      },
      {
        id: 'broadwick-soho',
        nuiteeHotelId: 'lp656d262a',
        name: 'Broadwick Soho',
        walkability: '1 min to Berwick Street • 3 min to Carnaby',
        bestFor: 'Maximalist Design & Rooftop Flute Bar',
        indicativeRate: 360,
        vibeMatchBase: 95,
        image: '/media/london/soho/b2-right.jpg',
        loveThisIf: 'You want bold Martin Brudnizki interiors, rooftop views over Soho chimneys and velvet late-night energy.',
        avoidThisIf: 'You prefer minimalist Scandinavian calm.',
        vibeWalk: null
      }
    ],
    tours: [
      {
        id: 'soho-music-vinyl-walk',
        name: 'Soho Vinyl, Jazz Basements & Hidden Courts Walk',
        category: 'Music & Culture Trail',
        duration: '90 mins • Guided',
        price: 29,
        image: '/media/london/soho/b1-left.jpg',
        whyShort: 'Threads through Berwick Street record shops, historic 1960s studio doorways and Ronnie Scott’s jazz heritage.'
      }
    ],
    gems: [
      {
        id: 'berwick-street-records',
        name: 'Berwick Street Independent Record Shops',
        walkTime: '2 min from Oxford Circus',
        badge: 'Music Heritage',
        desc: 'Sister Ray and Reckless Records still anchor London’s legendary vinyl strip right beside independent coffee bars.',
        image: '/media/london/soho/b1-left.jpg'
      },
      {
        id: 'kingly-court-w1',
        name: 'Kingly Court Courtyard',
        walkTime: '1 min off Carnaby Street',
        badge: 'Independent Dining',
        desc: 'Open-air three-storey courtyard packed with independent restaurants, tucked away from Oxford Street footfall.',
        image: '/media/london/soho/b3-left.jpg'
      }
    ],
    faqs: [
      {
        q: 'Can you stay in Soho and still get a quiet night’s sleep?',
        a: 'Yes — choose properties on tucked-away mews or side streets (like The Soho Hotel on Richmond Mews or Broadwick Soho) rather than directly over Old Compton Street.'
      },
      {
        q: 'Where can you still find independent Soho away from Oxford Street chains?',
        a: 'Walk 2 minutes south to Berwick Street for independent vinyl shops (Sister Ray, Reckless Records), then slip into three-storey Kingly Court behind Carnaby Street.'
      },
      {
        q: 'When is Soho actually calm enough for a slow morning coffee?',
        a: 'Between 08:30 and 09:45 around Soho Square and Dean Street — the historic Italian espresso counters are open before West End footfall builds.'
      },
      {
        q: 'What is the best evening vibe in Soho without booking a West End show?',
        a: 'Walk Gerrard Street under the Chinatown lanterns at dusk, catch live basement jazz near Frith Street or grab counter dining in Kingly Court.'
      },
      {
        q: 'Where are the best late-night music venues and listening bars in Soho W1?',
        a: 'Soho’s late-night music culture centres around Ronnie Scott’s on Frith Street, intimate subterranean listening bars off Wardour and Dean Street, and Berwick Street’s independent vinyl shops by day.'
      },
      {
        q: 'When is the best time to see the Carnaby Street Christmas lights in Soho?',
        a: 'Walk Carnaby Street just after dusk (16:30–18:00) on a weekday before evening theatre crowds arrive, then duck 40 metres into Kingly Court’s three-storey courtyard for independent dining and cocktails.'
      },
      {
        q: 'Which Soho hotel suits design lovers vs. film & culture travellers?',
        a: 'The Soho Hotel features two private screening rooms and quiet mews luxury; Broadwick Soho leans into maximalist interiors and rooftop Flute Bar views.'
      }
    ],
    illustrativeBenchmark: {
      sampleSizeLabel: '30-Day Field Benchmark (Illustrative)',
      demandVector: { dispersion: 70, acousticCalm: 54, culturalDepth: 91, diurnalPeak: 90, designEdge: 92, spendEthos: 89 },
      spatialDispersionPct: 62,
      temporalDispersionPct: 48,
      avgConviction: 0.87,
      avgDecisionMs: 2080,
      topCategoryPulse: [
        { category: 'culture_art', subCategory: 'repertory_cinema', label: 'Berwick St Vinyl & Basement Jazz', sharePct: 69, conviction: 0.88, actionRatePct: 50 }
      ]
    }
  },

  shoreditch: {
    id: 'shoreditch',
    slug: 'shoreditch',
    citySlug: 'london',
    neighbourhoodSlug: 'shoreditch',
    postcode: 'E1 / E2',
    cityName: 'Shoreditch',
    fullTitle: 'Shoreditch, London',
    shortCode: 'E1',
    badge: 'STREET & STUDIO',
    seasonLabel: 'Winter 2026 Edition',
    lastFieldAudit: '2026-11-30',
    heroPhoto: '/media/london/shoreditch.jpg',
    tagline: 'Street-art alleys, indie concept stores, rooftop pools and Brick Lane spice nights.',
    creator: {
      name: 'Alex Hurd',
      firstName: 'Alex',
      handle: '@AlexCulture',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
    },
    supplySignature: {
      dispersion: 83,
      acousticCalm: 58,
      culturalDepth: 89,
      diurnalPeak: 86,
      designEdge: 96,
      spendEthos: 84
    },
    dispersionCorridors: [
      { id: 'redchurch-street', name: 'Redchurch Street Design & Studios', walkFromPeak: '3 min from Shoreditch High St', category: 'makers_retail', subCategory: 'zero_chain_courtyard' },
      { id: 'arnold-circus', name: 'Arnold Circus Bandstand & Boundary Estate', walkFromPeak: '4 min north of Redchurch St', category: 'culture_art', subCategory: 'acoustic_quiet_retreat' }
    ],
    storyBeats: {
      culture: {
        beatLabel: '01 / 04 · Identity',
        storyWhisper: 'Which side of East London pulls you in?',
        category: 'culture_art',
        left: {
          id: 'street_murals',
          label: 'STREET MURALS',
          subLabel: 'Hanbury & Brick Lane',
          whisper: 'Fresh paste-ups and giant murals turning brick alleys into galleries.',
          photo: '/media/london/shoreditch/b1-left.jpg',
          soundProfile: 'spray',
          crowdPct: 51,
          subCategory: 'underground_street_art',
          dispersionType: 'spatial_dispersion',
          vectorDelta: { culturalDepth: +18, designEdge: +16 }
        },
        right: {
          id: 'redchurch_studios',
          label: 'DESIGN STUDIOS',
          subLabel: 'Redchurch Street',
          whisper: 'Independent fashion ateliers, ceramics and minimalist coffee bars.',
          photo: '/media/london/shoreditch/b1-right.jpg',
          soundProfile: 'courtyard',
          crowdPct: 49,
          subCategory: 'zero_chain_courtyard',
          dispersionType: 'spatial_dispersion',
          corridorId: 'redchurch-street',
          vectorDelta: { dispersion: +22, designEdge: +22 }
        },
        creatorSide: 'right',
        creatorIntensity: 0.87
      },
      time: {
        beatLabel: '02 / 04 · Atmosphere',
        storyWhisper: 'When does Shoreditch feel most alive?',
        category: 'atmosphere_rhythm',
        type: 'sun',
        left: {
          id: 'columbia_morning',
          label: 'FLOWER MORNING',
          subLabel: 'Columbia Road',
          whisper: 'Buckets of eucalyptus, cockney stall calls and warm cinnamon buns.',
          photo: '/media/london/shoreditch/b2-left.jpg',
          soundProfile: 'mist',
          crowdPct: 56,
          subCategory: 'morning_river_calm',
          dispersionType: 'temporal_dispersion',
          vectorDelta: { diurnalPeak: -16, culturalDepth: +16 }
        },
        right: {
          id: 'shoreditch_dusk',
          label: 'EAST END DUSK',
          subLabel: 'Shoreditch High St',
          whisper: 'Warehouse windows glowing as rooftop decks and listening bars open.',
          photo: '/media/london/shoreditch/b2-right.jpg',
          soundProfile: 'golden',
          crowdPct: 44,
          subCategory: 'twilight_waterfront',
          dispersionType: 'temporal_dispersion',
          vectorDelta: { diurnalPeak: +22, designEdge: +12 }
        },
        creatorSide: 'left',
        creatorIntensity: 0.86
      },
      wander: {
        beatLabel: '03 / 04 · Discovery',
        storyWhisper: 'Where would you rather lose an hour?',
        category: 'makers_retail',
        left: {
          id: 'spitalfields_makers',
          label: 'INDIE MAKERS',
          subLabel: 'Old Spitalfields',
          whisper: 'Independent designers, printmakers and Georgian Huguenot streets.',
          photo: '/media/london/shoreditch/b3-left.jpg',
          soundProfile: 'courtyard',
          crowdPct: 53,
          subCategory: 'zero_chain_courtyard',
          dispersionType: 'spatial_dispersion',
          vectorDelta: { dispersion: +20, designEdge: +16 }
        },
        right: {
          id: 'brick_lane_spice',
          label: 'BRICK LANE BUZZ',
          subLabel: 'Vintage & Beigels',
          whisper: '24-hour salt beef beigels, basement vintage racks and spice aromas.',
          photo: '/media/london/shoreditch/b3-right.jpg',
          soundProfile: 'crowd',
          crowdPct: 47,
          subCategory: 'seasonal_street_market',
          dispersionType: 'honey_pot',
          vectorDelta: { culturalDepth: +14, diurnalPeak: +12 }
        },
        creatorSide: 'left',
        creatorIntensity: 0.84
      },
      sleep: {
        beatLabel: '04 / 04 · Mood',
        storyWhisper: 'How should your night wind down?',
        category: 'stay_sanctuary',
        holdBackCreator: true,
        left: {
          id: 'arnold_circus_calm',
          label: 'QUIET CIRCUS',
          subLabel: 'Boundary Estate',
          whisper: 'Red-brick Arts & Crafts streets around a leafy Victorian bandstand.',
          photo: '/media/london/shoreditch/b4-left.jpg',
          soundProfile: 'rain',
          crowdPct: 49,
          subCategory: 'acoustic_quiet_retreat',
          dispersionType: 'spatial_dispersion',
          corridorId: 'arnold-circus',
          vectorDelta: { acousticCalm: +24, dispersion: +18 }
        },
        right: {
          id: 'listening_rooftop',
          label: 'LISTENING BAR',
          subLabel: 'Curtain Road & Rooftops',
          whisper: 'Hi-fi vinyl rooms, mezcal pours and skyline views.',
          photo: '/media/london/shoreditch/b4-right.jpg',
          soundProfile: 'lounge',
          crowdPct: 51,
          subCategory: 'craft_cocktail_bar',
          dispersionType: 'honey_pot',
          vectorDelta: { diurnalPeak: +20, designEdge: +16 }
        },
        creatorSide: 'left',
        creatorIntensity: 0.83
      }
    },
    stays: [
      {
        id: 'redchurch-townhouse',
        nuiteeHotelId: 'lp6559e524',
        name: 'Redchurch Townhouse',
        walkability: 'On Redchurch Street • 3 min to Arnold Circus',
        bestFor: 'Design Studios & Soho House Warmth',
        indicativeRate: 245,
        vibeMatchBase: 97,
        image: '/media/london/shoreditch/b1-right.jpg',
        loveThisIf: 'You want mid-century East London warmth, Cecconi’s downstairs and independent design shops literally outside the door.',
        avoidThisIf: 'You want a huge corporate resort pool.',
        vibeWalk: null
      },
      {
        id: 'boundary-shoreditch',
        nuiteeHotelId: 'lp88700',
        name: 'Boundary Shoreditch',
        walkability: '2 min to Redchurch Street • 3 min to Arnold Circus',
        bestFor: 'Designer Loft Rooms & Heated Rooftop',
        indicativeRate: 265,
        vibeMatchBase: 95,
        image: '/media/london/shoreditch/b4-left.jpg',
        loveThisIf: 'You love architect-designed rooms (each inspired by a different design icon) and a year-round rooftop terrace.',
        avoidThisIf: 'You prefer ultra-minimalist uniform hotel rooms.',
        vibeWalk: null
      }
    ],
    tours: [
      {
        id: 'shoreditch-street-art-design',
        name: 'Brick Lane Street Art to Redchurch Studios Walk',
        category: 'Street Art & Design Trail',
        duration: '90 mins • Guided',
        price: 26,
        image: '/media/london/shoreditch/b1-left.jpg',
        whyShort: 'Connects hidden alley murals with Arnold Circus’s Arts & Crafts history and Redchurch Street’s independent makers.'
      }
    ],
    gems: [
      {
        id: 'arnold-circus-e2',
        name: 'Arnold Circus Bandstand',
        walkTime: '3 min north of Redchurch St',
        badge: 'Quiet East End Pocket',
        desc: 'A tranquil raised Victorian garden circled by red-brick Arts & Crafts flats and independent neighbourhood cafes.',
        image: '/media/london/shoreditch/b4-left.jpg'
      },
      {
        id: 'columbia-road-e2',
        name: 'Columbia Road Independent Shops',
        walkTime: '7 min walk from Shoreditch High St',
        badge: 'Zero-Chain Street',
        desc: 'Famous for Sunday flowers, and lined with independent ceramics, print galleries and bakeries tucked away from main roads.',
        image: '/media/london/shoreditch/b2-left.jpg'
      }
    ],
    faqs: [
      {
        q: 'Which part of Shoreditch is best if I want design without 2am club noise?',
        a: 'Base yourself around Redchurch Street and Arnold Circus (E2) — you are 3 minutes from Shoreditch High Street and Brick Lane, but surrounded by quiet independent studios and cafes.'
      },
      {
        q: 'When should I visit Columbia Road Flower Market to beat the crush?',
        a: 'Arrive between 08:30 and 10:00 on Sunday morning while stalls are full of eucalyptus and flowers and the Victorian lane is still walkable.'
      },
      {
        q: 'What are the best free things to do in Shoreditch E1 & E2?',
        a: 'Sit by the raised Victorian bandstand at Arnold Circus, hunt rotating street murals down Hanbury and Fashion Street, and browse Redchurch Street’s independent design studios.'
      },
      {
        q: 'How do Redchurch Townhouse and Boundary Shoreditch compare?',
        a: 'Redchurch Townhouse offers warm mid-century rooms right on Redchurch Street with Cecconi’s downstairs; Boundary Shoreditch features individually themed designer loft rooms and a year-round rooftop.'
      },
      {
        q: 'What are Columbia Road Christmas Wednesdays in Shoreditch?',
        a: 'Every Wednesday evening in December, Columbia Road’s Victorian independent shops stay open late with fairy lights, carol singing, independent makers and mulled wine — one of East London’s most atmospheric winter nights.'
      },
      {
        q: 'Which Shoreditch rooftops and dining spots are best in winter?',
        a: 'Boundary Shoreditch’s heated glass-roofed winter orangery offers City skyline views year-round, while Redchurch Street’s wood-fired kitchens, Brat and Dishoom anchor Shoreditch’s top dining picks.'
      },
      {
        q: 'Is Shoreditch easy to reach from central London and Eurostar?',
        a: 'Yes — Shoreditch High Street (Overground) and Liverpool Street (Elizabeth Line, Central, Circle, Metropolitan) are 3–8 minutes on foot, putting Heathrow and St Pancras within easy reach.'
      }
    ],
    illustrativeBenchmark: {
      sampleSizeLabel: '30-Day Field Benchmark (Illustrative)',
      demandVector: { dispersion: 82, acousticCalm: 60, culturalDepth: 88, diurnalPeak: 84, designEdge: 96, spendEthos: 85 },
      spatialDispersionPct: 71,
      temporalDispersionPct: 56,
      avgConviction: 0.86,
      avgDecisionMs: 2110,
      topCategoryPulse: [
        { category: 'makers_retail', subCategory: 'zero_chain_courtyard', label: 'Redchurch Street & Arnold Circus', sharePct: 70, conviction: 0.89, actionRatePct: 52 }
      ]
    }
  }
};
