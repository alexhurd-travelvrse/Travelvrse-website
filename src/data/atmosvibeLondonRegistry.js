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
    geo: { latitude: 51.4613, longitude: -0.3037 },
    heroPhoto: '/media/london/richmond.jpg?v=2',
    tagline: 'Deer-park dawn walks, towpath pubs, Georgian lanes and slow Sunday terraces.',
    loveThisIf: 'You want red-deer dawn walks in Richmond Park, historic towpath pubs, independent Georgian lanes and quiet country-feeling sleep just 20 minutes from Waterloo.',
    skipThisIf: 'You want late-night bars, clubs or Zone 1 museums outside your hotel door — Richmond winds down peacefully after 23:00.',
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
    destinationVibeSignature: {
      sleepAndSound: {
        headline: 'Whisper-quiet Georgian alleys & deer-park stillness after 22:00',
        summary: 'Apart from weekend afternoon queues at 28 The Green, Richmond’s hill terraces and Thames towpaths settle into genuine village calm (88/100 acoustic calm).'
      },
      designAndLight: {
        headline: '18th-century Georgian townhouses & England’s only legally protected view',
        summary: 'Red-brick Queen Anne lanes, glasshouses at Petersham Nurseries and wide sunlit Thames bends framed from Terrace Gardens.'
      },
      hostVibe: {
        headline: 'Local pub regulars, indie booksellers & unhurried riverside hospitality',
        summary: 'Zero central London rush — independent shopkeepers unlock 3.5m Paved Court shutters at 09:15 and pub bartenders treat newcomers like neighbours.'
      },
      bestTimeOfDay: '07:45–09:30 for mist & red deer in Richmond Park + quiet Paved Court, then 15:45–17:15 for Terrace Gardens dusk.',
      timeOfDayShift: {
        morning: '07:45–10:30 · Thames scullers on glassy water, red deer in Richmond Park mist and shutter-opening espressos in Paved Court.',
        goldenHour: '15:30–17:30 · Turner’s legally protected Thames bend vista from Terrace Gardens and fireside tables across Richmond Green.',
        afterDark: '18:30–22:30 · Candlelit glasshouse or fire-cooked Bridge Street dining and early, tranquil residential sleep.'
      }
    },
    dispersionCorridors: [
      { id: 'coach-and-horses', name: 'The Coach & Horses & North Green', walkFromPeak: '60m across Richmond Green', category: 'food_drink', subCategory: 'independent_pub' },
      { id: 'petersham-meadows', name: 'Petersham Meadows & Nurseries', walkFromPeak: '15 min flat towpath walk', category: 'nature_water', subCategory: 'morning_river_calm' },
      { id: 'paved-court', name: 'Paved Court Independent Alley', walkFromPeak: '2 min off George Street', category: 'makers_retail', subCategory: 'zero_chain_courtyard' }
    ],
    storyBeats: {
      culture: {
        beatLabel: '01 / 04 · Scene',
        storyWhisper: 'Signature wilderness landmark or tucked-away local green?',
        category: 'nature_water',
        left: {
          id: 'deer_park',
          label: 'ICONIC HIGHLIGHT',
          subLabel: 'Richmond Park & River',
          whisper: 'Ancient oaks, red deer in morning mist and the Thames Valley view.',
          photo: '/seasonal/richmond/richmond-park-deer.jpg',
          soundProfile: 'mist',
          crowdPct: 58,
          subCategory: 'morning_river_calm',
          dispersionType: 'spatial_dispersion',
          sceneLean: 'iconic',
          trendTagId: 'seasonal_walks_views',
          vectorDelta: { acousticCalm: +20, dispersion: +14 }
        },
        right: {
          id: 'georgian_green',
          label: 'INDIE DISCOVERY',
          subLabel: 'Richmond Green & Lanes',
          whisper: '18th-century townhouses, quiet pub doorways and hidden zero-chain alleys.',
          photo: '/media/london/richmond/b1-right.jpg?v=3',
          soundProfile: 'courtyard',
          crowdPct: 42,
          subCategory: 'zero_chain_courtyard',
          dispersionType: 'spatial_dispersion',
          sceneLean: 'insider',
          trendTagId: 'hidden_gems',
          corridorId: 'coach-and-horses',
          vectorDelta: { culturalDepth: +18, dispersion: +18 }
        },
        creatorSide: 'right',
        creatorIntensity: 0.85
      },
      time: {
        beatLabel: '02 / 04 · Energy',
        storyWhisper: 'What pace of energy do you want?',
        category: 'atmosphere_rhythm',
        type: 'sun',
        left: {
          id: 'towpath_dawn',
          label: 'STILL & SPACIOUS',
          subLabel: 'Quiet towpaths & riverside meadows',
          whisper: 'Room to breathe beside cattle pastures, rowers and calm waterside air.',
          photo: '/media/london/richmond/b2-left.jpg?v=3',
          soundProfile: 'mist',
          crowdPct: 46,
          subCategory: 'morning_river_calm',
          dispersionType: 'temporal_dispersion',
          arousalPref: 'low',
          trendTagId: 'slow_mornings',
          corridorId: 'petersham-meadows',
          vectorDelta: { diurnalPeak: -20, acousticCalm: +18 }
        },
        right: {
          id: 'hilltop_dusk',
          label: 'LIVELY & STIMULATING',
          subLabel: 'Bridge terraces & pub warmth',
          whisper: 'Vibrant riverside tables, buzzing village pubs and animated evening light.',
          photo: '/assets/vibe-match/richmond-dusk-terraces.jpg?v=2',
          soundProfile: 'golden',
          crowdPct: 54,
          subCategory: 'twilight_waterfront',
          dispersionType: 'temporal_dispersion',
          arousalPref: 'high',
          trendTagId: 'rooftop_sunset_views',
          vectorDelta: { diurnalPeak: +18, culturalDepth: +12 }
        },
        creatorSide: 'left',
        creatorIntensity: 0.84
      },
      wander: {
        beatLabel: '03 / 04 · Experience',
        storyWhisper: 'Would you rather explore or join in?',
        category: 'makers_retail',
        left: {
          id: 'paved_court',
          label: 'EXPLORE AT YOUR PACE',
          subLabel: 'Paved Court & Park Trails',
          whisper: '3.5-metre Georgian passages, vintage watchmakers and botanical glasshouses.',
          photo: '/media/london/richmond/b3-left.jpg',
          soundProfile: 'courtyard',
          crowdPct: 52,
          subCategory: 'zero_chain_courtyard',
          dispersionType: 'spatial_dispersion',
          experienceStyle: 'explore',
          trendTagId: 'hidden_courtyards',
          corridorId: 'paved-court',
          vectorDelta: { dispersion: +24, designEdge: +14 }
        },
        right: {
          id: 'river_terraces',
          label: 'JOIN IN THE BUZZ',
          subLabel: 'Riverside Tables & Markets',
          whisper: 'Open kitchen fire at Tower House, Heron Square stalls and lively pub rooms.',
          photo: '/assets/vibe-match/richmond-market-tables.jpg',
          soundProfile: 'crowd',
          crowdPct: 48,
          subCategory: 'twilight_waterfront',
          dispersionType: 'honey_pot',
          experienceStyle: 'participate',
          trendTagId: 'food_drink_finds',
          vectorDelta: { dispersion: -10, spendEthos: +12 }
        },
        creatorSide: 'left',
        creatorIntensity: 0.88
      },
      sleep: {
        beatLabel: '04 / 04 · Stay Aesthetic',
        storyWhisper: 'Which room aesthetic feels like you?',
        category: 'stay_sanctuary',
        left: {
          id: 'glasshouse_calm',
          label: 'MINIMAL & REFINED',
          subLabel: 'Georgian spa calm & light rooms',
          whisper: 'Soft daylight over parkland hills, thermal hydrotherapy and serene interiors.',
          photo: 'https://static.cupid.travel/hotels/ex_f8629f02_z.jpg',
          soundProfile: 'rain',
          crowdPct: 51,
          subCategory: 'acoustic_quiet_retreat',
          dispersionType: 'spatial_dispersion',
          stayAesthetic: 'minimal_refined',
          trendTagId: 'quiet_escapes',
          corridorId: 'petersham-meadows',
          vectorDelta: { acousticCalm: +24, spendEthos: +14 }
        },
        right: {
          id: 'fireside_pub',
          label: 'CHARACTERFUL & LAYERED',
          subLabel: 'Victorian stone & pub heritage',
          whisper: '1865 Portland stone staircases, velvet lounge corners and historic townhouse charm.',
          photo: 'https://static.cupid.travel/hotels/609961051.jpg',
          soundProfile: 'lounge',
          crowdPct: 49,
          subCategory: 'craft_cocktail_bar',
          dispersionType: 'spatial_dispersion',
          stayAesthetic: 'characterful_layered',
          trendTagId: 'design_led_hotels',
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
        address: 'Nightingale Lane, Richmond, London',
        postcode: 'TW10 6UZ',
        officialUrl: 'https://www.petershamhotel.co.uk/',
        stayFormat: 'Boutique Hotel',
        walkability: '3 min to Petersham Meadows • 10 min to Richmond Bridge',
        bestFor: 'Hilltop River Views & Classic Calm',
        indicativeRate: 235,
        vibeMatchBase: 96,
        image: 'https://static.cupid.travel/hotels/609961051.jpg',
        loveThisIf: 'You want sweeping Thames bend views from a Victorian hilltop landmark right beside the flat towpath walk to Petersham Nurseries.',
        avoidThisIf: 'You want late-night central London bars outside your front door — Richmond is peacefully quiet after 11pm.',
        moodTags: ['unwind', 'awe', 'nostalgia', 'connect'],
        iconicFit: 88,
        localCharacterFit: 84,
        interestTags: ['food_drink'],
        stayAesthetic: 'characterful_layered',
        nostalgiaStayFit: 90,
        exclusionTraits: [],
        whoYoullMeet: 'Weekend couples escaping central London, architecture lovers and slow-morning walkers sipping coffee overlooking the Thames bend.',
        bestWindow: '15:30–17:15 · Protected Thames Bend Dusk',
        sensoryScores: { acousticCalm: 92, localCharacter: 89, designEdge: 78 },
        sixtyMetrePairing: 'Step down Nightingale Lane → 3 min onto Petersham Meadows → morning glasshouse coffee at Petersham Nurseries.',
        sleepAndSound: {
          headline: 'Hilltop meadow stillness & residential quiet past 22:00',
          bedroomQuiet: 'Set back on quiet Nightingale Lane above Petersham Meadows — bird-song mornings and tranquil sleep.',
          socialNoise: 'Gentle clink of wine glasses in The Petersham Restaurant; zero passing late-night road traffic.',
          roomTip: 'Choose a river-facing Deluxe Room on upper floors for Turner’s exact protected Thames bend view.'
        },
        designAndLight: {
          headline: '1865 Victorian Portland stone staircase & sunlit river conservatory',
          materials: 'Carved stone balustrades, traditional timber sash windows, warm cream linens and elevated terrace glass.',
          lightingMood: 'Soft morning sun bouncing off Petersham Meadows and golden afternoon glow across the dining room.'
        },
        timeOfDayShift: {
          morning: '08:00–10:30 · Coffee overlooking the cattle-grazed meadows before stepping onto the Thames towpath.',
          goldenHour: '15:30–17:30 · Watching the sky turn pink above the Thames bend from the terrace or Terrace Gardens steps away.',
          afterDark: '19:30–Late · Unhurried dinner in The Petersham Restaurant followed by deep hilltop sleep calm.'
        },
        hostVibe: {
          archetype: 'Traditional English country-house hosts with warm West London polish',
          warmthVerdict: 'Gracious, unhurried & quietly attentive',
          servicePacing: 'Unhurried afternoon-tea and classic dining room rhythm.',
          arrivalTip: 'Ask reception for the walking shortcut down Nightingale Lane straight onto the Petersham Nurseries towpath.'
        },
        onsiteVenues: [
          {
            id: 'petersham-river-terrace',
            name: 'The Petersham Restaurant & River Terrace',
            tag: 'Thames Panorama',
            bestWindow: '15:30–17:30 · Afternoon Dusk View',
            note: 'Glass-fronted dining room and sweeping balcony overlooking the legally protected bend of the Thames.',
            photo: 'https://static.cupid.travel/hotels/66613741.jpg'
          }
        ],
        faqs: [
          {
            q: 'Are the views from The Petersham Hotel protected?',
            a: 'Yes — its elevated terrace overlooks the exact Thames bend and Petersham Meadows protected by the 1902 Act of Parliament.'
          },
          {
            q: 'Can you walk to Petersham Nurseries from The Petersham Hotel?',
            a: 'Yes — take Nightingale Lane straight beside the hotel onto Petersham Meadows for a flat 10–12 minute walk.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'harbour-hotel-richmond',
        nuiteeHotelId: 'lp4fa39',
        name: 'Harbour Hotel Richmond',
        address: '152–158 Richmond Hill, Richmond, London',
        postcode: 'TW10 6RP',
        officialUrl: 'https://www.harbourhotels.co.uk/richmond',
        stayFormat: 'Boutique Hotel',
        walkability: '2 min to Richmond Park Gate • 8 min to the Green',
        bestFor: 'Deer-Park Mornings & Spa Restore',
        indicativeRate: 215,
        vibeMatchBase: 94,
        image: 'https://static.cupid.travel/hotels/ex_5a6596a4_z.jpg',
        loveThisIf: 'You want to step straight into Richmond Park at 8am for mist and deer, then unwind in an indoor spa.',
        avoidThisIf: 'You prefer being down on the flat riverside rather than up on Richmond Hill.',
        moodTags: ['unwind', 'awe', 'connect'],
        iconicFit: 74,
        localCharacterFit: 82,
        stayAesthetic: 'minimal_refined',
        nostalgiaStayFit: 58,
        exclusionTraits: [],
        whoYoullMeet: 'Dawn trail runners, wellness weekenders in spa robes and Kew Gardens visitors pairing botanical walks with hydrotherapy.',
        bestWindow: '07:45–09:30 · Mist & Red Deer at Richmond Gate',
        sensoryScores: { acousticCalm: 90, localCharacter: 82, designEdge: 86 },
        sixtyMetrePairing: '2 min uphill to Richmond Gate for dawn deer → back for a sauna reset → golden-hour stroll to Terrace Gardens.',
        sleepAndSound: {
          headline: 'Quiet Georgian hill setting steps from Richmond Park’s woodland calm',
          bedroomQuiet: 'Tucked near the top of Richmond Hill where passing traffic drops steeply after dinner.',
          socialNoise: 'Relaxed dinner murmur inside The Gate restaurant; calm spa sanctuary downstairs.',
          roomTip: 'Request a garden-side or upper-floor room away from Richmond Hill’s road side for maximum dawn quiet.'
        },
        designAndLight: {
          headline: '18th-century Georgian frontage with warm contemporary spa luxury',
          materials: 'Period sash brickwork, velvet banquettes, stone hydrotherapy pools and manicured garden courtyard.',
          lightingMood: 'Crisp parkland morning light outside balanced with cocooned candlelit spa calm below.'
        },
        timeOfDayShift: {
          morning: '07:45–10:00 · Walk 2 minutes into Richmond Park mist to spot red deer before warming up with spa coffee.',
          goldenHour: '16:00–18:30 · Slip into the thermal sauna and hydrotherapy pool while dusk settles over the hill.',
          afterDark: '19:30–Late · Seasonal grill dishes inside The Gate or a flat stroll down to Bridge Street.'
        },
        hostVibe: {
          archetype: 'Restorative spa hosts & upbeat weekend dining crew',
          warmthVerdict: 'Easygoing wellness polish — robes welcome in the spa zone',
          servicePacing: 'Unhurried retreat cadence built around parkland walks and thermal resets.',
          arrivalTip: 'Book your HarSPA thermal slot when reserving your room on weekends — morning post-deer sessions fill fastest.'
        },
        onsiteVenues: [
          {
            id: 'harbour-spa-richmond',
            name: 'HarSPA Thermal Suite & The Gate Dining Room',
            tag: 'Wellness & Fireplace Lounge',
            bestWindow: '15:30–18:00 · Post-Walk Sauna & Hydrotherapy',
            note: 'Indoor 20m pool, hydrotherapy spa, sauna and conservatory dining room steps from Richmond Park.',
            photo: 'https://static.cupid.travel/hotels/ex_28a4665d_z.jpg'
          }
        ],
        faqs: [
          {
            q: 'How close is Harbour Hotel Richmond to Richmond Park?',
            a: 'Richmond Gate (the main pedestrian/park entrance for spotting red deer) is just a 2-minute walk up Richmond Hill.'
          },
          {
            q: 'Does Harbour Hotel Richmond include a spa and pool?',
            a: 'Yes — guests have access to HarSPA featuring an indoor swimming pool, hydrotherapy pool, sauna and steam room.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'the-orange-tree',
        nuiteeHotelId: 'lp655a58f7',
        name: 'The Orange Tree Boutique Rooms',
        address: '45 Kew Road, Richmond, London',
        postcode: 'TW9 2NQ',
        officialUrl: 'https://www.orangetreerichmond.co.uk/',
        stayFormat: 'Pub with Rooms',
        walkability: '4 min to Richmond Station • 6 min to Richmond Green',
        bestFor: 'Village Pub Warmth & Easy Tube Access',
        indicativeRate: 175,
        vibeMatchBase: 92,
        image: 'https://static.cupid.travel/hotels/250254714.jpg',
        loveThisIf: 'You want a lively independent pub downstairs and a 20-minute District Line / Overground hop into central London.',
        avoidThisIf: 'You want river views from your bedroom window.',
        moodTags: ['connect', 'curiosity', 'nostalgia'],
        iconicFit: 58,
        localCharacterFit: 94,
        interestTags: ['food_drink'],
        stayAesthetic: 'characterful_layered',
        nostalgiaStayFit: 86,
        exclusionTraits: ['lively_street'],
        whoYoullMeet: 'Orange Tree Theatre regulars grabbing pre-show pints, locals debating rugby and independent travellers who prefer character over chains.',
        bestWindow: '18:30–21:30 · Pre-Theatre Pub Glow',
        sensoryScores: { acousticCalm: 68, localCharacter: 93, designEdge: 74 },
        sixtyMetrePairing: 'Cross the road to Orange Tree Theatre → 6 min flat walk to Paved Court indie bookshops and The Coach & Horses.',
        sleepAndSound: {
          headline: 'Sociable Victorian pub energy downstairs, cosy upper-floor boutique rooms',
          bedroomQuiet: 'Rooms sit upstairs away from the street bar, though gentle Friday–Saturday pub chatter carries late.',
          socialNoise: 'Warm West London pub buzz downstairs especially on theatre and rugby nights until 23:00.',
          roomTip: 'Light sleepers should request a top-floor rear room or bring earplugs on Twickenham rugby Saturdays.'
        },
        designAndLight: {
          headline: 'Historic 1890s Victorian pub tiles, mahogany bar & playful patterned bedrooms',
          materials: 'Etched Victorian pub glass, patterned boutique wallpapers, brass bedheads and deep velvet armchairs.',
          lightingMood: 'Amber pendant warmth around the main pub bar and cosy residential lamp light upstairs.'
        },
        timeOfDayShift: {
          morning: '08:30–10:30 · Crisp walk to Kew Gardens or 6 minutes across to Paved Court for early coffee.',
          goldenHour: '17:30–19:30 · Curtain-up buzz as actors and theatregoers fill the downstairs snug.',
          afterDark: '20:30–23:30 · Proper Sunday-style pints, pub warmth and short 4-minute hop from Waterloo fast trains.'
        },
        hostVibe: {
          archetype: 'Warm West London pub landlords & theatre-street regulars',
          warmthVerdict: 'Sociable, chatty & unmistakably local',
          servicePacing: 'Fast, welcoming pub hospitality without stiff check-in formalities.',
          arrivalTip: 'Check what is playing at the intimate Orange Tree Theatre directly across Clarence Street before you arrive.'
        },
        onsiteVenues: [
          {
            id: 'orange-tree-pub-bar',
            name: 'The Orange Tree Pub & Conservatory Dining',
            tag: 'Historic Victorian Pub',
            bestWindow: '18:00–21:30 · Pre-Theatre Pints & Roasts',
            note: 'Classic 1890s Kew Road local steps from Richmond Station and opposite the Orange Tree Theatre.',
            photo: 'https://static.cupid.travel/hotels/156418614.jpg'
          }
        ],
        faqs: [
          {
            q: 'Is The Orange Tree easy to reach from Central London or Kew Gardens?',
            a: 'Yes — Richmond Station (19 min fast train from Waterloo plus District Line) is a 4-minute walk, and Kew Gardens is 1 stop or a 20-minute flat walk.'
          },
          {
            q: 'Is The Orange Tree noisy at night?',
            a: 'It sits above a beloved local Victorian pub so evenings are lively, especially on weekends and Twickenham rugby days — ideal if you love pub atmosphere.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'bingham-riverhouse',
        nuiteeHotelId: 'lp57f4f',
        name: 'Bingham Riverhouse',
        address: '61–63 Petersham Road, Richmond, London',
        postcode: 'TW10 6UT',
        officialUrl: 'https://www.binghamriverhouse.com/',
        stayFormat: 'Boutique Hotel',
        walkability: 'Direct on Thames Towpath • 8 min to Richmond Bridge',
        bestFor: 'Riverside Townhouse & Wellness Calm',
        indicativeRate: 245,
        vibeMatchBase: 96,
        image: 'https://static.cupid.travel/hotels/14342682.jpg',
        loveThisIf: 'You want an intimate Georgian riverside townhouse with copper roll-top baths, a garden terrace and direct towpath walks towards Petersham.',
        avoidThisIf: 'You want a large full-service hotel with a basement swimming pool — Bingham feels more like a private riverside members’ house.',
        moodTags: ['unwind', 'connect', 'nostalgia', 'awe'],
        iconicFit: 78,
        localCharacterFit: 94,
        interestTags: ['food_drink', 'parks_water'],
        stayAesthetic: 'characterful_layered',
        nostalgiaStayFit: 82,
        exclusionTraits: [],
        whoYoullMeet: 'Wellness-minded couples, West London creatives and slow-morning guests lingering over garden breakfasts beside the Thames.',
        bestWindow: '08:30–10:30 · Garden Coffee & Glassy River Bend',
        sensoryScores: { acousticCalm: 90, localCharacter: 94, designEdge: 88 },
        sixtyMetrePairing: 'Step straight out onto Petersham Road towpath → 12 min flat riverside walk to Petersham Meadows & Nurseries.',
        sleepAndSound: {
          headline: 'Tucked riverside townhouse calm above slow Thames water',
          bedroomQuiet: 'River-facing bedrooms open to gentle water movement and morning birdsong rather than city traffic.',
          socialNoise: 'Warm supper chatter in the ground-floor Riverhouse Restaurant settling smoothly before late evening.',
          roomTip: 'Request a River View bedroom on an upper floor for private Thames terrace energy and morning light.'
        },
        designAndLight: {
          headline: 'Bohemian Georgian townhouse with copper baths & garden deck',
          materials: 'Natural linen upholstery, hand-forged copper bathtubs, reclaimed oak floors and soft botanical wallpapers.',
          lightingMood: 'Warm southern daylight across the river terrace shifting to candlelit intimacy at dusk.'
        },
        timeOfDayShift: {
          morning: '08:00–10:30 · Quiet riverside coffee and yoga before the towpath runners fade out.',
          goldenHour: '16:00–18:00 · Aperitifs overlooking the swans and low autumn reflections along Petersham Reach.',
          afterDark: '19:30–23:00 · Candlelit seasonal supper downstairs followed by tranquil townhouse sleep.'
        },
        hostVibe: {
          archetype: 'Independent boutique riverhouse hosts with warm neighbourhood roots',
          warmthVerdict: 'Personal, unpretentious & deeply restorative',
          servicePacing: 'Relaxed townhouse hospitality that feels like staying at a stylish friend’s home.',
          arrivalTip: 'Ask about seasonal riverhouse supper clubs and morning breathwork sessions in the garden studio.'
        },
        onsiteVenues: [
          {
            id: 'bingham-riverhouse-restaurant',
            name: 'Riverhouse Restaurant & Thames Terrace',
            tag: 'Thames Dining',
            bestWindow: '16:00–18:30 · Riverfront Terrace Dusk',
            note: 'Seasonal British dining room opening directly onto a leafy balcony hanging right above the Thames towpath.',
            photo: 'https://static.cupid.travel/hotels/14342682.jpg'
          }
        ],
        faqs: [
          {
            q: 'Is Bingham Riverhouse directly on the River Thames?',
            a: 'Yes — its terraced garden backs straight onto the Richmond towpath between Richmond Bridge and Petersham Meadows.'
          },
          {
            q: 'How far is Bingham Riverhouse from Richmond Station?',
            a: 'It is roughly a 14-minute flat walk through Richmond town centre and along the riverfront.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'richmond-hill-hotel',
        nuiteeHotelId: 'lp10dfdf',
        name: 'Richmond Hill Hotel',
        address: '144–150 Richmond Hill, Richmond, London',
        postcode: 'TW10 6RW',
        officialUrl: 'https://www.richmondhill.co.uk/',
        stayFormat: 'Boutique Hotel',
        walkability: '2 min to Richmond Park Gate • 4 min to Terrace Gardens',
        bestFor: 'Georgian Hilltop Charm & Park Walks',
        indicativeRate: 165,
        vibeMatchBase: 92,
        image: 'https://static.cupid.travel/hotels/178181010.jpg',
        loveThisIf: 'You want classic Georgian hilltop architecture directly across from Richmond Park with smart refreshed Hill Collection bedrooms.',
        avoidThisIf: 'You want to be right beside the Tube station — Richmond Hill is a brisk 15-minute uphill walk from the town centre.',
        moodTags: ['unwind', 'connect', 'nostalgia'],
        iconicFit: 80,
        localCharacterFit: 85,
        interestTags: ['parks_water', 'food_drink'],
        stayAesthetic: 'minimal_refined',
        nostalgiaStayFit: 68,
        exclusionTraits: [],
        whoYoullMeet: 'Weekend walkers, families visiting Kew and Richmond Park, and couples pairing hilltop pub lunches with park trails.',
        bestWindow: '08:00–10:00 · Park Gate Mist & Morning Coffee',
        sensoryScores: { acousticCalm: 89, localCharacter: 84, designEdge: 82 },
        sixtyMetrePairing: 'Cross the road into Richmond Gate → loop Pembroke Lodge ridge → stroll down to Terrace Gardens for dusk.',
        sleepAndSound: {
          headline: 'Quiet Georgian terrace perched beside Richmond Park',
          bedroomQuiet: 'Set well above town-centre nightlife right beside 2,500 acres of quiet Royal Park woodland.',
          socialNoise: 'Easygoing weekend brunch buzz in 144 On The Hill restaurant; hushed bedroom corridors upstairs.',
          roomTip: 'Book a Hill Collection room for lighter contemporary styling and quieter upper-floor acoustics.'
        },
        designAndLight: {
          headline: '18th-century Georgian townhouse with contemporary wings',
          materials: 'White stucco facades, heritage muted greens, herringbone timber floors and crisp minimalist textiles.',
          lightingMood: 'Bright hilltop daylight sweeping across the bar lounge and serene warm sconces after sunset.'
        },
        timeOfDayShift: {
          morning: '07:45–10:00 · Early red-deer walk through Richmond Gate before returning for breakfast.',
          goldenHour: '15:30–17:15 · Short 4-minute walk to Turner’s protected Thames view at Terrace Gardens.',
          afterDark: '19:00–22:30 · Relaxed supper at 144 On The Hill followed by quiet hillside sleep.'
        },
        hostVibe: {
          archetype: 'Welcoming country-edge London hotel team',
          warmthVerdict: 'Friendly, spacious & easygoing',
          servicePacing: 'Comfortable full-service rhythm geared towards weekend walkers and families.',
          arrivalTip: 'Ask reception for the loop map combining Richmond Gate, Isabella Plantation and Nightingale Lane.'
        },
        onsiteVenues: [
          {
            id: '144-on-the-hill',
            name: '144 On The Hill Restaurant & Bar',
            tag: 'Hilltop Bar',
            bestWindow: '12:30–15:30 · Post-Park Lunch & Drinks',
            note: 'Bright Georgian dining room and outdoor terrace just steps from Richmond Park’s main hilltop entrance.',
            photo: 'https://static.cupid.travel/hotels/178181010.jpg'
          }
        ],
        faqs: [
          {
            q: 'How close is Richmond Hill Hotel to Richmond Park?',
            a: 'Richmond Gate is a 2-minute walk across the top of Richmond Hill, giving immediate access to deer trails.'
          },
          {
            q: 'What is the difference between Hill Collection and Georgian rooms?',
            a: 'Hill Collection rooms feature a sleeker modern redesign, while Georgian rooms preserve classic period proportions.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'coach-and-horses-kew',
        nuiteeHotelId: 'lp61609',
        name: 'Coach & Horses Hotel, Kew Green',
        address: '8 Kew Green, Kew, Richmond, London',
        postcode: 'TW9 3BH',
        officialUrl: 'https://www.coachhotelkew.co.uk/',
        stayFormat: 'Pub with Rooms',
        walkability: '2 min to Kew Gardens Elizabeth Gate • 5 min to Thames Path',
        bestFor: 'Historic 1770s Coaching Inn Opposite Kew Green',
        indicativeRate: 155,
        vibeMatchBase: 91,
        image: 'https://static.cupid.travel/hotels/175543259.jpg',
        loveThisIf: 'You want a 1770s village coaching inn directly on leafy Kew Green, two minutes from Kew Gardens and an easy riverside walk into Richmond.',
        avoidThisIf: 'You want a modern glass spa hotel — this is an authentic, warm Young’s pub with boutique rooms upstairs.',
        moodTags: ['unwind', 'nostalgia', 'connect'],
        iconicFit: 74,
        localCharacterFit: 95,
        interestTags: ['parks_water', 'food_drink'],
        stayAesthetic: 'characterful_layered',
        nostalgiaStayFit: 92,
        exclusionTraits: [],
        whoYoullMeet: 'Kew Gardens visitors, botanical walkers, Sunday-roast locals and dog walkers crossing Kew Green.',
        bestWindow: '08:30–10:30 · Kew Green Morning Calm & Garden Walk',
        sensoryScores: { acousticCalm: 86, localCharacter: 95, designEdge: 82 },
        sixtyMetrePairing: 'Step out onto Kew Green → 2 minutes to Kew Gardens Elizabeth Gate or 5 minutes north to the flat Thames Path towards Richmond.',
        sleepAndSound: {
          headline: 'Quiet leafy village green with classic inn warmth',
          bedroomQuiet: 'Refurbished upstairs bedrooms overlook Kew Green or the quiet rear courtyard.',
          socialNoise: 'Cheerful pub garden hum on sunny weekend afternoons, settling into peaceful village calm by 22:30.',
          roomTip: 'Request a Kew Green view room for soft morning light over the cricket pitch.'
        },
        designAndLight: {
          headline: 'Georgian coaching inn proportions & warm heritage fabrics',
          materials: 'Original timber beams, heritage patterned headboards, brass fittings and an inviting walled garden.',
          lightingMood: 'Warm fireside tavern glow downstairs and sunlit village-green views upstairs.'
        },
        timeOfDayShift: {
          morning: '08:30–10:00 · Coffee looking out over Kew Green before Kew Gardens opens its gates.',
          goldenHour: '16:30–18:30 · Post-walk pints by the fire or in the sheltered rear pub garden.',
          afterDark: '19:00–22:00 · Seasonal British pub supper before a peaceful village-green night.'
        },
        hostVibe: {
          archetype: 'Warm West London pub hosts',
          warmthVerdict: 'Friendly, relaxed & genuinely local',
          servicePacing: 'Unhurried British pub hospitality from breakfast through evening pints.',
          arrivalTip: 'Kew Bridge rail and Kew Gardens District Line are both an easy flat walk away.'
        },
        onsiteVenues: [
          {
            id: 'coach-kew-dining',
            name: 'Coach & Horses Pub & Conservatory Garden',
            tag: 'Historic Pub',
            bestWindow: '17:00–21:00 · Fireside Supper & Ales',
            note: '1770s coaching inn serving seasonal British plates and cask ales directly beside Kew Green.',
            photo: 'https://static.cupid.travel/hotels/622633647.jpg'
          }
        ],
        faqs: [
          {
            q: 'How far is Coach & Horses Hotel from Kew Gardens?',
            a: 'Elizabeth Gate at Royal Botanic Gardens, Kew is a flat 2-minute walk across Kew Green.'
          }
        ],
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
        moodTags: ['awe', 'connect', 'play'],
        iconicFit: 92,
        localCharacterFit: 72,
        interestTags: ['parks_water', 'art_culture'],
        sensoryScores: { acousticCalm: 74, localCharacter: 90, designEdge: 95 },
        bestWindow: '17:00–19:30 · Full Night Darkness Across Palm House Pond',
        whoYoullMeet: 'Couples, families and winter photographers beneath illuminated botanical glasshouses.',
        hostVibe: {
          archetype: 'Self-paced botanical light festival curated by Kew Gardens',
          warmthVerdict: 'Magical, crisp & family-friendly without commercial kitsch',
          localTip: 'Book the 17:20 or 18:00 slot so sky darkness lets every laser and treetop light pop cleanly.'
        },
        timeOfDayShift: {
          goldenHour: '16:30–17:30 · First wave enters as twilight settles behind Victoria Gate.',
          afterDark: '18:00–21:00 · Peak mirror reflections over the Palm House water finale.'
        },
        insiderTip: 'Take Victoria Gate entrance (closest to Richmond Station) and stop by Kew Village’s independent wine bars afterwards.',
        skipThisIf: 'You do not have timed advance tickets — December evenings consistently sell out weeks early.',
        image: '/seasonal/richmond/kew-winter-lights.jpg',
        whyShort: 'Over one million lights and 30 installations including Squidsoup’s Infinite Choir at the Treetop Walkway and the Palm House Pond finale.'
      },
      {
        id: 'richmond-beyond-screen',
        name: 'Richmond Green, Paved Court & Petersham Towpath Walk',
        category: 'Curator Audio Trail',
        duration: '90 mins • Self-Guided',
        price: 16,
        moodTags: ['curiosity', 'nostalgia', 'unwind'],
        iconicFit: 48,
        localCharacterFit: 97,
        interestTags: ['indie_shops', 'parks_water'],
        nostalgiaDiscoveryFit: 92,
        sensoryScores: { acousticCalm: 86, localCharacter: 96, designEdge: 82 },
        bestWindow: '09:15–11:30 · Empty Shutters & Morning Towpath Calm',
        whoYoullMeet: 'Curious walkers deliberate about escaping the 250m screen-tourism loop into actual Georgian Richmond.',
        hostVibe: {
          archetype: 'Self-guided local audio trail led by @AlexCulture',
          warmthVerdict: 'Insider-paced storytelling that skips tourist queues',
          localTip: 'Pause 60 metres across the Green at The Coach & Horses rather than queuing outside The Prince’s Head.'
        },
        timeOfDayShift: {
          morning: 'Quiet alleys of Paved Court and Brewers Lane opening onto misty Richmond meadows.',
          midday: 'Lively cricket-green atmosphere and sunlit river path out toward Petersham Nurseries.'
        },
        insiderTip: 'Pair Paved Court and Golden Court early, then step straight down onto the flat towpath before lunch.',
        skipThisIf: 'You only want a selfie outside the Ted Lasso pub door and a quick tube back.',
        image: '/media/london/richmond/b3-left.jpg',
        whyShort: 'Links Georgian lanes, The Coach & Horses (60m off the tourist pinch-point) and the flat river path to Petersham Meadows.'
      },
      {
        id: 'richmond-park-dawn',
        name: 'Richmond Park Dawn Wildlife & Photography Walk',
        category: 'Morning Nature Walk',
        duration: '2 hrs • Small Group',
        price: 34,
        moodTags: ['unwind', 'awe'],
        iconicFit: 84,
        localCharacterFit: 88,
        interestTags: ['parks_water'],
        sensoryScores: { acousticCalm: 97, localCharacter: 95, designEdge: 80 },
        bestWindow: '07:45–09:45 · Low Valley Mist & Red Deer Herds',
        whoYoullMeet: 'Wildlife photographers, dawn walkers and Londoners craving silence inside 2,500 acres of ancient oaks.',
        hostVibe: {
          archetype: 'Quiet-footed park naturalist & photography guide',
          warmthVerdict: 'Patient, respectful & deeply attuned to wild deer habitats',
          localTip: 'Always stay at least 50 metres back from rutting or resting stags — a zoom lens gets the shot cleanly.'
        },
        timeOfDayShift: {
          morning: 'Golden low sunlight through mist, deer crossing open bracken and zero cyclists.',
          midday: 'Benches warm up around Isabella Plantation and Pembroke Lodge tea terrace.'
        },
        insiderTip: 'Wear waterproof walking boots — morning dew and meadow frost soak canvas trainers fast.',
        skipThisIf: 'You cannot make an early morning departure before 9am.',
        image: '/seasonal/richmond/richmond-park-deer.jpg',
        whyShort: 'Catches the ancient oak woodland and red deer herds at first light before weekend cyclists arrive.'
      }
    ],
    gems: [
      {
        id: 'tower-house-tw9',
        name: 'Tower House (Bridge Street Riverside)',
        address: '11 Bridge Street, Richmond, London',
        postcode: 'TW9 1TQ',
        schemaType: 'LocalBusiness',
        walkTime: '2 min from Richmond Bridge',
        badge: 'New Opening',
        moodTags: ['connect', 'expressive', 'play'],
        iconicFit: 74,
        localCharacterFit: 88,
        interestTags: ['food_drink'],
        desc: 'From the team behind Notting Hill’s Gold — plant-filled riverside dining room with a retracting glass roof and Mediterranean sharing plates cooked over fire.',
        whoYoullMeet: 'West London food insiders, stylish riverside diners and weekend groups sharing wood-fired plates under the glass roof.',
        bestWindow: '12:30–14:30 or 19:00–21:30 · Book 5 days ahead for weekends',
        insiderTip: 'Ask for a table near the open kitchen or river-facing glass edge — at dusk the Richmond Bridge arches light up right outside.',
        skipThisIf: 'You want a quick £12 walk-in pub lunch without booking.',
        sensoryScores: { acousticCalm: 62, localCharacter: 88, designEdge: 94 },
        soundAndAtmosphere: {
          headline: 'Wood-fire crackle & warm riverside dining-room energy',
          conversationEase: 'Vibrant neighbourhood buzz with soft greenery acoustics.',
          acousticNote: 'Quieter for relaxed weekday lunches; lively supper energy on Friday and Saturday nights.'
        },
        designAndSetting: {
          headline: 'Retractable glass ceiling, climbing greenery & open hearth kitchen',
          character: 'Lush riverside dining sanctuary overlooking Richmond Bridge arches.',
          lightingMood: 'Bright conservatory daylight transitioning to warm candlelight and kitchen flames at night.'
        },
        timeOfDayShift: {
          morning: 'Closed early — opens for leisurely sunlit lunches overlooking the bridge.',
          midday: 'Bright glass-roofed sharing plates and riverside bottles of natural wine.',
          evening: 'Fire-lit dining under the stars with Richmond Bridge glowing outside.'
        },
        hostVibe: {
          welcomeStyle: 'Polished Notting Hill Gold-alumni front-of-house team',
          warmthVerdict: 'Warm, confident & food-obsessed',
          localTip: 'Share two wood-fired starters and ask your server for their seasonal flatbread recommendation.'
        },
        faqs: [
          {
            q: 'Do you need to book Tower House Richmond in advance?',
            a: 'Yes — especially for Friday–Sunday lunches and evening tables near the river glass, book 5–7 days ahead.'
          }
        ],
        image: '/assets/vibe-match/richmond-market-tables.jpg'
      },
      {
        id: 'coach-and-horses-tw9',
        name: 'The Coach & Horses (29 The Green)',
        address: '29 The Green, Richmond, London',
        postcode: 'TW9 1LX',
        schemaType: 'BarOrPub',
        walkTime: '60m across Richmond Green',
        badge: 'Local Alternative',
        moodTags: ['connect', 'nostalgia', 'unwind', 'curiosity'],
        iconicFit: 54,
        localCharacterFit: 96,
        interestTags: ['food_drink'],
        nostalgiaDiscoveryFit: 90,
        desc: 'Tucked 60 metres across the Green from the busiest screen-tourism queues — proper pints, quiet tables and local character.',
        whoYoullMeet: 'Actual Richmond residents, off-duty theatre crew and dog walkers who deliberately bypass the Ted Lasso selfie queue.',
        bestWindow: '15:00–18:00 · Quiet Georgian Green Afternoon',
        insiderTip: 'Grab a window table facing Richmond Green — you get the exact same Georgian cricket-green view with zero queue.',
        skipThisIf: 'You specifically want the Ted Lasso TV-set photo outside The Prince’s Head.',
        sensoryScores: { acousticCalm: 78, localCharacter: 96, designEdge: 72 },
        soundAndAtmosphere: {
          headline: 'Unhurried snug conversation & clink of real ale glasses',
          conversationEase: 'Zero megaphones or tour-group overflow — effortless local pub chat.',
          acousticNote: '60 metres of open cricket grass isolates it completely from the busy corner of 28 The Green.'
        },
        designAndSetting: {
          headline: 'Georgian townhouse frontage overlooking 12 acres of open cricket green',
          character: 'Classic dark timber snug, heritage windows and courtyard seating out back.',
          lightingMood: 'Soft afternoon green light shifting to warm amber pub sconces by 16:30.'
        },
        timeOfDayShift: {
          morning: 'Calm Georgian street facade before lunchtime opening.',
          midday: 'Locals taking window tables facing the grass while tour groups queue 60m away.',
          evening: 'Warm fireside pints, Sunday roasts and relaxed West London regular energy.'
        },
        hostVibe: {
          welcomeStyle: 'Friendly neighbourhood publicans who pour proper cask pints',
          warmthVerdict: 'Welcoming, authentic & zero tourist gimmicks',
          localTip: 'Pair a pint here with a 2-minute stroll straight into Paved Court or Brewers Lane.'
        },
        faqs: [
          {
            q: 'Why go to The Coach & Horses instead of The Prince’s Head on Richmond Green?',
            a: 'It sits just 60 metres across the exact same Georgian Green with proper cask ales, window tables facing the pitch and zero selfie-tour queue.'
          }
        ],
        image: '/media/london/richmond/b1-right.jpg?v=3'
      },
      {
        id: 'paved-court-tw9',
        name: 'Paved Court Independent Passage',
        address: 'Paved Court, Richmond, London',
        postcode: 'TW9 1LZ',
        schemaType: 'TouristAttraction',
        walkTime: '2 min off George Street',
        badge: 'Indie Shops',
        moodTags: ['curiosity', 'nostalgia', 'unwind'],
        iconicFit: 52,
        localCharacterFit: 97,
        interestTags: ['indie_shops'],
        nostalgiaDiscoveryFit: 94,
        desc: 'A 3.5-metre Georgian walkway packed with independent bookshops, vintage watches and small cafes — zero high-street chains.',
        whoYoullMeet: 'Independent book collectors, watchmakers, local bakers unlocking shutters at 09:15 and curious solo wanderers.',
        bestWindow: '09:15–10:45 · Quiet Shutters-Up Window',
        insiderTip: 'Duck down parallel Brewers Lane and Golden Court afterwards — 90% of visitors miss the two sister alleys.',
        skipThisIf: 'You arrive at 2pm on a sunny Saturday expecting an empty lane.',
        sensoryScores: { acousticCalm: 80, localCharacter: 97, designEdge: 85 },
        soundAndAtmosphere: {
          headline: 'Footsteps on 3.5m Georgian paving & quiet morning coffee chatter',
          conversationEase: 'Pedestrian-only lane completely free of buses and cars.',
          acousticNote: 'Peaceful before 11:00; sociable Saturday shopping hum midday.'
        },
        designAndSetting: {
          headline: 'Narrow 18th-century alley of wooden shopfronts & sash bow windows',
          character: 'Zero-chain enclave linking George Street straight onto Richmond Green.',
          lightingMood: 'Dappled morning light slicing between heritage roofs and glowing shop windows by 16:00.'
        },
        timeOfDayShift: {
          morning: '09:15–10:45 · Independent bookshop and vintage watch shutters roll open in quiet calm.',
          midday: '12:00–16:30 · Peak independent browsing alongside Brewers Lane and Golden Court.',
          evening: '17:30–20:30 · Peaceful illuminated shortcut between the Green and George Street restaurants.'
        },
        hostVibe: {
          welcomeStyle: 'Lifelong independent shopkeepers, watchmakers & booksellers',
          warmthVerdict: 'Curious, chatty & proud of keeping chains out',
          localTip: 'Step into the narrow parallel sister lanes — Brewers Lane and Golden Court — for hidden antique dealers.'
        },
        faqs: [
          {
            q: 'What makes Paved Court in Richmond special?',
            a: 'It is a 3.5-metre-wide Georgian pedestrian passage lined exclusively with independent bookshops, cafés and vintage specialists just off George Street.'
          }
        ],
        image: '/media/london/richmond/b3-left.jpg'
      },
      {
        id: 'heron-square-market-tw9',
        name: 'Richmond Artisan Market at Heron Square',
        address: 'Heron Square, Richmond, London',
        postcode: 'TW9 1EP',
        schemaType: 'LocalBusiness',
        walkTime: '2 min from Richmond Bridge',
        badge: 'Dec Weekends',
        moodTags: ['connect', 'curiosity', 'play'],
        iconicFit: 58,
        localCharacterFit: 92,
        interestTags: ['food_drink', 'indie_shops'],
        desc: 'Open every Saturday and Sunday in December (10:30–16:00) with ethical small businesses, winter skincare, artisan jewellery, street food and fresh bakes.',
        whoYoullMeet: 'Local ceramicists, small-batch bakers, young families and riverside strollers hunting one-off winter gifts.',
        bestWindow: '10:30–12:15 · Fresh Bakes Before Midday Rush',
        insiderTip: 'Pair a hot mulled cider here with a 4-minute walk up Hill Street to Terrace Gardens for winter afternoon light.',
        skipThisIf: 'You are visiting midweek — the stalls only pop up on Saturdays and Sundays.',
        sensoryScores: { acousticCalm: 66, localCharacter: 91, designEdge: 82 },
        soundAndAtmosphere: {
          headline: 'Friendly courtyard market buzz steps off Richmond’s riverfront',
          conversationEase: 'Lively weekend chatter warmed by hot spiced cider and pastry stalls.',
          acousticNote: 'Enclosed square acoustics shelter the stalls from main bridge traffic.'
        },
        designAndSetting: {
          headline: 'Tucked cobbled square behind Whittaker Avenue’s historic facade',
          character: 'Ethical West London indie makers courtyard opening onto the riverside walkway.',
          lightingMood: 'Bright open winter morning sky with festive fairy lights at dusk.'
        },
        timeOfDayShift: {
          morning: '10:30–12:00 · Warm pastries right off the trays and unhurried chats with makers.',
          midday: '12:30–15:30 · Lively weekend crowd mingling between stalls and river benches.',
          evening: '16:00 onwards · Market packs away; riverside terrace bars light up beside Richmond Bridge.'
        },
        hostVibe: {
          welcomeStyle: 'Independent ceramicists, bakers & West London ethical makers',
          warmthVerdict: 'Personal maker-to-buyer warmth — learn who crafted every item',
          localTip: 'Chat with the small-batch bakers early before signature loaves and cinnamon buns sell out.'
        },
        faqs: [
          {
            q: 'When is Richmond Artisan Market at Heron Square open?',
            a: 'Every Saturday and Sunday (and weekly December festive weekends) from 10:30 to 16:00 right behind Richmond Riverside.'
          }
        ],
        image: '/assets/vibe-match/richmond-market-tables.jpg'
      },
      {
        id: 'petersham-meadows-tw9',
        name: 'Petersham Meadows & Nurseries Path',
        address: 'Petersham Meadows & Church Lane, Richmond',
        postcode: 'TW10 7AB',
        schemaType: 'Park',
        walkTime: '15 min flat towpath walk',
        badge: 'Protected View',
        moodTags: ['unwind', 'awe', 'nostalgia'],
        iconicFit: 80,
        localCharacterFit: 93,
        interestTags: ['parks_water', 'food_drink'],
        nostalgiaDiscoveryFit: 82,
        desc: 'Cattle-grazed river meadows beneath Richmond Hill leading straight to Petersham Nurseries’ glasshouse tea room.',
        whoYoullMeet: 'Morning rowers, botanical photographers, couples on unhurried walks and slow-food pilgrims heading to the glasshouses.',
        bestWindow: '08:30–11:00 · Soft Mist & Quiet Towpath',
        insiderTip: 'Walk from Richmond Bridge along the Thames Path rather than driving — the reveal of the cattle meadow beneath Richmond Hill is unforgettable.',
        skipThisIf: 'It has rained heavily and you are wearing suede — bring proper walking shoes.',
        sensoryScores: { acousticCalm: 95, localCharacter: 94, designEdge: 88 },
        soundAndAtmosphere: {
          headline: 'Thames water lapping wooden skiffs & meadow birdsong',
          conversationEase: 'Pure rural serenity inside Greater London — 95/100 acoustic calm.',
          acousticNote: 'Traffic disappears completely once you step past Richmond Bridge onto the towpath.'
        },
        designAndSetting: {
          headline: 'Belted Galloway cattle meadows leading into rustic botanical glasshouses',
          character: 'Uncut riverbank pasture framed by Richmond Hill oaks and candlelit greenhouse dining.',
          lightingMood: 'Luminous silver morning mist rising off the Thames turning to golden glasshouse glow.'
        },
        timeOfDayShift: {
          morning: '08:30–11:00 · Flat, misty towpath walk arriving just as Petersham Nurseries’ teahouse opens.',
          midday: '12:00–15:30 · Strollers, cyclists and botanical garden diners beneath vine-draped glass.',
          evening: '16:00–Dusk · Walk back up through the meadow under glowing Richmond Hill silhouettes.'
        },
        hostVibe: {
          welcomeStyle: 'Open riverside nature paired with Petersham Nurseries’ garden hosts',
          warmthVerdict: 'Earthy, unhurried & gently restorative',
          localTip: 'If the main glasshouse restaurant is booked out, step straight into the Tea House garden courtyard for soup, cake and pots of tea.'
        },
        faqs: [
          {
            q: 'Is Petersham Meadows free to walk through?',
            a: 'Yes — the flat Thames Path and Petersham Meadows walk between Richmond Bridge and Petersham Nurseries is completely public and free year-round.'
          }
        ],
        image: '/media/london/richmond/b2-left.jpg?v=3'
      },
      {
        id: 'terrace-gardens-richmond-hill',
        name: 'Terrace Gardens & Richmond Hill Protected View',
        address: 'Richmond Hill, Richmond, London',
        postcode: 'TW10 6RN',
        schemaType: 'Park',
        walkTime: '10 min up Richmond Hill',
        badge: 'Act of Parliament View',
        moodTags: ['awe', 'unwind', 'nostalgia'],
        iconicFit: 92,
        localCharacterFit: 86,
        interestTags: ['parks_water'],
        nostalgiaDiscoveryFit: 86,
        desc: 'Sloping Victorian terraced park below Richmond Hill framing England’s only view protected by an Act of Parliament — the sweeping bend painted by Turner.',
        whoYoullMeet: 'Dusk skyline watchers on wooden benches, dog walkers descending to the Thames and couples pausing before dinner on Hill Rise.',
        bestWindow: '15:30–17:00 · Uninterrupted Golden-Hour River Bend',
        insiderTip: 'Enter from the top terrace promenade beside The Petersham, then wind down through the sunken ornamental gardens straight to the riverside towpath.',
        skipThisIf: 'Steep hill climbs are tough for you — start at the top beside The Petersham Hotel and walk downhill only.',
        sensoryScores: { acousticCalm: 91, localCharacter: 95, designEdge: 87 },
        soundAndAtmosphere: {
          headline: 'Breeze in ancient oak canopies & calm bench contemplation',
          conversationEase: 'Hushed hilltop sanctuary far above George Street traffic.',
          acousticNote: 'One of the quietest panoramic viewpoints in London.'
        },
        designAndSetting: {
          headline: 'Listed Victorian terraced gardens overlooking untouched Thames woodland',
          character: 'Protected since the 1902 Act of Parliament so no tower block can ever spoil the sightline.',
          lightingMood: 'Unobstructed western sunset light blazing across the curved Thames.'
        },
        timeOfDayShift: {
          morning: '08:00–10:00 · Crisp morning panorama over mist-draped Petersham meadows.',
          midday: '12:00–15:00 · Sunny sheltered benches among ornamental trees and winding paths.',
          evening: '15:30–17:30 · Peak golden-hour glow — London’s quintessential sunset pause.'
        },
        hostVibe: {
          welcomeStyle: 'Free public Victorian hillside sanctuary open to all',
          warmthVerdict: 'Open, timeless & deeply proud of local conservation',
          localTip: 'Read the brass plaque on the Terrace Promenade showing the distant landmarks visible on clear days, from Windsor to Twickenham.'
        },
        faqs: [
          {
            q: 'Is Terrace Gardens Richmond Hill free to enter?',
            a: 'Yes — both the upper Terrace Promenade and the sloping Terrace Gardens leading down to the Thames Path are free and open daily from dawn to dusk.'
          }
        ],
        image: '/assets/vibe-match/richmond-dusk-terraces.jpg?v=2'
      },
      {
        id: 'richmond-green-tw9',
        name: 'Richmond Green & Maids of Honour Row',
        category: 'Historic Green & Georgian Rows',
        walkTime: '2 min off George Street · Steps to Old Palace Lane',
        badge: 'Historic Green & Terraces',
        moodTags: ['unwind', 'nostalgia', 'connect'],
        iconicFit: 82,
        localCharacterFit: 94,
        interestTags: ['parks_water', 'art_culture'],
        nostalgiaDiscoveryFit: 93,
        desc: 'Twelve flat acres of conservation turf framed by listed 18th-century townhouses, Old Palace Yard gateway arches and shaded lime-tree perimeter paths.',
        whoYoullMeet: 'Weekday dog walkers cutting away from George Street buses, bookshop browsers resting on perimeter benches and locals lingering across the grass after work.',
        bestWindow: '08:30–10:30 or 17:00–19:00 · Golden Brick Facades & Open Lawn',
        insiderTip: 'Enter along the south-west corner past Old Palace Yard rather than queueing near Paved Court — you get uninterrupted Georgian facades and a flat shortcut down Old Palace Lane straight to the Thames towpath.',
        skipThisIf: 'You want indoor high-street retail — this is an open lawn and residential heritage perimeter designed for slow walking.',
        sensoryScores: { acousticCalm: 87, localCharacter: 96, designEdge: 91 },
        soundAndAtmosphere: {
          headline: 'Open lawn acoustics & muted distant high-street hum',
          conversationEase: 'Generous grass expanse keeps footsteps and weekend chat naturally dispersed.',
          acousticNote: 'Significantly quieter than George Street two minutes east.'
        },
        designAndSetting: {
          headline: 'Early Georgian red-brick terraces & surviving Tudor palace gateway',
          character: 'Maids of Honour Row (1724) and Old Palace Yard give Richmond Green rare architectural continuity.',
          lightingMood: 'Low late-afternoon sun lighting the warm brick terraces along the western edge.'
        },
        timeOfDayShift: {
          morning: '08:00–10:30 · Dew on the grass, dog walkers and quiet coffee carry-outs on perimeter benches.',
          midday: '12:00–15:30 · Sunny lawn picnics and walkers cutting toward Old Palace Lane.',
          evening: '17:00–19:30 · Soft amber facade light and unhurried neighbourhood strolls before pub suppers.'
        },
        hostVibe: {
          welcomeStyle: 'Open civic green woven into everyday TW9 neighbourhood life',
          warmthVerdict: 'Open, residentially grounded & effortlessly calm',
          localTip: 'From the south-west gatehouse corner, follow Old Palace Lane 4 minutes south to hit the Thames Path without passing the busy bridge.'
        },
        faqs: [
          {
            q: 'Is Richmond Green free to visit and close to the river?',
            a: 'Yes — Richmond Green is open 24/7 with no entry fee, and Old Palace Lane leads directly from its south-west corner down to the Thames towpath in under four minutes.'
          }
        ],
        image: '/assets/richmond_ted_lasso.jpg'
      },
      {
        id: 'brewers-lane-richmond-tw9',
        name: 'Brewers Lane Independent Passage',
        category: 'Flagstone Micro-Alley',
        walkTime: '1 min between George Street & The Green',
        badge: 'Non-Touristy Indie Passage',
        moodTags: ['curiosity', 'nostalgia', 'connect'],
        iconicFit: 46,
        localCharacterFit: 97,
        interestTags: ['indie_shops', 'food_drink'],
        nostalgiaDiscoveryFit: 94,
        desc: 'Narrow Yorkstone pedestrian cut-through threading historic whitewashed cottages, artisan chocolatiers and neighbourhood pub doors directly onto Richmond Green.',
        whoYoullMeet: 'Morning commuters grabbing espresso away from main-road buses, weekend browse-walkers and locals cutting straight toward North Green pubs.',
        bestWindow: '09:30–11:15 · Morning Shutters & Empty Flagstones',
        insiderTip: 'Use Brewers Lane as your quiet pedestrian bridge from George Street onto Richmond Green — you skip the busy kebab-corner junction and emerge straight opposite Old Deer Park and The Coach & Horses.',
        skipThisIf: 'You prefer wide shopping boulevards with big high-street anchor chains.',
        sensoryScores: { acousticCalm: 82, localCharacter: 97, designEdge: 88 },
        soundAndAtmosphere: {
          headline: 'Footsteps on flagstone paving between sheltered 18th-century walls',
          conversationEase: 'Traffic-free corridor screens out George Street delivery vans within twenty paces.',
          acousticNote: 'Crisp pedestrian alley acoustics opening into open green air.'
        },
        designAndSetting: {
          headline: 'Bow-fronted heritage shop windows & hanging cottage lanterns',
          character: 'White-painted brickwork, slate shop bays and string lights linking retail TW9 with residential TW9.',
          lightingMood: 'Soft diffused alley shade opening suddenly into bright sky over Richmond Green.'
        },
        timeOfDayShift: {
          morning: '09:15–11:15 · Clean sightlines, fresh pastry aromas and zero tour groups.',
          midday: '12:30–15:30 · Gentle two-way flow of locals crossing between errands and pub tables.',
          evening: '17:30–21:00 · Overhead string lights glow above diners and evening pub traffic.'
        },
        hostVibe: {
          welcomeStyle: 'Independent shopkeepers & heritage village pub doors off the main road',
          warmthVerdict: 'Intimate, unhurried & fiercely independent',
          localTip: 'Walk south-to-north so the sudden reveal of green trees at the end of the narrow stonework frames your arrival onto Richmond Green.'
        },
        faqs: [
          {
            q: 'Where does Brewers Lane in Richmond lead?',
            a: 'Brewers Lane connects George Street directly to the eastern side of Richmond Green in under two minutes on foot, giving a traffic-free shortcut away from main-road crowds.'
          }
        ],
        image: '/media/london/richmond/brewers-lane-tw9.jpg'
      }
    ],
    whoYoullMeetTribes: [
      {
        window: '07:30 – 10:30 · Dawn & Morning',
        title: 'Rowers, Red Deer & Flat-White Regulars',
        acousticFeel: 'Very Calm · 88/100',
        crowd: 'Thames scullers launching off the slipway, early dog walkers in Richmond Park mist and locals grabbing Kiss the Hippo pour-overs before George Street wakes up.',
        localMove: 'Enter Richmond Gate at 08:00 or walk Paved Court at 09:15 as indie shutters open.'
      },
      {
        window: '12:00 – 16:00 · Midday Rhythm',
        title: 'Indie Shoppers, Glasshouse Diners & Green Strollers',
        acousticFeel: 'Lively Village · 72/100',
        crowd: 'Artisan market browsers at Heron Square, Sunday-roast regulars across Richmond Green and couples walking the flat towpath to Petersham Nurseries.',
        localMove: 'Step 60m across the Green to The Coach & Horses to skip the screen-tourism pub queue.'
      },
      {
        window: '16:00 – 22:30 · Dusk & After Dark',
        title: 'Protected-View Watchers & Fire-Cooked Dining',
        acousticFeel: 'Warm & Intimate · 80/100',
        crowd: 'Locals gathering at Terrace Gardens for golden hour, Kew Winter Lights visitors and candlelit diners at Tower House, Noci and the Orange Tree Theatre.',
        localMove: 'Catch dusk at Terrace Gardens (free) before a 19:30 table on Bridge Street or Hill Rise.'
      }
    ],
    localVibeQuiz: [
      {
        id: 'richmond-q1',
        question: 'Which Richmond viewpoint is the only view in England protected by an Act of Parliament (1902)?',
        options: [
          'The view from Richmond Bridge',
          'The view of the Thames bend from Richmond Hill & Terrace Gardens',
          'The view of Kew Palm House from the Green'
        ],
        correctIndex: 1,
        insiderReveal: 'Spot on — the Richmond, Petersham and Ham Open Spaces Act 1902 legally protects the exact Thames bend vista painted by J.M.W. Turner. Best at dusk, 100% free.'
      },
      {
        id: 'richmond-q2',
        question: 'How far do you have to walk from Richmond’s busiest Ted Lasso pub queue to find a quiet local table at The Coach & Horses?',
        options: [
          '60 metres across Richmond Green',
          '15 minutes up Richmond Hill',
          'One stop on the District Line'
        ],
        correctIndex: 0,
        insiderReveal: 'Just 60 metres! Crossing Richmond Green to 29 The Green gives you proper pints, quiet Georgian tables and local regulars with zero tourist pinch-point.'
      },
      {
        id: 'richmond-q3',
        question: 'What is the quietest window to browse 3.5-metre-wide Paved Court before weekend crowds arrive?',
        options: [
          '14:00 – 16:00 Saturday afternoon',
          '09:15 – 10:30 as the indie shutters open',
          '19:00 – 21:00 after dinner'
        ],
        correctIndex: 1,
        insiderReveal: '09:15–10:30 is the golden local window — independent bookshops, vintage watchmakers and cafes are open with the lane almost to yourself.'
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
    geo: { latitude: 51.4694, longitude: -0.2143 },
    heroPhoto: '/media/london/fulham-putney.jpg?v=2',
    tagline: 'Rowing-club mornings, riverside dining piers, bridge sunsets and local wine bars.',
    loveThisIf: 'You want leafy Thames towpaths, rowing-club mornings on Putney Embankment, riverside dining at Fulham Pier and calmer West London sleep away from central crowds.',
    skipThisIf: 'You want late-night Soho energy, West End theatre walks or dense Zone 1 Tube interchanges right outside your door (allow 20–30 min on the District Line).',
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
    destinationVibeSignature: {
      sleepAndSound: {
        headline: 'Glassy dawn water & quiet leafy West London sleep after 22:30',
        summary: 'Apart from matchday bursts around Craven Cottage and weekend sunset drinks at Fulham Pier, SW6 & SW15 streets settle into peaceful residential calm.'
      },
      designAndLight: {
        headline: 'Victorian timber boathouses, walled Tudor brick & modern riverfront piers',
        summary: 'Wide western skies reflect off Putney Embankment’s historic rowing slipways, plane-tree promenades in Bishop’s Park and Fulham Pier’s timber deck.'
      },
      hostVibe: {
        headline: 'Rowers, independent pastry bakers & Parsons Green regulars',
        summary: 'Unpretentious river-club mornings give way to relaxed independent neighbourhood hospitality along New King’s Road and Lower Richmond Road.'
      },
      bestTimeOfDay: '07:45–09:15 as scullers launch along Putney Embankment, then 16:00–17:30 for Putney Bridge sunset looking west.',
      timeOfDayShift: {
        morning: '07:45–09:30 · Mist off Putney Embankment, rowing club blades hitting flat water and early espressos.',
        goldenHour: '15:45–17:45 · Wide western sunset reflections across Putney Bridge and Fulham Pier’s riverside deck.',
        afterDark: '19:30–Late · Independent Parsons Green dining rooms, historic river pubs and restful residential bedrooms.'
      }
    },
    dispersionCorridors: [
      { id: 'putney-embankment', name: 'Putney Embankment Boathouses', walkFromPeak: '2 min west of Putney Bridge', category: 'nature_river', subCategory: 'morning_river_calm' },
      { id: 'bishops-park', name: 'Bishop’s Park & Fulham Palace Gardens', walkFromPeak: '4 min north along the river', category: 'culture_art', subCategory: 'zero_chain_courtyard' }
    ],
    storyBeats: {
      culture: {
        beatLabel: '01 / 04 · Scene',
        storyWhisper: 'Signature Thames waterfront or walled local lane?',
        category: 'nature_river',
        left: {
          id: 'rowing_water',
          label: 'ICONIC HIGHLIGHT',
          subLabel: 'Putney Embankment & Pier',
          whisper: 'Oxford–Cambridge Boat Race start stone and sweeping Thames waterside.',
          photo: '/media/london/fulham-putney/b1-left.jpg?v=3',
          soundProfile: 'mist',
          crowdPct: 55,
          subCategory: 'morning_river_calm',
          dispersionType: 'spatial_dispersion',
          sceneLean: 'iconic',
          trendTagId: 'rooftop_sunset_views',
          corridorId: 'putney-embankment',
          vectorDelta: { acousticCalm: +16, dispersion: +18 }
        },
        right: {
          id: 'palace_park',
          label: 'INDIE DISCOVERY',
          subLabel: "Fulham Palace & Bishop's Park",
          whisper: '16th-century Tudor walled garden and shaded local plane-tree paths.',
          photo: '/media/london/fulham-putney/b1-right.jpg?v=4',
          soundProfile: 'courtyard',
          crowdPct: 45,
          subCategory: 'zero_chain_courtyard',
          dispersionType: 'spatial_dispersion',
          sceneLean: 'insider',
          trendTagId: 'hidden_gems',
          corridorId: 'bishops-park',
          vectorDelta: { culturalDepth: +18, dispersion: +20 }
        },
        creatorSide: 'left',
        creatorIntensity: 0.84
      },
      time: {
        beatLabel: '02 / 04 · Energy',
        storyWhisper: 'Still river calm or animated waterside dining?',
        category: 'atmosphere_rhythm',
        type: 'sun',
        left: {
          id: 'pier_morning',
          label: 'STILL & SPACIOUS',
          subLabel: 'Glassy tides & quiet benches',
          whisper: 'Unhurried towpaths, birdsong in walled orchards and wide water views.',
          photo: '/media/london/fulham-putney/b2-left.jpg',
          soundProfile: 'mist',
          crowdPct: 44,
          subCategory: 'morning_river_calm',
          dispersionType: 'temporal_dispersion',
          arousalPref: 'low',
          trendTagId: 'slow_mornings',
          vectorDelta: { diurnalPeak: -18, acousticCalm: +16 }
        },
        right: {
          id: 'bridge_sunset',
          label: 'LIVELY & STIMULATING',
          subLabel: 'Fulham Pier & river terraces',
          whisper: 'Chef-led food hall energy, clinking glasses and glowing sunset arches.',
          photo: '/assets/vibe-match/fulham-pier-sunset.jpg',
          soundProfile: 'golden',
          crowdPct: 56,
          subCategory: 'twilight_waterfront',
          dispersionType: 'temporal_dispersion',
          arousalPref: 'high',
          trendTagId: 'food_drink_finds',
          vectorDelta: { diurnalPeak: +20, spendEthos: +12 }
        },
        creatorSide: 'right',
        creatorIntensity: 0.87
      },
      wander: {
        beatLabel: '03 / 04 · Experience',
        storyWhisper: 'Explore at your pace or join in the waterside buzz?',
        category: 'food_drink',
        left: {
          id: 'palace_orchard',
          label: 'EXPLORE AT YOUR PACE',
          subLabel: 'Tudor Orchards & Towpaths',
          whisper: 'Independent deli stops, botanical borders and quiet riverside heritage.',
          photo: '/media/london/fulham-putney/b3-left.jpg',
          soundProfile: 'courtyard',
          crowdPct: 47,
          subCategory: 'zero_chain_courtyard',
          dispersionType: 'spatial_dispersion',
          experienceStyle: 'explore',
          trendTagId: 'art_culture',
          corridorId: 'bishops-park',
          vectorDelta: { dispersion: +22, culturalDepth: +14 }
        },
        right: {
          id: 'fulham_pier_food',
          label: 'JOIN IN THE BUZZ',
          subLabel: 'Pier Kitchens & Boathouse Pubs',
          whisper: 'Open riverside food hall counters, lively pub gardens and water-level paddles.',
          photo: '/assets/vibe-match/fulham-pier-dining.jpg?v=2',
          soundProfile: 'crowd',
          crowdPct: 53,
          subCategory: 'seasonal_street_market',
          dispersionType: 'honey_pot',
          experienceStyle: 'participate',
          trendTagId: 'food_drink_finds',
          vectorDelta: { spendEthos: +16, designEdge: +14 }
        },
        creatorSide: 'right',
        creatorIntensity: 0.83
      },
      sleep: {
        beatLabel: '04 / 04 · Stay Aesthetic',
        storyWhisper: 'Which room aesthetic feels like you?',
        category: 'stay_sanctuary',
        left: {
          id: 'quiet_waterfront',
          label: 'MINIMAL & REFINED',
          subLabel: 'Waterfront suites & clean oak flats',
          whisper: 'Daylight marina glass, integrated apartment kitchens and serene pale wood.',
          photo: 'https://static.cupid.travel/hotels/74828931.jpg',
          soundProfile: 'rain',
          crowdPct: 48,
          subCategory: 'acoustic_quiet_retreat',
          dispersionType: 'spatial_dispersion',
          stayAesthetic: 'minimal_refined',
          trendTagId: 'quiet_escapes',
          vectorDelta: { acousticCalm: +22, dispersion: +10 }
        },
        right: {
          id: 'boathouse_bar',
          label: 'CHARACTERFUL & LAYERED',
          subLabel: 'Georgian townhouses & walled gardens',
          whisper: '1790s cornicing, patterned velvet bedrooms and crackling garden fires.',
          photo: 'https://static.cupid.travel/hotels/243482291.jpg',
          soundProfile: 'lounge',
          crowdPct: 52,
          subCategory: 'craft_cocktail_bar',
          dispersionType: 'honey_pot',
          stayAesthetic: 'characterful_layered',
          trendTagId: 'design_led_hotels',
          vectorDelta: { diurnalPeak: +16, spendEthos: +14 }
        },
        creatorSide: 'right',
        creatorIntensity: 0.85
      }
    },
    stays: [
      {
        id: 'fulham-pier-hotel',
        nuiteeHotelId: 'lp6588ee85',
        name: 'Fulham Pier Hotel',
        address: 'Fulham Pier, Stevenage Road, Fulham, London',
        postcode: 'SW6 6HH',
        officialUrl: 'https://www.fulhampierhotel.co.uk/',
        stayFormat: 'Boutique Hotel',
        walkability: 'Direct on Thames Path • 2 min to Bishop’s Park',
        bestFor: '13-Room Riverside Sanctuary & Balconies',
        indicativeRate: 350,
        vibeMatchBase: 97,
        image: 'https://static.cupid.travel/hotels/764515708.jpg',
        loveThisIf: 'You want one of West London’s rarest openings — 13 private-balcony river rooms built right over the Thames beside Bishop’s Park and Fulham Pier dining.',
        avoidThisIf: 'You prefer quiet matchday-free isolation during home football fixtures — check the Craven Cottage fixture list if you want total calm.',
        moodTags: ['awe', 'unwind', 'connect'],
        iconicFit: 86,
        localCharacterFit: 90,
        interestTags: ['food_drink', 'parks_water'],
        stayAesthetic: 'minimal_refined',
        nostalgiaStayFit: 30,
        exclusionTraits: [],
        whoYoullMeet: 'Design-led London staycationers, foodies visiting Brasserie Constance and riverfront couples enjoying Lighthouse Social.',
        bestWindow: '16:15–19:00 · Private Balcony Over Putney Reach',
        sensoryScores: { acousticCalm: 88, localCharacter: 90, designEdge: 96 },
        sixtyMetrePairing: 'Drop down to the Riverside Market deck → walk 2 min south through Bishop’s Park plane trees to Fulham Palace gardens.',
        sleepAndSound: {
          headline: 'Intimate 13-room river silence on non-match nights',
          bedroomQuiet: 'Floor-to-ceiling acoustic glazing opens to calm Putney Reach water on non-matchday evenings.',
          socialNoise: 'Vibrant dining energy on the lower pier decks; strictly guest-keyed quiet corridors upstairs.',
          roomTip: 'Pick a River Room with a private balcony for direct Thames reflections and morning rowers passing below.'
        },
        designAndLight: {
          headline: 'Architectural Thames-edge suites with earthy palettes',
          materials: 'Natural stone, tailored timber millwork, Diptyque bath amenities, Toto washlets and rich mineral colour schemes.',
          lightingMood: 'Flooded with sweeping west-facing river light through floor-to-ceiling glass from morning to dusk.'
        },
        timeOfDayShift: {
          morning: '08:00–10:30 · Private balcony coffee watching rowing crews glide past Bishop’s Park.',
          goldenHour: '16:15–18:30 · Sunset drinks overlooking the Thames at Lighthouse Social rooftop terrace.',
          afterDark: '19:30–Late · Supper at Brasserie Constance followed by calm waterside sleep.'
        },
        hostVibe: {
          archetype: 'Discreet luxury riverside residence & members’ club hosts',
          warmthVerdict: 'Polished, calm & refreshingly low-key',
          servicePacing: 'Private-residence attentiveness across just 13 rooms and suites.',
          arrivalTip: 'Confirm Fulham FC fixture dates ahead if you want an extra-tranquil weekend rather than matchday buzz.'
        },
        onsiteVenues: [
          {
            id: 'lighthouse-social-brasserie',
            name: 'Lighthouse Social & Brasserie Constance',
            tag: 'Riverfront Club',
            bestWindow: '16:30–20:30 · Sunset Terrace & Supper',
            note: 'Guest-accessible riverfront dining and a sweeping 2,000 sq ft terrace overlooking the Thames at Fulham Pier.',
            photo: 'https://static.cupid.travel/hotels/764515708.jpg'
          }
        ],
        faqs: [
          {
            q: 'How many rooms does Fulham Pier Hotel have?',
            a: 'Opened in October 2025, it has just 13 keys — nine River Rooms with private balconies, three Junior Suites and the Owner’s Penthouse.'
          },
          {
            q: 'Does Fulham Pier Hotel feel like a football stadium hotel?',
            a: 'Not at all — although integrated into Craven Cottage’s Riverside Stand, its interiors lean completely into calm, luxury riverside residence design.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'chelsea-harbour-riverside',
        nuiteeHotelId: 'lp2152d',
        name: 'The Chelsea Harbour Hotel & Spa',
        address: 'Chelsea Harbour, London',
        postcode: 'SW10 0XG',
        officialUrl: 'https://www.millenniumhotels.com/en/london/the-chelsea-harbour-hotel/',
        stayFormat: 'Boutique Hotel',
        walkability: 'Direct on the Thames Riverside • Easy hop to Fulham Pier & Putney',
        bestFor: 'All-Suite Thames Waterfront & Spa',
        indicativeRate: 255,
        vibeMatchBase: 96,
        image: 'https://static.cupid.travel/hotels/612222115.jpg',
        loveThisIf: 'You want all-suite marina and Thames views, an indoor spa and effortless Uber Boat / river path access to Fulham Pier and Putney.',
        avoidThisIf: 'You want to be in the middle of Soho’s theatre district — this is a calm West London waterfront base.',
        moodTags: ['unwind', 'awe', 'expressive'],
        iconicFit: 85,
        localCharacterFit: 72,
        stayAesthetic: 'minimal_refined',
        nostalgiaStayFit: 35,
        exclusionTraits: [],
        whoYoullMeet: 'Marina-view couples, families appreciating all-suite space and wellness weekenders unwinding beside the Blue Harbour Spa.',
        bestWindow: '08:00–10:30 · Calm Marina Breakfast & River Clipper Departure',
        sensoryScores: { acousticCalm: 88, localCharacter: 80, designEdge: 84 },
        sixtyMetrePairing: 'Step onto Chelsea Harbour pier → catch the Uber Boat upstream or follow the riverside path toward Fulham Pier & Bishop’s Park.',
        sleepAndSound: {
          headline: 'Quiet private-marina enclosure miles from West End traffic',
          bedroomQuiet: 'Tucked beside Chelsea Harbour’s sheltered yacht basin — serene waterfront sleep with almost no street traffic.',
          socialNoise: 'Gentle harbourside dining chatter on terrace tables; tranquil indoor spa pool.',
          roomTip: 'Ask for a Thames-facing Marina Suite on a mid-to-upper floor for uninterrupted water reflections.'
        },
        designAndLight: {
          headline: 'Bright all-suite waterfront geometry with private yacht-basin balconies',
          materials: 'Floor-to-ceiling marina glazing, spacious separate living rooms, warm cream stonework and waterfront timber decks.',
          lightingMood: 'Flooded with reflected Thames daylight from dawn to dusk.'
        },
        timeOfDayShift: {
          morning: '08:00–10:30 · Peaceful marina coffee before catching the Uber Boat straight down the Thames.',
          goldenHour: '16:30–18:30 · Masts catching amber river light before a sauna and pool reset.',
          afterDark: '20:00–Late · Quiet harbourside cocktails and spacious all-suite residential calm.'
        },
        hostVibe: {
          archetype: 'Polished waterfront suite hosts & wellness concierge team',
          warmthVerdict: 'Spacious, relaxed & attentive without hurry',
          servicePacing: 'Resort-calm West London pacing where nobody rushes you out of breakfast.',
          arrivalTip: 'Grab an Uber Boat timetable at reception — Chelsea Harbour Pier puts South Bank and Putney a scenic boat ride away.'
        },
        onsiteVenues: [
          {
            id: 'chelsea-harbour-marina-bar',
            name: 'The Harbour Bar & Blue Harbour Health Club',
            tag: 'Waterfront Lounge & Indoor Pool',
            bestWindow: '16:30–19:00 · Marina Sunset & Spa',
            note: 'Harbour-view cocktail terrace paired with a 17m heated indoor pool, sauna and steam rooms.',
            photo: 'https://static.cupid.travel/hotels/612230895.jpg'
          }
        ],
        faqs: [
          {
            q: 'Is Chelsea Harbour Hotel quiet at night?',
            a: 'Yes — set inside a traffic-free private marina basin on the Thames, it is one of London’s calmest waterfront hotels.'
          },
          {
            q: 'Can you reach Fulham Pier and central London easily from Chelsea Harbour?',
            a: 'Yes — Imperial Wharf Overground is 3 minutes away and Chelsea Harbour Pier connects directly via Uber Boat along the Thames.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'the-lodge-putney',
        nuiteeHotelId: 'lp1c794',
        name: 'The Lodge Hotel Putney',
        address: '52–54 Upper Richmond Road, Putney, London',
        postcode: 'SW15 2RN',
        officialUrl: 'https://www.thelodgehotellondon.com/',
        stayFormat: 'Boutique Hotel',
        walkability: '8 min to Putney Embankment • 5 min to East Putney',
        bestFor: 'Boutique Village Calm & Leafy Streets',
        indicativeRate: 185,
        vibeMatchBase: 93,
        image: 'https://static.cupid.travel/hotels/29442028.jpg',
        loveThisIf: 'You want individually styled rooms, a quiet residential street and quick access to Putney’s rowing clubs and District Line.',
        avoidThisIf: 'You want direct river views from your room.',
        moodTags: ['unwind', 'curiosity', 'connect'],
        iconicFit: 62,
        localCharacterFit: 90,
        interestTags: ['food_drink'],
        stayAesthetic: 'characterful_layered',
        nostalgiaStayFit: 76,
        exclusionTraits: [],
        whoYoullMeet: 'Independent West London weekenders, rowing regatta visitors and District Line regulars who prefer leafy townhouse calm over huge hotels.',
        bestWindow: '08:00–09:30 · Leafy Morning Walk Down to Putney Embankment',
        sensoryScores: { acousticCalm: 82, localCharacter: 88, designEdge: 83 },
        sixtyMetrePairing: 'Stroll 8 min downhill to Putney Embankment boathouses → grab a flat white → cross Putney Bridge into Bishop’s Park.',
        sleepAndSound: {
          headline: 'Independent townhouse character & restful rear-courtyard calm',
          bedroomQuiet: 'Double-glazed Victorian and contemporary rooms; rear courtyard-facing rooms sleep noticeably quieter.',
          socialNoise: 'Easygoing drinks at Hide & Seed kitchen bar downstairs without late-night club noise.',
          roomTip: 'Ask for a courtyard-facing room away from Upper Richmond Road if you sleep with the window cracked.'
        },
        designAndLight: {
          headline: 'Colour-rich British townhouse rooms, panelled lounge & botanical conservatory',
          materials: 'Velvet headboards, painted wainscoting, brass desk lamps and a leafy rear garden terrace.',
          lightingMood: 'Warm residential lamp light downstairs and bright leafy daylight upstairs.'
        },
        timeOfDayShift: {
          morning: '07:45–09:30 · Walk 8 minutes down to Putney Embankment as historic rowing clubs hit glassy water.',
          goldenHour: '16:30–18:30 · Sunset walk back across Putney Bridge into Hide & Seed for early aperitifs.',
          afterDark: '20:00–Late · Easy neighbourhood dinner on Lower Richmond Road and peaceful townhouse sleep.'
        },
        hostVibe: {
          archetype: 'Independent boutique townhouse team who know every SW15 shortcut',
          warmthVerdict: 'Friendly, unpretentious & genuinely neighbourhood-rooted',
          servicePacing: 'Relaxed local pace with practical tips for river paths and Putney cafes.',
          arrivalTip: 'Walk south 5 minutes into Putney Heath if you fancy wooded trails, or north 8 minutes straight onto the Thames Path.'
        },
        onsiteVenues: [
          {
            id: 'putney-boathouse-bar',
            name: 'Hide & Seed Lounge & Courtyard Terrace',
            tag: 'Morning Espresso & Evening Wine',
            bestWindow: '08:30–11:00 or 18:00–21:00',
            note: 'Cosy botanical dining room and leafy terrace linking East Putney Tube to Putney Embankment.',
            photo: 'https://static.cupid.travel/hotels/103943041.jpg'
          }
        ],
        faqs: [
          {
            q: 'How far is The Lodge Hotel Putney from the river and the Tube?',
            a: 'East Putney Tube (District Line) is a 5-minute walk and Putney Embankment’s rowing clubs sit an 8-minute downhill stroll away.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'native-fulham',
        nuiteeHotelId: 'lp6ef01',
        name: 'Native Fulham (Aparthotel)',
        address: '949 Fulham Road, London',
        postcode: 'SW6 5HY',
        officialUrl: 'https://www.nativeplaces.com/property/native-fulham/',
        stayFormat: 'Aparthotel',
        walkability: '4 min to Bishop’s Park & Fulham Palace • 6 min to Putney Bridge',
        bestFor: 'Spacious Kitchenette Studios Beside Bishop’s Park',
        indicativeRate: 165,
        vibeMatchBase: 92,
        image: 'https://static.cupid.travel/hotels/74829360.jpg',
        loveThisIf: 'You want your own kitchen, residential Fulham village feel and a 4-minute stroll into Bishop’s Park & Fulham Pier at sharper value.',
        avoidThisIf: 'You want room service or a staffed 24-hour cocktail lobby bar.',
        moodTags: ['unwind', 'curiosity'],
        iconicFit: 55,
        localCharacterFit: 92,
        interestTags: ['food_drink'],
        stayAesthetic: 'minimal_refined',
        nostalgiaStayFit: 42,
        exclusionTraits: ['no_onsite_dining'],
        whoYoullMeet: 'Long-stay creatives, relocating Londoners, weekenders shopping local delis for breakfast in their studio and Bishop’s Park runners.',
        bestWindow: '08:30–10:30 · Deli Coffee & Walled Garden Morning Walk',
        sensoryScores: { acousticCalm: 84, localCharacter: 89, designEdge: 81 },
        sixtyMetrePairing: 'Grab fresh sourdough along Fulham Road → walk 4 min into Fulham Palace’s free walled garden → finish at Fulham Pier deck.',
        sleepAndSound: {
          headline: 'Quiet residential apartment rhythm just off tree-lined Fulham Palace Road',
          bedroomQuiet: 'Self-contained studio apartments with thick double-glazing keep Fulham Road quiet at night.',
          socialNoise: 'Zero lobby bar crowd — feels like borrowing a smart Fulham flat.',
          roomTip: 'Upper-floor studio apartments catch bright afternoon west London light.'
        },
        designAndLight: {
          headline: 'Tailored modern apartment flats with warm oak kitchens & clean daylight',
          materials: 'Integrated matte kitchens, herringbone flooring, crisp neutral cottons and practical dining nooks.',
          lightingMood: 'Airy residential daylight ideal for slow breakfasts and remote work afternoons.'
        },
        timeOfDayShift: {
          morning: '08:00–10:00 · Espresso in your own studio kitchen before stepping 4 minutes into Bishop’s Park.',
          goldenHour: '16:30–18:30 · Sunset walk along Fulham Pier and Putney Bridge back into Fulham Road wine shops.',
          afterDark: '20:00–Late · Quiet home-away-from-home evening with independent delivery or dinner on New King’s Road.'
        },
        hostVibe: {
          archetype: 'Independent Native aparthotel hosts offering local-resident autonomy',
          warmthVerdict: 'Easy, low-friction & effortlessly private',
          servicePacing: 'Self-directed living with local-tip support whenever needed.',
          arrivalTip: 'Pick up pastries from local bakeries on Munster Road or Fulham Road and eat inside Fulham Palace gardens 4 minutes away.'
        },
        onsiteVenues: [
          {
            id: 'fulham-pier-terrace',
            name: 'Fulham Road Indie Deli Strip & Nearby Pier Deck',
            tag: 'Neighbourhood Aparthotel Living',
            bestWindow: '08:30–11:00 · Local Bakeries & Park Walks',
            note: 'Full self-catering studios surrounded by independent Fulham bakers and 4 minutes from Fulham Pier.',
            photo: 'https://static.cupid.travel/hotels/74830471.jpg'
          }
        ],
        faqs: [
          {
            q: 'Do rooms at Native Fulham have kitchens?',
            a: 'Yes — every studio and one-bedroom apartment includes a full private kitchen, dining table and living space.'
          },
          {
            q: 'How close is Native Fulham to Fulham Palace and Fulham Pier?',
            a: 'Both Bishop’s Park and Fulham Palace Walled Garden sit just a 4–6 minute walk down Fulham Road.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'aragon-house-fulham',
        nuiteeHotelId: 'lp20ea1f',
        name: 'Aragon House, Parsons Green',
        address: '247 New King’s Road, Parsons Green, London',
        postcode: 'SW6 4XG',
        officialUrl: 'https://www.aragonhouse.co/',
        stayFormat: 'Pub with Rooms',
        walkability: '2 min to Parsons Green • 12 min flat walk to Fulham Pier',
        bestFor: 'Georgian Townhouse Pub, Walled Garden & Parsons Green Buzz',
        indicativeRate: 175,
        vibeMatchBase: 94,
        image: 'https://static.cupid.travel/hotels/243474524.jpg',
        loveThisIf: 'You want a stylishly restored 1790s Georgian townhouse pub with a lush courtyard garden right on Parsons Green.',
        avoidThisIf: 'You want immediate Thames frontage right outside the front door.',
        moodTags: ['connect', 'nostalgia', 'play', 'expressive'],
        iconicFit: 68,
        localCharacterFit: 94,
        interestTags: ['food_drink'],
        stayAesthetic: 'characterful_layered',
        nostalgiaStayFit: 86,
        exclusionTraits: ['lively_street'],
        whoYoullMeet: 'Parsons Green locals sharing Sunday roasts in the secret garden, boutique wine drinkers and District Line commuters staying local.',
        bestWindow: '17:30–21:30 · Walled Pub Garden & Cocktail Snug',
        sensoryScores: { acousticCalm: 74, localCharacter: 95, designEdge: 88 },
        sixtyMetrePairing: 'Step onto New King’s Road independent cafés → 12 min flat stroll through Bishop’s Park to Fulham Pier at sunset.',
        sleepAndSound: {
          headline: 'Lively Georgian pub & courtyard downstairs, peaceful upper-floor bedrooms',
          bedroomQuiet: '15 boutique bedrooms tucked upstairs above the townhouse lounge — calm once the courtyard clears at 23:00.',
          socialNoise: 'Cheerful Parsons Green supper chatter downstairs and sunny weekend roast energy in the back garden.',
          roomTip: 'Choose a top-floor bedroom overlooking the private back garden rather than New King’s Road.'
        },
        designAndLight: {
          headline: '1790s Grade II Georgian townhouse dressed in playful velvet, brass & wallpaper',
          materials: 'Original cornicing, freestanding copper tubs in signature rooms, roaring fireplaces and leafy walled garden.',
          lightingMood: 'Warm amber pendant glow in the bar and soft daylight filtering across townhouse sash windows.'
        },
        timeOfDayShift: {
          morning: '08:30–10:30 · Independent artisan coffee along New King’s Road followed by a stroll down to Putney Bridge.',
          goldenHour: '17:00–19:30 · Aperitifs in the walled garden or fireside armchairs.',
          afterDark: '20:00–Late · Candlelit neighbourhood bistro dining upstairs before climbing a short flight of stairs to bed.'
        },
        hostVibe: {
          archetype: 'Lively Parsons Green publicans & independent cocktail bartenders',
          warmthVerdict: 'Polished West London local warmth — feels like an insider village club',
          servicePacing: 'Sociable dining-pub rhythm with seamless check-in right at the bar.',
          arrivalTip: 'Book a table in the heated rear walled garden on Friday evenings or Sunday afternoon.'
        },
        onsiteVenues: [
          {
            id: 'aragon-walled-garden',
            name: 'Aragon House Courtyard Garden & Georgian Dining Room',
            tag: 'Pub Garden & Fireside Lounge',
            bestWindow: '13:00–16:00 (Sunday Roast) or 18:00–22:00',
            note: 'Hidden walled garden behind New King’s Road and candlelit Georgian pub snug.',
            photo: 'https://static.cupid.travel/hotels/204665544.jpg'
          }
        ],
        faqs: [
          {
            q: 'Is Aragon House right next to Parsons Green Tube?',
            a: 'Yes — Parsons Green Station (District Line) is a 2-minute walk across the green, and Fulham Pier is a 12-minute flat walk.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'the-alma-hotel',
        nuiteeHotelId: 'lp58b36',
        name: 'The Alma Hotel',
        address: '499 Old York Road, Wandsworth, London',
        postcode: 'SW18 1TF',
        officialUrl: 'https://www.almawandsworth.com/',
        stayFormat: 'Pub with Rooms',
        walkability: '1 min to Wandsworth Town • 10 min to Putney River',
        bestFor: 'Stylish Gastropub Rooms Near Putney',
        indicativeRate: 174,
        vibeMatchBase: 91,
        image: 'https://static.cupid.travel/hotels/172784377.jpg',
        loveThisIf: 'You love a buzzing, design-led South West London gastropub downstairs paired with bold boutique wallpapered bedrooms upstairs.',
        avoidThisIf: 'You need ultra-quiet spa silence on Friday nights — Old York Road stays lively downstairs until close.',
        moodTags: ['connect', 'nostalgia', 'play'],
        iconicFit: 68,
        localCharacterFit: 90,
        interestTags: ['food_drink', 'indie_vintage'],
        stayAesthetic: 'characterful_layered',
        nostalgiaStayFit: 78,
        exclusionTraits: [],
        whoYoullMeet: 'Old York Road locals, weekend brunch regulars and travellers wanting proper neighbourhood pub warmth near Putney.',
        bestWindow: '17:00–21:00 · Old York Road Terrace & Supper',
        sensoryScores: { acousticCalm: 72, localCharacter: 90, designEdge: 82 },
        sixtyMetrePairing: 'Grab morning coffee on Old York Road → short walk or bus west straight to Putney Embankment boathouses.',
        sleepAndSound: {
          headline: 'Lively Victorian gastropub below, cosy bedrooms above',
          bedroomQuiet: 'Upper-floor boutique rooms feature plush soft furnishings and blackout comfort above the tavern.',
          socialNoise: 'Expect cheerful neighbourhood pub hum on weekend evenings, easing after 23:00.',
          roomTip: 'Pick a higher-floor rear room if you are a lighter sleeper on Friday or Saturday nights.'
        },
        designAndLight: {
          headline: 'Individually styled pub rooms with bold prints',
          materials: 'Statement botanical wallpapers, velvet headboards, brass fixtures and restored Victorian pub tiles.',
          lightingMood: 'Amber tavern glow downstairs and warm layered bedside lamps above.'
        },
        timeOfDayShift: {
          morning: '08:30–10:30 · Peaceful Old York Road bakeries and coffee before commuters return.',
          goldenHour: '16:30–18:30 · Pints outside the tiled Victorian corner façade on pedestrian-friendly Old York Road.',
          afterDark: '19:00–22:30 · Classic British gastropub supper downstairs before climbing straight upstairs to bed.'
        },
        hostVibe: {
          archetype: 'Cheerful South West London publicans',
          warmthVerdict: 'Sociable, hospitable & zero-pretence',
          servicePacing: 'Fast, warm pub hospitality from morning coffee through Sunday roasts.',
          arrivalTip: 'Wandsworth Town rail puts you straight into Waterloo in 15 minutes with zero Tube transfers.'
        },
        onsiteVenues: [
          {
            id: 'alma-tavern-dining',
            name: 'The Alma Tavern & Dining Room',
            tag: 'Gastropub',
            bestWindow: '18:00–21:30 · Local Dinner & Ales',
            note: 'Refurbished Victorian corner pub anchoring Old York Road’s independent shops and outdoor terrace.',
            photo: 'https://static.cupid.travel/hotels/172784377.jpg'
          }
        ],
        faqs: [
          {
            q: 'How close is The Alma Hotel to Fulham and Putney?',
            a: 'It sits right beside Wandsworth Town station, roughly 10 minutes from Putney Embankment and a quick hop across the river to Fulham.'
          },
          {
            q: 'Are the bedrooms at The Alma Hotel modern or traditional?',
            a: 'Each room blends traditional Victorian bone structure with colourful designer wallpapers, plush beds and modern rain showers.'
          }
        ],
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
        moodTags: ['unwind', 'curiosity', 'nostalgia'],
        iconicFit: 68,
        localCharacterFit: 93,
        interestTags: ['parks_water', 'art_culture'],
        nostalgiaDiscoveryFit: 86,
        sensoryScores: { acousticCalm: 89, localCharacter: 93, designEdge: 82 },
        bestWindow: '08:30–11:00 · Rowing Launches & Quiet Walled Garden',
        whoYoullMeet: 'Morning walkers, rowing history fans and slow-Sunday coffee drinkers crossing Putney Bridge.',
        hostVibe: {
          archetype: 'Self-guided Thames audio loop curated by @AlexCulture',
          warmthVerdict: 'Calm, informative & entirely free of West End crowds',
          localTip: 'Start on the Putney Embankment side by the University Boat Race stone before crossing over to Fulham Palace.'
        },
        timeOfDayShift: {
          morning: 'Glassy water, club oarsmen launching and quiet Tudor orchards.',
          goldenHour: 'Sun setting directly down the river reach toward Hammersmith Bridge.'
        },
        insiderTip: 'The entire towpath loop is flat and car-free — stop into Fulham Palace’s courtyard café halfway.',
        skipThisIf: 'You want fast-paced central London sightseeing landmarks.',
        image: '/media/london/fulham-putney/b1-left.jpg?v=3',
        whyShort: 'Crosses Putney Bridge linking historic Boat Race clubs, Bishop’s Park and Fulham Palace’s walled garden.'
      },
      {
        id: 'thames-kayak-dusk',
        name: 'Sunset Thames Paddle from Putney Embankment',
        category: 'Waterfront Experience',
        duration: '90 mins • Guided',
        price: 45,
        moodTags: ['awe', 'play', 'connect'],
        iconicFit: 78,
        localCharacterFit: 88,
        interestTags: ['parks_water'],
        sensoryScores: { acousticCalm: 86, localCharacter: 91, designEdge: 85 },
        bestWindow: '16:00–17:45 · Glassy Tide & Bridge Reflections',
        whoYoullMeet: 'Active couples, curious locals and adventure seekers seeing West London bridges from water level.',
        hostVibe: {
          archetype: 'Experienced Putney water-sports instructors',
          warmthVerdict: 'Steady, encouraging & safety-first for beginners',
          localTip: 'Listen for the echo beneath Putney and Hammersmith bridge arches as the evening ferries settle.'
        },
        timeOfDayShift: {
          morning: 'Calm slack-water morning conditions beside university rowing crews.',
          goldenHour: 'Orange sky mirroring directly off the flat river surface at sunset.'
        },
        insiderTip: 'Wear quick-dry layers and bring a dry top for post-paddle drinks at Putney’s riverside pubs.',
        skipThisIf: 'You prefer staying completely dry on the riverbank.',
        image: '/assets/vibe-match/fulham-pier-sunset.jpg',
        whyShort: 'See Putney and Hammersmith bridges from water level as the river goes glassy at dusk.'
      }
    ],
    gems: [
      {
        id: 'fulham-palace-gardens',
        name: 'Fulham Palace Walled Garden',
        address: 'Bishop’s Ave, Fulham, London',
        postcode: 'SW6 6EA',
        schemaType: 'Park',
        walkTime: '4 min from Fulham Pier',
        badge: 'Free Heritage Gem',
        moodTags: ['unwind', 'curiosity', 'nostalgia'],
        iconicFit: 58,
        localCharacterFit: 96,
        interestTags: ['parks_water', 'art_culture'],
        nostalgiaDiscoveryFit: 90,
        desc: 'Historic walled botanical garden and quiet courtyard cafe tucked directly inside Bishop’s Park.',
        whoYoullMeet: 'Botanical gardeners, young families in the Tudor courtyard, sketchbook artists and quiet walkers off the Thames Path.',
        bestWindow: '09:30–12:00 · Quiet Orchard & Glasshouse Coffee',
        insiderTip: 'Walk straight through the Tudor courtyard arch into the walled kitchen garden — 90% of Thames Path walkers miss it behind the trees.',
        skipThisIf: 'You arrive after 16:30 in winter when the walled garden gates lock at dusk.',
        sensoryScores: { acousticCalm: 94, localCharacter: 95, designEdge: 86 },
        soundAndAtmosphere: {
          headline: 'Walled orchard hush shielded from city rumble',
          conversationEase: 'Complete sanctuary calm — 94/100 acoustic quiet.',
          acousticNote: 'High Tudor brick walls absorb distant bridge traffic completely.'
        },
        designAndSetting: {
          headline: '16th-century brick Tudor quadrangle, heritage espalier fruit trees & knotted borders',
          character: 'Historic summer palace of the Bishops of London turned tranquil free botanical sanctuary.',
          lightingMood: 'Soft filtered orchard sun and warm brick reflections throughout the afternoon.'
        },
        timeOfDayShift: {
          morning: '09:30–11:30 · Dew on the heirloom herb beds and quiet café courtyard.',
          midday: '12:00–15:00 · Sunlit museum rooms, botanical beds and tea beside the orchard.',
          evening: '15:30–Dusk · Walk out onto the river promenade right as sunset hits Putney Bridge.'
        },
        hostVibe: {
          welcomeStyle: 'Passionate volunteer gardeners & calm palace museum hosts',
          warmthVerdict: 'Gentle, proud & unhurried — zero admission fee',
          localTip: 'Ask the gardeners in the walled orchard which rare heirloom apples or herbs are currently in season.'
        },
        faqs: [
          {
            q: 'Is Fulham Palace House and Walled Garden free to visit?',
            a: 'Yes — entry to the historic Tudor courtyard, museum rooms and walled botanical garden is completely free.'
          }
        ],
        image: '/media/london/fulham-putney/b3-left.jpg'
      },
      {
        id: 'putney-boathouse-row',
        name: 'Putney Embankment Boathouse Row',
        address: 'The Embankment, Putney, London',
        postcode: 'SW15 1LB',
        schemaType: 'TouristAttraction',
        walkTime: '2 min west of Putney Bridge',
        badge: 'Rowing Heritage',
        moodTags: ['curiosity', 'nostalgia', 'unwind', 'connect'],
        iconicFit: 72,
        localCharacterFit: 95,
        nonTouristy: true,
        interestTags: ['parks_water', 'food_drink'],
        nostalgiaDiscoveryFit: 91,
        desc: 'The starting line of the Oxford–Cambridge Boat Race — calmest at 8am with independent riverside coffee spots.',
        whoYoullMeet: 'Dawn rowing crews carrying cedarwood shells, coaches on bikes along the slipway and locals sipping flat whites on riverside benches.',
        bestWindow: '07:45–09:15 · Crews Launching Onto Glassy Water',
        insiderTip: 'Look for the University Boat Race Starting Stone embedded by Putney Pier, then grab coffee from the embankment cafés.',
        skipThisIf: 'You visit mid-afternoon expecting to see dawn rowing launches.',
        sensoryScores: { acousticCalm: 88, localCharacter: 96, designEdge: 83 },
        soundAndAtmosphere: {
          headline: 'Oars feathering flat water & gentle riverside café hum',
          conversationEase: 'Traffic-free cobbled embankment where voices carry softly over water.',
          acousticNote: 'Extraordinarily calm before 09:30 even on weekends.'
        },
        designAndSetting: {
          headline: '19th-century timber-gabled Thames rowing clubs & wooden slipways',
          character: 'Authentic living British sporting heritage completely untouched by glass towers.',
          lightingMood: 'Cool dawn mist lifting off the river shifting to warm pub-window glow after 17:00.'
        },
        timeOfDayShift: {
          morning: '07:30–09:30 · Peak rowing launch activity and crisp espresso mist.',
          midday: '12:00–15:30 · Sunny benches, dog walkers and quiet riverside lunch pubs.',
          evening: '17:00–22:00 · Boathouse lights reflecting on black water while historic pubs fill warmly.'
        },
        hostVibe: {
          welcomeStyle: 'Independent coffee-window baristas & historic riverfront publicans',
          warmthVerdict: 'Active, welcoming & authentic West London community',
          localTip: 'Walk 4 minutes past the last boathouse onto Leader’s Gardens for an extra-quiet riverbank lawn.'
        },
        faqs: [
          {
            q: 'Where does the Oxford and Cambridge Boat Race start?',
            a: 'Right beside Putney Embankment’s historic boathouses — look for the granite Starting Stone just upstream of Putney Bridge.'
          }
        ],
        image: '/media/london/fulham-putney/b1-left.jpg?v=3'
      },
      {
        id: 'fulham-pier-deck',
        name: 'Fulham Pier Riverside Dining Deck',
        address: 'Stevenage Rd, Fulham Riverside, London',
        postcode: 'SW6 6HH',
        schemaType: 'LocalBusiness',
        walkTime: '1 min on the Thames Path',
        badge: 'Waterfront Buzz',
        moodTags: ['connect', 'play', 'expressive', 'awe'],
        iconicFit: 86,
        localCharacterFit: 82,
        interestTags: ['food_drink', 'parks_water'],
        desc: 'London’s newest open timber riverfront promenade linking chef-led food traders, sunset cocktail terraces and uninterrupted Thames views.',
        whoYoullMeet: 'Fulham & Putney locals grabbing riverside plates, weekend brunchers and sunset cocktail drinkers right on the water.',
        bestWindow: '16:15–19:30 · Sunset Reflections Across Putney Reach',
        insiderTip: 'Time a non-matchday evening or crisp Friday afternoon when you get the entire open river boardwalk without stadium crowds.',
        skipThisIf: 'You dislike busy crowds during Fulham FC home matchdays — check fixture times first.',
        sensoryScores: { acousticCalm: 64, localCharacter: 86, designEdge: 93 },
        soundAndAtmosphere: {
          headline: 'Open river breeze & lively riverside dining-hall hum',
          conversationEase: 'Breezy outdoor deck energy with indoor architectural dining halls behind.',
          acousticNote: 'Tranquil on weekday mornings; sociable evening buzz Thursday–Sunday.'
        },
        designAndSetting: {
          headline: 'Contemporary cantilevered timber boardwalk built right over the Thames tide',
          character: 'Modern riverside social destination integrating seamlessly into the Thames Path.',
          lightingMood: 'Panoramic unobstructed Thames light turning dramatic under architectural terrace lighting.'
        },
        timeOfDayShift: {
          morning: '08:30–11:00 · Quiet waterfront coffee benches facing passing rowers.',
          midday: '12:00–16:00 · Casual street-food hall lunches and family river strolls.',
          evening: '17:00–22:00 · Golden sunset drinks and glowing riverfront reflections.'
        },
        hostVibe: {
          welcomeStyle: 'Independent food-hall chefs & lively riverfront bartenders',
          warmthVerdict: 'Modern, energetic & zero members-club gatekeeping',
          localTip: 'Pair an early bite on the pier with a 4-minute quiet detour north into Bishop’s Park.'
        },
        faqs: [
          {
            q: 'Is Fulham Pier open to the public on non-matchdays?',
            a: 'Yes — the riverfront boardwalk, restaurants and food hall at Fulham Pier are open daily to the public along the Thames Path.'
          }
        ],
        image: '/assets/vibe-match/fulham-pier-dining.jpg?v=2'
      },
      {
        id: 'bishops-park-promenade',
        name: 'Bishop’s Park Plane-Tree Promenade',
        address: 'Bishop’s Park, Fulham, London',
        postcode: 'SW6 6EA',
        schemaType: 'Park',
        walkTime: '3 min north of Putney Bridge',
        badge: 'Riverside Sanctuary',
        moodTags: ['unwind', 'awe'],
        iconicFit: 64,
        localCharacterFit: 91,
        interestTags: ['parks_water'],
        desc: 'Leafy Victorian riverbank promenade shaded by towering London plane trees connecting Putney Bridge, Fulham Palace and Fulham Pier.',
        whoYoullMeet: 'Morning runners, dog walkers, pushchair strollers and local couples taking an unhurried loop between bridges.',
        bestWindow: '08:30–11:00 · Morning Light Through the Plane Trees',
        insiderTip: 'Follow the waterfront benches right beside the brick river wall for front-row views of rowing crews training below.',
        skipThisIf: 'You are chasing loud nightlife — this is pure green-and-river restore.',
        sensoryScores: { acousticCalm: 90, localCharacter: 91, designEdge: 80 },
        soundAndAtmosphere: {
          headline: 'Rustling plane leaves & quiet Thames Path footsteps',
          conversationEase: 'Easy, calm walking pace separated cleanly from traffic.',
          acousticNote: 'Consistently quiet morning through dusk.'
        },
        designAndSetting: {
          headline: 'Arched London plane-tree avenue, Victorian embankment wall & river meadow',
          character: 'Classic West London riverside park linking heritage gardens to contemporary waterfront dining.',
          lightingMood: 'Dappled canopy light morning and afternoon; soft amber path lamps at dusk.'
        },
        timeOfDayShift: {
          morning: '08:00–11:00 · Crisp flat-white walks beneath misty branches.',
          midday: '12:30–15:30 · Peaceful lunch benches overlooking passing barges.',
          evening: '16:30–18:00 · Soft twilight path leading back toward Putney Bridge.'
        },
        hostVibe: {
          welcomeStyle: 'Open public riverside park alive with local West Londoners',
          warmthVerdict: 'Easygoing, neighbourly & refreshing',
          localTip: 'Keep walking north past Craven Cottage toward Hammersmith if you want a full 45-minute towpath leg-stretch.'
        },
        faqs: [
          {
            q: 'Can you walk along the Thames from Putney Bridge to Fulham Pier through Bishop’s Park?',
            a: 'Yes — the flat, paved Thames Path runs continuously from Putney Bridge right through Bishop’s Park past Fulham Palace to Fulham Pier.'
          }
        ],
        image: '/media/london/fulham-putney/b1-right.jpg?v=4'
      },
      {
        id: 'putney-bridge-sunset-towpath',
        name: 'Putney Bridge Dusk & Hammersmith Towpath',
        address: 'Putney Bridge & Thames Path West, London',
        postcode: 'SW15 1JW',
        schemaType: 'TouristAttraction',
        walkTime: 'Direct at Putney Bridge',
        badge: 'Golden Hour View',
        moodTags: ['awe', 'unwind', 'nostalgia'],
        iconicFit: 88,
        localCharacterFit: 86,
        interestTags: ['parks_water'],
        nostalgiaDiscoveryFit: 82,
        desc: 'Uninterrupted Grade II granite bridge vista looking west over Barnes Reach and the historic Boat Race stretch as sky and river ignite at dusk.',
        whoYoullMeet: 'Evening commuters pausing mid-bridge for sunset photos, couples walking west toward Barnes and riverside pub-goers.',
        bestWindow: '15:45–17:15 (Winter) · West-Facing Sunset & Bridge Arches',
        insiderTip: 'Stand on the western footpath of Putney Bridge 15 minutes before sunset for the widest unobstructed western sky reflection in inner West London.',
        skipThisIf: 'A heavy winter gale is blowing straight down the Thames valley.',
        sensoryScores: { acousticCalm: 72, localCharacter: 90, designEdge: 85 },
        soundAndAtmosphere: {
          headline: 'Open river breeze above illuminated stone arches',
          conversationEase: 'Breezy on the bridge pavement; quiet immediately once you descend onto the Embankment towpath.',
          acousticNote: 'Distinct urban transition: quiet down on the water path within 30 seconds.'
        },
        designAndSetting: {
          headline: '1886 Cornish granite arches flanked by twin historic riverside churches',
          character: 'Iconic West London crossing uniting Fulham and Putney’s waterfront lifestyles.',
          lightingMood: 'Dramatic wide western sunset followed by warm lantern reflections along both riverbanks.'
        },
        timeOfDayShift: {
          morning: '08:00–09:30 · Crisp morning vista watching university eights sweep underneath the centre span.',
          midday: '12:00–15:00 · Bright scenic crossing linking Parsons Green and Putney High Street.',
          evening: '16:00–18:00 · Golden-hour reflections and twinkling boat lights along both shores.'
        },
        hostVibe: {
          welcomeStyle: 'Free iconic London crossing surrounded by heritage river pubs',
          warmthVerdict: 'Open, scenic & authentically West London',
          localTip: 'Drop straight down the stone steps onto the Putney Embankment side after sunset for warm wood interiors and local pints.'
        },
        faqs: [
          {
            q: 'Which side of Putney Bridge has the best sunset view?',
            a: 'Walk along the upstream (western) pavement of Putney Bridge looking out over Putney Embankment toward Barnes Reach.'
          }
        ],
        image: '/assets/vibe-match/fulham-pier-sunset.jpg'
      },
      {
        id: 'eight-bells-fulham-high-street',
        name: 'The Eight Bells & Fulham High St Locals',
        address: '89 Fulham High Street, London',
        postcode: 'SW6 3JS',
        schemaType: 'FoodEstablishment',
        walkTime: '2 min north of Putney Bridge',
        badge: 'Local Pub & Bakeries',
        moodTags: ['connect', 'nostalgia', 'unwind'],
        iconicFit: 54,
        localCharacterFit: 97,
        nonTouristy: true,
        interestTags: ['food_drink', 'indie_shops'],
        nostalgiaDiscoveryFit: 93,
        desc: 'Low-key 17th-century pub corner and independent Fulham High Street bakeries tucked steps from Putney Bridge Tube without riverside crowds.',
        whoYoullMeet: 'Fulham locals grabbing sourdough loaves on weekday mornings, regulars at outdoor wooden picnic tables and weekend river walkers.',
        bestWindow: '09:00–11:30 (Morning Bakeries) or 16:30–20:30 (Neighbourhood Pub Calm)',
        insiderTip: 'Step 90 metres north up Fulham High Street away from the bridge approach for independent coffee counters and relaxed Sunday pub tables.',
        skipThisIf: 'You want gleaming glass rooftop dining right above the river promenade.',
        sensoryScores: { acousticCalm: 78, localCharacter: 97, designEdge: 80 },
        soundAndAtmosphere: {
          headline: 'Relaxed neighbourhood pub chatter and village-high-street footsteps',
          conversationEase: 'Easygoing local tables inside low-beamed rooms or under green awnings outside.',
          acousticNote: 'Calm residential village energy by weekday mornings and unhurried pub warmth by evening.'
        },
        designAndSetting: {
          headline: 'Weathered London stock brick tavern framed by historic Fulham Parish lane edges',
          character: 'Authentic SW6 neighbourhood corner anchored by independent kitchens and local regulars.',
          lightingMood: 'Bright morning shopfront daylight shifting to snug emerald-awning tavern warmth after dark.'
        },
        timeOfDayShift: {
          morning: '08:30–11:30 · Independent bakery counters and quiet coffee stops along Fulham High Street.',
          midday: '12:00–15:30 · Unhurried pub lunches before strolling through adjacent Bishop’s Park.',
          evening: '17:30–22:00 · Neighbourhood pints, comforting seasonal plates and friendly bar conversation.'
        },
        hostVibe: {
          welcomeStyle: 'Long-serving local publicans & independent high-street bakers',
          warmthVerdict: 'Grounded, unpretentious & genuinely neighbourhood-first',
          localTip: 'Pair an afternoon walk around Fulham Palace gardens with early evening seats on the front picnic benches.'
        },
        faqs: [
          {
            q: 'Where do locals eat near Putney Bridge without riverfront crowds?',
            a: 'Walk 2 minutes north onto Fulham High Street (SW6 3JS) around The Eight Bells for independent bakeries, local cafés and unhurried pub dining.'
          },
          {
            q: 'How close is Fulham High Street to Bishop’s Park and Putney Bridge Station?',
            a: 'It sits 1 minute west of Putney Bridge Underground Station and a 3-minute stroll from Bishop’s Park gates.'
          }
        ],
        image: '/assets/vibe-match/fulham-pier-dining.jpg?v=2'
      },
      {
        id: 'star-and-garter-putney',
        name: 'The Star & Garter & Lower Richmond Rd Eats',
        address: '4 Lower Richmond Road, Putney, London',
        postcode: 'SW15 1JN',
        schemaType: 'FoodEstablishment',
        walkTime: '1 min west of Putney Bridge',
        badge: 'Zero-Chain Riverside',
        moodTags: ['connect', 'unwind', 'nostalgia'],
        iconicFit: 58,
        localCharacterFit: 96,
        nonTouristy: true,
        interestTags: ['food_drink', 'parks_water'],
        nostalgiaDiscoveryFit: 91,
        desc: 'Independent espresso bars, Italian delis and a landmark 19th-century Thames corner pub sitting right at the head of Lower Richmond Road.',
        whoYoullMeet: 'Morning rowers refuelling after Thames outings, Putney bookshop browsers and friends meeting for long candlelit suppers.',
        bestWindow: '08:30–11:00 (Indie Deli Coffee) or 17:30–21:30 (Thames-Edge Supper)',
        insiderTip: 'Follow Lower Richmond Road two minutes west of the boathouses for independent neighbourhood restaurants and artisan grocers regulars keep to themselves.',
        skipThisIf: 'You strictly want big-chain dining inside the Fulham Pier complex.',
        sensoryScores: { acousticCalm: 74, localCharacter: 96, designEdge: 84 },
        soundAndAtmosphere: {
          headline: 'Soft river breeze meeting friendly neighbourhood bistro hum along SW15',
          conversationEase: 'Warm timber dining tables with plenty of space for unhurried conversation.',
          acousticNote: 'Calm morning towpath pacing; lively yet intimate dinner energy past 18:30.'
        },
        designAndSetting: {
          headline: 'Grand glazed Victorian red-brick corner pub meeting leafy Lower Richmond Road',
          character: 'Historic Putney waterman landmark feeding straight into independent residential dining blocks.',
          lightingMood: 'Sunlit river mist mornings and tall arched-window amber glow along the Thames corner.'
        },
        timeOfDayShift: {
          morning: '08:00–11:00 · Independent delis and pastry counters serving rowers off Putney Embankment.',
          midday: '12:00–15:30 · Relaxed riverside lunches with direct views over university slipways.',
          evening: '17:30–22:30 · Seasonal pub dining and neighbourhood Italian/bistro tables down Lower Richmond Road.'
        },
        hostVibe: {
          welcomeStyle: 'Independent SW15 dining hosts & longtime riverside publicans',
          warmthVerdict: 'Clubby without exclusivity — easy local rhythm day and night',
          localTip: 'Grab an upstairs corner window table at dusk to watch illuminated rowers’ launches cross under Putney Bridge.'
        },
        faqs: [
          {
            q: 'Is Lower Richmond Road in Putney good for independent restaurants?',
            a: 'Yes — stepping 2 minutes west off Putney High Street onto Lower Richmond Road surfaces independent cafés, delis and neighbourhood bistros far calmer than the station junction.'
          },
          {
            q: 'How far is The Star & Garter from Putney Embankment boathouses?',
            a: 'It anchors the eastern entrance to the boathouses — under a 1-minute walk from the University Boat Race Starting Stone.'
          }
        ],
        image: '/media/london/fulham-putney/b4-right.jpg'
      }
    ],
    whoYoullMeetTribes: [
      {
        window: '07:45 – 10:00 · Dawn Rowing Tide',
        title: 'Boat Race Scullers, Towpath Runners & Espresso Regulars',
        acousticFeel: 'Glassy Calm · 86/100',
        crowd: 'Crews carrying shells down Putney Embankment slipways, locals grabbing flat whites off Lower Richmond Road and peaceful dog walkers through Bishop’s Park.',
        localMove: 'Grab an 08:15 coffee on Putney Embankment before strolling across Putney Bridge into Fulham Palace’s walled garden.'
      },
      {
        window: '12:00 – 15:45 · Gardens & Indie Villages',
        title: 'Botanical Strollers, Market Browsers & Parsons Green Locals',
        acousticFeel: 'Leafy Village · 80/100',
        crowd: 'Garden lovers exploring Fulham Palace’s free Tudor orchard, remote workers at New King’s Road cafés and relaxed lunch tables at Fulham Pier.',
        localMove: 'Duck behind Bishop’s Park trees into Fulham Palace’s hidden walled garden for a completely zero-crowd afternoon pause.'
      },
      {
        window: '16:00 – 22:00 · Bridge Dusk & Pier Dining',
        title: 'Sunset Walkers, Riverside Diners & Pub Garden Regulars',
        acousticFeel: 'Warm Social · 66/100',
        crowd: 'Couples catching wide western sunset reflections from Putney Bridge, waterfront diners along Fulham Pier and supper crowds inside Aragon House’s walled garden.',
        localMove: 'Watch dusk from the western pavement of Putney Bridge, then drop down to Putney’s historic pubs or Fulham Pier.'
      }
    ],
    localVibeQuiz: [
      {
        id: 'fp-q1',
        question: 'Which famous sporting event starts right beside Putney Embankment’s Victorian boathouses?',
        options: [
          'Wimbledon Tennis Finals',
          'The Oxford & Cambridge Boat Race',
          'The Henley Royal Regatta'
        ],
        correctIndex: 1,
        insiderReveal: 'The Oxford & Cambridge Boat Race! Look for the granite Starting Stone just upstream of Putney Bridge — best seen at 08:00 when club crews launch.'
      },
      {
        id: 'fp-q2',
        question: 'What free hidden botanical sanctuary sits 4 minutes north of Fulham Pier inside Bishop’s Park?',
        options: [
          'Kew Temperate House',
          'Fulham Palace Walled Garden',
          'Chelsea Physic Courtyard'
        ],
        correctIndex: 1,
        insiderReveal: 'Fulham Palace Walled Garden (SW6 6EA) — free Tudor brick courtyard, heirloom orchards and quiet courtyard café hidden off the Thames Path.'
      },
      {
        id: 'fp-q3',
        question: 'Which direction on Putney Bridge gives you uninterrupted sunset views across the river?',
        options: [
          'Looking west (upstream) toward Barnes & Hammersmith',
          'Looking east toward Wandsworth Bridge',
          'Underneath Putney Pier arches'
        ],
        correctIndex: 0,
        insiderReveal: 'Stand on the western pavement looking upstream toward Barnes Reach — wide open western skies turn the Thames gold at dusk.'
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
    geo: { latitude: 51.5015, longitude: -0.0850 },
    heroPhoto: '/media/london/borough-bermondsey.jpg?v=2',
    tagline: 'Railway-arch roasters, Borough Market buzz, Bermondsey Street galleries and craft beer mile.',
    loveThisIf: 'You plan your London trip around independent food, railway-arch roasters, Maltby Street, White Cube galleries and Bermondsey Street’s village-like wine bars.',
    skipThisIf: 'You dislike dense weekend food-market queues — Borough Market peaks sharply on Friday and Saturday lunchtimes (arrive before 09:30 or slip east to Bermondsey Street).',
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
    destinationVibeSignature: {
      sleepAndSound: {
        headline: 'Lively Victorian market mornings, peaceful Bermondsey village nights',
        summary: 'Borough Market hums loudly by lunchtime, yet stepping 6 minutes east onto Bermondsey Street drops street clamour into quiet independent wine bars and loft calm.'
      },
      designAndLight: {
        headline: 'Victorian railway viaduct brick meets contemporary warehouse white-box art',
        summary: 'Iron market canopies catching The Shard’s winter glass glare sit steps from White Cube’s concrete galleries and 1906 Edwardian courtrooms.'
      },
      hostVibe: {
        headline: 'Arch coffee roasters, small-batch cheesemongers & natural wine hosts',
        summary: 'Maker-led independence defines SE1 — behind every archway and gallery desk sits someone building small-batch craft.'
      },
      bestTimeOfDay: '08:30–10:30 for quiet arch espresso and garlanded Borough stalls before noon crowds, then 17:30–21:00 on Bermondsey Street.',
      timeOfDayShift: {
        morning: '08:30–10:30 · Fresh-ground roastery espresso drifting from Victorian brick arches and uncrowded Borough garlands.',
        goldenHour: '16:30–19:00 · The Shard glowing above old iron viaducts as market shutters drop and wine bars open.',
        afterDark: '19:30–Late · Candlelit Spanish tapas counters on Bermondsey Street and peaceful warehouse loft rest.'
      }
    },
    dispersionCorridors: [
      { id: 'bermondsey-street', name: 'Bermondsey Street Galleries & Dining', walkFromPeak: '6 min east of Borough Market', category: 'culture_art', subCategory: 'zero_chain_courtyard' },
      { id: 'maltby-street', name: 'Maltby Street Ropewalk Arches', walkFromPeak: '10 min east under the railway arches', category: 'food_drink', subCategory: 'railway_arch_dining' }
    ],
    storyBeats: {
      culture: {
        beatLabel: '01 / 04 · Scene',
        storyWhisper: 'Famous historic food market or independent gallery street?',
        category: 'food_drink',
        left: {
          id: 'borough_stalls',
          label: 'ICONIC HIGHLIGHT',
          subLabel: 'Borough Market & Bridge',
          whisper: '1,000-year cast-iron canopies, sizzling traders and Shard skyline backdrop.',
          photo: '/media/london/borough-bermondsey/b1-left.jpg?v=3',
          soundProfile: 'crowd',
          crowdPct: 57,
          subCategory: 'seasonal_street_market',
          dispersionType: 'honey_pot',
          sceneLean: 'iconic',
          trendTagId: 'food_drink_finds',
          vectorDelta: { culturalDepth: +14, spendEthos: +14 }
        },
        right: {
          id: 'white_cube',
          label: 'INDIE DISCOVERY',
          subLabel: 'Bermondsey St & White Cube',
          whisper: 'Contemporary galleries, speciality coffee roasters and Maltby railway arches.',
          photo: '/media/london/borough-bermondsey/b1-right.jpg',
          soundProfile: 'cavern',
          crowdPct: 43,
          subCategory: 'zero_chain_courtyard',
          dispersionType: 'spatial_dispersion',
          sceneLean: 'insider',
          trendTagId: 'hidden_gems',
          corridorId: 'bermondsey-street',
          vectorDelta: { dispersion: +24, designEdge: +18, culturalDepth: +16 }
        },
        creatorSide: 'right',
        creatorIntensity: 0.89
      },
      time: {
        beatLabel: '02 / 04 · Energy',
        storyWhisper: 'Still courtyard mornings or buzzing street-food pulse?',
        category: 'atmosphere_rhythm',
        type: 'sun',
        left: {
          id: 'arch_roasters',
          label: 'STILL & SPACIOUS',
          subLabel: 'Cathedral lawn & early arches',
          whisper: 'Hushed Gothic stone benches, silent galleries and slow morning flat whites.',
          photo: '/media/london/borough-bermondsey/b2-left.jpg?v=2',
          soundProfile: 'courtyard',
          crowdPct: 49,
          subCategory: 'morning_river_calm',
          dispersionType: 'temporal_dispersion',
          arousalPref: 'low',
          trendTagId: 'slow_mornings',
          corridorId: 'bermondsey-street',
          vectorDelta: { diurnalPeak: -18, acousticCalm: +16 }
        },
        right: {
          id: 'shard_dusk',
          label: 'LIVELY & STIMULATING',
          subLabel: 'Skyline buzz & arch counters',
          whisper: 'Animated food stalls, craft taprooms and clinking evening wine glasses.',
          photo: '/media/london/borough-bermondsey/b2-right.jpg?v=3',
          soundProfile: 'golden',
          crowdPct: 51,
          subCategory: 'twilight_waterfront',
          dispersionType: 'temporal_dispersion',
          arousalPref: 'high',
          trendTagId: 'late_night_music',
          vectorDelta: { diurnalPeak: +18, designEdge: +10 }
        },
        creatorSide: 'left',
        creatorIntensity: 0.85
      },
      wander: {
        beatLabel: '03 / 04 · Experience',
        storyWhisper: 'Explore indie ateliers quietly or join in market tastings?',
        category: 'makers_retail',
        left: {
          id: 'maltby_arches',
          label: 'EXPLORE AT YOUR PACE',
          subLabel: 'Galleries & Heritage Alleys',
          whisper: 'White Cube exhibitions, Bear Gardens brickwork and Bermondsey indie makers.',
          photo: '/media/london/borough-bermondsey/b3-left.jpg',
          soundProfile: 'courtyard',
          crowdPct: 54,
          subCategory: 'railway_arch_dining',
          dispersionType: 'spatial_dispersion',
          experienceStyle: 'explore',
          trendTagId: 'art_culture',
          corridorId: 'maltby-street',
          vectorDelta: { dispersion: +28, spendEthos: +12 }
        },
        right: {
          id: 'borough_feast',
          label: 'JOIN IN THE BUZZ',
          subLabel: 'Maltby Arches & Food Stalls',
          whisper: 'Shared trestle tables, artisanal tastings and lively railway-arch taprooms.',
          photo: '/media/london/borough-bermondsey/b3-right.jpg?v=2',
          soundProfile: 'crowd',
          crowdPct: 46,
          subCategory: 'seasonal_street_market',
          dispersionType: 'honey_pot',
          experienceStyle: 'participate',
          trendTagId: 'food_drink_finds',
          vectorDelta: { dispersion: -12, spendEthos: +14 }
        },
        creatorSide: 'left',
        creatorIntensity: 0.90
      },
      sleep: {
        beatLabel: '04 / 04 · Stay Aesthetic',
        storyWhisper: 'Which room aesthetic feels like you?',
        category: 'stay_sanctuary',
        left: {
          id: 'cathedral_calm',
          label: 'MINIMAL & REFINED',
          subLabel: 'Airy Square suites & clean glass',
          whisper: 'Crisp matte finishes, light-filled Glass Square suites and clean modern lines.',
          photo: 'https://static.cupid.travel/hotels/ex_c0265b75_z.jpg',
          soundProfile: 'rain',
          crowdPct: 47,
          subCategory: 'acoustic_quiet_retreat',
          dispersionType: 'spatial_dispersion',
          stayAesthetic: 'minimal_refined',
          trendTagId: 'quiet_escapes',
          vectorDelta: { acousticCalm: +24, designEdge: +12 }
        },
        right: {
          id: 'beer_mile',
          label: 'CHARACTERFUL & LAYERED',
          subLabel: '1906 courtroom oak & brick lofts',
          whisper: 'Heritage magistrates’ masonry, theatrical brass lanterns and rich SE1 history.',
          photo: 'https://static.cupid.travel/hotels/442265313.jpg',
          soundProfile: 'lounge',
          crowdPct: 53,
          subCategory: 'craft_cocktail_bar',
          dispersionType: 'spatial_dispersion',
          stayAesthetic: 'characterful_layered',
          trendTagId: 'design_led_hotels',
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
        address: 'Bermondsey Square, Tower Bridge Road, London',
        postcode: 'SE1 3UN',
        officialUrl: 'https://www.bermondseysquarehotel.co.uk/',
        stayFormat: 'Boutique Hotel',
        walkability: '2 min to White Cube • 8 min to Maltby Street',
        bestFor: 'Independent Galleries & Rooftop Lofts',
        indicativeRate: 195,
        vibeMatchBase: 96,
        image: 'https://static.cupid.travel/hotels/ex_1ea156a5_z.jpg',
        loveThisIf: 'You want an independent, art-friendly hotel right on Bermondsey Street with Friday antique markets outside.',
        avoidThisIf: 'You want a formal 5-star marble lobby — this is relaxed, creative SE1.',
        moodTags: ['curiosity', 'connect', 'expressive', 'unwind'],
        iconicFit: 62,
        localCharacterFit: 94,
        interestTags: ['food_drink'],
        stayAesthetic: 'minimal_refined',
        nostalgiaStayFit: 48,
        exclusionTraits: [],
        whoYoullMeet: 'Designers visiting White Cube, Friday-dawn antiques dealers setting up on the square and indie coffee regulars.',
        bestWindow: '08:30–10:30 · Friday Antiques Square & Bermondsey Street Roasters',
        sensoryScores: { acousticCalm: 80, localCharacter: 92, designEdge: 86 },
        sixtyMetrePairing: 'Cross Bermondsey Square → 2 min to White Cube contemporary art → 8 min east to Maltby Street’s railway arches.',
        sleepAndSound: {
          headline: 'Tucked on a cobbled square with calm courtyard nights',
          bedroomQuiet: 'Set back on pedestrianised Bermondsey Square — quiet sleep once evening dining settles.',
          socialNoise: 'Easygoing lounge murmur downstairs; early Friday morning clatter only if facing the dawn antiques stalls.',
          roomTip: 'Top-floor Loft Suites feature private outdoor terraces looking out across Southwark rooftops.'
        },
        designAndLight: {
          headline: 'Contemporary glass-and-brick boutique lines opening onto an independent art plaza',
          materials: 'Bright geometric furnishings, crisp white bedding, terrace decking and neighbourhood artwork.',
          lightingMood: 'Airy square daylight through tall glass windows and cosy indie bar glow in the evening.'
        },
        timeOfDayShift: {
          morning: '08:00–10:30 · Step out onto Bermondsey Street for speciality espresso and pastry counters.',
          goldenHour: '17:00–19:30 · Independent natural wine pours across the street after White Cube galleries close.',
          afterDark: '20:30–Late · Unhurried neighbourhood buzz and quiet boutique sleep.'
        },
        hostVibe: {
          archetype: 'Independent SE1 hosts plugged straight into Bermondsey Street’s maker scene',
          warmthVerdict: 'Friendly, artistic & completely unpretentious',
          servicePacing: 'Relaxed creative-village pacing — zero stuffiness.',
          arrivalTip: 'If you are here on a Friday morning, grab coffee early and browse the Bermondsey Antiques Market starting at 6am on the square.'
        },
        onsiteVenues: [
          {
            id: 'bermondsey-roastery-lounge',
            name: 'B2 Lounge & Courtyard Terrace',
            tag: 'Craft Coffee & Natural Wine',
            bestWindow: '08:30–11:00 or 17:30–21:00',
            note: 'Open neighbourhood square lounge ideal for morning espresso before White Cube and evening drinks.',
            photo: 'https://static.cupid.travel/hotels/ex_8ec35ff3_z.jpg'
          }
        ],
        faqs: [
          {
            q: 'Is Bermondsey Square Hotel close to White Cube and Maltby Street?',
            a: 'Yes — White Cube Bermondsey is a 2-minute walk up Bermondsey Street and Maltby Street Market sits 8 minutes east.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'the-dixon-tower-bridge',
        nuiteeHotelId: 'lpfc1e6',
        name: 'The Dixon, Tower Bridge',
        address: '211 Tooley Street, London',
        postcode: 'SE1 2JX',
        officialUrl: 'https://www.thedixon.co.uk/',
        stayFormat: 'Design Hotel',
        walkability: '5 min to Shad Thames • 8 min to Maltby Street',
        bestFor: 'Edwardian Architecture & Design Character',
        indicativeRate: 230,
        vibeMatchBase: 94,
        image: 'https://static.cupid.travel/hotels/434734144.jpg',
        loveThisIf: 'You love converted historic architecture (a former 1906 magistrates’ court) with bold interiors and easy walks to Bermondsey.',
        avoidThisIf: 'You want a tiny 20-room townhouse feel.',
        moodTags: ['expressive', 'nostalgia', 'connect', 'curiosity'],
        iconicFit: 86,
        localCharacterFit: 88,
        interestTags: ['food_drink'],
        stayAesthetic: 'characterful_layered',
        nostalgiaStayFit: 91,
        exclusionTraits: ['lively_street'],
        whoYoullMeet: 'Architecture enthusiasts admiring the old oak courtroom, City weekenders and travellers pairing Shad Thames with Maltby Street.',
        bestWindow: '17:30–20:30 · Dusk Drinks Inside the Restored Courtroom Bar',
        sensoryScores: { acousticCalm: 78, localCharacter: 90, designEdge: 93 },
        sixtyMetrePairing: 'Step onto Tooley St → 5 min north to Shad Thames cobbles → 8 min south into Maltby Street arches.',
        sleepAndSound: {
          headline: 'Thick Edwardian stone masonry blocking Tooley Street completely',
          bedroomQuiet: '1906 heritage stonework and secondary glazing deliver remarkably hushed bedrooms.',
          socialNoise: 'Vibrant bar chatter inside the old wooden Courtroom Bar on Tooley Street.',
          roomTip: 'Upper courtyard rooms stay ultra-quiet while preserving tall heritage ceiling height.'
        },
        designAndLight: {
          headline: '1906 Edwardian magistrates’ court & oak-panelled cells turned eclectic art hotel',
          materials: 'Original judge’s oak bench, restored prison-cell ironwork, bespoke velvet headboards and brass lanterns.',
          lightingMood: 'Dramatic courtroom architectural light shifting to warm wood-panelled bar ambience.'
        },
        timeOfDayShift: {
          morning: '08:00–10:30 · Roastery espresso at Shakedown Coffee beside the historic stone facade.',
          goldenHour: '17:00–19:00 · Dusk light over Tower Bridge 5 minutes away before Courtroom cocktails.',
          afterDark: '20:00–Late · Atmospheric heritage nightcaps inside the restored 1906 oak courtroom.'
        },
        hostVibe: {
          archetype: 'Proud architectural storytellers who know the building’s 1906 trial lore',
          warmthVerdict: 'Polished boutique confidence with witty historic pride',
          servicePacing: 'Lively cocktail bar energy balanced with thoughtful front-desk tips.',
          arrivalTip: 'Ask the bartender to show you the preserved wooden witness dock inside Provisioners / The Courtroom Bar.'
        },
        onsiteVenues: [
          {
            id: 'shard-skyline-terrace',
            name: 'The Courtroom Bar & Provisioners',
            tag: 'Historic Architecture & Cocktails',
            bestWindow: '17:30–21:30 · Former Magistrates’ Court Bar',
            note: 'Authentic 1906 oak-panelled courtroom bar steps from Tower Bridge and Shad Thames.',
            photo: 'https://static.cupid.travel/hotels/434734077.jpg'
          }
        ],
        faqs: [
          {
            q: 'What was The Dixon building originally?',
            a: 'Built in 1906 as Tower Bridge Magistrates’ Court and police station — the original oak courtroom still serves as the hotel’s signature cocktail bar.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'native-bankside',
        nuiteeHotelId: 'lpe78de',
        name: 'Native Bankside (Warehouse Aparthotel)',
        address: '1–2 Bear Gardens, Bankside, London',
        postcode: 'SE1 9ED',
        officialUrl: 'https://www.nativeplaces.com/property/native-bankside/',
        stayFormat: 'Aparthotel',
        walkability: '2 min to Borough Market • 3 min to Tate Modern',
        bestFor: 'Victorian Tea Warehouse Studios Steps From Borough Market',
        indicativeRate: 210,
        vibeMatchBase: 95,
        image: 'https://static.cupid.travel/hotels/189752414.jpg',
        loveThisIf: 'You want exposed Victorian brick, your own kitchen to cook Borough Market finds and a silent tucked-away Bankside alley.',
        avoidThisIf: 'You need full bellhop luggage service or a bustling late-night hotel bar downstairs.',
        moodTags: ['unwind', 'curiosity', 'nostalgia'],
        iconicFit: 68,
        localCharacterFit: 95,
        interestTags: ['food_drink'],
        stayAesthetic: 'characterful_layered',
        nostalgiaStayFit: 80,
        exclusionTraits: ['no_onsite_dining'],
        whoYoullMeet: 'Food lovers buying artisanal cheeses and pasta at Borough Market to cook in their warehouse kitchen, plus longer-stay creatives.',
        bestWindow: '09:00–11:00 · Quiet Bear Gardens Cobbles & Market Pantry Run',
        sensoryScores: { acousticCalm: 87, localCharacter: 94, designEdge: 90 },
        sixtyMetrePairing: 'Step down cobbled Bear Gardens → 2 min to Borough Market stalls → carry artisan wine & cheese back to your brick loft.',
        sleepAndSound: {
          headline: 'Silent pedestrianised Victorian tea warehouse tucked behind the Globe',
          bedroomQuiet: 'Thick Victorian warehouse walls along quiet Bear Gardens alley give remarkable stillness steps from London Bridge.',
          socialNoise: 'Private self-contained studio layout means zero lobby or bar noise.',
          roomTip: 'Ask for an upper-floor loft studio with exposed timber beams and bright skyline light.'
        },
        designAndLight: {
          headline: 'Restored Victorian tea-warehouse brickwork, exposed timber beams & tactile kitchens',
          materials: 'Exposed historic brick, matte sage cabinetry, oak dining tables and plush British textiles.',
          lightingMood: 'Warm warehouse-loft glow framed by crisp architectural skylights and tall warehouse panes.'
        },
        timeOfDayShift: {
          morning: '08:30–10:30 · Monmouth espresso and warm Borough pastries back at your exposed-brick table.',
          goldenHour: '17:00–19:00 · Wine-shop stop on Bermondsey Street before dusk walks along Shad Thames.',
          afterDark: '20:30–Late · Whisper-quiet warehouse rest right beside the Thames.'
        },
        hostVibe: {
          archetype: 'Thoughtful warehouse-loft concierges who treat SE1 like a larder',
          warmthVerdict: 'Independent, warm & fiercely proud of local food traders',
          servicePacing: 'Relaxed resident rhythm with 24-hour reception support.',
          arrivalTip: 'Pick up fresh pasta, olive oil and artisan cheese at Borough Market before 11am — your studio kitchen has everything needed.'
        },
        onsiteVenues: [
          {
            id: 'native-bankside-pantry',
            name: 'Victorian Warehouse Atrium & Market Kitchens',
            tag: 'Self-Catering Brick Lofts',
            bestWindow: '09:00–11:00 · Morning Borough Market Prep',
            note: 'Quiet interior brick atrium linking straight out into Bear Gardens and Borough Market.',
            photo: 'https://static.cupid.travel/hotels/475665513.jpg'
          }
        ],
        faqs: [
          {
            q: 'Does Native Bankside have full kitchens for cooking Borough Market ingredients?',
            a: 'Yes — every studio and loft inside the Victorian warehouse includes a complete kitchen, oven, hob and dining table.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'bermonds-locke',
        nuiteeHotelId: 'lp6555e8b5',
        name: 'Bermonds Locke, Tower Bridge',
        address: '157 Tower Bridge Road, Bermondsey, London',
        postcode: 'SE1 3LW',
        officialUrl: 'https://www.lockeliving.com/en/london/bermonds-locke',
        stayFormat: 'Aparthotel',
        walkability: '4 min to Bermondsey St • 6 min to Maltby St Market',
        bestFor: 'Pastel Design Studios & Co-Work Bar',
        indicativeRate: 145,
        vibeMatchBase: 95,
        image: 'https://static.cupid.travel/hotels/269510141.jpg',
        loveThisIf: 'You want Scandi-California pastel studios with kitchens, fast Wi-Fi and a buzzing coffee-to-mezcal lobby steps from Bermondsey Street.',
        avoidThisIf: 'You prefer traditional five-star concierge formality — Locke is relaxed, self-led aparthotel living.',
        moodTags: ['play', 'connect', 'curiosity'],
        iconicFit: 68,
        localCharacterFit: 94,
        interestTags: ['art_culture', 'food_drink'],
        stayAesthetic: 'minimal_refined',
        nostalgiaStayFit: 20,
        exclusionTraits: [],
        whoYoullMeet: 'Remote designers, gallery hoppers walking to White Cube and value-savvy city breakers exploring SE1.',
        bestWindow: '08:30–11:00 · Lobby Espresso & Work Nook',
        sensoryScores: { acousticCalm: 80, localCharacter: 92, designEdge: 91 },
        sixtyMetrePairing: '4 min west onto Bermondsey Street for White Cube → loop back past Maltby Street arches on Saturday.',
        sleepAndSound: {
          headline: 'Quiet pastel upper studios above lively lobby lounge',
          bedroomQuiet: 'Modern double glazing shields upper studio floors from Tower Bridge Road.',
          socialNoise: 'Steady laptop-and-coffee energy downstairs by day, turning cocktail-bar social after dusk.',
          roomTip: 'Request a high-floor courtyard-side studio for maximum quiet on weekend mornings.'
        },
        designAndLight: {
          headline: 'Desert-pastel micro-apartments with exposed concrete',
          materials: 'Eucalyptus greens, dusty pinks, matte terrazzo, birch joinery and poured concrete ceilings.',
          lightingMood: 'Bright open-plan loft windows filling compact kitchens and velvet sofa corners.'
        },
        timeOfDayShift: {
          morning: '08:00–10:30 · Flat whites alongside local creatives in the ground-floor co-working atrium.',
          goldenHour: '16:30–18:30 · Stroll back from Maltby Street or White Cube to mezcal and tacos downstairs.',
          afterDark: '19:30–23:00 · Sociable lobby bar downstairs and calm self-contained apartment sleep above.'
        },
        hostVibe: {
          archetype: 'Easygoing design-hostel-meets-boutique hosts',
          warmthVerdict: 'Independent, creative & flexible',
          servicePacing: 'Self-paced check-in with friendly local hosts on hand in the lobby lounge.',
          arrivalTip: 'Bring a tote bag for Saturday morning sourdough and cheese from nearby Maltby Street Market.'
        },
        onsiteVenues: [
          {
            id: 'bermonds-locke-bar',
            name: 'Bermonds Locke Coffee & Co-Working Bar',
            tag: 'Design Lobby',
            bestWindow: '09:00–11:30 · Specialty Coffee & Laptops',
            note: 'Open-plan concrete and pastel atrium blending specialty daytime coffee with evening small plates and cocktails.',
            photo: 'https://static.cupid.travel/hotels/269510141.jpg'
          }
        ],
        faqs: [
          {
            q: 'Do rooms at Bermonds Locke include kitchens?',
            a: 'Yes — every studio features a compact kitchenette with hob, microwave, fridge and cookware.'
          },
          {
            q: 'How far is Bermonds Locke from White Cube and Bermondsey Street?',
            a: 'White Cube Bermondsey and the independent cafés on Bermondsey Street are just a 4-minute walk away.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'the-lalit-london',
        nuiteeHotelId: 'lpa2a40',
        name: 'The LaLiT London',
        address: '181 Tooley Street, Bermondsey, London',
        postcode: 'SE1 2JR',
        officialUrl: 'https://www.thelalit.com/the-lalit-london',
        stayFormat: 'Boutique Hotel',
        walkability: '4 min to Shad Thames • 7 min to Tower Bridge',
        bestFor: 'Heritage Grammar School & Great Hall',
        indicativeRate: 267,
        vibeMatchBase: 93,
        image: 'https://static.cupid.travel/hotels/87979259.jpg',
        loveThisIf: 'You want Grade II Victorian schoolhouse architecture dramatically transformed into a colourful luxury hotel beside Shad Thames and Tooley Street.',
        avoidThisIf: 'You prefer pared-back Scandinavian minimalism — The LaLiT leans rich, ornate and theatrical.',
        moodTags: ['awe', 'connect', 'nostalgia'],
        iconicFit: 82,
        localCharacterFit: 88,
        interestTags: ['food_drink', 'art_culture'],
        stayAesthetic: 'characterful_layered',
        nostalgiaStayFit: 85,
        exclusionTraits: [],
        whoYoullMeet: 'Architecture enthusiasts, special-occasion diners booking Baluchi and couples strolling Tower Bridge at dusk.',
        bestWindow: '18:30–21:30 · Great Hall Cocktails & Baluchi',
        sensoryScores: { acousticCalm: 84, localCharacter: 88, designEdge: 91 },
        sixtyMetrePairing: 'Step east into cobbled Shad Thames warehouses → cross back down to Bermondsey Beer Mile on Saturdays.',
        sleepAndSound: {
          headline: 'Thick Grade II brick walls quiet Tooley Street traffic',
          bedroomQuiet: 'Historic 1896 Victorian school masonry and high ceilings keep bedrooms calm past evening.',
          socialNoise: 'Buzzing evening dinners inside the vaulted Great Hall; tranquil upper-floor classroom suites.',
          roomTip: 'Choose a former-headmaster or classroom suite with tall arched heritage windows overlooking the yard.'
        },
        designAndLight: {
          headline: 'Restored 1896 Victorian grammar school meets bold craft',
          materials: 'Original glazed brickwork, vaulted mahogany ceilings, hand-woven textiles and playful Indian-British art.',
          lightingMood: 'Dramatic pendant glow across Baluchi Great Hall and intimate warm brass lighting inside bedrooms.'
        },
        timeOfDayShift: {
          morning: '08:30–10:30 · Uncrowded coffee near Potters Fields Park before crossing towards Borough Market.',
          goldenHour: '16:00–17:45 · Short walk to Tower Bridge reflections from quiet riverside Shad Thames.',
          afterDark: '19:00–22:30 · Pan-Indian dining in the vaulted Great Hall followed by a nightcap in Teacher’s Room.'
        },
        hostVibe: {
          archetype: 'Warm, expressive luxury heritage hoteliers',
          warmthVerdict: 'Gracious, vibrant & memorable',
          servicePacing: 'Thoughtful five-star hospitality infused with cultural warmth.',
          arrivalTip: 'Book a table at Baluchi ahead on weekends to eat beneath the restored Victorian assembly hall chandeliers.'
        },
        onsiteVenues: [
          {
            id: 'baluchi-great-hall',
            name: 'Baluchi Great Hall & Teacher’s Room Bar',
            tag: 'Vaulted Dining',
            bestWindow: '19:00–21:30 · Dinner Beneath Chandeliers',
            note: 'Dramatic dining room housed in the former St Olave’s Grammar School assembly hall with an intimate craft bar.',
            photo: 'https://static.cupid.travel/hotels/87979259.jpg'
          }
        ],
        faqs: [
          {
            q: 'What building is The LaLiT London housed in?',
            a: 'It occupies the restored Grade II listed 1896 St Olave’s Grammar School, preserving tiled halls and tall arched windows.'
          },
          {
            q: 'How walkable is The LaLiT to Borough Market and Tower Bridge?',
            a: 'Tower Bridge and Shad Thames are roughly 4–7 minutes away, and Borough Market is a 12-minute walk along Tooley Street.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'shangri-la-the-shard',
        nuiteeHotelId: 'lp6f715',
        name: 'Shangri-La The Shard, London',
        address: '31 St Thomas Street, London Bridge, London',
        postcode: 'SE1 9QU',
        officialUrl: 'https://www.shangri-la.com/london/shangrilatheshard/',
        stayFormat: 'Design Hotel',
        walkability: '1 min to Borough Market • Direct at London Bridge',
        bestFor: 'Floors 34–52 Sky Views & Infinity Pool',
        indicativeRate: 524,
        vibeMatchBase: 95,
        image: 'https://static.cupid.travel/hotels/40691107.jpg',
        loveThisIf: 'You want London’s most dramatic floor-to-ceiling skyline panoramas, Western Europe’s highest hotel infinity pool and Borough Market right downstairs.',
        avoidThisIf: 'You want understated back-street boutique anonymity — this is soaring glass-tower icon energy.',
        moodTags: ['awe', 'unwind', 'connect'],
        iconicFit: 98,
        localCharacterFit: 72,
        interestTags: ['food_drink', 'art_culture'],
        stayAesthetic: 'minimal_refined',
        nostalgiaStayFit: 15,
        exclusionTraits: [],
        whoYoullMeet: 'Milestone-trip couples, skyline photographers and travellers pairing five-star sanctuary calm with London Bridge dining.',
        bestWindow: '16:00–18:00 · Level 52 Pool & Skyline Dusk',
        sensoryScores: { acousticCalm: 92, localCharacter: 72, designEdge: 96 },
        sixtyMetrePairing: 'Drop straight down to Borough Market at 09:00 → escape the lunch crush in Southwark Cathedral’s quiet garden.',
        sleepAndSound: {
          headline: 'Sealed triple-glazed silence 34 to 52 floors up',
          bedroomQuiet: 'Completely detached from street noise high inside Renzo Piano’s glass tower above London Bridge.',
          socialNoise: 'Hushed sanctuary suites; lively skyline cocktail atmosphere reserved strictly for Level 52 GŎNG Bar.',
          roomTip: 'Choose a north-facing room or suite for sweeping St Paul’s, Thames and City skyline views.'
        },
        designAndLight: {
          headline: 'Soaring Renzo Piano glass walls & serene marble calm',
          materials: 'Floor-to-ceiling glazing, warm dark woods, heated marble bath floors, Japanese Toto loos and soft silk accents.',
          lightingMood: 'Ever-shifting sky theatre — crisp morning light above clouds fading into glowing city panoramas.'
        },
        timeOfDayShift: {
          morning: '07:30–09:00 · Quiet Level 52 infinity swim before slipping down to Borough Market early.',
          goldenHour: '16:00–18:00 · Golden dusk spreading right across St Paul’s and Tower Bridge from your window seat.',
          afterDark: '20:00–Late · Skyline cocktails at GŎNG Bar followed by cloud-level quiet.'
        },
        hostVibe: {
          archetype: 'Polished five-star Asian hospitality team',
          warmthVerdict: 'Serene, attentive & effortlessly seamless',
          servicePacing: 'Quiet luxury attention from ground-floor lift escorts to late-evening turn-down.',
          arrivalTip: 'Reserve a morning Skypool slot early to experience the pool in calm daylight.'
        },
        onsiteVenues: [
          {
            id: 'gong-sky-bar-shard',
            name: 'GŎNG Sky Bar & Level 52 Pool',
            tag: 'Level 52 Sky',
            bestWindow: '16:30–19:30 · High-Altitude Sunset',
            note: 'Western Europe’s highest hotel bar and infinity sky pool with 360-degree glass views across London.',
            photo: 'https://static.cupid.travel/hotels/40691107.jpg'
          }
        ],
        faqs: [
          {
            q: 'Which floors does Shangri-La The Shard occupy?',
            a: 'The hotel spans floors 34 to 52 of The Shard, meaning every bedroom sits above neighbouring rooftops.'
          },
          {
            q: 'Can guests walk straight to Borough Market from the hotel?',
            a: 'Yes — Borough Market sits less than a 2-minute walk across St Thomas Street from the ground-floor entrance.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'the-ned',
        nuiteeHotelId: 'lpe4329',
        name: 'The Ned',
        address: '27 Poultry, City of London, London',
        postcode: 'EC2R 8AJ',
        officialUrl: 'https://www.thened.com/',
        stayFormat: 'Design Hotel',
        walkability: '8 min across London Bridge to Borough Market • Direct at Bank',
        bestFor: '1920s Lutyens Banking Hall, Live Jazz & Soho House Glamour',
        indicativeRate: 365,
        vibeMatchBase: 95,
        image: 'https://static.cupid.travel/hotels/471088543.jpg',
        loveThisIf: 'You want 1920s Art Deco grandiosity, live bandstand jazz in a former Midland Bank vault, eight restaurants and an easy stroll across London Bridge to Borough Market.',
        avoidThisIf: 'You want quiet boutique anonymity — The Ned’s ground-floor banking hall is grand, theatrical and buzzing.',
        moodTags: ['awe', 'connect', 'play'],
        iconicFit: 96,
        localCharacterFit: 86,
        interestTags: ['food_drink', 'art_culture', 'wellness'],
        stayAesthetic: 'characterful_layered',
        nostalgiaStayFit: 94,
        exclusionTraits: [],
        whoYoullMeet: 'Design travellers, City creatives, live-jazz diners and Soho House regulars.',
        bestWindow: '18:00–22:00 · Live Bandstand Jazz & Banking Hall Cocktails',
        sensoryScores: { acousticCalm: 82, localCharacter: 86, designEdge: 97 },
        sixtyMetrePairing: 'Cross London Bridge on foot (8 minutes) straight into Borough Market, Southwark Cathedral and Bermondsey Street.',
        sleepAndSound: {
          headline: 'Grand 1920s acoustics downstairs, heavily insulated suites above',
          bedroomQuiet: 'Thick Portland-stone walls and plush drapery keep upper bedrooms remarkably hushed.',
          socialNoise: 'Vibrant live music and dining buzz on the ground floor from lunch through late evening.',
          roomTip: 'Choose a Heritage Room overlooking the quiet inner lightwell for maximum sleep calm.'
        },
        designAndLight: {
          headline: 'Sir Edwin Lutyens Grade I marble hall & 1920s walnut bedrooms',
          materials: '92 green verdite marble columns, rich walnut panelling, vintage chandeliers and floral velvet.',
          lightingMood: 'Dramatic warm amber chandelier glow across the banking hall and intimate bedside lamps above.'
        },
        timeOfDayShift: {
          morning: '08:00–10:00 · Subterranean vault pool swim before walking over London Bridge to Borough Market.',
          goldenHour: '17:30–19:30 · Pre-dinner martinis as the central bandstand lights up.',
          afterDark: '20:00–23:30 · Live jazz sets surrounded by eight distinct dining rooms.'
        },
        hostVibe: {
          archetype: 'Polished Soho House hospitality collective',
          warmthVerdict: 'Glamorous, upbeat & effortless',
          servicePacing: 'Attentive five-star energy with relaxed club warmth.',
          arrivalTip: 'Bank station sits literally outside the door, connecting Heathrow and West End in minutes.'
        },
        onsiteVenues: [
          {
            id: 'the-ned-bandstand',
            name: 'Nickel Bar & Central Banking Hall',
            tag: 'Live Jazz & Dining',
            bestWindow: '18:30–22:30 · Live Music',
            note: 'Eight restaurants circling a live bandstand beneath Sir Edwin Lutyens’ 1924 marble ceiling.',
            photo: 'https://static.cupid.travel/hotels/136323572.jpg'
          }
        ],
        faqs: [
          {
            q: 'How far is The Ned from Borough Market?',
            a: 'It is an easy 8-minute walk straight south across London Bridge directly to Borough Market.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'london-bridge-hotel',
        nuiteeHotelId: 'lp655a5994',
        name: 'London Bridge Hotel',
        address: '8–18 London Bridge Street, Southwark, London',
        postcode: 'SE1 9SG',
        officialUrl: 'https://www.londonbridgehotel.com/',
        stayFormat: 'Boutique Hotel',
        walkability: '2 min to Borough Market • 5 min to Bermondsey Street',
        bestFor: 'Independent SE1 Base Steps from Borough Market & The Shard',
        indicativeRate: 195,
        vibeMatchBase: 89,
        image: 'https://static.cupid.travel/hotels/54136410.jpg',
        loveThisIf: 'You want an independently owned boutique hotel literally two minutes from Borough Market and five minutes from Bermondsey Street without paying Shard-tower prices.',
        avoidThisIf: 'You want a rooftop pool or resort spa — this is a sharp, well-located urban SE1 base.',
        moodTags: ['connect', 'curiosity', 'unwind'],
        iconicFit: 80,
        localCharacterFit: 85,
        interestTags: ['food_drink', 'art_culture'],
        stayAesthetic: 'minimal_refined',
        nostalgiaStayFit: 72,
        exclusionTraits: [],
        whoYoullMeet: 'Food-market explorers, theatregoers and independent business travellers basing themselves in SE1.',
        bestWindow: '08:30–10:00 · First Coffee at Borough Market Before Crowds Arrive',
        sensoryScores: { acousticCalm: 82, localCharacter: 85, designEdge: 84 },
        sixtyMetrePairing: 'Step 2 minutes west into Borough Market & Southwark Cathedral, or 5 minutes east into Bermondsey Street galleries.',
        sleepAndSound: {
          headline: 'Quiet double-glazed comfort right beside London Bridge',
          bedroomQuiet: 'Modern acoustic glazing blocks station and street hum cleanly.',
          socialNoise: 'Relaxed Quarter Bar & Lounge on the ground floor without late-night club spill.',
          roomTip: 'Ask for an upper-floor Executive room facing away from London Bridge Street.'
        },
        designAndLight: {
          headline: 'Contemporary British boutique interiors with historic Roman ruins nearby',
          materials: 'Warm timber finishes, crisp linens, bespoke artwork and marble-tiled bathrooms.',
          lightingMood: 'Clean daylight corridors and cosy amber evening lighting in Quarter Bar.'
        },
        timeOfDayShift: {
          morning: '08:15–09:30 · Walk two minutes to Monmouth Coffee before the Borough Market rush.',
          goldenHour: '17:00–19:00 · Cocktails at Quarter Bar or dusk walk along Shad Thames.',
          afterDark: '19:30–22:00 · Dinner along Bermondsey Street’s independent dining strip.'
        },
        hostVibe: {
          archetype: 'Independent SE1 hoteliers',
          warmthVerdict: 'Efficient, welcoming & locally switched-on',
          servicePacing: 'Friendly independent service with deep neighbourhood dining knowledge.',
          arrivalTip: 'London Bridge mainline and Jubilee/Northern lines sit 1 minute away.'
        },
        onsiteVenues: [
          {
            id: 'quarter-bar-se1',
            name: 'Quarter Bar & Lounge',
            tag: 'Neighbourhood Bar',
            bestWindow: '17:30–21:00 · Pre-Dinner Drinks',
            note: 'Laid-back SE1 cocktail lounge steps from Borough Market and The Shard.',
            photo: 'https://static.cupid.travel/hotels/54136582.jpg'
          }
        ],
        faqs: [
          {
            q: 'How close is London Bridge Hotel to Borough Market?',
            a: 'Borough Market is a flat 2-minute walk west from the hotel entrance.'
          }
        ],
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
        moodTags: ['connect', 'curiosity', 'play'],
        iconicFit: 72,
        localCharacterFit: 96,
        interestTags: ['food_drink', 'indie_shops'],
        sensoryScores: { acousticCalm: 60, localCharacter: 96, designEdge: 88 },
        bestWindow: '10:30–13:00 (Sat) · Early Market Stalls Flowing Into Maltby Arches',
        whoYoullMeet: 'Independent food lovers, cheese nerds and Londoners bypassing the tourist sandwich trap.',
        hostVibe: {
          archetype: 'SE1 food historian & local Bermondsey market regular',
          warmthVerdict: 'Generous, mouth-watering & deeply connected to independent traders',
          localTip: 'Arrive hungry — skip breakfast and save room for artisan cheese, Monmouth espresso and Maltby Street bakes.'
        },
        timeOfDayShift: {
          morning: 'Warm sourdough and Monmouth coffee before the Victorian market swells.',
          midday: 'Bunting-strung Maltby Street railway arches sizzling with small-batch kitchens.'
        },
        insiderTip: 'Saturday morning (10:00–13:00) captures every Maltby Street arch stall while Borough is still navigable.',
        skipThisIf: 'You dislike standing tastings or navigating narrow lively food alleys.',
        image: '/media/london/borough-bermondsey/b3-left.jpg',
        whyShort: 'Skips the tourist pinch-points and threads through Bermondsey Street roasters, galleries and railway-arch vaults.'
      }
    ],
    gems: [
      {
        id: 'maltby-street-ropewalk',
        name: 'Maltby Street Ropewalk Arches',
        address: 'Maltby St & Ropewalk, Bermondsey, London',
        postcode: 'SE1 3PA',
        schemaType: 'LocalBusiness',
        walkTime: '10 min east of Borough Market',
        badge: 'Railway Arch Gems',
        moodTags: ['connect', 'play', 'curiosity'],
        iconicFit: 56,
        localCharacterFit: 97,
        interestTags: ['food_drink'],
        desc: 'Independent food makers, sherry bars and craft bakeries tucked under narrow Victorian railway arches.',
        whoYoullMeet: 'East/South London locals queuing casually for waffles and cured meats, natural wine fans and weekend market regulars.',
        bestWindow: 'Sat 10:00–12:00 or Fri Night · Before Midday Narrow-Alley Crunch',
        insiderTip: 'Enter from the Druid Street end at 10am sharp on Saturday before the narrow ropewalk fills shoulder-to-shoulder.',
        skipThisIf: 'You are visiting Monday–Wednesday when Ropewalk food stalls are shut (many wine/beer arches still open Thu–Sun).',
        sensoryScores: { acousticCalm: 56, localCharacter: 97, designEdge: 88 },
        soundAndAtmosphere: {
          headline: 'Overhead train rumbles above cheerful street-food bunting & wine glasses',
          conversationEase: 'Cosy elbow-to-elbow street energy — brisk at lunchtime, intimate at dusk.',
          acousticNote: 'Train arches create distinctive urban warmth without highway noise.'
        },
        designAndSetting: {
          headline: 'Bunting-strung cobbled ropewalk inside 19th-century brick railway vaults',
          character: 'Narrow authentic antidote to huge commercial food halls.',
          lightingMood: 'Overhead festoon bulbs glowing under dark Victorian brickwork.'
        },
        timeOfDayShift: {
          morning: '10:00–11:30 · Stalls unlocking, coffee steaming and zero queue at the pastry counters.',
          midday: '12:30–16:00 · Peak weekend buzz under the bunting.',
          evening: '17:30–22:00 · Tiny candlelight bars inside the arches serving sherry, tapas and craft pints.'
        },
        hostVibe: {
          welcomeStyle: 'Independent bakers, small-batch distillers & tapas counter hosts',
          warmthVerdict: 'Earthy, generous & proudly independent',
          localTip: 'Duck into one of the narrow arch wine bars once the street stalls pack down at 16:00.'
        },
        faqs: [
          {
            q: 'When is Maltby Street Market open?',
            a: 'Weekend food stalls along the Ropewalk trade Saturdays (10:00–17:00) and Sundays (11:00–16:00), while arch wine bars and taprooms also open evenings.'
          }
        ],
        image: '/media/london/borough-bermondsey/b3-left.jpg'
      },
      {
        id: 'white-cube-bermondsey',
        name: 'White Cube Bermondsey',
        address: '144–152 Bermondsey St, London',
        postcode: 'SE1 3TQ',
        schemaType: 'ArtGallery',
        walkTime: '6 min from London Bridge',
        badge: 'Free Gallery',
        moodTags: ['curiosity', 'unwind', 'expressive'],
        iconicFit: 76,
        localCharacterFit: 91,
        interestTags: ['art_culture'],
        desc: 'One of Europe’s largest contemporary art spaces, anchored right on independent-packed Bermondsey Street.',
        whoYoullMeet: 'Gallery curators, design students, quiet solo visitors and art collectors wandering minimalist white corridors.',
        bestWindow: '10:30–12:30 · Quiet Tue–Fri Morning Gallery Light',
        insiderTip: 'Free walk-in entry — pair a 45-minute exhibition wander with coffee at WatchHouse or tapas two doors up Bermondsey Street.',
        skipThisIf: 'You arrive on a Monday when the exhibition galleries are closed.',
        sensoryScores: { acousticCalm: 92, localCharacter: 90, designEdge: 97 },
        soundAndAtmosphere: {
          headline: 'Museum-scale architectural silence 2 minutes from busy roads',
          conversationEase: 'Whisper-quiet gallery contemplation — 92/100 acoustic calm.',
          acousticNote: 'Instantly drops the city volume the moment you pass the front courtyard.'
        },
        designAndSetting: {
          headline: 'Converted 1970s warehouse transformed into soaring white concrete galleries',
          character: 'Monolithic contemporary exhibition halls contrasted against leafy cobbled Bermondsey Street.',
          lightingMood: 'Crisp gallery skylight diffusion across sculptural concrete spaces.'
        },
        timeOfDayShift: {
          morning: '10:00–12:30 · Minimal crowds and calm curator-desk stillness.',
          midday: '13:00–16:30 · Gallery hoppers pairing exhibitions with Bermondsey Street dining.',
          evening: 'Closes at 18:00 · Natural transition straight into neighbouring wine bars and candlelit bistros.'
        },
        hostVibe: {
          welcomeStyle: 'Polished contemporary gallery invigilators & reading-room staff',
          warmthVerdict: 'Cool architectural poise that remains completely welcoming and free',
          localTip: 'Browse the front reading room bookshop for rare exhibition monographs.'
        },
        faqs: [
          {
            q: 'Is White Cube Bermondsey free to visit without booking?',
            a: 'Yes — entry to White Cube Bermondsey (Tuesday to Sunday) is completely free and open to walk-in visitors.'
          }
        ],
        image: '/media/london/borough-bermondsey/b1-right.jpg'
      },
      {
        id: 'bermondsey-street-indie',
        name: 'Bermondsey Street Independent Village Strip',
        address: 'Bermondsey St, London',
        postcode: 'SE1 3UW',
        schemaType: 'LocalBusiness',
        walkTime: '6 min east of London Bridge',
        badge: 'Roasters & Wine Bars',
        moodTags: ['connect', 'curiosity', 'expressive', 'unwind'],
        iconicFit: 66,
        localCharacterFit: 96,
        interestTags: ['food_drink', 'indie_shops', 'art_culture'],
        desc: 'Zero-chain design village lined with independent coffee roasters, Spanish tapas bars, glassblowers and the Fashion & Textile Museum.',
        whoYoullMeet: 'Local architects, off-duty chefs, art buyers from White Cube and couples hopping between candlelit wine counters.',
        bestWindow: '08:30–10:30 (Espresso Morning) or 18:30–22:00 (Tapas & Wine)',
        insiderTip: 'Start at Tanner Street Park’s hidden tennis courts and roasters at the bottom, walking all the way north toward London Bridge.',
        skipThisIf: 'You are chasing giant souvenir chains — Bermondsey Street stays resolutely independent.',
        sensoryScores: { acousticCalm: 74, localCharacter: 96, designEdge: 91 },
        soundAndAtmosphere: {
          headline: 'Cosy village street chatter & warm clinking wine glasses',
          conversationEase: 'Effortless neighbourhood pacing where side-alley gardens stay tucked and serene.',
          acousticNote: 'Far calmer than London Bridge or Borough High Street two blocks away.'
        },
        designAndSetting: {
          headline: 'Victorian brick terraces, vibrant pink museum facade & timber deli fronts',
          character: 'One of central London’s best-preserved independent high streets.',
          lightingMood: 'Warm morning sunlight bouncing off brick terraces and glowing restaurant windows at night.'
        },
        timeOfDayShift: {
          morning: '08:30–10:30 · Espresso grinders and bakeries before office footfall.',
          midday: '12:00–16:00 · Independent boutiques, galleries and sunny churchyard benches.',
          evening: '18:00–23:00 · Tapas counters, natural wine bars and warm street glow.'
        },
        hostVibe: {
          welcomeStyle: 'Independent restaurateurs, gallery curators & neighbourhood baristas',
          warmthVerdict: 'Genuine South East London village warmth',
          localTip: 'Duck into WatchHouse’s original converted 19th-century watch house at #199 for a piece of hyper-local coffee history.'
        },
        faqs: [
          {
            q: 'How far is Bermondsey Street from London Bridge Station?',
            a: 'Turn east out of London Bridge’s Tooley Street exit and you hit the northern end of Bermondsey Street in 4 minutes.'
          }
        ],
        image: '/media/london/borough-bermondsey/b2-left.jpg?v=2'
      },
      {
        id: 'borough-market-morning',
        name: 'Borough Market Early-Morning Arches',
        address: '8 Southwark St, London',
        postcode: 'SE1 1TL',
        schemaType: 'LocalBusiness',
        walkTime: '2 min from London Bridge',
        badge: 'Historic Market',
        moodTags: ['connect', 'play', 'nostalgia'],
        iconicFit: 95,
        localCharacterFit: 86,
        interestTags: ['food_drink'],
        nostalgiaDiscoveryFit: 88,
        desc: '1,000-year-old Victorian ironwork market best experienced between 09:00 and 10:30 before midday shoulder-to-shoulder crowds form.',
        whoYoullMeet: 'Chefs sourcing seasonal produce at 09:30, early pastry hunters at Bread Ahead and local regulars at Monmouth Coffee.',
        bestWindow: '09:00–10:45 (Wed–Fri) · Festive Garlands Without Midday Crush',
        insiderTip: 'Enter off Stoney Street before 10:30am on Wednesday or Thursday — you get fresh pastries, cheese samples and zero elbow-to-elbow bottlenecks.',
        skipThisIf: 'You hate crowds and try visiting at 1pm on a sunny Saturday.',
        sensoryScores: { acousticCalm: 42, localCharacter: 95, designEdge: 87 },
        soundAndAtmosphere: {
          headline: 'Sizzling pans, mongers calling orders & cathedral-bell echoes',
          conversationEase: 'Energetic culinary theatre — peaceful only in the golden 09:00–10:30 early window.',
          acousticNote: 'Decibel intensity spikes dramatically after 11:45 Thu–Sat.'
        },
        designAndSetting: {
          headline: 'Green Victorian cast-iron canopies beneath the Shard & railway arches',
          character: 'London’s historic culinary heart hung with winter evergreen garlands every December.',
          lightingMood: 'Shafts of winter morning sunlight piercing steam and ironwork beneath the viaduct.'
        },
        timeOfDayShift: {
          morning: '09:00–10:45 · Quietest, tastiest morning window beside Monmouth Coffee and Bread Ahead.',
          midday: '12:00–15:30 · Peak sensory hustle — duck 30 seconds next door to Southwark Cathedral garden if overwhelmed.',
          evening: '17:30–22:00 · Main stalls close; surrounding wine bars and restaurants glow under the arches.'
        },
        hostVibe: {
          welcomeStyle: 'Passionate artisan cheesemongers, bakers & family produce traders',
          warmthVerdict: 'Brisk, knowledgeable & full of culinary pride',
          localTip: 'Ask cheesemongers what is drinking and eating best that week rather than picking blind from tourist queues.'
        },
        faqs: [
          {
            q: 'What is the quietest time to visit Borough Market?',
            a: 'Arrive between 09:00 and 10:30 on Wednesday, Thursday or Friday — full traders are open without the midday Saturday crush.'
          }
        ],
        image: '/media/london/borough-bermondsey/b1-left.jpg?v=3'
      },
      {
        id: 'southwark-cathedral-garden',
        name: 'Southwark Cathedral Courtyard Garden',
        address: 'London Bridge, London',
        postcode: 'SE1 9DA',
        schemaType: 'Park',
        walkTime: '1 min beside Borough Market',
        badge: 'Acoustic Sanctuary',
        moodTags: ['unwind', 'nostalgia', 'curiosity'],
        iconicFit: 72,
        localCharacterFit: 94,
        interestTags: ['parks_water', 'art_culture'],
        nostalgiaDiscoveryFit: 90,
        desc: 'Hushed Gothic stone churchyard garden literally 30 seconds from Borough Market’s noise — London’s sharpest acoustic contrast.',
        whoYoullMeet: 'Locals eating Borough Market lunches quietly on sunny stone benches, cathedral choristers and readers seeking calm.',
        bestWindow: '10:30–16:00 · Peaceful Bench Escape Anytime Market Noise Peaks',
        insiderTip: 'Step inside the cathedral nave for free if choir rehearsal is running in late afternoon — unforgettable acoustics beside the market.',
        skipThisIf: 'You expect food stalls or live bar music inside the grounds.',
        sensoryScores: { acousticCalm: 93, localCharacter: 94, designEdge: 88 },
        soundAndAtmosphere: {
          headline: 'Whisper-quiet Gothic stonework literally 30m off Borough Market',
          conversationEase: 'Instant sensory reset — traffic and market chatter vanish behind flint walls.',
          acousticNote: 'One of central London’s best 60-metre crowd-dispersion pockets.'
        },
        designAndSetting: {
          headline: 'Medieval flint-and-limestone Gothic arches, herb beds & historic river lawn',
          character: 'South Bank’s oldest Gothic church courtyard tucked beside Clink Street and the Thames.',
          lightingMood: 'Soft filtered courtyard sun framed by flying buttresses and ancient evergreens.'
        },
        timeOfDayShift: {
          morning: '09:00–11:30 · Peaceful quiet contemplation with early sunlight on Gothic windows.',
          midday: '12:00–14:30 · Calm sanctuary for enjoying takeaway market pastries on quiet benches.',
          evening: '16:30–17:30 · Evensong music drifting softly out through oak doors.'
        },
        hostVibe: {
          welcomeStyle: 'Free open cathedral churchyard & welcoming volunteer welcomers',
          warmthVerdict: 'Serene, open & restorative for every passer-by',
          localTip: 'Walk straight out the north river door onto the Thames Path beside the Golden Hinde and Clink Street.'
        },
        faqs: [
          {
            q: 'Is Southwark Cathedral and its courtyard garden free to enter?',
            a: 'Yes — wandering the peaceful courtyard garden and entering the cathedral nave is free daily.'
          }
        ],
        image: '/media/london/borough-bermondsey/b4-left.jpg'
      },
      {
        id: 'bermondsey-beer-mile',
        name: 'Bermondsey Beer Mile Railway Arches',
        address: 'Druid St & Enid St, Bermondsey, London',
        postcode: 'SE1 2EZ',
        schemaType: 'BarOrPub',
        walkTime: '12 min east of London Bridge',
        badge: 'Taproom Crawl',
        moodTags: ['play', 'connect', 'curiosity'],
        iconicFit: 60,
        localCharacterFit: 94,
        interestTags: ['food_drink'],
        desc: '1.5-mile stretch of working microbreweries, cider cellars and taprooms tucked inside brick Victorian railway arches east of Maltby Street.',
        whoYoullMeet: 'London craft-beer regulars, weekend groups hopping from taproom to taproom and off-duty brewers.',
        bestWindow: 'Sat 13:00–19:00 · When Every Independent Arch Taproom Is Pouring',
        insiderTip: 'Start at Maltby Street and walk east down Druid & Enid Street toward South Bermondsey — the arches stay most lively on Saturdays.',
        skipThisIf: 'You visit on a Tuesday evening when most production taprooms are closed.',
        sensoryScores: { acousticCalm: 48, localCharacter: 93, designEdge: 84 },
        soundAndAtmosphere: {
          headline: 'Steel tanks humming inside brick arches & cheerful taproom banter',
          conversationEase: 'Social, lively taproom energy with outdoor trestle tables.',
          acousticNote: 'Bustling Saturday afternoons; quiet midweek outside selected evening arches.'
        },
        designAndSetting: {
          headline: 'Working stainless brew-kits inside exposed brick railway viaducts',
          character: 'No-frills South London industrial brewing heritage.',
          lightingMood: 'Warm string bulbs draped across working brewery doorways.'
        },
        timeOfDayShift: {
          morning: 'Quiet working warehouse delivery strip until midday Saturday.',
          midday: '12:00–17:00 · Peak Saturday arch-by-arch tasting trail.',
          evening: '18:00–22:00 · Selected Enid & Almond Road taprooms glowing into late evening.'
        },
        hostVibe: {
          welcomeStyle: 'Head brewers pouring straight behind their own fermentation tanks',
          warmthVerdict: 'Geeky, unpretentious & deeply passionate about craft',
          localTip: 'Ask for half-pints (or thirds) so you can sample 4–5 independent breweries comfortably.'
        },
        faqs: [
          {
            q: 'Which day are all the Bermondsey Beer Mile taprooms open?',
            a: 'Saturdays from roughly midday to early evening have the fullest line-up open, though several Druid/Enid Street arches open Friday evenings and Sundays too.'
          }
        ],
        image: '/media/venues/bermondsey-beer-mile.jpg?v=1'
      }
    ],
    whoYoullMeetTribes: [
      {
        window: '08:30 – 10:30 · Roastery & Market Dawn',
        title: 'Pastry Hunters, Espresso Regulars & Off-Duty Chefs',
        acousticFeel: 'Crisp & Local · 76/100',
        crowd: 'Neighbourhood baristas steaming milk inside Victorian arches, chefs checking Borough produce crates and early readers in WatchHouse.',
        localMove: 'Hit Borough Market before 10:30am or start directly with espresso on Bermondsey Street.'
      },
      {
        window: '12:00 – 16:30 · Gallery & Arch Contrast',
        title: 'White Cube Art Hoppers, Maltby Browsers & Cathedral Rest-Seekers',
        acousticFeel: 'Two-Speed SE1 · 62/100',
        crowd: 'Peak lunch buzz inside Borough Market sitting just 30 seconds from serene Southwark Cathedral benches and quiet White Cube exhibition halls.',
        localMove: 'Walk 6 minutes east to Bermondsey Street & White Cube (free) when Borough swells at noon.'
      },
      {
        window: '17:30 – 22:30 · Shard Dusk & Taproom Glow',
        title: 'Natural Wine Couples, Tapas Regulars & Arch Brewers',
        acousticFeel: 'Warm & Intimate · 68/100',
        crowd: 'Friends clinking glasses beneath Bermondsey Street candlelight, sunset watchers framing The Shard over Victorian ironwork and Saturday taproom crowds.',
        localMove: 'Watch twilight hit The Shard from Stoney Street, then settle into a Bermondsey Street wine bar.'
      }
    ],
    localVibeQuiz: [
      {
        id: 'bb-q1',
        question: 'Where can you step literally 30 seconds off Borough Market’s loudest stalls into complete Gothic stillness?',
        options: [
          'Southwark Cathedral Courtyard Garden',
          'London Bridge Station Concourse',
          'Borough High Street Buses'
        ],
        correctIndex: 0,
        insiderReveal: 'Southwark Cathedral Courtyard Garden (SE1 9DA) — free flint-walled sanctuary 30 seconds from the market cheese stalls.'
      },
      {
        id: 'bb-q2',
        question: 'Which free museum-scale contemporary art gallery sits 6 minutes east on Bermondsey Street?',
        options: [
          'Saatchi Gallery',
          'White Cube Bermondsey',
          'Serpentine North'
        ],
        correctIndex: 1,
        insiderReveal: 'White Cube Bermondsey (144–152 Bermondsey St) — free walk-in contemporary exhibitions inside a converted 1970s warehouse.'
      },
      {
        id: 'bb-q3',
        question: 'How far east of Borough Market do you walk to find Maltby Street’s independent railway-arch ropewalk?',
        options: [
          '10 minutes east along Druid / Tooley St',
          '35 minutes across Tower Bridge',
          '2 stops east on the Jubilee Line'
        ],
        correctIndex: 0,
        insiderReveal: 'Just a flat 10-minute walk east! Maltby Street Market’s bunting-strung arches trade weekends with far smaller tourist tour-bus spillover.'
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
    geo: { latitude: 51.5136, longitude: -0.1365 },
    heroPhoto: '/media/london/soho.jpg?v=2',
    tagline: 'Vinyl basements, late-night jazz bars, tucked-away courtyards and West End theatre energy.',
    loveThisIf: 'You want walkable West End theatres, vinyl basements, late-night jazz at Ronnie Scott’s, Kingly Court independents and characterful boutique hotels right in London’s cultural centre.',
    skipThisIf: 'You are a very light sleeper wanting open park greenery or spacious quiet streets — Friday and Saturday nights stay lively until 01:00+ outside double-glazed rooms.',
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
    destinationVibeSignature: {
      sleepAndSound: {
        headline: 'Electric midnight jazz & theatre buzz — silent only in cobbled W1 mews',
        summary: 'Main avenues like Old Compton and Wardour Street stay vocal past 01:00 (94/100 evening peak), while tucked-away mews (Richmond Mews, Carlisle Street) shelter quiet bedrooms steps away.'
      },
      designAndLight: {
        headline: 'Velvet cocktail parlours, red Chinatown lanterns & 1960s vinyl shopfronts',
        summary: 'Rain-slicked Soho cobbles catch crimson Chinatown neon, Carnaby winter garlands and warm Kit Kemp or Martin Brudnizki interiors.'
      },
      hostVibe: {
        headline: 'Italian espresso counter vets, jazz club devotees & Berwick St vinyl diggers',
        summary: 'Soho moves fast yet stays fiercely communal — Bar Italia baristas and Sister Ray record clerks reward curiosity immediately.'
      },
      bestTimeOfDay: '08:30–09:45 around Soho Square & Dean St for calm village espresso, then 19:30–00:30 for Chinatown dusk & jazz basements.',
      timeOfDayShift: {
        morning: '08:30–10:30 · Post-production editors at Dean St espresso counters, quiet Soho Square benches and cobbled mews calm.',
        goldenHour: '16:30–19:30 · Carnaby lights switching on, pre-theatre aperitifs and second-floor dining inside Kingly Court.',
        afterDark: '20:00–01:00 · Ronnie Scott’s basslines on Frith St, glowing Gerrard St lanterns and rooftop nightcaps at Flute.'
      }
    },
    dispersionCorridors: [
      { id: 'berwick-street', name: 'Berwick Street Vinyl & Indie Tailors', walkFromPeak: '2 min off Oxford Street', category: 'makers_retail', subCategory: 'zero_chain_courtyard' },
      { id: 'kingly-court', name: 'Kingly Court Three-Storey Courtyard', walkFromPeak: '1 min off Carnaby Street', category: 'food_drink', subCategory: 'zero_chain_courtyard' }
    ],
    storyBeats: {
      culture: {
        beatLabel: '01 / 04 · Scene',
        storyWhisper: 'Marquee icons or tucked-away creative Soho lanes?',
        category: 'culture_art',
        left: {
          id: 'vinyl_streets',
          label: 'INDIE DISCOVERY',
          subLabel: 'Berwick St & Vinyl Alleys',
          whisper: 'Independent record crates since the 80s, cloth merchants and hidden courts.',
          photo: '/media/london/soho/b1-left.jpg?v=4',
          soundProfile: 'courtyard',
          crowdPct: 52,
          subCategory: 'zero_chain_courtyard',
          dispersionType: 'spatial_dispersion',
          sceneLean: 'insider',
          trendTagId: 'hidden_gems',
          corridorId: 'berwick-street',
          vectorDelta: { dispersion: +22, culturalDepth: +18, designEdge: +14 }
        },
        right: {
          id: 'west_end_stage',
          label: 'ICONIC HIGHLIGHT',
          subLabel: 'Shaftesbury & Carnaby',
          whisper: 'Velvet curtains, marquee lights and unmistakable West End energy.',
          photo: '/media/london/soho/b1-right.jpg',
          soundProfile: 'crowd',
          crowdPct: 48,
          subCategory: 'blockbuster_exhibition',
          dispersionType: 'honey_pot',
          sceneLean: 'iconic',
          trendTagId: 'art_culture',
          vectorDelta: { culturalDepth: +16, diurnalPeak: +14 }
        },
        creatorSide: 'left',
        creatorIntensity: 0.88
      },
      time: {
        beatLabel: '02 / 04 · Energy',
        storyWhisper: 'Still morning village or bright neon electric energy?',
        category: 'atmosphere_rhythm',
        type: 'sun',
        left: {
          id: 'soho_morning',
          label: 'STILL & SPACIOUS',
          subLabel: 'Soho Square 9am espresso calm',
          whisper: 'Tudor garden benches and classic Bar Italia espresso before the rush.',
          photo: '/media/london/soho/b2-left.jpg?v=4',
          soundProfile: 'mist',
          crowdPct: 38,
          subCategory: 'morning_river_calm',
          dispersionType: 'temporal_dispersion',
          arousalPref: 'low',
          trendTagId: 'slow_mornings',
          vectorDelta: { diurnalPeak: -20, acousticCalm: +18 }
        },
        right: {
          id: 'neon_dusk',
          label: 'LIVELY & STIMULATING',
          subLabel: 'Carnaby & Frith St neon buzz',
          whisper: 'Wet tarmac neon reflections, rooftop bars and kinetic Soho night energy.',
          photo: '/media/london/soho/b2-right.jpg',
          soundProfile: 'golden',
          crowdPct: 62,
          subCategory: 'twilight_waterfront',
          dispersionType: 'honey_pot',
          arousalPref: 'high',
          trendTagId: 'late_night_music',
          vectorDelta: { diurnalPeak: +24, spendEthos: +12 }
        },
        creatorSide: 'right',
        creatorIntensity: 0.90
      },
      wander: {
        beatLabel: '03 / 04 · Experience',
        storyWhisper: 'Browse indie galleries & courts or join in lively Soho tables?',
        category: 'food_drink',
        left: {
          id: 'kingly_courtyard',
          label: 'EXPLORE AT YOUR PACE',
          subLabel: 'Kingly Court & Galleries',
          whisper: 'Tucked photography rooms, indie courtyards and quiet afternoon espresso terraces.',
          photo: '/media/london/soho/b3-left.jpg?v=2',
          soundProfile: 'courtyard',
          crowdPct: 54,
          subCategory: 'zero_chain_courtyard',
          dispersionType: 'spatial_dispersion',
          experienceStyle: 'explore',
          trendTagId: 'art_culture',
          corridorId: 'kingly-court',
          vectorDelta: { dispersion: +20, spendEthos: +14 }
        },
        right: {
          id: 'chinatown_lanterns',
          label: 'JOIN IN THE BUZZ',
          subLabel: 'Chinatown & Jazz Basements',
          whisper: 'Steaming dim sum tables, crimson lanterns and buzzing late-night rooms.',
          photo: '/media/london/soho/b3-right.jpg?v=2',
          soundProfile: 'crowd',
          crowdPct: 46,
          subCategory: 'seasonal_street_market',
          dispersionType: 'honey_pot',
          experienceStyle: 'participate',
          trendTagId: 'food_drink_finds',
          vectorDelta: { culturalDepth: +14, diurnalPeak: +14 }
        },
        creatorSide: 'left',
        creatorIntensity: 0.85
      },
      sleep: {
        beatLabel: '04 / 04 · Stay Aesthetic',
        storyWhisper: 'Which room aesthetic feels like you?',
        category: 'stay_sanctuary',
        left: {
          id: 'basement_jazz',
          label: 'CHARACTERFUL & LAYERED',
          subLabel: 'Maximalist velvet, Murano & film mews',
          whisper: 'Bold pattern, Italian disco glamour and flamboyant West End boutique character.',
          photo: 'https://static.cupid.travel/hotels/533752906.jpg',
          soundProfile: 'lounge',
          crowdPct: 56,
          subCategory: 'repertory_cinema',
          dispersionType: 'spatial_dispersion',
          stayAesthetic: 'characterful_layered',
          trendTagId: 'design_led_hotels',
          vectorDelta: { culturalDepth: +20, designEdge: +14 }
        },
        right: {
          id: 'old_compton_bars',
          label: 'MINIMAL & REFINED',
          subLabel: 'Crisp Carlisle St oak & serene calm',
          whisper: 'Tailored pale oak bedrooms, in-room mini-kitchens and whisper-quiet W1 rest.',
          photo: 'https://static.cupid.travel/hotels/264629076.jpg',
          soundProfile: 'crowd',
          crowdPct: 44,
          subCategory: 'craft_cocktail_bar',
          dispersionType: 'honey_pot',
          stayAesthetic: 'minimal_refined',
          trendTagId: 'quiet_escapes',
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
        address: '4 Richmond Mews, Soho, London',
        postcode: 'W1D 3DH',
        officialUrl: 'https://www.firmdalehotels.com/hotels/london/the-soho-hotel/',
        stayFormat: 'Boutique Hotel',
        walkability: '2 min to Berwick Street • 4 min to Dean Street',
        bestFor: 'Private Screening Rooms & Quiet Mews Luxury',
        indicativeRate: 395,
        vibeMatchBase: 97,
        image: 'https://static.cupid.travel/hotels/500481932.jpg',
        loveThisIf: 'You want Kit Kemp design character, two private screening rooms and a surprisingly quiet cobbled mews right inside W1.',
        avoidThisIf: 'You are looking for a budget crash-pad.',
        moodTags: ['expressive', 'connect', 'unwind', 'nostalgia'],
        iconicFit: 84,
        localCharacterFit: 88,
        stayAesthetic: 'characterful_layered',
        nostalgiaStayFit: 78,
        exclusionTraits: [],
        whoYoullMeet: 'Film producers, international design editors and couples slipping off busy Wardour Street into a hushed cobbled mews.',
        bestWindow: '18:00–20:30 · Pre-Dinner Cocktail Glow at Refuel Bar',
        sensoryScores: { acousticCalm: 78, localCharacter: 90, designEdge: 96 },
        sixtyMetrePairing: 'Step out of Richmond Mews → 2 min to Sister Ray vinyl on Berwick Street → late-night jazz on Frith Street.',
        sleepAndSound: {
          headline: 'Tucked-away cobbled mews calm just 30 metres off Wardour Street',
          bedroomQuiet: 'Set inside car-free Richmond Mews with heavy period glazing — remarkably peaceful sleep in the middle of W1.',
          socialNoise: 'Vibrant film-crowd chatter inside ground-floor Refuel Bar; silent upper corridors.',
          roomTip: 'Choose a Mews-facing Loft or Deluxe room on upper floors for bright skylight mornings and deep night stillness.'
        },
        designAndLight: {
          headline: 'Kit Kemp maximalist folk fabrics, sculptures & soaring botanical bronze cat',
          materials: 'Hand-embroidered linens, bold patterned wallpapers, tall warehouse-loft steel windows and velvet banquettes.',
          lightingMood: 'Sunlit cobbled courtyard entrance by morning and warm, theatrical amber bar lamps after dusk.'
        },
        timeOfDayShift: {
          morning: '08:00–10:30 · Quiet Refuel breakfast while Wardour Street outside is still mostly delivery vans and film crews.',
          goldenHour: '17:30–20:00 · Negronis at the long pewter bar ahead of West End theatre or private screening night.',
          afterDark: '21:00–Late · Film screenings downstairs and peaceful mews rest upstairs.'
        },
        hostVibe: {
          archetype: 'Polished British film-industry hosts & bespoke concierge insiders',
          warmthVerdict: 'Gracious, playful & zero stuffy formality',
          servicePacing: 'Effortless five-star precision delivered with creative Soho warmth.',
          arrivalTip: 'Ask the concierge about Sunday Film Club — dinner inside Refuel paired with a private screening in their plush crimson cinema.'
        },
        onsiteVenues: [
          {
            id: 'refuel-bar-screening-rooms',
            name: 'Refuel Bar & Restaurant + Two Private Screening Rooms',
            tag: 'Film & Pewter Cocktail Bar',
            bestWindow: '18:00–21:30 · Pre-Screening Drinks & Dinner',
            note: 'Long vibrant pewter bar and two boutique private cinema screening rooms beneath the hotel.',
            photo: 'https://static.cupid.travel/hotels/336767576.jpg'
          }
        ],
        faqs: [
          {
            q: 'Is The Soho Hotel actually quiet at night despite being in Soho?',
            a: 'Yes — tucked down car-free Richmond Mews off Dean Street, it avoids main road bar queues and delivers noticeably restful sleep.'
          },
          {
            q: 'Can guests use the cinema rooms at The Soho Hotel?',
            a: 'Yes — The Soho Hotel hosts regular Sunday Film Club dinner-and-screening nights in its two private plush screening rooms.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'broadwick-soho',
        nuiteeHotelId: 'lp656d262a',
        name: 'Broadwick Soho',
        address: '20 Broadwick Street, Soho, London',
        postcode: 'W1F 8HT',
        officialUrl: 'https://www.broadwicksoho.com/',
        stayFormat: 'Design Hotel',
        walkability: '1 min to Berwick Street • 3 min to Carnaby',
        bestFor: 'Maximalist Design & Rooftop Flute Bar',
        indicativeRate: 360,
        vibeMatchBase: 95,
        image: 'https://static.cupid.travel/hotels/533752954.jpg',
        loveThisIf: 'You want bold Martin Brudnizki interiors, rooftop views over Soho chimneys and velvet late-night energy.',
        avoidThisIf: 'You prefer minimalist Scandinavian calm.',
        moodTags: ['expressive', 'play', 'connect'],
        iconicFit: 86,
        localCharacterFit: 85,
        interestTags: ['food_drink'],
        stayAesthetic: 'characterful_layered',
        nostalgiaStayFit: 54,
        exclusionTraits: ['lively_street'],
        whoYoullMeet: 'Creative directors, late-night cocktail seekers at Flute rooftop and design-obsessed weekenders soaking up Soho’s electric pulse.',
        bestWindow: '20:30–23:30 · Rooftop Flute Bar Over Soho Chimneys',
        sensoryScores: { acousticCalm: 52, localCharacter: 91, designEdge: 98 },
        sixtyMetrePairing: 'Rooftop negroni at Flute → 3 min stroll to Kingly Court independent dining → Carnaby lights after dusk.',
        sleepAndSound: {
          headline: 'High-energy West End pulse downstairs, triple-glazed silk sanctuary rooms',
          bedroomQuiet: 'Soundproofed windows dial out Broadwick Street nicely, though rooftop Flute Bar runs lively late.',
          socialNoise: 'Glamorous buzz inside Bar Jackie, Dear Jackie dining room and 7th-floor Flute rooftop.',
          roomTip: 'Light sleepers should choose a mid-floor room (floors 2–4) away from the 7th-floor rooftop lounge.'
        },
        designAndLight: {
          headline: 'Martin Brudnizki velvet-and-leopard Italian disco glamour on Berwick St corner',
          materials: 'Murano glass lighting, custom elephant-head brass hardware, leopard print plush velvet and marble balconies.',
          lightingMood: 'Dramatic jewel-box evening glow where every corner feels like a 1970s Soho supper club.'
        },
        timeOfDayShift: {
          morning: '08:30–10:30 · Italian pastries and espresso inside street-level Bar Jackie watching Berwick Street traders set up.',
          goldenHour: '17:30–20:00 · Champagne aperitivo inside Flute’s wrap-around rooftop terrace over Soho chimney pots.',
          afterDark: '20:30–01:00 · Candlelit red-silk dining in subterranean Dear Jackie and midnight cocktails upstairs.'
        },
        hostVibe: {
          archetype: 'Playful, impeccably tailored West End raconteurs & cocktail hosts',
          warmthVerdict: 'Flamboyant, generous & pure Soho theatre',
          servicePacing: 'High-energy boutique glamour that keeps smiling through midnight.',
          arrivalTip: 'Reserve a corner table on Flute’s wrap-around terrace for sunset over Berwick Street and Carnaby.'
        },
        onsiteVenues: [
          {
            id: 'flute-rooftop-broadwick',
            name: 'Flute Rooftop Dining Bar & Terrace',
            tag: 'Rooftop & Soho Skyline',
            bestWindow: '18:00–23:30 · Cocktails Over Soho Chimneys',
            note: '7th-floor Martin Brudnizki cocktail lounge with wrap-around Soho chimney terrace.',
            photo: 'https://static.cupid.travel/hotels/533750705.jpg'
          },
          {
            id: 'dear-jackie-bar-jackie',
            name: 'Dear Jackie & Street-Level Bar Jackie',
            tag: 'Subterranean Italian & Espresso',
            bestWindow: '08:30–11:00 (Bar Jackie) or 19:30–23:00 (Dear Jackie)',
            note: 'Street-level Italian espresso counter by morning and red-silk subterranean dining room at night.',
            photo: 'https://static.cupid.travel/hotels/533750604.jpg'
          }
        ],
        faqs: [
          {
            q: 'Can non-guests visit Flute Rooftop at Broadwick Soho?',
            a: 'Yes — advance table bookings are open for Flute Rooftop Bar, Bar Jackie and subterranean Dear Jackie.'
          },
          {
            q: 'Which rooms at Broadwick Soho are quietest?',
            a: 'Rooms on lower residential levels (2nd–4th floors) with triple glazing stay quietest away from the 7th-floor Flute terrace.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'the-resident-soho',
        nuiteeHotelId: 'lp71be6',
        name: 'The Resident Soho',
        address: '10 Carlisle Street, Soho, London',
        postcode: 'W1D 3BR',
        officialUrl: 'https://www.residenthotels.com/the-resident-soho/',
        stayFormat: 'Boutique Hotel',
        walkability: '1 min to Soho Square • 3 min to Berwick Street',
        bestFor: 'Quiet Mini-Kitchen Value Beside Soho Square',
        indicativeRate: 225,
        vibeMatchBase: 94,
        image: 'https://static.cupid.travel/hotels/264626643.jpg',
        loveThisIf: 'You want a remarkably quiet Soho Square side street, a Nespresso mini-kitchen in your room and smart boutique value in W1.',
        avoidThisIf: 'You want an on-site hotel rooftop bar or restaurant inside the building.',
        moodTags: ['unwind', 'curiosity'],
        iconicFit: 58,
        localCharacterFit: 94,
        interestTags: ['food_drink'],
        stayAesthetic: 'minimal_refined',
        nostalgiaStayFit: 45,
        exclusionTraits: ['no_onsite_dining'],
        whoYoullMeet: 'Independent Soho regulars, film editors and savvy travellers spending their budget on Frith St dinners rather than hotel markups.',
        bestWindow: '08:30–09:45 · Morning Espresso Into Soho Square Trees',
        sensoryScores: { acousticCalm: 84, localCharacter: 89, designEdge: 82 },
        sixtyMetrePairing: 'Turn left out of Carlisle Street → 60m into Soho Square gardens → 2 min to Bar Italia or Berwick Street vinyl.',
        sleepAndSound: {
          headline: 'Noticeably peaceful Carlisle Street pocket 60m off Soho Square',
          bedroomQuiet: 'Because there is no ground-floor nightclub or busy hotel bar downstairs, bedrooms sleep whisper-quiet for W1.',
          socialNoise: 'Zero lobby bar clutter — pure calm sanctuary steps from Soho nightlife.',
          roomTip: 'Pick a Standard Double or Resident King on upper floors overlooking quiet Carlisle Street roofs.'
        },
        designAndLight: {
          headline: 'Clean bespoke oak-and-stone bedrooms with concealed Nespresso mini-kitchens',
          materials: 'Warm timber panelling, concealed Brita water-filter & microwave kitchenette, crisp cottons and brass lamps.',
          lightingMood: 'Crisp, soothing neutral residential light that feels calming after neon Soho streets.'
        },
        timeOfDayShift: {
          morning: '08:00–09:45 · Brew Nespresso in your room or carry a flat white straight into quiet Soho Square.',
          goldenHour: '17:30–19:00 · Drop bags and walk 2 minutes to Dean or Frith Street cocktail bars.',
          afterDark: '22:30–Late · Step out of Frith Street’s jazz buzz into total bedroom calm on Carlisle Street.'
        },
        hostVibe: {
          archetype: 'Super-plugged-in concierge hosts who steer you straight to neighbourhood locals',
          warmthVerdict: 'Friendly, discreet & genuinely helpful without upsell clutter',
          servicePacing: 'Fast check-in paired with authentic insider recommendations across Dean and Frith Streets.',
          arrivalTip: 'Ask reception for their curated Resident Soho neighbour discounts at local independent cafés and restaurants.'
        },
        onsiteVenues: [
          {
            id: 'soho-resident-concierge-kitchen',
            name: 'In-Room Mini-Kitchens & Soho Square Concierge Desk',
            tag: 'Independent Stay Value',
            bestWindow: '08:30–10:00 · Morning Soho Square Walk',
            note: 'Every room features a concealed mini-kitchen while putting 50+ Soho dining rooms within 3 minutes.',
            photo: 'https://static.cupid.travel/hotels/264628794.jpg'
          }
        ],
        faqs: [
          {
            q: 'Does The Resident Soho have a restaurant or bar?',
            a: 'No — by skipping an expensive noisy bar, it delivers much quieter sleep and lower nightly rates with an in-room mini-kitchen plus dozens of restaurants within 100 metres.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'mimis-hotel-soho',
        nuiteeHotelId: 'lp9dd48',
        name: "Mimi's Hotel Soho",
        address: '56–57 Frith Street, Soho, London',
        postcode: 'W1D 3JG',
        officialUrl: 'https://www.mimishotelsoho.com/',
        stayFormat: 'Boutique Hotel',
        walkability: 'Direct on Frith Street • 1 min to Ronnie Scott’s & Bar Italia',
        bestFor: 'Intimate Jewel-Box Stay Steps From Ronnie Scott’s',
        indicativeRate: 195,
        vibeMatchBase: 92,
        image: 'https://static.cupid.travel/hotels/120600383.jpg',
        loveThisIf: 'You want an intimate heritage Georgian townhouse right beside Ronnie Scott’s jazz club and Bar Italia without £350+ prices.',
        avoidThisIf: 'You pack huge steamer trunks or need oversized resort bedrooms — cozy Cabin rooms are built for city explorers.',
        moodTags: ['play', 'nostalgia', 'connect', 'curiosity'],
        iconicFit: 72,
        localCharacterFit: 92,
        interestTags: ['food_drink'],
        stayAesthetic: 'characterful_layered',
        nostalgiaStayFit: 82,
        exclusionTraits: ['compact_rooms', 'lively_street'],
        whoYoullMeet: 'Late-night jazz lovers heading home from Ronnie Scott’s, theatre-goers and solo weekenders valuing prime Frith Street location.',
        bestWindow: '21:00–00:30 · Frith Street Jazz & Hush-Bar Nightcaps',
        sensoryScores: { acousticCalm: 58, localCharacter: 93, designEdge: 87 },
        sixtyMetrePairing: 'Step straight out onto Frith Street → 30 seconds to Ronnie Scott’s jazz basement → 1 min to Bar Italia late espresso.',
        sleepAndSound: {
          headline: 'Right in the heart of Frith Street jazz energy, velvet cocktail nook downstairs',
          bedroomQuiet: 'Double-glazed heritage windows soften street hum, though Frith Street stays lively past midnight on weekends.',
          socialNoise: 'Intimate ground-floor Henson’s Bar velvet lounge open to guests for late-night drinks.',
          roomTip: 'Upgrade from a compact Windowless Cabin to a Frith Street View or Deluxe room if natural morning light matters.'
        },
        designAndLight: {
          headline: 'Historic pink Georgian Frith Street facade & velvet Art-Deco cocktail bar',
          materials: 'Blush-pink Italian marble bar, jewel-toned velvet stools, walnut panelling and brass pocket lighting.',
          lightingMood: 'Dim, flattering Parisian-Soho speakeasy glow inside Henson’s Bar after sunset.'
        },
        timeOfDayShift: {
          morning: '08:30–10:00 · Grab an authentic standing espresso 60 seconds down Frith Street at Bar Italia.',
          goldenHour: '17:30–19:30 · Pre-theatre martinis inside velvet Henson’s Bar.',
          afterDark: '21:30–Late · Step straight out from Ronnie Scott’s late jazz set to your Frith Street front door.'
        },
        hostVibe: {
          archetype: 'Nocturnal Soho insiders & vintage-cocktail bartenders at Henson’s Bar',
          warmthVerdict: 'Intimate, cheeky & unapologetically Soho',
          servicePacing: 'Boutique night-owl friendliness built around Frith Street’s late rhythm.',
          arrivalTip: 'Have one nightcap in Henson’s Bar downstairs before stepping two doors down to Ronnie Scott’s.'
        },
        onsiteVenues: [
          {
            id: 'hensons-bar-mimis',
            name: "Henson's Bar at Mimi's Soho",
            tag: 'Velvet Cocktail Snug',
            bestWindow: '18:00–00:00 · Pre-Jazz & Late Cocktails',
            note: 'Intimate velvet-and-marble Frith Street cocktail bar tucked inside the Georgian townhouse.',
            photo: 'https://static.cupid.travel/hotels/86248099.jpg'
          }
        ],
        faqs: [
          {
            q: "How close is Mimi's Hotel Soho to Ronnie Scott's Jazz Club?",
            a: "Both sit on Frith Street — Ronnie Scott's famous basement door is literally a 30-second walk down the block."
          }
        ],
        vibeWalk: null
      },
      {
        id: 'ham-yard-hotel',
        nuiteeHotelId: 'lp6fc27',
        name: 'Ham Yard Hotel',
        address: '1 Ham Yard, Soho, London',
        postcode: 'W1D 7DT',
        officialUrl: 'https://www.firmdalehotels.com/hotels/london/ham-yard-hotel/',
        stayFormat: 'Boutique Hotel',
        walkability: '2 min to Piccadilly & Brewer St • 5 min to Carnaby',
        bestFor: 'Leafy Soho Courtyard & Kit Kemp Design',
        indicativeRate: 568,
        vibeMatchBase: 96,
        image: 'https://static.cupid.travel/hotels/ex_9c0503b9_z.jpg',
        loveThisIf: 'You love colourful Firmdale British eclecticism wrapped around a rare traffic-free tree-lined Soho courtyard with its own rooftop garden and 1950s bowling alley.',
        avoidThisIf: 'You want ultra-minimalist monochrome interiors — Kit Kemp’s signature layering is vibrant and richly patterned.',
        moodTags: ['awe', 'connect', 'unwind', 'play'],
        iconicFit: 88,
        localCharacterFit: 90,
        interestTags: ['art_culture', 'food_drink'],
        stayAesthetic: 'characterful_layered',
        nostalgiaStayFit: 72,
        exclusionTraits: [],
        whoYoullMeet: 'Creative directors, returning international regulars and couples seeking a serene village square in the heart of Soho.',
        bestWindow: '15:30–18:00 · Courtyard Tea & Roof Garden',
        sensoryScores: { acousticCalm: 88, localCharacter: 90, designEdge: 96 },
        sixtyMetrePairing: 'Step north onto Brewer Street indie food counters → wander 4 min into Berwick Street’s vinyl record strip.',
        sleepAndSound: {
          headline: 'Traffic-free courtyard hush in the middle of Soho',
          bedroomQuiet: 'Set inside a private cobbled pedestrian yard off Great Windmill Street — remarkably peaceful past midnight.',
          socialNoise: 'Cheerful courtyard dining below; heavy double glazing keeps every bedroom whisper-quiet.',
          roomTip: 'Pick a courtyard-facing room or terrace suite to look over the bronze sculpture and oak trees.'
        },
        designAndLight: {
          headline: 'Signature Kit Kemp colour, textile craft & daylight',
          materials: 'Bespoke woven linens, sculptural chandeliers, hand-painted headboards, oak floors and tall floor-to-ceiling windows.',
          lightingMood: 'Bright botanical daylight pouring into the drawing room and warm jewel-box evening glow.'
        },
        timeOfDayShift: {
          morning: '08:30–10:30 · Peaceful courtyard breakfast under oak trees while central W1 wakes up.',
          goldenHour: '16:00–18:00 · Drinks in the guest-only fourth-floor kitchen garden overlooking Soho rooftops.',
          afterDark: '20:00–23:30 · Retro Croc Bowling Alley downstairs or calm suite quiet overlooking the lit courtyard.'
        },
        hostVibe: {
          archetype: 'Polished British independent luxury team',
          warmthVerdict: 'Gracious, playful & deeply personal',
          servicePacing: 'Thoughtful Firmdale service where staff remember regulars without feeling stiff.',
          arrivalTip: 'Guests get exclusive access to the fourth-floor roof garden — ask reception for the quietest late-afternoon slot.'
        },
        onsiteVenues: [
          {
            id: 'ham-yard-courtyard-roof',
            name: 'Ham Yard Courtyard & Roof Terrace',
            tag: 'Private Oasis',
            bestWindow: '15:30–18:30 · Garden Tea & Roof Drinks',
            note: 'Pedestrian-only oak-shaded courtyard dining plus an intimate fourth-floor kitchen garden reserved for hotel guests.',
            photo: 'https://static.cupid.travel/hotels/ex_9c0503b9_z.jpg'
          }
        ],
        faqs: [
          {
            q: 'Is Ham Yard Hotel quiet despite being near Piccadilly Circus?',
            a: 'Yes — the entire hotel wraps around a private, car-free courtyard tucked cleanly behind Great Windmill Street.'
          },
          {
            q: 'Does Ham Yard Hotel have its own rooftop garden?',
            a: 'Yes — its leafy fourth-floor roof garden offers peaceful views and drinks exclusively for residents.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'hazlitts-soho',
        nuiteeHotelId: 'lp3083e',
        name: "Hazlitt's",
        address: '6 Frith Street, Soho, London',
        postcode: 'W1D 3JA',
        officialUrl: 'https://www.hazlittshotel.com/',
        stayFormat: 'Boutique Hotel',
        walkability: '1 min to Soho Square • 2 min to Ronnie Scott’s',
        bestFor: '1718 Georgian Townhouse & Literary Calm',
        indicativeRate: 345,
        vibeMatchBase: 95,
        image: 'https://static.cupid.travel/hotels/374691299.jpg',
        loveThisIf: 'You dream of stepping back into 1718 Soho — creaking wood panels, antique four-poster beds, open fireplaces and an honesty library bar.',
        avoidThisIf: 'You prefer sleek glass modern lifts, gyms and high-tech minimalist rooms — Hazlitt’s celebrates authentic historic patina.',
        moodTags: ['nostalgia', 'curiosity', 'unwind'],
        iconicFit: 74,
        localCharacterFit: 97,
        interestTags: ['indie_vintage', 'art_culture'],
        stayAesthetic: 'characterful_layered',
        nostalgiaStayFit: 98,
        exclusionTraits: [],
        whoYoullMeet: 'Authors, actors, publishers and lovers of classic literary London hiding from modern chain hotels.',
        bestWindow: '17:00–20:00 · Fireside Library Honesty Bar',
        sensoryScores: { acousticCalm: 80, localCharacter: 97, designEdge: 84 },
        sixtyMetrePairing: 'Grab an 08:30 Bar Italia espresso across the road → sit on Soho Square benches → catch Ronnie Scott’s at night.',
        sleepAndSound: {
          headline: 'Three linked 1718 townhouses beside Soho Square',
          bedroomQuiet: 'Tucked on the quieter northern edge of Frith Street near Soho Square with heavy period shutters.',
          socialNoise: 'Gentle clink of evening drinks in the panelled library; no late-night ground-floor club.',
          roomTip: 'Ask for an upper rear townhouse room if you love total quiet and sloping historic beams.'
        },
        designAndLight: {
          headline: 'Authentic Georgian panelling, antiques & four-poster beds',
          materials: 'Original dark oak wainscotting, claw-foot cast-iron tubs, oil portraits, velvet drapes and wood fires.',
          lightingMood: 'Warm amber lamp glow and flickering fireplace intimacy across every sitting room.'
        },
        timeOfDayShift: {
          morning: '08:30–10:00 · Croissants delivered right to your bed as Soho Square quietly wakes outside.',
          goldenHour: '16:30–18:30 · Fireside reading and a poured drink from the library honesty bar.',
          afterDark: '20:30–Late · Step two minutes down Frith Street for jazz at Ronnie Scott’s before returning to candlelit calm.'
        },
        hostVibe: {
          archetype: 'Discreet, storied literary-townhouse caretakers',
          warmthVerdict: 'Private, witty & timelessly welcoming',
          servicePacing: 'Unhurried old-school London discretion loved by writers and filmmakers.',
          arrivalTip: 'Don’t miss the resident cat or the stories behind the historical figures each bedroom is named after.'
        },
        onsiteVenues: [
          {
            id: 'hazlitts-library-honesty',
            name: 'Hazlitt’s Panelled Library & Honesty Bar',
            tag: '1718 Library',
            bestWindow: '17:00–20:30 · Fireside Nightcap',
            note: 'Wood-panelled Georgian sitting room packed with leather-bound books, an open fireplace and a classic honesty bar.',
            photo: 'https://static.cupid.travel/hotels/374691299.jpg'
          }
        ],
        faqs: [
          {
            q: "How old is Hazlitt's in Soho?",
            a: 'It spans three Grade II listed Georgian townhouses dating back to 1718, named after essayist William Hazlitt who lived there.'
          },
          {
            q: "Is Hazlitt's noisy on Frith Street?",
            a: 'It sits on the calmer north end beside Soho Square, so rear and upper-floor bedrooms are noticeably peaceful.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'chateau-denmark',
        nuiteeHotelId: 'lp6557735c',
        name: 'Chateau Denmark',
        address: 'Denmark Street, Soho, London',
        postcode: 'WC2H 0LA',
        officialUrl: 'https://www.chateaudenmark.com/',
        stayFormat: 'Design Hotel',
        walkability: 'Direct on Denmark St • 3 min to Soho Square',
        bestFor: 'Rock-and-Roll Heritage & Bold Apartments',
        indicativeRate: 495,
        vibeMatchBase: 94,
        image: 'https://static.cupid.travel/hotels/ex_30127aad_z.jpg',
        loveThisIf: 'You want one-of-a-kind maximalist suites and apartments built inside Denmark Street’s historic recording studios and guitar shops.',
        avoidThisIf: 'You want quiet minimalist neutrals — Chateau Denmark is unapologetically punk-gothic and theatrical.',
        moodTags: ['play', 'awe', 'curiosity', 'nostalgia'],
        iconicFit: 82,
        localCharacterFit: 94,
        interestTags: ['art_culture', 'indie_vintage'],
        stayAesthetic: 'characterful_layered',
        nostalgiaStayFit: 86,
        exclusionTraits: [],
        whoYoullMeet: 'Music lovers, fashion insiders and travellers chasing bold, unforgettable Soho storytelling.',
        bestWindow: '19:00–Late · Thirteen Bar & Denmark Street',
        sensoryScores: { acousticCalm: 74, localCharacter: 94, designEdge: 98 },
        sixtyMetrePairing: 'Browse vintage guitar shops outside your door → walk 3 min west into Soho Square & Gerrard Street lanterns.',
        sleepAndSound: {
          headline: 'Soundproofed rock-heritage rooms on famed Denmark Street',
          bedroomQuiet: 'Historic multi-building architecture fitted with acoustic glazing shields late-night West End buzz.',
          socialNoise: 'Energetic cocktail crowd inside Thirteen Bar downstairs; private apartment-style entrances upstairs.',
          roomTip: 'Choose a Session Room or Mews apartment away from Charing Cross Road if you prefer quieter sleep.'
        },
        designAndLight: {
          headline: 'Dramatic velvet, brass, mural & music-studio suites',
          materials: 'Deep crimson drapery, gothic timber, bespoke graffiti murals, sculptural bars and vintage studio accents.',
          lightingMood: 'Low-slung moody theatrical lighting built for dusk cocktails and late-night vinyl.'
        },
        timeOfDayShift: {
          morning: '09:00–11:00 · Quiet browse along historic Tin Pan Alley guitar windows before Soho crowds arrive.',
          goldenHour: '16:30–18:30 · Pre-theatre drinks in the moody plushness of Thirteen Bar.',
          afterDark: '20:00–Late · Explore nearby Chinatown lanterns or live gigs steps away before returning to your suite.'
        },
        hostVibe: {
          archetype: 'Playful boutique rock-and-roll concierges',
          warmthVerdict: 'Bold, charismatic & detail-obsessed',
          servicePacing: 'Personalised butler-style host energy ("BTLR") tailored to late nights and creative requests.',
          arrivalTip: 'Every suite tells a different London music story — ask at check-in which historic band once recorded on your site.'
        },
        onsiteVenues: [
          {
            id: 'thirteen-bar-denmark-st',
            name: 'Thirteen Bar & Denmark Street Studios',
            tag: 'Music Heritage',
            bestWindow: '19:00–23:30 · Late-Night Cocktails',
            note: 'Dramatic ground-floor cocktail bar celebrating London’s legendary Tin Pan Alley guitar and recording street.',
            photo: 'https://static.cupid.travel/hotels/ex_30127aad_z.jpg'
          }
        ],
        faqs: [
          {
            q: 'Where are Chateau Denmark rooms located?',
            a: 'Rooms and apartments are spread across 16 historic listed buildings lining Denmark Street and its tucked-away mews.'
          },
          {
            q: 'Is Chateau Denmark right beside Tottenham Court Road Elizabeth Line?',
            a: 'Yes — it is a 1-minute walk from Tottenham Court Road station, giving 30-minute direct access to Heathrow.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'the-london-edition',
        nuiteeHotelId: 'lp1f940',
        name: 'The London EDITION',
        address: '10 Berners Street, Fitzrovia / North Soho, London',
        postcode: 'W1T 3NP',
        officialUrl: 'https://www.editionhotels.com/london/',
        stayFormat: 'Design Hotel',
        walkability: '2 min to Soho & Oxford St • 5 min to Berwick Street',
        bestFor: 'Ian Schrager Lobby Bar, Berners Tavern & Oak-Panelled Calm',
        indicativeRate: 445,
        vibeMatchBase: 96,
        image: 'https://static.cupid.travel/hotels/456041993.jpg',
        loveThisIf: 'You want one of London’s most electric ground-floor social scenes (Berners Tavern + Punch Room) paired with hushed, oak-panelled minimalist sanctuaries upstairs.',
        avoidThisIf: 'You want a sleepy residential B&B — Berners Tavern and the Lobby Bar hum with Soho and Fitzrovia creative energy.',
        moodTags: ['awe', 'connect', 'play'],
        iconicFit: 96,
        localCharacterFit: 90,
        interestTags: ['food_drink', 'art_culture', 'nightlife'],
        stayAesthetic: 'minimal_refined',
        nostalgiaStayFit: 82,
        exclusionTraits: [],
        whoYoullMeet: 'Fashion editors, music-industry regulars, design travellers and cocktail aficionados.',
        bestWindow: '18:00–22:30 · Berners Tavern & Punch Room Speakeasy',
        sensoryScores: { acousticCalm: 86, localCharacter: 90, designEdge: 98 },
        sixtyMetrePairing: 'Step south across Oxford Street (2 minutes) straight into Berwick Street vinyl shops and Soho’s Frith Street jazz clubs.',
        sleepAndSound: {
          headline: 'High-energy social ground floor, yacht-cabin quiet upstairs',
          bedroomQuiet: 'Wood-panelled walls and bespoke acoustic doors create deep stillness in upper bedrooms.',
          socialNoise: 'Vibrant dining and cocktail buzz on the ground floor; completely separated from sleeping floors.',
          roomTip: 'Book a Loft or upper-floor Berners Street room for crisp daylight and quiet evenings.'
        },
        designAndLight: {
          headline: 'Historic Georgian stucco meets Ian Schrager walnut minimalism',
          materials: 'Floor-to-ceiling framed oil paintings in Berners Tavern, pale oak cabins and faux-fur throws.',
          lightingMood: 'Dramatic Ingo Maurer orb lighting downstairs and soft, warm wood reflections upstairs.'
        },
        timeOfDayShift: {
          morning: '08:30–10:30 · Sunlit breakfast beneath Berners Tavern’s high stucco ceiling.',
          goldenHour: '17:30–19:30 · Aperitivo by the Lobby Bar billiard table.',
          afterDark: '20:00–00:30 · Intimate craft punches in the oak-panelled Punch Room speakeasy.'
        },
        hostVibe: {
          archetype: 'Sharp modern luxury tastemakers',
          warmthVerdict: 'Polished, charismatic & design-obsessed',
          servicePacing: 'Seamless, intuitive luxury without stiff formality.',
          arrivalTip: 'Reserve Punch Room in advance — it seats only ~30 guests for late-night vinyl and cocktails.'
        },
        onsiteVenues: [
          {
            id: 'berners-tavern-w1',
            name: 'Berners Tavern & Punch Room',
            tag: 'Iconic Dining & Speakeasy',
            bestWindow: '19:00–22:30 · Dinner & Cocktails',
            note: 'Jason Atherton’s dramatic chandelier-lit dining room paired with a hidden oak-panelled punch bar.',
            photo: 'https://static.cupid.travel/hotels/554266405.jpg'
          }
        ],
        faqs: [
          {
            q: 'How close is The London EDITION to Soho?',
            a: 'It sits on Berners Street just 2 minutes north of Soho’s Wardour and Berwick Street corridors.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'karma-sanctum-soho',
        nuiteeHotelId: 'lp4c287',
        name: 'Karma Sanctum Soho',
        address: '20 Warwick Street, Soho, London',
        postcode: 'W1B 5NF',
        officialUrl: 'https://karmagroup.com/find-destination/karma-escapes/karma-sanctum-soho/',
        stayFormat: 'Boutique Hotel',
        walkability: '2 min to Carnaby Street • 4 min to Ronnie Scott’s',
        bestFor: 'Rock-and-Roll Rooftop Hot Tub, Cinema & Late-Night Soho Energy',
        indicativeRate: 285,
        vibeMatchBase: 92,
        image: 'https://static.cupid.travel/hotels/100666284.jpg',
        loveThisIf: 'You want unapologetic Soho rock-and-roll character — a 24-hour rooftop terrace with a hot tub, private screening room and Carnaby Street two minutes away.',
        avoidThisIf: 'You prefer quiet minimalist wellness retreats — Karma Sanctum Soho leans into velvet late-night Soho glamour.',
        moodTags: ['play', 'connect', 'expressive'],
        iconicFit: 84,
        localCharacterFit: 94,
        interestTags: ['nightlife', 'art_culture', 'food_drink'],
        stayAesthetic: 'characterful_layered',
        nostalgiaStayFit: 88,
        exclusionTraits: [],
        whoYoullMeet: 'Music-industry guests, late-night Soho explorers and weekenders after rooftop cocktails.',
        bestWindow: '18:00–23:30 · Rooftop Bar & Soho Nightlife',
        sensoryScores: { acousticCalm: 68, localCharacter: 94, designEdge: 91 },
        sixtyMetrePairing: 'Step 2 minutes north into Kingly Court and Carnaby Street, or 4 minutes east to Frith Street jazz clubs.',
        sleepAndSound: {
          headline: 'Velvet rock-and-roll townhouses in the thick of W1',
          bedroomQuiet: 'Heavy drapes and two linked Georgian townhouses soften Warwick Street bustle.',
          socialNoise: 'Lively rooftop and bar energy on Thursday–Saturday nights.',
          roomTip: 'Choose a rear-facing suite if you want Soho proximity with quieter sleep.'
        },
        designAndLight: {
          headline: 'Dark velvet, silver-leaf detailing & private 45-seat cinema',
          materials: 'Plush velvet headboards, mirrored accents, rock photography and an all-weather rooftop lounge.',
          lightingMood: 'Moody, low-lit Soho glamour designed for golden hour and after-dark drinks.'
        },
        timeOfDayShift: {
          morning: '09:00–11:00 · Late coffee on Warwick Street before Carnaby boutiques fill.',
          goldenHour: '17:30–19:30 · Rooftop cocktails overlooking Soho rooftops.',
          afterDark: '20:30–01:00 · Late-night Soho bars and live music minutes from the front door.'
        },
        hostVibe: {
          archetype: 'Playful Soho rock-and-roll hosts',
          warmthVerdict: 'Bold, fun & well-connected',
          servicePacing: 'Relaxed, nightlife-friendly concierge who know every W1 late bar.',
          arrivalTip: 'Piccadilly Circus and Oxford Circus are both under 5 minutes on foot.'
        },
        onsiteVenues: [
          {
            id: 'sanctum-rooftop-w1',
            name: 'Roof Terrace & Wild Heart Bar',
            tag: 'Rooftop Lounge',
            bestWindow: '18:00–23:00 · Cocktails & Hot Tub',
            note: 'Heated Soho rooftop bar and late-night lounge tucked above Warwick Street.',
            photo: 'https://static.cupid.travel/hotels/485428047.jpg'
          }
        ],
        faqs: [
          {
            q: 'Does Karma Sanctum Soho have a rooftop bar?',
            a: 'Yes — it features a heated rooftop terrace bar and hot tub tucked right above Warwick Street in Soho.'
          }
        ],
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
        moodTags: ['curiosity', 'nostalgia', 'play', 'connect'],
        iconicFit: 70,
        localCharacterFit: 96,
        interestTags: ['art_culture', 'indie_shops'],
        nostalgiaDiscoveryFit: 92,
        sensoryScores: { acousticCalm: 56, localCharacter: 96, designEdge: 91 },
        bestWindow: '16:30–18:00 · Vinyl Browsing Shifting Into Dusk Neon',
        whoYoullMeet: 'Music history buffs, Bowie & Beatles pilgrims and design explorers looking beyond chain streets.',
        hostVibe: {
          archetype: 'Soho music archivist & seasoned West End raconteur',
          warmthVerdict: 'Anecdote-rich, punchy & zero tourist-script reciting',
          localTip: 'Ask about Trident Studios on St Anne’s Court where David Bowie recorded Ziggy Stardust and The Beatles cut Hey Jude.'
        },
        timeOfDayShift: {
          midday: 'Berwick Street vinyl crates and quiet courtyard passageways.',
          evening: 'Theatre marquees flickering on across Frith, Dean and Old Compton Streets.'
        },
        insiderTip: 'Book the late-afternoon departure so the walk ends right as Kingly Court and Frith Street bars light up.',
        skipThisIf: 'You prefer silent countryside paths over dense city backstreets.',
        image: '/media/london/soho/b1-left.jpg?v=4',
        whyShort: 'Threads through Berwick Street record shops, historic 1960s studio doorways and Ronnie Scott’s jazz heritage.'
      }
    ],
    gems: [
      {
        id: 'berwick-street-records',
        name: 'Berwick Street Independent Record Shops',
        address: 'Berwick St, Soho, London',
        postcode: 'W1F 0PP',
        schemaType: 'LocalBusiness',
        walkTime: '2 min from Oxford Circus',
        badge: 'Music Heritage',
        moodTags: ['curiosity', 'nostalgia', 'play'],
        iconicFit: 70,
        localCharacterFit: 96,
        interestTags: ['indie_shops', 'art_culture', 'food_drink'],
        nostalgiaDiscoveryFit: 94,
        desc: 'Sister Ray and Reckless Records still anchor London’s legendary vinyl strip right beside independent coffee bars.',
        whoYoullMeet: 'DJs crate-digging for rare pressings, indie musicians and West End locals grabbing flat whites between shoots.',
        bestWindow: '10:30–12:30 · Calm Crate-Digging Before Lunch Rush',
        insiderTip: 'Start at Sister Ray, then step two doors down for a classic Soho espresso before heading into Berwick Street’s fabric shops.',
        skipThisIf: 'You have zero interest in vinyl, music history or independent London retail.',
        sensoryScores: { acousticCalm: 58, localCharacter: 96, designEdge: 88 },
        soundAndAtmosphere: {
          headline: 'Needle drops on turntable speakers & market-stall street buzz',
          conversationEase: 'Friendly indie record-store murmur with mellow groove spinning overhead.',
          acousticNote: 'Calmest for unhurried crate-digging between 10:30 and 12:30 before lunch stalls pack the street.'
        },
        designAndSetting: {
          headline: 'Iconic 1995 Oasis album-cover street lined with timber-crate record racks',
          character: 'London’s historic "Golden Mile of Vinyl" flanked by independent silk tailors and coffee counters.',
          lightingMood: 'Crisp skylight street glow by day turning to glowing vinyl shopfront windows after 16:00.'
        },
        timeOfDayShift: {
          morning: '10:30–12:30 · Fresh secondhand arrivals hit the wooden dividers with zero queue.',
          midday: '12:30–15:00 · Berwick Street lunch market aroma and studio staff browsing crates.',
          evening: '17:00–19:30 · Late-afternoon vinyl pick-up before walking 2 minutes to Broadwick or Frith Street.'
        },
        hostVibe: {
          welcomeStyle: 'Encyclopaedic vinyl clerks at Sister Ray and Reckless Records',
          warmthVerdict: 'Respectful, razor-sharp music taste — zero snobbery if you genuinely ask',
          localTip: 'Tell the counter what 2 records you love and ask for one obscure UK pressing recommendation.'
        },
        faqs: [
          {
            q: 'Which independent record shops are still open on Berwick Street in Soho?',
            a: 'Sister Ray (75 Berwick St) and Reckless Records (30 Berwick St) both anchor the street alongside specialist cloth merchants and independent cafés.'
          }
        ],
        image: '/media/london/soho/b1-left.jpg?v=4'
      },
      {
        id: 'kingly-court-w1',
        name: 'Kingly Court Courtyard',
        address: 'Kingly St, Carnaby, Soho, London',
        postcode: 'W1B 5PW',
        schemaType: 'LocalBusiness',
        walkTime: '1 min off Carnaby Street',
        badge: 'Independent Dining',
        moodTags: ['connect', 'play', 'expressive'],
        iconicFit: 82,
        localCharacterFit: 88,
        interestTags: ['food_drink'],
        desc: 'Open-air three-storey courtyard packed with independent restaurants, tucked away from Oxford Street footfall.',
        whoYoullMeet: 'Groups of friends sharing Sri Lankan and Persian plates, date-night couples on the upper balconies and off-duty creatives.',
        bestWindow: '17:30–19:30 · Pre-Peak Balcony Tables Under the Lights',
        insiderTip: 'Head straight to the second-floor balconies — you get the glow of the courtyard below with far shorter walk-in waits.',
        skipThisIf: 'You want hushed library-quiet fine dining.',
        sensoryScores: { acousticCalm: 44, localCharacter: 92, designEdge: 89 },
        soundAndAtmosphere: {
          headline: 'Three-tier courtyard chatter beneath glowing canopy strings',
          conversationEase: 'Energetic open-air dining rumble — book inside balconies for easier date-night conversation.',
          acousticNote: 'High energy 19:00–22:00; breezy and relaxed before 18:00 or on weekday lunches.'
        },
        designAndSetting: {
          headline: 'Three-storey Victorian courtyard wrapped in wood balconies & twinkling winter lights',
          character: 'Zero-chain culinary enclave sitting invisibly 40 metres behind Carnaby Street’s archway.',
          lightingMood: 'Warm restaurant windows and overhead canopy lights reflecting across three balcony decks.'
        },
        timeOfDayShift: {
          morning: '10:30–12:00 · Surprisingly tranquil open atrium coffee and early prep.',
          midday: '12:30–15:30 · Sunlit three-tier casual lunches away from Regent Street rush.',
          evening: '17:30–22:30 · Peak courtyard buzz across Sri Lankan, Peruvian, ramen and mezze kitchens.'
        },
        hostVibe: {
          welcomeStyle: 'Chef-led independent dining rooms packed into three lively tiers',
          warmthVerdict: 'High-energy, sociable & proudly chain-free',
          localTip: 'Slip straight up the corner staircase to the top balcony kitchens if ground-floor patios look busy.'
        },
        faqs: [
          {
            q: 'Is Kingly Court covered if it rains?',
            a: 'The central open-air atrium has an architectural canopy cover in winter/rainy months, and every restaurant sits along sheltered covered balconies.'
          }
        ],
        image: '/media/london/soho/b3-left.jpg?v=2'
      },
      {
        id: 'ronnie-scotts-frith-st',
        name: "Ronnie Scott's & Frith Street Jazz Basements",
        address: '47 Frith St, Soho, London',
        postcode: 'W1D 4HT',
        schemaType: 'MusicVenue',
        walkTime: '2 min from Soho Square',
        badge: 'Late-Night Jazz',
        moodTags: ['expressive', 'nostalgia', 'connect', 'awe'],
        iconicFit: 90,
        localCharacterFit: 94,
        interestTags: ['art_culture', 'food_drink'],
        nostalgiaDiscoveryFit: 96,
        desc: 'World-famous 1959 subterranean jazz basement anchored on Frith Street alongside intimate Upstairs cocktail-and-vinyl sets.',
        whoYoullMeet: 'Devoted jazz purists at red-table lamps, late-night musicians popping in after West End gigs and timeless date-night regulars.',
        bestWindow: '20:30–01:30 · Late-Night Main Club or Upstairs Late Late Show',
        insiderTip: 'Even when main room shows sell out, check Upstairs at Ronnie’s or the Late Late Show starting past midnight for electric intimate sets.',
        skipThisIf: 'You dislike table-service listening etiquette during live solos.',
        sensoryScores: { acousticCalm: 42, localCharacter: 98, designEdge: 93 },
        soundAndAtmosphere: {
          headline: 'Warm upright bass, brass reverb & reverent candlelit listening tables',
          conversationEase: 'Hushed attentive silence while musicians solo; lively clinking glasses between sets.',
          acousticNote: 'Designed purely for warm live acoustic resonance since 1959.'
        },
        designAndSetting: {
          headline: 'Red velvet banquettes, glowing neon sign & tiny brass table lamps',
          character: 'Authentic 1959 Soho institution where Hendrix, Nina Simone and Miles Davis played.',
          lightingMood: 'Iconic warm crimson club darkness illuminated by tiny table lamps.'
        },
        timeOfDayShift: {
          morning: 'Quiet Frith Street terrace beside Bar Italia’s opening espresso hiss.',
          midday: 'Calm red neon facade waiting quietly behind Frith Street lunch diners.',
          evening: '19:30–02:30 · Two nightly sets plus Upstairs jazz-funk and vinyl late sessions.'
        },
        hostVibe: {
          welcomeStyle: 'Old-school Soho jazz-club hosts & tuxedoed bar vets',
          warmthVerdict: 'Respects the music deeply yet stays welcoming to first-timers',
          localTip: 'Grab a quick pre-show espresso at Bar Italia two doors down before doors open.'
        },
        faqs: [
          {
            q: "Can you get into Ronnie Scott's without booking months ahead?",
            a: "Book the main room in advance when possible, or check Upstairs at Ronnie's and late-night midweek standby releases on the door."
          }
        ],
        image: '/media/venues/ronnie-scotts-soho.jpg?v=1'
      },
      {
        id: 'soho-square-bar-italia',
        name: 'Soho Square & Bar Italia Morning Espresso',
        address: 'Soho Square & 22 Frith St, Soho, London',
        postcode: 'W1D 3QE',
        schemaType: 'CafeOrCoffeeShop',
        walkTime: '1 min off Oxford Street',
        badge: 'Calm Morning Ritual',
        moodTags: ['unwind', 'nostalgia', 'curiosity'],
        iconicFit: 64,
        localCharacterFit: 96,
        interestTags: ['food_drink', 'parks_water'],
        nostalgiaDiscoveryFit: 93,
        desc: 'The hidden 08:30 village hour: classic standing Italian espresso at Bar Italia (since 1949) carried onto serene Tudor-timbered Soho Square benches.',
        whoYoullMeet: 'Post-production editors, local dog walkers, scriptwriters and Bar Italia morning regulars before Oxford Street wakes.',
        bestWindow: '08:30–09:45 · Rare Village Quiet Inside Central W1',
        insiderTip: 'Step just 40 metres south off hectic Oxford Street into Soho Square — look for the timbered mock-Tudor gardener’s hut in the middle of the lawn.',
        skipThisIf: 'You expect empty quiet lawn benches at 1pm on a sunny Friday.',
        sensoryScores: { acousticCalm: 74, localCharacter: 97, designEdge: 83 },
        soundAndAtmosphere: {
          headline: 'Steam wand hiss at 22 Frith St & birdsong under Soho Square plane trees',
          conversationEase: 'Peaceful 08:30 morning calm that surprises visitors expecting 24-hour West End chaos.',
          acousticNote: 'Drops 15+ dB the moment you turn off Oxford Street into the square.'
        },
        designAndSetting: {
          headline: 'Georgian red-brick townhouses, central Tudor timber hut & heritage chrome coffee bar',
          character: '17th-century garden square paired with London’s most iconic post-war Italian coffee bar.',
          lightingMood: 'Soft morning sun filtering onto quiet benches beneath tall trees.'
        },
        timeOfDayShift: {
          morning: '08:30–09:45 · London’s finest espresso-and-bench calm before offices open.',
          midday: '12:30–14:30 · Lively Soho creatives picnicking on the square lawn.',
          evening: '21:00–Late · Bar Italia switches to classic standing espresso & late-night gelato while neon glows.'
        },
        hostVibe: {
          welcomeStyle: 'Polcari family espresso counter heritage at Bar Italia since 1949',
          warmthVerdict: 'Brisk, authentic Italian-Soho ritual — zero chain syrup chatter',
          localTip: 'Stand right at the marble counter inside Bar Italia for an authentic quick espresso before walking into the square.'
        },
        faqs: [
          {
            q: 'Is Soho Square quiet in the morning?',
            a: 'Yes — between 08:00 and 09:45 Soho Square feels like a quiet historic village before West End shops and lunchtime workers arrive.'
          }
        ],
        image: '/media/venues/bar-italia-soho.jpg?v=1'
      },
      {
        id: 'gerrard-street-chinatown',
        name: 'Gerrard Street Chinatown Red Lanterns',
        address: 'Gerrard St & Wardour St, Soho, London',
        postcode: 'W1D 5PT',
        schemaType: 'TouristAttraction',
        walkTime: '3 min south of Old Compton St',
        badge: 'After-Dark Neon',
        moodTags: ['play', 'connect', 'awe'],
        iconicFit: 92,
        localCharacterFit: 86,
        interestTags: ['food_drink'],
        desc: 'Pedestrianised street canopy glowing beneath hundreds of crimson lanterns, roast duck windows and steaming late-night dumpling kitchens.',
        whoYoullMeet: 'Late-night noodle hunters, theatre crowds spilling out after curtain, bakery pastry queues and glowing dusk photographers.',
        bestWindow: '17:30–22:30 · Crimson Lantern Glow & Steaming Bakery Windows',
        insiderTip: 'Turn off busy Shaftesbury Avenue onto smaller Macclesfield Street or Newport Place for fragrant Hong Kong egg tarts and smaller independent tea bars.',
        skipThisIf: 'You want quiet fine-dining service — Chinatown thrives on fast, sizzling, communal table turnover.',
        sensoryScores: { acousticCalm: 38, localCharacter: 93, designEdge: 90 },
        soundAndAtmosphere: {
          headline: 'Clattering woks, pedestrian bustle & electric West End lantern hum',
          conversationEase: 'High-energy central London theatre & late dining buzz.',
          acousticNote: 'Calmest right before midday; magnetic and atmospheric past dusk.'
        },
        designAndSetting: {
          headline: 'Overhead crimson silk lanterns & imperial stone lion gates across Wardour St',
          character: 'Historic pedestrian Chinatown lanes bisecting southern Soho.',
          lightingMood: 'Vivid neon red glow illuminating steam drifting from basement dumpling hatches.'
        },
        timeOfDayShift: {
          morning: '09:30–11:30 · Delivery vans clearing and warm dim sum baskets steaming quietly.',
          midday: '12:30–15:30 · Crisp Hong Kong buns and casual weekday lunch stops.',
          evening: '17:30–23:30 · Hundreds of overhead lanterns ignite for London’s liveliest late dining corridor.'
        },
        hostVibe: {
          welcomeStyle: 'No-nonsense kitchen speed & generous communal family-style plates',
          warmthVerdict: 'Fast, bustling & focused squarely on hot food coming straight from the wok',
          localTip: 'Keep cash or small notes handy for tiny corner bakeries alongside contactless card spots.'
        },
        faqs: [
          {
            q: 'When do the Chinatown lanterns in Soho look best?',
            a: 'Walk Gerrard Street just after dusk (around 17:00 onward in winter) when the overhead crimson lanterns reflect off the pedestrian paving.'
          }
        ],
        image: '/media/london/soho/b3-right.jpg?v=2'
      },
      {
        id: 'photographers-gallery-carnaby',
        name: "The Photographers' Gallery & Carnaby Dusk",
        address: '16–18 Ramillies St & Carnaby St, Soho, London',
        postcode: 'W1F 7LW',
        schemaType: 'ArtGallery',
        walkTime: '2 min off Oxford Circus / Carnaby',
        badge: 'Culture & Lights',
        moodTags: ['curiosity', 'expressive', 'unwind'],
        iconicFit: 76,
        localCharacterFit: 92,
        interestTags: ['art_culture', 'indie_shops'],
        desc: 'Britain’s premier photography gallery hidden cleanly on Ramillies Street paired with Carnaby Street’s glowing winter installations a minute away.',
        whoYoullMeet: 'Photographers browsing the downstairs bookshop, gallery visitors escaping Oxford Street chaos and dusk light walkers on Carnaby.',
        bestWindow: '15:30–17:45 · Late Afternoon Gallery Light Into Carnaby Dusk',
        insiderTip: 'The gallery’s subterranean café and photography bookshop are free to step into anytime, and Friday late openings stay delightfully calm.',
        skipThisIf: 'You try walking Carnaby Street at 7pm on a Saturday expecting space to pause for photos — go 16:30–17:45 midweek.',
        sensoryScores: { acousticCalm: 72, localCharacter: 91, designEdge: 94 },
        soundAndAtmosphere: {
          headline: 'Quiet white-cube photography rooms steps from illuminated Carnaby buzz',
          conversationEase: 'Contemplative gallery calm upstairs contrasting with crisp festive energy outside.',
          acousticNote: 'Ramillies Street sits neatly off the main shopping crush.'
        },
        designAndSetting: {
          headline: 'Scandi-clean concrete gallery floors steps from Carnaby’s suspended light sculptures',
          character: 'World-class documentary photography paired with Soho’s sharpest seasonal street-light design.',
          lightingMood: 'Precision gallery lighting indoors shifting to vivid illuminated winter arches down Carnaby.'
        },
        timeOfDayShift: {
          morning: '10:00–12:30 · Peaceful unhurried gallery rooms and art-book browsing.',
          midday: '13:00–16:00 · Strong curated exhibitions plus quiet basement café pause.',
          evening: '16:30–18:30 · Walk Carnaby’s illuminated winter installation before ducking 40m into Kingly Court.'
        },
        hostVibe: {
          welcomeStyle: 'Curious photo-bookshop curators & understated gallery staff',
          warmthVerdict: 'Inspiring, accessible & distinctly creative Soho',
          localTip: 'Browse the print sales room upstairs on the third floor — even if you are not buying, the curated wall prints are free to view.'
        },
        faqs: [
          {
            q: 'When is the best time to see Carnaby Street Christmas lights without dense crowds?',
            a: 'Walk Carnaby Street on a weekday between 16:30 and 17:45 just after dusk, before theatre crowds and evening diners build.'
          }
        ],
        image: '/media/london/soho/b2-right.jpg'
      }
    ],
    whoYoullMeetTribes: [
      {
        window: '08:30 – 10:30 · Calm Soho Morning',
        title: 'Italian Espresso Counters & Film Crews',
        acousticFeel: 'Surprisingly Calm · 72/100',
        crowd: 'Post-production editors grabbing Bar Italia and Dean Street espressos, Soho Square bench readers and shopkeepers sweeping cobbled mews.',
        localMove: 'Grab an espresso at 09:00 around Soho Square before Oxford Street shoppers spill south.'
      },
      {
        window: '12:30 – 17:00 · Creative Hustle',
        title: 'Vinyl Diggers, Indie Diners & Fashion Buyers',
        acousticFeel: 'Energetic · 48/100',
        crowd: 'Berwick Street record hunters, Kingly Court lunch tables and independent fashion buyers weaving through Carnaby backstreets.',
        localMove: 'Slip 40 metres off Carnaby into Kingly Court’s upper balconies for zero-chain dining.'
      },
      {
        window: '19:00 – 01:00 · Electric After Dark',
        title: 'Basement Jazz Regulars & Velvet Rooftop Crowds',
        acousticFeel: 'Full Energy · 30/100',
        crowd: 'Ronnie Scott’s jazz devotees on Frith Street, Chinatown lantern walkers and late-night cocktail crowds at Broadwick’s Flute rooftop.',
        localMove: 'Walk Gerrard Street at dusk, then book a basement jazz set or intimate listening bar off Wardour Street.'
      }
    ],
    localVibeQuiz: [
      {
        id: 'soho-q1',
        question: 'Which famous Soho street was nicknamed the “Golden Mile of Vinyl” and still houses Sister Ray and Reckless Records?',
        options: [
          'Old Compton Street',
          'Berwick Street',
          'Regent Street'
        ],
        correctIndex: 1,
        insiderReveal: 'Berwick Street! It even appeared on the cover of Oasis’s “(What’s the Story) Morning Glory?” and remains London’s independent vinyl heart.'
      },
      {
        id: 'soho-q2',
        question: 'Where can you find three storeys of independent restaurants tucked 40 metres off Carnaby Street?',
        options: [
          'Kingly Court',
          'Leicester Square',
          'Piccadilly Arcade'
        ],
        correctIndex: 0,
        insiderReveal: 'Kingly Court — an open-air three-storey sanctuary of independent kitchens completely shielded from Oxford Street chains.'
      },
      {
        id: 'soho-q3',
        question: 'When is Soho actually calm enough for a slow, unhurried morning coffee?',
        options: [
          '08:30 – 09:45 around Soho Square & Dean Street',
          '13:00 – 14:30 Friday lunch',
          '18:00 – 19:30 pre-theatre'
        ],
        correctIndex: 0,
        insiderReveal: 'Between 08:30 and 09:45, Soho belongs to locals, coffee roasters and film crews before the West End wakes up.'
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
    geo: { latitude: 51.5246, longitude: -0.0754 },
    heroPhoto: '/media/london/shoreditch.jpg?v=2',
    tagline: 'Street-art alleys, indie concept stores, rooftop pools and Brick Lane spice nights.',
    loveThisIf: 'You want East London design studios on Redchurch Street, street-art alleys, Spitalfields makers, Brick Lane vintage markets and rooftop hospitality with zero West End formality.',
    skipThisIf: 'You prefer traditional royal-park calm, classic Georgian formality or immediate walking access to Westminster and South Kensington landmarks.',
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
    destinationVibeSignature: {
      sleepAndSound: {
        headline: 'Lively Curtain Road & Brick Lane nights, serene Redchurch & Arnold Circus sleep',
        summary: 'Just 3 minutes north of Shoreditch High Street, Arts & Crafts brick streets around Arnold Circus and Redchurch Street drop cleanly into quiet design-district calm.'
      },
      designAndLight: {
        headline: 'Industrial East End warehouses, rotating brick-wall murals & designer studio lofts',
        summary: 'Converted Victorian print-works and Georgian Huguenot streets showcase London’s highest concentration of architectural loft stays (96/100 design edge).'
      },
      hostVibe: {
        headline: 'Independent studio founders, vinyl selectors & zero-dress-code creative hosts',
        summary: 'From Redchurch ceramics ateliers to 24-hour Brick Lane bakers, Shoreditch runs on warm East End informality.'
      },
      bestTimeOfDay: '08:30–10:30 for calm Redchurch coffee and Sunday Columbia Road flowers, then 17:00–21:00 for heated Boundary rooftop dusk or Dec Christmas Wednesdays.',
      timeOfDayShift: {
        morning: '08:30–10:30 · Pour-over coffees along Redchurch Street, quiet benches by Arnold Circus bandstand and early Sunday flowers.',
        goldenHour: '16:30–19:30 · Heated orangery glasshouse glow at Boundary overlooking City skyscrapers and street-art alleys.',
        afterDark: '20:00–Late · Wood-fired Brat dinners, Curtain Road listening bars, 24hr Brick Lane beigels and quiet E2 side-street sleep.'
      }
    },
    dispersionCorridors: [
      { id: 'redchurch-street', name: 'Redchurch Street Design & Studios', walkFromPeak: '3 min from Shoreditch High St', category: 'makers_retail', subCategory: 'zero_chain_courtyard' },
      { id: 'arnold-circus', name: 'Arnold Circus Bandstand & Boundary Estate', walkFromPeak: '4 min north of Redchurch St', category: 'culture_art', subCategory: 'acoustic_quiet_retreat' }
    ],
    storyBeats: {
      culture: {
        beatLabel: '01 / 04 · Scene',
        storyWhisper: 'Signature Brick Lane street art or quiet independent studios?',
        category: 'culture_art',
        left: {
          id: 'street_murals',
          label: 'ICONIC HIGHLIGHT',
          subLabel: 'Hanbury & Brick Lane',
          whisper: 'Monumental gables painted by international street artists.',
          photo: '/media/london/shoreditch/b1-left.jpg',
          soundProfile: 'spray',
          crowdPct: 51,
          subCategory: 'underground_street_art',
          dispersionType: 'spatial_dispersion',
          sceneLean: 'iconic',
          trendTagId: 'art_culture',
          vectorDelta: { culturalDepth: +18, designEdge: +16 }
        },
        right: {
          id: 'redchurch_studios',
          label: 'INDIE DISCOVERY',
          subLabel: 'Redchurch & Arnold Circus',
          whisper: 'Independent ceramics studios, perfumers and hidden Arts & Crafts squares.',
          photo: '/media/london/shoreditch/b1-right.jpg?v=2',
          soundProfile: 'courtyard',
          crowdPct: 49,
          subCategory: 'zero_chain_courtyard',
          dispersionType: 'spatial_dispersion',
          sceneLean: 'insider',
          trendTagId: 'hidden_gems',
          corridorId: 'redchurch-street',
          vectorDelta: { dispersion: +22, designEdge: +22 }
        },
        creatorSide: 'right',
        creatorIntensity: 0.87
      },
      time: {
        beatLabel: '02 / 04 · Energy',
        storyWhisper: 'Still morning circle or lively East End electric energy?',
        category: 'atmosphere_rhythm',
        type: 'sun',
        left: {
          id: 'columbia_morning',
          label: 'STILL & SPACIOUS',
          subLabel: 'Arnold Circus & Morning Calm',
          whisper: 'Cardamom buns on peaceful brick steps and uncrowded gallery light.',
          photo: '/assets/vibe-match/shoreditch-arnold-circus-calm.jpg',
          soundProfile: 'mist',
          crowdPct: 56,
          subCategory: 'morning_river_calm',
          dispersionType: 'temporal_dispersion',
          arousalPref: 'low',
          trendTagId: 'slow_mornings',
          vectorDelta: { diurnalPeak: -16, culturalDepth: +16 }
        },
        right: {
          id: 'shoreditch_dusk',
          label: 'LIVELY & STIMULATING',
          subLabel: 'Rooftops & Neon Dusk',
          whisper: 'Heated glasshouse rooftops, cocktail buzz and East End energy.',
          photo: '/media/london/shoreditch/b2-right.jpg?v=4',
          soundProfile: 'golden',
          crowdPct: 44,
          subCategory: 'twilight_waterfront',
          dispersionType: 'temporal_dispersion',
          arousalPref: 'high',
          trendTagId: 'rooftop_sunset_views',
          vectorDelta: { diurnalPeak: +22, designEdge: +12 }
        },
        creatorSide: 'left',
        creatorIntensity: 0.86
      },
      wander: {
        beatLabel: '03 / 04 · Experience',
        storyWhisper: 'Explore indie ateliers quietly or join in buzzing street markets?',
        category: 'makers_retail',
        left: {
          id: 'spitalfields_makers',
          label: 'EXPLORE AT YOUR PACE',
          subLabel: 'Spitalfields & Huguenot Lanes',
          whisper: '1720s silk-weaver doorways, independent bookshops and gallery alleys.',
          photo: '/assets/vibe-match/shoreditch-huguenot-lanes.jpg',
          soundProfile: 'courtyard',
          crowdPct: 53,
          subCategory: 'zero_chain_courtyard',
          dispersionType: 'spatial_dispersion',
          experienceStyle: 'explore',
          trendTagId: 'hidden_courtyards',
          vectorDelta: { dispersion: +20, designEdge: +16 }
        },
        right: {
          id: 'brick_lane_spice',
          label: 'JOIN IN THE BUZZ',
          subLabel: 'Brick Lane & Sunday Markets',
          whisper: '24-hour salt-beef beigels, shared market kitchens and late-night buzz.',
          photo: '/media/london/shoreditch/b3-right.jpg',
          soundProfile: 'crowd',
          crowdPct: 47,
          subCategory: 'seasonal_street_market',
          dispersionType: 'honey_pot',
          experienceStyle: 'participate',
          trendTagId: 'food_drink_finds',
          vectorDelta: { culturalDepth: +14, diurnalPeak: +12 }
        },
        creatorSide: 'left',
        creatorIntensity: 0.84
      },
      sleep: {
        beatLabel: '04 / 04 · Stay Aesthetic',
        storyWhisper: 'Which room aesthetic feels like you?',
        category: 'stay_sanctuary',
        left: {
          id: 'arnold_circus_calm',
          label: 'MINIMAL & REFINED',
          subLabel: 'Crisp Vitra cabins & clean light',
          whisper: 'Acoustic triple-glazing, wall-to-wall XL beds and uncluttered gallery poise.',
          photo: 'https://static.cupid.travel/hotels/597738350.jpg',
          soundProfile: 'rain',
          crowdPct: 49,
          subCategory: 'acoustic_quiet_retreat',
          dispersionType: 'spatial_dispersion',
          stayAesthetic: 'minimal_refined',
          trendTagId: 'quiet_escapes',
          corridorId: 'arnold-circus',
          vectorDelta: { acousticCalm: +24, dispersion: +18 }
        },
        right: {
          id: 'listening_rooftop',
          label: 'CHARACTERFUL & LAYERED',
          subLabel: 'Warehouse brick & velvet texture',
          whisper: 'Mid-century East End velvet, Bauhaus loft rooms and open rooftop fires.',
          photo: 'https://static.cupid.travel/hotels/609584883.jpg',
          soundProfile: 'lounge',
          crowdPct: 51,
          subCategory: 'craft_cocktail_bar',
          dispersionType: 'honey_pot',
          stayAesthetic: 'characterful_layered',
          trendTagId: 'design_led_hotels',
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
        address: '25–27 Whitby Street, Shoreditch, London',
        postcode: 'E1 6JU',
        officialUrl: 'https://www.redchurchtownhouse.com/',
        stayFormat: 'Boutique Hotel',
        walkability: 'On Redchurch Street • 3 min to Arnold Circus',
        bestFor: 'Design Studios & Soho House Warmth',
        indicativeRate: 245,
        vibeMatchBase: 97,
        image: 'https://static.cupid.travel/hotels/185047852.jpg',
        loveThisIf: 'You want mid-century East London warmth, Cecconi’s downstairs and independent design shops literally outside the door.',
        avoidThisIf: 'You want a huge corporate resort pool.',
        moodTags: ['expressive', 'connect', 'curiosity'],
        iconicFit: 72,
        localCharacterFit: 94,
        interestTags: ['food_drink'],
        stayAesthetic: 'characterful_layered',
        nostalgiaStayFit: 68,
        exclusionTraits: [],
        whoYoullMeet: 'Independent fashion founders, Soho House regulars staying nearby without needing membership and design couples on Redchurch Street.',
        bestWindow: '18:00–21:30 · Candlelit Cecconi’s & Redchurch Evening Glow',
        sensoryScores: { acousticCalm: 78, localCharacter: 93, designEdge: 95 },
        sixtyMetrePairing: 'Step straight out onto Redchurch Street → indie perfumers and ceramic studios → 3 min north to serene Arnold Circus.',
        sleepAndSound: {
          headline: 'Tucked on Whitby Street off Redchurch — peaceful sleep past midnight',
          bedroomQuiet: 'Double-glazed Soho House-designed bedrooms shelter guests cleanly from Brick Lane bustle two blocks away.',
          socialNoise: 'Warm candlelit supper hum inside downstairs Cecconi’s without late nightclub bass.',
          roomTip: 'Ask for an upper-floor corner room overlooking quiet cobbled Whitby Street.'
        },
        designAndLight: {
          headline: 'Soho House mid-century warmth: vintage velvet armchairs & textured British timber',
          materials: 'Bespoke botanical velvet beds, dark oak panelling, Crittall shower glass and warm curated East End art.',
          lightingMood: 'Soft, intensely flattering bedroom bedside lamps and warm Tuscan-style Cecconi’s dining light.'
        },
        timeOfDayShift: {
          morning: '08:30–10:30 · Cappuccino and flaky pastry steps away on Redchurch Street as independent design boutiques unlock.',
          goldenHour: '17:30–19:30 · Spritzes and cicchetti downstairs before exploring Shoreditch’s late-open studios.',
          afterDark: '21:00–Late · Midnight pasta at Cecconi’s and calm, cocooning residential sleep upstairs.'
        },
        hostVibe: {
          archetype: 'Soho House-trained creative hosts without members-club exclusivity',
          warmthVerdict: 'Effortlessly warm, informal & design-literate',
          servicePacing: 'Relaxed neighbourhood club vibe open to every hotel guest.',
          arrivalTip: 'No Soho House membership is required to stay or eat at Cecconi’s — ask reception for their current Redchurch pop-up picks.'
        },
        onsiteVenues: [
          {
            id: 'redchurch-design-lobby',
            name: "Cecconi's Redchurch Street & Lounge",
            tag: 'Italian Dining & Design Hangout',
            bestWindow: '18:00–22:30 · Handmade Pasta & Cocktails',
            note: 'Soho House’s warm ground-floor Italian kitchen anchoring Redchurch Street’s creative strip.',
            photo: 'https://static.cupid.travel/hotels/185052473.jpg'
          }
        ],
        faqs: [
          {
            q: 'Do you need a Soho House membership to stay at Redchurch Townhouse?',
            a: 'No — Redchurch Townhouse and its ground-floor Cecconi’s restaurant are open to all travellers without Soho House membership.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'boundary-shoreditch',
        nuiteeHotelId: 'lp88700',
        name: 'Boundary Shoreditch',
        address: '2–4 Boundary Street, Shoreditch, London',
        postcode: 'E2 7DD',
        officialUrl: 'https://boundary.london/',
        stayFormat: 'Design Hotel',
        walkability: '2 min to Redchurch Street • 3 min to Arnold Circus',
        bestFor: 'Designer Loft Rooms & Heated Rooftop',
        indicativeRate: 265,
        vibeMatchBase: 95,
        image: 'https://static.cupid.travel/hotels/218329221.jpg',
        loveThisIf: 'You love architect-designed rooms (each inspired by a different design icon) and a year-round rooftop terrace.',
        avoidThisIf: 'You prefer ultra-minimalist uniform hotel rooms.',
        moodTags: ['expressive', 'curiosity', 'awe', 'nostalgia'],
        iconicFit: 78,
        localCharacterFit: 93,
        interestTags: ['food_drink'],
        stayAesthetic: 'characterful_layered',
        nostalgiaStayFit: 79,
        exclusionTraits: [],
        whoYoullMeet: 'Architects admiring rooms inspired by Eames or Mies van der Rohe, plus sunset cocktail crowds in the heated rooftop glass orangery.',
        bestWindow: '17:00–20:30 · Heated Glasshouse Rooftop Over City Skyline',
        sensoryScores: { acousticCalm: 74, localCharacter: 94, designEdge: 97 },
        sixtyMetrePairing: 'Step onto Boundary Street → 2 min to Redchurch independent ateliers → 3 min north up to Arnold Circus bandstand.',
        sleepAndSound: {
          headline: 'Converted Victorian warehouse brick buffering Boundary Street & quiet top-floor rest',
          bedroomQuiet: 'Thick Victorian warehouse architecture creates solid sound isolation inside every individually designed bedroom.',
          socialNoise: 'Year-round rooftop bar buzz sits cleanly insulated above the guest-room floors.',
          roomTip: 'Pick a named design-icon room on the quieter Boundary Estate corner side.'
        },
        designAndLight: {
          headline: '17 iconic architectural suites each homage-styled to Bauhaus, Eames or British craft',
          materials: 'Original warehouse brickwork, signature 20th-century furniture pieces, herringbone oak and a winterised glass rooftop.',
          lightingMood: 'High warehouse loft light by morning turning into a sparkling glass rooftop fireplace glow at dusk.'
        },
        timeOfDayShift: {
          morning: '08:30–10:30 · Bakery breakfast and flat whites beside Boundary Estate’s peaceful Arts & Crafts brick streets.',
          goldenHour: '16:30–19:00 · Heated rooftop orangery cocktails overlooking Shoreditch and the City of London skyline.',
          afterDark: '20:00–Late · Seasonal grill dinner downstairs before stepping straight back up into your own architectural suite.'
        },
        hostVibe: {
          archetype: 'Design-obsessed Shoreditch hosts proud of the building’s architectural lore',
          warmthVerdict: 'Thoughtful, cool & refreshingly zero-corporate',
          servicePacing: 'Unhurried independent boutique pace with standout rooftop bar energy.',
          arrivalTip: 'Ask when booking which design movement inspired your specific room — no two bedrooms share the same layout.'
        },
        onsiteVenues: [
          {
            id: 'shoreditch-rooftop-deck',
            name: 'Boundary Rooftop & Heated Winter Orangery',
            tag: 'Heated Skyline Rooftop',
            bestWindow: '16:30–21:00 · Firepits & City Skyline',
            note: 'Glass-walled heated rooftop terrace framing panoramic East London & City skyline sunsets year-round.',
            photo: 'https://static.cupid.travel/hotels/218329304.jpg'
          }
        ],
        faqs: [
          {
            q: 'Is Boundary Shoreditch rooftop open in winter?',
            a: 'Yes — its heated glass-roofed rooftop orangery and outdoor terrace heaters stay open year-round even on crisp December evenings.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'hoxton-shoreditch',
        nuiteeHotelId: 'lpde7e1',
        name: 'The Hoxton, Shoreditch',
        address: '81 Great Eastern Street, London',
        postcode: 'EC2A 3HU',
        officialUrl: 'https://thehoxton.com/london/shoreditch/',
        stayFormat: 'Design Hotel',
        walkability: '4 min to Redchurch Street • 5 min to Old Street',
        bestFor: 'Original East London Lobby Energy & Wood-Panelled Calm',
        indicativeRate: 215,
        vibeMatchBase: 94,
        image: 'https://static.cupid.travel/hotels/139224294.jpg',
        loveThisIf: 'You want Shoreditch’s original neighbourhood hotel hangout — buzzing courtyard, firepits and zero pretence.',
        avoidThisIf: 'You want ultra-quiet deserted hotel lobbies with zero laptop workers.',
        moodTags: ['connect', 'play', 'expressive'],
        iconicFit: 82,
        localCharacterFit: 88,
        interestTags: ['food_drink'],
        stayAesthetic: 'characterful_layered',
        nostalgiaStayFit: 52,
        exclusionTraits: ['lively_street'],
        whoYoullMeet: 'East London creatives drinking espresso by the fireplace, remote studio founders and lively weekend cocktail groups.',
        bestWindow: '17:30–20:00 · Courtyard Fireside Aperitivo Before Brick Lane',
        sensoryScores: { acousticCalm: 66, localCharacter: 91, designEdge: 89 },
        sixtyMetrePairing: 'Step onto Great Eastern Street → duck into Rivington St murals → 4 min east to Redchurch Street & Arnold Circus.',
        sleepAndSound: {
          headline: 'Famous all-day social living-room downstairs, cosy double-glazed rooms above',
          bedroomQuiet: 'Refurbished upstairs rooms keep Great Eastern Street traffic and ground-floor lobby DJs neatly shut out.',
          socialNoise: 'Expect constant warm social energy across the downstairs fireplace lobby and Ilona courtyard.',
          roomTip: 'Choose a "Cosy" or "Roomy" courtyard-facing room if you sleep early on Friday nights.'
        },
        designAndLight: {
          headline: 'Exposed East End brick, leather club sofas & crackling fireplace lobby',
          materials: 'Reclaimed leather, parquet flooring, matte black steel frames and soft woollen throws.',
          lightingMood: 'Warm amber hearth-glow downstairs and practical boutique reading lamps upstairs.'
        },
        timeOfDayShift: {
          morning: '08:00–11:00 · The original Hoxton lobby ritual: breakfast bags hung on your door plus lively coffee bar downstairs.',
          goldenHour: '17:30–19:30 · Wood-fired flatbreads and cocktails beside the central courtyard firepit.',
          afterDark: '20:30–Late · Resident lobby DJs and short walks home from Curtain Road and Redchurch Street.'
        },
        hostVibe: {
          archetype: 'Original Hoxton hosts who invented the neighbourhood-living-room hotel',
          warmthVerdict: 'Casual, friendly & totally unbothered by trainers or hoodies',
          servicePacing: 'Fast, upbeat & effortlessly sociable.',
          arrivalTip: 'Grab an armchair beside the lobby fireplace on winter afternoons — it is still one of East London’s best people-watching spots.'
        },
        onsiteVenues: [
          {
            id: 'hoxton-shoreditch-courtyard',
            name: 'The Hoxton Courtyard Grill & Fireplace Lobby',
            tag: 'All-Day Hangout & Firepits',
            bestWindow: '08:30–11:00 or 18:00–22:00',
            note: 'The iconic Great Eastern Street open-house lobby with roaring fire and courtyard dining.',
            photo: 'https://static.cupid.travel/hotels/39491472.jpg'
          }
        ],
        faqs: [
          {
            q: 'Is The Hoxton Shoreditch close to Old Street and Shoreditch High Street?',
            a: 'Yes — Shoreditch High Street Overground is 4 minutes east and Old Street Station is 5 minutes west.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'citizenm-shoreditch',
        nuiteeHotelId: 'lp97f6d',
        name: 'citizenM London Shoreditch',
        address: '6 Holywell Lane, Shoreditch, London',
        postcode: 'EC2A 3ET',
        officialUrl: 'https://www.citizenm.com/hotels/europe/london/london-shoreditch-hotel',
        stayFormat: 'Design Hotel',
        walkability: '2 min to Shoreditch High St • 4 min to Redchurch Street',
        bestFor: 'Smart Soundproofed Design Cabins at Value Rates',
        indicativeRate: 175,
        vibeMatchBase: 92,
        image: 'https://static.cupid.travel/hotels/597738350.jpg',
        loveThisIf: 'You want silent triple-glazed sleep, quirky Vitra art-book lounges and unbeatable Shoreditch value 2 minutes from the Overground.',
        avoidThisIf: 'You need expansive bedroom floor space or a large wardrobe.',
        moodTags: ['unwind', 'curiosity', 'play'],
        iconicFit: 64,
        localCharacterFit: 86,
        stayAesthetic: 'minimal_refined',
        nostalgiaStayFit: 35,
        exclusionTraits: ['compact_rooms'],
        whoYoullMeet: 'Creative solo travellers, design-fair visitors and smart weekenders spending their budget on Brick Lane and Redchurch.',
        bestWindow: '08:00–10:30 · Bright Vitra Lounge Espresso Before Mural Walks',
        sensoryScores: { acousticCalm: 85, localCharacter: 84, designEdge: 90 },
        sixtyMetrePairing: 'Step onto Holywell Lane → cross Shoreditch High St in 2 min → wander Redchurch Street ateliers and Spitalfields.',
        sleepAndSound: {
          headline: 'Surprising acoustic calm right beside buzzing Curtain Road',
          bedroomQuiet: 'Prefabricated modular walls, wall-to-wall XL king beds and thick acoustic glazing turn Curtain Road noise silent.',
          socialNoise: 'Quiet upper living-room workspace with 24/7 canteenM bar below.',
          roomTip: 'Request a higher-floor room above Holywell Lane for brighter City skyline morning light.'
        },
        designAndLight: {
          headline: 'Graffiti-painted staircase mural, Vitra lounge & colour-mood bedrooms',
          materials: 'Custom street-art installations, Vitra armchairs, curated design books and tablet-controlled blackout blinds.',
          lightingMood: 'Playful gallery pops of colour downstairs and custom warm-amber sleep lighting upstairs.'
        },
        timeOfDayShift: {
          morning: '08:00–10:00 · Strong espresso upstairs in the quiet Vitra living room before street markets wake.',
          goldenHour: '17:30–19:30 · Pre-dinner cocktail downstairs before stepping straight onto Curtain Road or Redchurch.',
          afterDark: '22:00–Late · Step straight out of East End nightlife into silent total-blackout sleep.'
        },
        hostVibe: {
          archetype: 'Playful ambassadors running check-in kiosks & 24/7 bar pours',
          warmthVerdict: 'Sharp, welcoming & friction-free',
          servicePacing: 'Quick 60-second arrival and all-hours hospitality.',
          arrivalTip: 'Take the stairwell up to the first-floor Vitra living room — the full-height Shoreditch street-art mural inside is worth seeing.'
        },
        onsiteVenues: [
          {
            id: 'citizenm-shoreditch-lounge',
            name: 'First-Floor Vitra Living Room & Street-Art Staircase',
            tag: '24/7 Creative Lounge',
            bestWindow: '08:30–11:30 · Coffee & Co-Working',
            note: 'Quiet elevated Vitra lounge tucked above Shoreditch High Street with curated art books.',
            photo: 'https://static.cupid.travel/hotels/433628776.jpg'
          }
        ],
        faqs: [
          {
            q: 'Is citizenM Shoreditch quiet despite sitting near Curtain Road bars?',
            a: 'Yes — triple-glazed modular cabin windows and total-blackout shades block street sound noticeably well once you close the door.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'one-hundred-shoreditch',
        nuiteeHotelId: 'lp35cf8',
        name: 'One Hundred Shoreditch',
        address: '100 Shoreditch High Street, London',
        postcode: 'E1 6JQ',
        officialUrl: 'https://www.onehundredshoreditch.com/',
        stayFormat: 'Design Hotel',
        walkability: '2 min to Redchurch St • 4 min to Arnold Circus',
        bestFor: 'Minimalist Cool & Seed Library Cocktails',
        indicativeRate: 195,
        vibeMatchBase: 95,
        image: 'https://static.cupid.travel/hotels/350702154.jpg',
        loveThisIf: 'You want effortless East London design, tactile concrete rooms, rooftop skyline drinks and Ryan Chetiyawardana’s moody Seed Library bar downstairs.',
        avoidThisIf: 'You want hushed country-house peace — Shoreditch High Street hums outside day and night.',
        moodTags: ['play', 'connect', 'awe', 'curiosity'],
        iconicFit: 80,
        localCharacterFit: 92,
        interestTags: ['art_culture', 'food_drink'],
        stayAesthetic: 'minimal_refined',
        nostalgiaStayFit: 25,
        exclusionTraits: [],
        whoYoullMeet: 'Independent creatives, cocktail aficionados chasing Seed Library and weekenders exploring Redchurch and Columbia Road.',
        bestWindow: '18:00–23:00 · Rooftop Dusk Into Seed Library',
        sensoryScores: { acousticCalm: 78, localCharacter: 92, designEdge: 95 },
        sixtyMetrePairing: 'Step right across into Redchurch Street indie shops → walk 4 min north to Arnold Circus garden benches.',
        sleepAndSound: {
          headline: 'Calm minimalist concrete rooms above lively basement bar',
          bedroomQuiet: 'Soundproofed neutral bedrooms reset the energy cleanly after bustling Shoreditch High Street.',
          socialNoise: 'Buzzing basement cocktail den and lobby café; quiet lift-keyed sleeping floors above.',
          roomTip: 'Book a higher-floor terrace room facing east towards quieter back streets and sunrise.'
        },
        designAndLight: {
          headline: 'Tactile plaster walls, custom ceramics & East London art',
          materials: 'Raw concrete, pale oak, handmade stoneware, crisp cotton linens and lush lobby greenery.',
          lightingMood: 'Airy minimalist daylight upstairs contrasting with warm candlelit shadows in Seed Library.'
        },
        timeOfDayShift: {
          morning: '08:30–10:30 · Flat white in the airy lobby before strolling to Columbia Road or Arnold Circus.',
          goldenHour: '16:30–18:30 · Rooftop bar views stretching south over the City and East London rooftops.',
          afterDark: '20:00–Late · Vinyl-backed experimental cocktails downstairs at Seed Library.'
        },
        hostVibe: {
          archetype: 'Relaxed East London design-hotel hosts',
          warmthVerdict: 'Cool, approachable & effortlessly plugged-in',
          servicePacing: 'Smooth modern check-in with genuinely knowledgeable local bar tips.',
          arrivalTip: 'Book Seed Library ahead for Friday or Saturday nights to guarantee a basement booth.'
        },
        onsiteVenues: [
          {
            id: 'seed-library-rooftop',
            name: 'Seed Library Bar & Shoreditch Rooftop',
            tag: 'Craft Cocktails',
            bestWindow: '19:30–23:00 · Vinyl & Basement Drinks',
            note: 'Critically acclaimed basement cocktail den paired with a breezy panoramic Shoreditch rooftop terrace.',
            photo: 'https://static.cupid.travel/hotels/350702154.jpg'
          }
        ],
        faqs: [
          {
            q: 'Is One Hundred Shoreditch on the site of the old Ace Hotel?',
            a: 'Yes — it transformed the landmark Shoreditch High Street building into a lighter, independent East London design hotel.'
          },
          {
            q: 'How far is One Hundred Shoreditch from Redchurch Street?',
            a: 'Redchurch Street’s independent shops and dining start less than a 2-minute walk across Shoreditch High Street.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'batty-langleys',
        nuiteeHotelId: 'lp8cbeb',
        name: "Batty Langley's",
        address: '12 Folgate Street, Spitalfields, London',
        postcode: 'E1 6BX',
        officialUrl: 'https://www.battylangleys.com/',
        stayFormat: 'Boutique Hotel',
        walkability: '2 min to Spitalfields Market • 5 min to Redchurch St',
        bestFor: '1720s Silk-Weaver Townhouse & Hideaway',
        indicativeRate: 262,
        vibeMatchBase: 96,
        image: 'https://static.cupid.travel/hotels/86719790.jpg',
        loveThisIf: 'You crave extraordinary 18th-century romance, antique four-poster beds, silk-draped parlours and a candlelit honesty bar tucked off Spitalfields.',
        avoidThisIf: 'You prefer bright modern glass towers or on-site gyms — Batty Langley’s is pure time-capsule intimacy.',
        moodTags: ['nostalgia', 'unwind', 'curiosity'],
        iconicFit: 72,
        localCharacterFit: 98,
        interestTags: ['indie_vintage', 'art_culture'],
        stayAesthetic: 'characterful_layered',
        nostalgiaStayFit: 98,
        exclusionTraits: [],
        whoYoullMeet: 'Boutique romantics, architecture collectors and repeat guests escaping central London glass chains.',
        bestWindow: '17:00–20:00 · Tapestry Room & Honesty Bar',
        sensoryScores: { acousticCalm: 92, localCharacter: 98, designEdge: 88 },
        sixtyMetrePairing: 'Step into Old Spitalfields’ makers lanes → walk 5 min north up Elder Street to Redchurch Street.',
        sleepAndSound: {
          headline: 'Quiet cobbled Folgate Street stillness past dusk',
          bedroomQuiet: 'Tucked on a preserved Huguenot townhouse street steps from Spitalfields with hushed evenings.',
          socialNoise: 'Zero bustling lobby bar; only quiet guests pouring honest drinks in the wood-panelled Parlour.',
          roomTip: 'Request a room overlooking the miniature courtyard garden for total silence and morning light.'
        },
        designAndLight: {
          headline: 'Restored 1720s Georgian panelling & four-poster beds',
          materials: 'Hand-carved fireplaces, silk damasks, antique marble washstands, heavy wool drapes and stone-paved yard.',
          lightingMood: 'Soft brass sconces and flickering hearth light evoking 18th-century London merchant homes.'
        },
        timeOfDayShift: {
          morning: '08:30–10:00 · Quiet pastries delivered to your bedroom before Spitalfields stalls open.',
          goldenHour: '15:30–17:30 · Strolling preserved Georgian Elder Street just around the corner in soft winter sun.',
          afterDark: '19:30–Late · Dinner off Redchurch Street followed by a quiet fireside drink in the Parlour.'
        },
        hostVibe: {
          archetype: 'Discreet, storied townhouse hosts (sister to Hazlitt’s)',
          warmthVerdict: 'Enchanting, intimate & deeply authentic',
          servicePacing: 'Quiet old-world attentiveness where your room feels like a private Georgian pied-à-terre.',
          arrivalTip: 'Ask about the historic Huguenot stories attached to each bedroom — none of the 29 rooms share the same layout.'
        },
        onsiteVenues: [
          {
            id: 'batty-langleys-parlour',
            name: 'The Parlour & Tapestry Room Honesty Bar',
            tag: 'Candlelit Hideaway',
            bestWindow: '17:00–21:00 · Quiet Fireside Pour',
            note: 'Intimate silk-and-oak Georgian drawing room with a crackling hearth and classic self-serve honesty bar.',
            photo: 'https://static.cupid.travel/hotels/86719790.jpg'
          }
        ],
        faqs: [
          {
            q: "Is Folgate Street quiet despite being near Liverpool Street and Shoreditch?",
            a: "Yes — Folgate Street is a narrow historic side street of preserved Georgian townhouses tucked well away from main traffic."
          },
          {
            q: "How far is Batty Langley's from Old Spitalfields Market?",
            a: "It sits just a 2-minute walk west of Old Spitalfields Market and roughly 5 minutes from Brick Lane."
          }
        ],
        vibeWalk: null
      },
      {
        id: 'artotel-london-hoxton',
        nuiteeHotelId: 'lp656d2910',
        name: "art'otel London Hoxton",
        address: '1–3 Rivington Street, Shoreditch, London',
        postcode: 'EC2A 3DT',
        officialUrl: 'https://www.artotel.com/hotels/united-kingdom/london/artotel-london-hoxton',
        stayFormat: 'Design Hotel',
        walkability: '1 min to Rivington St • 4 min to Old Street',
        bestFor: 'Banksy Lobby Art, Pool & Level 25 Views',
        indicativeRate: 190,
        vibeMatchBase: 94,
        image: 'https://static.cupid.travel/hotels/611416823.jpg',
        loveThisIf: 'You want contemporary cylindrical skyline design with original Banksy works on site, a subterranean spa pool and panoramic Level 25 dining.',
        avoidThisIf: 'You crave historic creaking-floorboards intimacy — art’otel Hoxton is sleek, gallery-modern and high-rise.',
        moodTags: ['awe', 'play', 'connect'],
        iconicFit: 84,
        localCharacterFit: 86,
        interestTags: ['art_culture', 'food_drink'],
        stayAesthetic: 'minimal_refined',
        nostalgiaStayFit: 15,
        exclusionTraits: [],
        whoYoullMeet: 'Design-savvy city breakers, contemporary art fans and guests chasing East London’s newest rooftop views.',
        bestWindow: '16:30–19:00 · Level 25 Dusk & Indoor Pool',
        sensoryScores: { acousticCalm: 84, localCharacter: 84, designEdge: 96 },
        sixtyMetrePairing: 'Step straight down Rivington Street galleries → stroll 6 min east towards Brick Lane murals and bagels.',
        sleepAndSound: {
          headline: 'Elevated modern tower calm above Old Street roundabout',
          bedroomQuiet: 'Curved acoustic triple-glazing and elevated bedroom floors insulate Rivington Street cleanly.',
          socialNoise: 'Vibrant dining energy on Level 25 and ground-floor café; peaceful spa floor and guest corridors.',
          roomTip: 'Ask for an upper-floor corner room for sweeping 270-degree views across Shoreditch and the City.'
        },
        designAndLight: {
          headline: 'Cylindrical art-gallery tower by Squire & Partners',
          materials: 'Curved glass panels, signature D*Face murals, brushed brass details, gallery stone and bold primary accents.',
          lightingMood: 'Wrap-around natural daylight across curved windows transforming into glowing City skyline views at night.'
        },
        timeOfDayShift: {
          morning: '08:00–10:00 · Quiet indoor spa swim before café espresso inside The Brush Grand Café.',
          goldenHour: '16:00–18:00 · Golden sunset wrapping around the City skyline from Level 25.',
          afterDark: '19:30–Late · Dinner above the lights followed by silent high-rise sleep.'
        },
        hostVibe: {
          archetype: 'Upbeat contemporary art-hotel crew',
          warmthVerdict: 'Creative, polished & energetic',
          servicePacing: 'Smooth modern full-service hospitality with gallery-curator enthusiasm.',
          arrivalTip: 'Take 10 minutes on the ground floor to inspect the preserved original Banksy street-art pieces.'
        },
        onsiteVenues: [
          {
            id: 'the-brush-level-25',
            name: 'The Brush Grand Café & Level 25 Bar',
            tag: 'Skyline Art',
            bestWindow: '16:30–20:00 · Sunset Skyline Views',
            note: 'European grand café downstairs paired with a dramatic 25th-floor panoramic restaurant and bar above Hoxton.',
            photo: 'https://static.cupid.travel/hotels/611416823.jpg'
          }
        ],
        faqs: [
          {
            q: "Does art'otel London Hoxton have a swimming pool?",
            a: 'Yes — guests enjoy a sleek underground spa featuring an indoor heated swimming pool, sauna and steam room.'
          },
          {
            q: "How close is art'otel London Hoxton to Old Street Tube?",
            a: 'Old Street Station (Northern Line & rail) is just a 4-minute flat walk away.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'virgin-hotels-shoreditch',
        nuiteeHotelId: 'lpa77e5',
        name: 'Virgin Hotels London - Shoreditch',
        address: '45 Curtain Road, Shoreditch, London',
        postcode: 'EC2A 4PJ',
        officialUrl: 'https://virginhotels.com/london-shoreditch/',
        stayFormat: 'Design Hotel',
        walkability: '1 min to Curtain Rd • 4 min to Shoreditch High St',
        bestFor: 'Heated Rooftop Pool & Bold Energy',
        indicativeRate: 199,
        vibeMatchBase: 93,
        image: 'https://static.cupid.travel/hotels/603194046.jpg',
        loveThisIf: 'You want Curtain Road nightlife on your doorstep, a heated rooftop pool club and playful Spanish dining at Dani García’s BiBo.',
        avoidThisIf: 'You are seeking a quiet library retreat on weekend nights — Virgin Hotels Shoreditch brings unapologetic social buzz.',
        moodTags: ['play', 'connect', 'awe'],
        iconicFit: 80,
        localCharacterFit: 85,
        interestTags: ['food_drink', 'art_culture'],
        stayAesthetic: 'characterful_layered',
        nostalgiaStayFit: 15,
        exclusionTraits: [],
        whoYoullMeet: 'Weekend groups, rooftop DJ crowds and travellers wanting full-throttle Shoreditch energy.',
        bestWindow: '15:00–20:00 · Rooftop Pool & BiBo Dinner',
        sensoryScores: { acousticCalm: 72, localCharacter: 84, designEdge: 93 },
        sixtyMetrePairing: 'Step east across Shoreditch High Street into Redchurch makers → grab late bagels on Brick Lane.',
        sleepAndSound: {
          headline: 'Sociable rooftop energy, dark acoustic chambers below',
          bedroomQuiet: 'Two-zone sleeping Chambers separate dressing lobbies from soundproofed bed areas cleanly.',
          socialNoise: 'Expect lively rooftop pool music and Curtain Road bar crowds on weekends.',
          roomTip: 'Pick a middle-floor interior-facing Chamber if you want nightlife downstairs without peak rooftop bass.'
        },
        designAndLight: {
          headline: 'Playful red accents, two-room chambers & rooftop deck',
          materials: 'Signature crimson velvet, warm parquet floors, curved mirrors, outdoor timber pool decking and graphic art.',
          lightingMood: 'Sunlit rooftop lounging by day fading into vibrant warm neon and brass lighting after dark.'
        },
        timeOfDayShift: {
          morning: '08:30–10:30 · Slow courtyard coffee before Curtain Road’s independent boutiques unlock.',
          goldenHour: '15:30–18:30 · City views from the heated rooftop pool and poolside bar.',
          afterDark: '20:00–Late · Bold Andalusian plates at BiBo before jumping into Curtain Road nightlife.'
        },
        hostVibe: {
          archetype: 'Upbeat lifestyle-hotel & pool-club hosts',
          warmthVerdict: 'High-energy, cheeky & welcoming',
          servicePacing: 'Lively social hospitality suited to weekend breaks and celebrations.',
          arrivalTip: 'Confirm Blue Marlin rooftop pool access hours on arrival — peak summer weekends fill up quickly.'
        },
        onsiteVenues: [
          {
            id: 'blue-marlin-bibo-shoreditch',
            name: 'Blue Marlin Rooftop Pool & BiBo Shoreditch',
            tag: 'Rooftop Pool',
            bestWindow: '15:30–20:00 · Poolside Dusk & Tapas',
            note: 'Heated rooftop pool club and courtyard tapas restaurant bringing playful Spanish-meets-East-London energy.',
            photo: 'https://static.cupid.travel/hotels/603194046.jpg'
          }
        ],
        faqs: [
          {
            q: 'Does Virgin Hotels London - Shoreditch have a rooftop pool?',
            a: 'Yes — the heated rooftop pool is part of the Blue Marlin Ibiza London club deck overlooking Shoreditch.'
          },
          {
            q: 'What makes a Virgin Hotels bedroom "Chamber" different?',
            a: 'Each Chamber divides the room into a dressing lounge and separate quiet sleeping compartment via sliding privacy doors.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'the-culpeper-bedrooms',
        nuiteeHotelId: 'lp655623cc',
        name: 'The Culpeper Bedrooms',
        address: '40 Commercial Street, Spitalfields / Shoreditch, London',
        postcode: 'E1 6LP',
        officialUrl: 'https://www.theculpeper.com/',
        stayFormat: 'Pub with Rooms',
        walkability: '2 min to Spitalfields Market • 5 min to Brick Lane',
        bestFor: '5 Boutique Pub Rooms Beneath a Rooftop Greenhouse & Kitchen',
        indicativeRate: 185,
        vibeMatchBase: 94,
        image: 'https://static.cupid.travel/hotels/72223638.jpg',
        loveThisIf: 'You want one of East London’s most loved independent pubs — just five tactile bedrooms tucked between a candlelit first-floor dining room and a rooftop vegetable greenhouse.',
        avoidThisIf: 'You need a 24-hour corporate reception desk or lift — this is an intimate, walk-up historic East End pub with five rooms.',
        moodTags: ['connect', 'curiosity', 'nostalgia'],
        iconicFit: 80,
        localCharacterFit: 98,
        interestTags: ['food_drink', 'indie_shops', 'nightlife'],
        stayAesthetic: 'characterful_layered',
        nostalgiaStayFit: 90,
        exclusionTraits: [],
        whoYoullMeet: 'East London chefs, natural-wine drinkers, Spitalfields creatives and indie weekenders.',
        bestWindow: '17:30–21:30 · Rooftop Greenhouse Drinks & First-Floor Supper',
        sensoryScores: { acousticCalm: 74, localCharacter: 98, designEdge: 91 },
        sixtyMetrePairing: 'Step 2 minutes north into Old Spitalfields Market, or 5 minutes east into Brick Lane and Redchurch Street studios.',
        sleepAndSound: {
          headline: 'Buzzing four-floor East End pub with intimate second-floor rooms',
          bedroomQuiet: 'Double-glazed heritage windows soften Commercial Street traffic.',
          socialNoise: 'Cheerful pub and dining-room warmth below until ~23:00 on weekends.',
          roomTip: 'All five rooms are individually styled — book early as they sell out weeks ahead.'
        },
        designAndLight: {
          headline: 'Exposed brick, reclaimed timber & rooftop glasshouse garden',
          materials: 'Raw Victorian brick, cast-iron radiators, Welsh wool blankets and greenery grown on the roof.',
          lightingMood: 'Candlelit tavern warmth and natural skylight brightness in the rooftop greenhouse.'
        },
        timeOfDayShift: {
          morning: '08:30–10:30 · Slow East End coffee before Spitalfields stalls open.',
          goldenHour: '17:00–19:00 · Spritzes on the rooftop garden overlooking the City skyline.',
          afterDark: '19:30–22:30 · Wood-fired seasonal plates in the first-floor dining room.'
        },
        hostVibe: {
          archetype: 'Independent East London hospitality crew',
          warmthVerdict: 'Authentic, unpretentious & deeply local',
          servicePacing: 'Relaxed neighbourhood pub energy with serious food and wine craft.',
          arrivalTip: 'Aldgate East and Liverpool Street Elizabeth Line are both an easy 5–7 minute walk.'
        },
        onsiteVenues: [
          {
            id: 'culpeper-rooftop-e1',
            name: 'The Culpeper Rooftop Greenhouse & Pub',
            tag: 'Rooftop & Gastropub',
            bestWindow: '17:00–21:00 · Sunset Drinks & Supper',
            note: 'Working rooftop kitchen garden and wood-fired dining room above a classic 1880s corner pub.',
            photo: 'https://static.cupid.travel/hotels/65036152.jpg'
          }
        ],
        faqs: [
          {
            q: 'How many bedrooms does The Culpeper have?',
            a: 'Just five individually designed boutique bedrooms on the second floor above the pub and restaurant.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'hart-shoreditch',
        nuiteeHotelId: 'lp26aa62',
        name: 'Hart Shoreditch Hotel',
        address: '61–67 Great Eastern Street, Shoreditch, London',
        postcode: 'EC2A 3HU',
        officialUrl: 'https://www.hartshoreditch.com/',
        stayFormat: 'Design Hotel',
        walkability: '3 min to Redchurch St • 4 min to Shoreditch High St',
        bestFor: 'Craft-Led Industrial Design & Copper Staircase Right in Shoreditch',
        indicativeRate: 215,
        vibeMatchBase: 91,
        image: 'https://static.cupid.travel/hotels/483772064.jpg',
        loveThisIf: 'You want tactile East London craftsmanship (hammered copper, saddlery leather, terrazzo) with reliable Curio-level comfort steps from Great Eastern Street and Redchurch Street.',
        avoidThisIf: 'You want a rooftop pool club — Hart focuses on sharp interiors, ground-floor dining and quiet design rooms.',
        moodTags: ['curiosity', 'connect', 'unwind'],
        iconicFit: 80,
        localCharacterFit: 88,
        interestTags: ['art_culture', 'food_drink', 'indie_shops'],
        stayAesthetic: 'minimal_refined',
        nostalgiaStayFit: 74,
        exclusionTraits: [],
        whoYoullMeet: 'Tech founders, creative-agency travellers and design-led weekenders.',
        bestWindow: '17:30–20:30 · Great Eastern St Aperitivo & Shoreditch Walk',
        sensoryScores: { acousticCalm: 82, localCharacter: 88, designEdge: 93 },
        sixtyMetrePairing: 'Walk 3 minutes east to Redchurch Street independent studios and 4 minutes north to Arnold Circus.',
        sleepAndSound: {
          headline: 'Quiet triple-glazed rooms right off Great Eastern Street',
          bedroomQuiet: 'Strong modern soundproofing keeps Shoreditch nightlife outside.',
          socialNoise: 'Measured lobby and bar buzz without late-night club overflow.',
          roomTip: 'Ask for a higher-floor King room for crisp skyline light.'
        },
        designAndLight: {
          headline: 'Sculptural copper staircase & Shoreditch maker craft',
          materials: 'Hammered copper, dark terrazzo, leather pulls and industrial Crittall framing.',
          lightingMood: 'Warm architectural spotlighting downstairs and calm, soft-lit bedrooms above.'
        },
        timeOfDayShift: {
          morning: '08:30–10:00 · Specialty coffee before strolling Redchurch Street.',
          goldenHour: '17:30–19:30 · Cocktails downstairs before exploring Shoreditch dining rooms.',
          afterDark: '20:00–23:00 · Easy walk back from Curtain Road and Shoreditch bars.'
        },
        hostVibe: {
          archetype: 'Polished East London design hosts',
          warmthVerdict: 'Smart, welcoming & effortlessly modern',
          servicePacing: 'Crisp boutique-hotel reliability with local neighbourhood tips.',
          arrivalTip: 'Shoreditch High Street Overground and Old Street are both 4–6 minutes on foot.'
        },
        onsiteVenues: [
          {
            id: 'hart-bar-ec2',
            name: 'Hart Shoreditch Bar & Dining',
            tag: 'Design Bar',
            bestWindow: '17:30–21:00 · Cocktails & Small Plates',
            note: 'Craft-inspired ground-floor lounge anchored by Hart’s sculptural hammered-copper staircase.',
            photo: 'https://static.cupid.travel/hotels/491883074.jpg'
          }
        ],
        faqs: [
          {
            q: 'Is Hart Shoreditch walkable to Redchurch Street and Brick Lane?',
            a: 'Yes — Redchurch Street is a 3-minute walk east and Brick Lane is 6 minutes on foot.'
          }
        ],
        vibeWalk: null
      },
      {
        id: 'sun-street-hotel',
        nuiteeHotelId: 'lp65583fb0',
        name: 'Sun Street Hotel Shoreditch',
        address: '5–15 Sun Street, Shoreditch / Finsbury Square, London',
        postcode: 'EC2A 2EP',
        officialUrl: 'https://www.sunstreethotel.com/',
        stayFormat: 'Boutique Hotel',
        walkability: '4 min to Liverpool St • 5 min to Shoreditch & Spitalfields',
        bestFor: 'Five-Star Georgian Terrace Sanctuary with Library & Orangery',
        indicativeRate: 275,
        vibeMatchBase: 93,
        image: 'https://static.cupid.travel/hotels/402665614.jpg',
        loveThisIf: 'You want five-star Georgian townhouse calm (6 linked 1800s houses, a quiet wood-panelled library and sunny orangery) right on the border of Shoreditch and the City.',
        avoidThisIf: 'You want loud late-night pool-club energy — Sun Street is a refined, hushed sanctuary.',
        moodTags: ['unwind', 'nostalgia', 'curiosity'],
        iconicFit: 82,
        localCharacterFit: 92,
        interestTags: ['art_culture', 'food_drink', 'indie_shops'],
        stayAesthetic: 'characterful_layered',
        nostalgiaStayFit: 90,
        exclusionTraits: [],
        whoYoullMeet: 'Discerning luxury travellers, design lovers and executives escaping glass-tower City hotels.',
        bestWindow: '16:00–19:00 · Orangery Afternoon Light & Library Drinks',
        sensoryScores: { acousticCalm: 92, localCharacter: 92, designEdge: 93 },
        sixtyMetrePairing: 'Walk 5 minutes east into Old Spitalfields Market and Redchurch Street, then retreat to Sun Street’s quiet Georgian courtyard.',
        sleepAndSound: {
          headline: 'Remarkably peaceful Georgian terrace tucked off Finsbury Square',
          bedroomQuiet: 'Exceptionally quiet bedrooms with deep carpets and restored Georgian shutters.',
          socialNoise: 'Hushed club-library calm throughout the evening.',
          roomTip: 'Choose a Georgian Terrace room in the historic front townhouses for period character.'
        },
        designAndLight: {
          headline: 'Six restored Georgian townhouses with modern British flair',
          materials: 'Rich jewel-tone velvets, marble fireplaces, bespoke joinery and a sunlit glass orangery.',
          lightingMood: 'Bright conservatory daylight in the Orangery and warm firelit library glow at night.'
        },
        timeOfDayShift: {
          morning: '08:00–10:00 · Quiet breakfast in the sunlit glass Orangery.',
          goldenHour: '17:00–19:00 · Cocktails in the wood-panelled Library or courtyard garden.',
          afterDark: '19:30–22:00 · Seasonal modern British dining before a genuinely silent night’s sleep.'
        },
        hostVibe: {
          archetype: 'Boutique five-star Bespoke Hoteliers',
          warmthVerdict: 'Gracious, calm & quietly luxurious',
          servicePacing: 'Warm, personalised five-star care without stiffness.',
          arrivalTip: 'Liverpool Street Elizabeth Line is 4 minutes away — 35 minutes direct from Heathrow.'
        },
        onsiteVenues: [
          {
            id: 'sun-street-orangery',
            name: 'The Orangery & Wood-Panelled Library',
            tag: 'Conservatory Dining & Bar',
            bestWindow: '17:00–21:00 · Drinks & Modern British Dining',
            note: 'Glass-roofed conservatory and intimate Georgian library tucked behind Finsbury Square.',
            photo: 'https://static.cupid.travel/hotels/399534845.jpg'
          }
        ],
        faqs: [
          {
            q: 'Where is Sun Street Hotel located?',
            a: 'On quiet Sun Street right between Shoreditch and Finsbury Square, 4 minutes on foot from Liverpool Street Elizabeth Line.'
          }
        ],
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
        moodTags: ['curiosity', 'expressive', 'play'],
        iconicFit: 80,
        localCharacterFit: 95,
        interestTags: ['art_culture', 'indie_shops'],
        sensoryScores: { acousticCalm: 60, localCharacter: 96, designEdge: 95 },
        bestWindow: '10:30–12:30 · Crisp Daylight Mural Photography Before Alleys Fill',
        whoYoullMeet: 'Street-art photographers, studio designers and curious explorers tracing hidden East End alleys.',
        hostVibe: {
          archetype: 'Working East London muralist & design-district insider',
          warmthVerdict: 'Vibrant, eagle-eyed & plugged into walls painted yesterday',
          localTip: 'Look tiny as well as big — beside 3-storey murals sit miniature bronze sculptures and hand-painted tiles hidden at eye level.'
        },
        timeOfDayShift: {
          morning: 'Sharp daylight on Hanbury and Rivington Street murals before delivery vans block sightlines.',
          midday: 'Independent Redchurch design ateliers opening and warm Arnold Circus serenity.'
        },
        insiderTip: 'Bring a charged camera — murals along Hanbury and Fashion Street repaint constantly every few weeks.',
        skipThisIf: 'You want formal palace heritage rather than gritty contemporary street culture.',
        image: '/media/london/shoreditch/b1-left.jpg',
        whyShort: 'Connects hidden alley murals with Arnold Circus’s Arts & Crafts history and Redchurch Street’s independent makers.'
      }
    ],
    gems: [
      {
        id: 'arnold-circus-e2',
        name: 'Arnold Circus Bandstand',
        address: 'Arnold Circus, Boundary Estate, London',
        postcode: 'E2 7JN',
        schemaType: 'Park',
        walkTime: '3 min north of Redchurch St',
        badge: 'Quiet East End Pocket',
        moodTags: ['unwind', 'curiosity', 'nostalgia'],
        iconicFit: 52,
        localCharacterFit: 96,
        interestTags: ['parks_water'],
        nostalgiaDiscoveryFit: 88,
        desc: 'A tranquil raised Victorian garden circled by red-brick Arts & Crafts flats and independent neighbourhood cafes.',
        whoYoullMeet: 'East London studio founders with dogs, coffee drinkers perched on brick steps and locals decompressing 3 minutes off Shoreditch High St.',
        bestWindow: '08:30–11:00 · Hushed Raised Garden & Bakery Coffee',
        insiderTip: 'Grab a cardamom bun or flat white off Calvert Avenue first, then carry it straight up the central stone steps to the octagonal bandstand.',
        skipThisIf: 'You want loud bar music — this historic raised circle is Shoreditch’s quiet sanctuary.',
        sensoryScores: { acousticCalm: 89, localCharacter: 96, designEdge: 90 },
        soundAndAtmosphere: {
          headline: 'Raised tree-lined bandstand silence 3 minutes from busy streets',
          conversationEase: 'Noticeably hushed Arts & Crafts circle — 89/100 acoustic calm.',
          acousticNote: 'Brick estate terraces act as a natural acoustic buffer from Shoreditch High St.'
        },
        designAndSetting: {
          headline: '1900 octagonal timber bandstand & London’s pioneering red-brick Arts & Crafts estate',
          character: 'Radiating spoked streets of terracotta gables, independent flower stalls and neighbourhood cafés.',
          lightingMood: 'Warm red-brick sunlight hitting mature plane trees around the raised central mound.'
        },
        timeOfDayShift: {
          morning: '08:30–11:00 · Calm flat whites, sketchbook locals and silent garden steps.',
          midday: '12:00–15:30 · Peaceful sunny lunch benches under the bandstand eaves.',
          evening: '17:00–20:00 · Serene glowing estate walk before dinner on Redchurch Street.'
        },
        hostVibe: {
          welcomeStyle: 'Free public heritage roundabout & surrounding Calvert Avenue independents',
          warmthVerdict: 'Community-guarded, restful & distinctly local E2',
          localTip: 'Walk down radiating Calvert Avenue afterwards for independent furniture, textiles and zero chain clutter.'
        },
        faqs: [
          {
            q: 'What is the story behind Arnold Circus in Shoreditch?',
            a: 'Opened in 1900 as the centrepiece of London’s first council housing estate (the Boundary Estate), built atop a raised mound made from demolished slum rubble.'
          }
        ],
        image: '/media/london/shoreditch/b4-left.jpg'
      },
      {
        id: 'columbia-road-e2',
        name: 'Columbia Road Independent Shops',
        address: 'Columbia Rd, Bethnal Green, London',
        postcode: 'E2 7RG',
        schemaType: 'LocalBusiness',
        walkTime: '7 min walk from Shoreditch High St',
        badge: 'Zero-Chain Street',
        moodTags: ['connect', 'play', 'nostalgia', 'expressive'],
        iconicFit: 90,
        localCharacterFit: 94,
        interestTags: ['indie_shops', 'parks_water'],
        nostalgiaDiscoveryFit: 90,
        desc: 'Famous for Sunday flowers, and lined with independent ceramics, print galleries and bakeries tucked away from main roads.',
        whoYoullMeet: 'Early Sunday flower buyers carrying armfuls of eucalyptus, ceramicists in Victorian shopfronts and December Wednesday carol crowds.',
        bestWindow: 'Sun 08:30–10:00 or Dec Weds 17:30–20:30 · Beat the Midday Crush',
        insiderTip: 'Arrive by 08:45 on Sundays before the narrow lane locks shoulder-to-shoulder, OR visit Wednesday nights in December for fairy-lit shops and carols.',
        skipThisIf: 'You walk in at 12:30 Sunday expecting quick breathing room — late-morning crowd density is intense.',
        sensoryScores: { acousticCalm: 50, localCharacter: 97, designEdge: 91 },
        soundAndAtmosphere: {
          headline: 'Cockney market calls on Sunday mornings; gentle gallery bell chimes on weekdays',
          conversationEase: 'Energetic festive street banter on Sunday mornings & Dec Wednesdays; relaxed side-alley charm off-peak.',
          acousticNote: 'Duck behind the main strip into Ezra Street courtyard to catch your breath anytime.'
        },
        designAndSetting: {
          headline: '60 untouched pastel Victorian shopfronts overflowing with seasonal foliage',
          character: 'Zero high-street chains — independent pottery, printmakers, Italian delis and corner pubs.',
          lightingMood: 'Morning mist over eucalyptus buckets shifting to fairy-lit Victorian glass windows in winter.'
        },
        timeOfDayShift: {
          morning: '08:30–10:15 (Sun) · Quietest flower selection and warm almond croissants at Pavilion Bakery.',
          midday: '11:00–14:30 (Sun) · Iconic crowded flower-market theatre.',
          evening: '17:00–21:00 (Dec Wednesdays) · Late-night carols, mulled wine and open independent galleries.'
        },
        hostVibe: {
          welcomeStyle: 'Multi-generation East End flower traders & independent studio shopkeepers',
          warmthVerdict: 'Witty, colourful & unforgettably East London',
          localTip: 'Duck down narrow side alleyway Ezra Street just off Columbia Road for small-batch coffee and tucked-away vintage shops.'
        },
        faqs: [
          {
            q: 'What time should I arrive at Columbia Road Flower Market?',
            a: 'Arrive between 08:30 and 09:45 on Sunday for full flower stalls with room to walk comfortably (market runs roughly 08:00–14:00 Sundays only, plus Dec Wednesday evenings).'
          }
        ],
        image: '/media/london/shoreditch/b2-left.jpg'
      },
      {
        id: 'redchurch-street-studios',
        name: 'Redchurch Street Independent Design Strip',
        address: 'Redchurch St, Shoreditch, London',
        postcode: 'E2 7DP',
        schemaType: 'LocalBusiness',
        walkTime: '3 min from Shoreditch High St',
        badge: 'Design & Coffee',
        moodTags: ['expressive', 'curiosity', 'connect'],
        iconicFit: 72,
        localCharacterFit: 95,
        interestTags: ['indie_shops', 'food_drink', 'art_culture'],
        desc: 'East London’s sharpest design-led pedestrian-friendly strip packed with perfumers, indie menswear, ceramics studios, Brat and wood-fired dining.',
        whoYoullMeet: 'Design directors browsing fragrance labs, couples picking out ceramics and diners queuing cheerfully for wood-fired Basque cooking.',
        bestWindow: '10:30–16:00 (Independent Shopping) or 19:00–22:30 (Wood-Fired Dining)',
        insiderTip: 'Walk from Shoreditch High Street east all the way to Bethnal Green Road — pause at Jolene bakery or a wood-fired Michelin-starred lunch upstairs at Brat.',
        skipThisIf: 'You prefer big mainstream department stores over small-batch ateliers.',
        sensoryScores: { acousticCalm: 72, localCharacter: 95, designEdge: 98 },
        soundAndAtmosphere: {
          headline: 'Curated boutique playlists, espresso steam & low evening dining hum',
          conversationEase: 'Effortlessly stylish village cadence — calmest street of central Shoreditch.',
          acousticNote: 'Far quieter than busy Brick Lane or Old Street two blocks away.'
        },
        designAndSetting: {
          headline: 'Minimalist concrete storefronts, restored brick factories & curated atelier windows',
          character: 'London’s independent creative design HQ alongside Aesop, Le Labo, Labour & Wait and Jolene.',
          lightingMood: 'Clean architectural studio daylight turning warm under restaurant pendants at dusk.'
        },
        timeOfDayShift: {
          morning: '08:30–11:00 · Pour-over coffees and freshly baked sourdough pastries.',
          midday: '11:30–17:00 · Peak browsing across ceramics, apothecaries and independent fashion studios.',
          evening: '18:30–23:00 · Wood-fired turbot at Brat, Cecconi’s pasta and intimate cocktail bars.'
        },
        hostVibe: {
          welcomeStyle: 'Boutique studio founders, perfumers & wood-fire chefs',
          warmthVerdict: 'Cool, design-savvy & surprisingly welcoming once you step inside',
          localTip: 'Duck two minutes north up Club Row or Whitby Street to find quiet side-alley galleries and Redchurch Townhouse.'
        },
        faqs: [
          {
            q: 'Are shops on Redchurch Street open on Sundays and Mondays?',
            a: 'Most boutiques and bakeries open daily, though smaller independent studios occasionally open shorter hours Mondays (11:00–18:00 Tues–Sun is peak).'
          }
        ],
        image: '/media/london/shoreditch/b1-right.jpg?v=2'
      },
      {
        id: 'hanbury-street-murals',
        name: 'Hanbury & Fashion Street Rotating Murals',
        address: 'Hanbury St & Fashion St, E1, London',
        postcode: 'E1 6QR',
        schemaType: 'TouristAttraction',
        walkTime: '2 min off Brick Lane',
        badge: 'Open-Air Street Art',
        moodTags: ['curiosity', 'awe', 'expressive'],
        iconicFit: 86,
        localCharacterFit: 93,
        interestTags: ['art_culture'],
        desc: 'An ever-changing open-air urban gallery linking Brick Lane’s brick warehouse walls with international spray-paint artists and tiny paste-up corners.',
        whoYoullMeet: 'Street photographers framing massive gable-end murals, independent art tours and artists repainting weathered brick walls.',
        bestWindow: '09:30–12:00 · Clean Morning Light & Clear Sightlines Without Parked Vans',
        insiderTip: 'Check Princelet Street and Wilkes Street parallel to Hanbury — 18th-century Huguenot silk weavers’ doorways sit beside ultra-modern paste-ups.',
        skipThisIf: 'You expect permanent plaque museum captions — pieces evolve organically month by month.',
        sensoryScores: { acousticCalm: 62, localCharacter: 95, designEdge: 94 },
        soundAndAtmosphere: {
          headline: 'Quiet cobblestone photography mornings shifting to lively Brick Lane spice buzz',
          conversationEase: 'Open street acoustics; surprisingly serene down side Huguenot lanes like Wilkes Street.',
          acousticNote: 'Best photographed before midday market vans and weekend footfall fill Brick Lane.'
        },
        designAndSetting: {
          headline: 'Three-storey Victorian brick gables covered in bold large-format street art',
          character: 'Raw East End brick warehouse facades meeting surviving Georgian Huguenot townhouses.',
          lightingMood: 'Crisp morning directional light picking out brick texture and vibrant mural pigment.'
        },
        timeOfDayShift: {
          morning: '09:00–11:30 · Unobstructed mural viewing and peaceful coffee walks.',
          midday: '12:30–16:30 · Gallery browsers, vintage shoppers and vibrant weekend bazaar.',
          evening: '18:00 onwards · Street alleys dim as Brick Lane curry houses and bars light up.'
        },
        hostVibe: {
          welcomeStyle: 'Free open public street gallery shaped by global artists',
          warmthVerdict: 'Raw, unfiltered East London creativity',
          localTip: 'Keep your eyes peeled around traffic signposts and upper window ledges for miniature ceramic and bronze street pieces.'
        },
        faqs: [
          {
            q: 'Where are the best street-art alleys in Shoreditch?',
            a: 'Walk Hanbury Street, Fashion Street, Princelet Street (off Brick Lane) plus Rivington Street and Redchurch side alleys near Shoreditch High Street.'
          }
        ],
        image: '/media/london/shoreditch/b1-left.jpg'
      },
      {
        id: 'brick-lane-beigels-vintage',
        name: 'Brick Lane 24hr Beigels & Vintage Alleys',
        address: '159 Brick Lane, London',
        postcode: 'E1 6SB',
        schemaType: 'LocalBusiness',
        walkTime: '4 min from Shoreditch High St',
        badge: '24/7 East End Icon',
        moodTags: ['play', 'connect', 'nostalgia'],
        iconicFit: 88,
        localCharacterFit: 97,
        nonTouristy: true,
        interestTags: ['food_drink', 'indie_shops'],
        nostalgiaDiscoveryFit: 92,
        desc: 'Non-stop East End culture: 24-hour boiled-and-baked salt-beef beigels at Beigel Bake (since 1974), vast basement vintage rails and late spice houses.',
        whoYoullMeet: 'Everyone in East London — morning bakers, vintage fashion students at Blitz/Atika, late-shift bartenders and midnight queue regulars.',
        bestWindow: '08:30–10:30 (Zero Queue Hot Beigel) or 22:30–01:00 (Midnight Classic)',
        insiderTip: 'Order a hot salt-beef beigel with sharp English mustard and gherkin plus a classic cream-cheese & smoked salmon — under £7 total.',
        skipThisIf: 'You hate standing in brisk 5-minute pavement queues on Saturday afternoons.',
        sensoryScores: { acousticCalm: 40, localCharacter: 98, designEdge: 82 },
        soundAndAtmosphere: {
          headline: '24-hour baking clatter, street chatter & late-night East End hum',
          conversationEase: 'Bustling street-food counter energy — famously egalitarian all hours of the day and night.',
          acousticNote: 'Quietest around 8am weekday mornings; vibrant midnight social vibe every night.'
        },
        designAndSetting: {
          headline: 'Retro 1974 white-tiled bakery counter glowing day and night above brick cobbles',
          character: 'True working-class Jewish/Bangladeshi East End culinary crossroads.',
          lightingMood: 'Bright fluorescent 24/7 bakery beacon glowing like an Edward Hopper painting at 1am.'
        },
        timeOfDayShift: {
          morning: '08:00–10:30 · Piping-hot bagels straight off wooden racks with zero wait.',
          midday: '12:00–17:00 · Massive basement vintage clothing markets inside Truman Brewery.',
          evening: '19:00–03:00 · Iconic post-gig / late-night salt-beef ritual.'
        },
        hostVibe: {
          welcomeStyle: 'No-nonsense 24-hour counter bakers slicing salt beef at lightning speed',
          warmthVerdict: 'Direct, brisk & 100% genuine East London heritage',
          localTip: 'Have your exact order and payment ready as you hit the counter — service runs at impressive London speed.'
        },
        faqs: [
          {
            q: 'Is Beigel Bake on Brick Lane really open 24 hours?',
            a: 'Yes — Beigel Bake at 159 Brick Lane serves fresh hot beigels 24 hours a day, 7 days a week.'
          }
        ],
        image: '/media/london/shoreditch/b3-right.jpg'
      },
      {
        id: 'old-spitalfields-makers',
        name: 'Old Spitalfields Makers & Huguenot Lanes',
        address: '16 Horner Square & Fournier St, London',
        postcode: 'E1 6EW',
        schemaType: 'LocalBusiness',
        walkTime: '5 min south of Shoreditch High St',
        badge: 'Heritage & Makers',
        moodTags: ['curiosity', 'nostalgia', 'connect'],
        iconicFit: 82,
        localCharacterFit: 92,
        nonTouristy: true,
        interestTags: ['indie_shops', 'food_drink'],
        nostalgiaDiscoveryFit: 89,
        desc: 'Covered Victorian market hall of independent London makers surrounded by perfectly preserved 1720s Georgian Huguenot silk-weaver townhouses on Fournier Street.',
        whoYoullMeet: 'Independent leatherworkers and jewellery makers under the iron roof, architectural walkers on Fournier St and City-edge diners.',
        bestWindow: '10:30–14:30 · Covered Market Makers + Sunny Georgian Backstreets',
        insiderTip: 'Step right outside the market’s eastern edge onto Fournier Street & Wilkes Street — arguably the finest intact row of 1720s Georgian houses in London.',
        skipThisIf: 'You expect an ultra-sleepy market at Saturday lunch when independent craft stalls pack the hall.',
        sensoryScores: { acousticCalm: 60, localCharacter: 93, designEdge: 91 },
        soundAndAtmosphere: {
          headline: 'Rain-sheltered market hall hum steps from whisper-quiet Georgian Fournier St',
          conversationEase: 'Sociable covered-market browsing inside; hushed time-capsule stillness one street over.',
          acousticNote: 'High Victorian glass canopy shelters cleanly from London drizzle.'
        },
        designAndSetting: {
          headline: '1887 Victorian cast-iron market canopy framing 1720s Huguenot silk-weaver garrets',
          character: 'Architectural dialogue between working makers market and untouched 18th-century brickwork.',
          lightingMood: 'Airy diffused glass-roof light inside the hall shifting to soft golden glow on Fournier Street.'
        },
        timeOfDayShift: {
          morning: '10:00–12:00 · Calm stall setup and peaceful walks along Fournier Street beside Christ Church.',
          midday: '12:30–15:30 · Lively street food kitchens and independent antique/vinyl stalls (Thursdays antiques).',
          evening: '17:30–21:30 · Market eateries and glowing historic wine bars on Brushfield and Artillery Lane.'
        },
        hostVibe: {
          welcomeStyle: 'Independent market stall artisans & East End heritage bookshops',
          warmthVerdict: 'Welcoming, creative & weather-proof',
          localTip: 'Visit on a Thursday for the dedicated Antiques & Vintage Market under the Victorian roof.'
        },
        faqs: [
          {
            q: 'Which day is best for antiques at Old Spitalfields Market?',
            a: 'Thursdays are dedicated to antiques and vintage stalls; Fridays feature vinyl and art, while independent craft makers trade daily.'
          }
        ],
        image: '/assets/vibe-match/shoreditch-huguenot-lanes.jpg'
      }
    ],
    whoYoullMeetTribes: [
      {
        window: '08:30 – 11:00 · Studio & Flower Morning',
        title: 'Ceramics Founders, Pour-Over Regulars & Bandstand Readers',
        acousticFeel: 'Surprisingly Calm · 78/100',
        crowd: 'Independent shopkeepers unlocking Redchurch Street studios, creative locals sipping flat whites on Arnold Circus steps and Sunday-dawn flower buyers on Columbia Road.',
        localMove: 'Grab an 09:00 coffee off Redchurch Street and sit quietly up on Arnold Circus bandstand.'
      },
      {
        window: '12:30 – 16:30 · Gallery, Vintage & Alley Buzz',
        title: 'Street-Art Hunters, Vintage Diggers & Makers Browsers',
        acousticFeel: 'Creative Buzz · 56/100',
        crowd: 'Photographers weaving through Hanbury Street murals, vintage browsers diving into Brick Lane basements and makers shoppers inside Old Spitalfields.',
        localMove: 'Step one block east off Brick Lane onto intact 1720s Fournier Street for instant Georgian quiet.'
      },
      {
        window: '17:30 – 00:30 · Heated Rooftops & Midnight Beigels',
        title: 'Rooftop Cocktail Crowds, Listening-Bar Vinyl Heads & Night Owls',
        acousticFeel: 'Electric E1/E2 · 44/100',
        crowd: 'Sunset drinkers inside Boundary’s heated glass rooftop orangery, wood-fired diners at Brat and midnight queues grabbing hot salt-beef beigels at 159 Brick Lane.',
        localMove: 'Catch skyline dusk at Boundary Rooftop, then retreat 3 minutes north to quiet Redchurch Townhouse or Arnold Circus.'
      }
    ],
    localVibeQuiz: [
      {
        id: 'sd-q1',
        question: 'Which tranquil raised Victorian circle sits just 3 minutes north of Redchurch Street’s busy design strip?',
        options: [
          'Hoxton Square',
          'Arnold Circus Bandstand',
          'Liverpool Street Plaza'
        ],
        correctIndex: 1,
        insiderReveal: 'Arnold Circus (E2 7JN) — London’s pioneering 1900 Arts & Crafts estate centred around a raised tree-lined bandstand with quiet café terraces.'
      },
      {
        id: 'sd-q2',
        question: 'When is the quietest window to walk Columbia Road Flower Market before the Sunday midday crowd lock?',
        options: [
          'Sunday 08:30 – 09:45',
          'Sunday 12:30 – 14:00',
          'Monday 16:00 – 18:00'
        ],
        correctIndex: 0,
        insiderReveal: 'Arrive between 08:30 and 09:45 on Sunday morning (or Wednesday nights in December for Columbia Road Christmas Wednesdays with carols!).'
      },
      {
        id: 'sd-q3',
        question: 'Which Brick Lane institution has served hot salt-beef beigels 24 hours a day since 1974?',
        options: [
          'Beigel Bake (159 Brick Lane)',
          'Old Spitalfields Coffee House',
          'Truman Chimney Bakery'
        ],
        correctIndex: 0,
        insiderReveal: 'Beigel Bake at 159 Brick Lane — open 24/7 since 1974 and best timed before 10:30am or late at night.'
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
