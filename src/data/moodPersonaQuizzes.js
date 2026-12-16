// Pure ESM Mood-Persona Insider Quiz Registry across all 6 London Neighbourhoods
// Tailors Slot 06 ("06 · Insider Quiz") dynamically to the user's chosen mood persona
// while leaving static SEO FAQ schema (hood.localVibeQuiz) intact when "All" is active.

import { normaliseMoodId } from './atmosvibeMoodTaxonomy.js';

export const MOOD_PERSONAS = {
  connect: {
    id: 'connect',
    title: 'The Table Hopper',
    shortLabel: 'Table Hopper',
    emoji: '🥂',
    tagline: 'Shared tables, lively counters & warm local welcome',
    stageGradient: 'linear-gradient(145deg, #2A0A1E 0%, #831843 58%, #BE185D 100%)'
  },
  awe: {
    id: 'awe',
    title: 'The Skyline Chaser',
    shortLabel: 'Skyline Chaser',
    emoji: '🌅',
    tagline: 'Golden-hour panoramas, architectural scale & landmark views',
    stageGradient: 'linear-gradient(145deg, #0F102B 0%, #312E81 58%, #4338CA 100%)'
  },
  unwind: {
    id: 'unwind',
    title: 'The Slow-Mornings Escapist',
    shortLabel: 'Slow-Mornings Escapist',
    emoji: '🌿',
    tagline: 'Quiet sanctuaries, green walks & unhurried morning coffee',
    stageGradient: 'linear-gradient(145deg, #05221B 0%, #065F46 58%, #047857 100%)'
  },
  curiosity: {
    id: 'curiosity',
    title: 'The Detour Hunter',
    shortLabel: 'Detour Hunter',
    emoji: '🧭',
    tagline: 'Zero-chain alleys, hidden makers & off-grid galleries',
    stageGradient: 'linear-gradient(145deg, #271503 0%, #78350F 58%, #B45309 100%)'
  },
  play: {
    id: 'play',
    title: 'The Night-Pulse Explorer',
    shortLabel: 'Night-Pulse Explorer',
    emoji: '⚡',
    tagline: 'Street art, market buzz & spontaneous late-night energy',
    stageGradient: 'linear-gradient(145deg, #2C0D07 0%, #9A3412 58%, #EA580C 100%)'
  },
  expressive: {
    id: 'expressive',
    title: 'The Aesthetic Purist',
    shortLabel: 'Aesthetic Purist',
    emoji: '🎨',
    tagline: 'Bold interiors, craft cocktails & iconic design details',
    stageGradient: 'linear-gradient(145deg, #1E0B38 0%, #4C1D95 58%, #6D28D9 100%)'
  },
  nostalgia: {
    id: 'nostalgia',
    title: 'The Vinyl & Heritage Flâneur',
    shortLabel: 'Heritage Flâneur',
    emoji: '📻',
    tagline: 'Historic pubs, vinyl strips & timeless London character',
    stageGradient: 'linear-gradient(145deg, #1B1033 0%, #3B2066 58%, #6D28D9 100%)'
  },
  default: {
    id: 'default',
    title: 'Local Insider',
    shortLabel: 'Local Insider',
    emoji: '📍',
    tagline: 'Pick a mood above to unlock your persona quiz',
    stageGradient: 'linear-gradient(145deg, #111318 0%, #1E1B4B 60%, #312E81 100%)'
  }
};

export const NEIGHBOURHOOD_MOOD_QUIZZES = {
  'south-bank': {
    connect: [
      {
        id: 'sb-connect-1',
        question: 'As a Table Hopper in SE1, where do Southwark locals actually gather for all-day coffee and buzzy casual drinks near Blackfriars Road?',
        options: [
          'Albie lobby bar inside The Hoxton, Southwark',
          'Waterloo Station upper concourse chains',
          'A quiet residential lane in Bankside'
        ],
        correctIndex: 0,
        insiderReveal: 'Albie lobby bar at The Hoxton, Southwark (40 Blackfriars Rd) hums with locals from morning flat whites straight through to pre-dinner cocktails.'
      },
      {
        id: 'sb-connect-2',
        question: 'Which independent street 5 minutes behind Waterloo swaps commuter rush for indie espresso counters and weekday street-food stalls?',
        options: [
          'York Road bus corridor',
          'Lower Marsh SE1',
          'Queen’s Walk souvenir strip'
        ],
        correctIndex: 1,
        insiderReveal: 'Lower Marsh (SE1 7RJ) — Scooter Caffè, weekday lunchtime stalls, and friendly counter seats minutes from Leake Street.'
      },
      {
        id: 'sb-connect-3',
        question: 'Which zero-chain riverside courtyard is only 2 minutes from Sea Containers London for casual outdoor tables and indie food makers?',
        options: [
          'Gabriel’s Wharf Artisan Courtyard',
          'Hayes Galleria near Tooley St',
          'Covent Garden Piazza'
        ],
        correctIndex: 0,
        insiderReveal: 'Gabriel’s Wharf (56 Upper Ground) is a 2-minute walk west from Sea Containers’ riverfront doors — zero corporate chains.'
      }
    ],
    awe: [
      {
        id: 'sb-awe-1',
        question: 'For an unobstructed golden-hour panorama looking directly across the Thames toward St Paul’s Cathedral, which South Bank rooftop takes the crown?',
        options: [
          'Agua Spa subterranean relaxation lounge',
          '12th Knot rooftop at Sea Containers London',
          'BFI Mediatheque viewing booths'
        ],
        correctIndex: 1,
        insiderReveal: '12th Knot on the 12th floor of Sea Containers London (17:00–19:00) frames St Paul’s Cathedral glowing gold across the Thames.'
      },
      {
        id: 'sb-awe-2',
        question: 'When should a Skyline Chaser step inside Tate Modern’s Turbine Hall to experience its echoing industrial scale without weekend tour groups?',
        options: [
          '10:00–11:00 on weekdays (or Fri/Sat late openings)',
          '13:30–15:30 Sunday afternoon',
          '12:30 lunchtime via the river ramp'
        ],
        correctIndex: 0,
        insiderReveal: '10:00–11:00 weekday mornings give you towering Turbine Hall calm, while Friday/Saturday evenings pair gallery dusk with lit Millennium Bridge views.'
      },
      {
        id: 'sb-awe-3',
        question: 'Which Blackfriars Road hotel adds a second dramatic SE1 skyline perspective from its 14th-floor Seabird rooftop seafood bar?',
        options: [
          'Bankside Hotel, Autograph Collection',
          'citizenM London Bankside',
          'The Hoxton, Southwark'
        ],
        correctIndex: 2,
        insiderReveal: 'The Hoxton, Southwark (40 Blackfriars Rd) pairs industrial rooms with panoramic London views from Seabird on floor 14.'
      }
    ],
    expressive: [
      {
        id: 'sb-expressive-1',
        question: 'Inside Sea Containers London, you’ll spot Tom Dixon’s hammered copper reception hull plus which world-acclaimed botanical cocktail bar?',
        options: [
          'Lyaness Cocktail Bar',
          'Shakedown Espresso',
          'The Old Vic Dress Circle'
        ],
        correctIndex: 0,
        insiderReveal: 'Lyaness sits right off Sea Containers’ riverfront lobby alongside its private 56-seat Curzon cinema.'
      },
      {
        id: 'sb-expressive-2',
        question: 'Which Bankside hotel turns its lobby into a playful Vitra-furnished modern art living room just a 2-minute walk from Tate Modern?',
        options: [
          'Sea Containers London',
          'citizenM London Bankside',
          'The Orange Tree'
        ],
        correctIndex: 1,
        insiderReveal: 'citizenM Bankside (20 Lavington St) is built around Vitra design furniture, bold contemporary art, and compact iPad-controlled cabins.'
      },
      {
        id: 'sb-expressive-3',
        question: 'For dark-slate, low-lit design calm below Sea Containers’ lively bars, which subterranean sanctuary sits downstairs?',
        options: [
          'Agua Spa Sanctuary',
          'Turbine Hall Bridge',
          'Gabriel’s Wharf Print Studio'
        ],
        correctIndex: 0,
        insiderReveal: 'Agua Spa is Sea Containers’ subterranean Tom Dixon treatment sanctuary — calmest weekday mornings from 09:30–11:30.'
      }
    ],
    curiosity: [
      {
        id: 'sb-curiosity-1',
        question: 'How do South Bank insiders skip the crowded riverfront ramp into Tate Modern on busy weekends?',
        options: [
          'Enter via the Blavatnik south entrance on Sumner Street',
          'Queue at the Millennium Bridge Pier gate',
          'Enter through the Switch House car park ramp'
        ],
        correctIndex: 0,
        insiderReveal: 'Head to the Blavatnik Building south entrance on Sumner Street — you walk straight past the crowds into the Turbine Hall.'
      },
      {
        id: 'sb-curiosity-2',
        question: 'Where on South Bank can a Detour Hunter duck into private sound-dampened booths and watch 10,000+ archived British films for free?',
        options: [
          'Curzon Sea Containers',
          'BFI Southbank Mediatheque',
          'National Theatre Dorfman Lounge'
        ],
        correctIndex: 1,
        insiderReveal: 'BFI Southbank Mediatheque (Belvedere Rd, open Tue–Sun) is free, quiet, and first-come — ideal for a wet London afternoon.'
      },
      {
        id: 'sb-curiosity-3',
        question: 'On Great Suffolk Street, Bankside Hotel trades riverfront crowds for quiet ~32 dB mews sleep and which hands-on creative corner?',
        options: [
          'A live Makers Studio showcasing working artists',
          'A 24-hour rooftop DJ booth',
          'An underground street-art tunnel'
        ],
        correctIndex: 0,
        insiderReveal: 'Bankside Hotel (2–8 Great Suffolk St) houses an active Makers Studio right off its calm residential mews, 3 minutes from Tate Modern.'
      }
    ],
    play: [
      {
        id: 'sb-play-1',
        question: 'For a Night-Pulse Explorer visiting Leake Street Arches, when do street artists actually paint live before the tunnel bars heat up?',
        options: [
          'Weekday mornings (09:30–11:30) for live muralists, then after 18:00 for arch bars',
          '06:00–07:00 before station gates unlock',
          'Strict silent museum hours on Sundays'
        ],
        correctIndex: 0,
        insiderReveal: 'Weekday mornings bring fresh spray paint and clear wall sightlines; after 18:00 the railway vaults shift into neon bars and board-game hangouts.'
      },
      {
        id: 'sb-play-2',
        question: 'If you stay at Sea Containers London and love rooftop energy without sacrificing sleep, which floor rule protects your night?',
        options: [
          'Request floors 7–10 — high above Queen’s Walk and below 12th Knot bass on floor 12',
          'Book floor 2 right above the ground-floor terrace',
          'Ask for floor 12 directly beside the rooftop DJ'
        ],
        correctIndex: 0,
        insiderReveal: 'Floors 7–10 give you the sweet spot: above riverfront walkway noise and safely buffered beneath 12th Knot rooftop bass.'
      },
      {
        id: 'sb-play-3',
        question: 'Where should you enter Leake Street Arches from to pair graffiti vaults directly with indie Waterloo coffee & bars?',
        options: [
          'Addington Street / Lower Marsh end',
          'Blackfriars Bridge North Side',
          'Gabriel’s Wharf Slipway'
        ],
        correctIndex: 0,
        insiderReveal: 'Enter from Addington Street / Lower Marsh under Waterloo — no doubling back from the London Eye, and straight into Lower Marsh cafés.'
      }
    ]
  },

  richmond: {
    connect: [
      {
        id: 'rich-connect-1',
        question: 'When Ted Lasso pubs by the Green queue down the pavement, how far does a local walk to find a table at The Coach & Horses?',
        options: [
          '60 metres across Richmond Green (29 The Green)',
          '25 minutes up to Ham House',
          'Over Kew Bridge to Brentford'
        ],
        correctIndex: 0,
        insiderReveal: 'Literally 60 metres across Richmond Green to 29 The Green — proper pints, Georgian tables, and neighbourhood regulars without the selfie queue.'
      },
      {
        id: 'rich-connect-2',
        question: 'For lively seasonal browsing and independent artisan bakes in TW9, when is Richmond Artisan Market at Heron Square best timed?',
        options: [
          '10:30–12:15 for fresh bakes before the midday rush',
          '07:00–07:30 before stalls set up',
          '21:00 after dinner'
        ],
        correctIndex: 0,
        insiderReveal: 'Arrive 10:30–12:15 in Heron Square (TW9 1EP) for warm bakes and local makers before weekend towpath crowds thicken.'
      },
      {
        id: 'rich-connect-3',
        question: 'Which Richmond Bridge brasserie offers sociable riverside brunch and evening tables right at Bridge Street & Water Lane?',
        options: [
          'Tower House',
          'Petersham Gate Lodge',
          'Star & Garter Courtyard'
        ],
        correctIndex: 0,
        insiderReveal: 'Tower House on Bridge Street sits right by Richmond Bridge — book 5 days ahead for coveted weekend riverside tables.'
      }
    ],
    unwind: [
      {
        id: 'rich-unwind-1',
        question: 'Staying on Richmond Hill for morning deer walks AND an indoor thermal hydrotherapy pool — which hotel puts you 2 minutes from Richmond Gate?',
        options: [
          'Harbour Hotel Richmond (HarSPA)',
          'The Orange Tree on Kew Road',
          'Tower House on Bridge Street'
        ],
        correctIndex: 0,
        insiderReveal: 'Harbour Hotel Richmond sits a flat 2-minute walk from Richmond Park’s Richmond Gate and houses the indoor HarSPA thermal suite.'
      },
      {
        id: 'rich-unwind-2',
        question: 'Following the flat 15-minute Thames Path from Richmond Bridge toward Petersham Meadows, when do mist and bird-rich calm peak?',
        options: [
          '08:30–11:00 on quiet riverside mornings',
          '14:00–16:00 sunny Bank Holiday afternoons',
          '18:30 rush hour along George Street'
        ],
        correctIndex: 0,
        insiderReveal: '08:30–11:00 brings soft river mist across Petersham Meadows, red-cheeked walkers, and a peaceful route to Petersham Nurseries.'
      },
      {
        id: 'rich-unwind-3',
        question: 'How close is The Petersham Hotel to Nightingale Lane’s quiet footpath down into Petersham Meadows?',
        options: [
          '3 minutes straight down Nightingale Lane',
          '20 minutes by District Line',
          'A steep 25-minute climb over Kingston Hill'
        ],
        correctIndex: 0,
        insiderReveal: 'The Petersham Hotel sits right at the top of Nightingale Lane — 3 minutes puts you on green meadow paths beside the Thames.'
      }
    ],
    curiosity: [
      {
        id: 'rich-curiosity-1',
        question: 'Paved Court is only 3.5 metres wide and packed with indie bookshops and watchmakers — when do local shutters open with no crowd crush?',
        options: [
          '09:15–10:45 right as indie shutters lift',
          '14:30–16:00 Saturday peak',
          '20:00–22:00 late evening'
        ],
        correctIndex: 0,
        insiderReveal: '09:15–10:45 lets you browse Paved Court’s historic Georgian alleys cleanly before afternoon strollers arrive.'
      },
      {
        id: 'rich-curiosity-2',
        question: 'If Richmond’s high street feels chain-heavy, which historic side passage off George Street pairs Paved Court with indie boutiques?',
        options: [
          'Brewers Lane & Golden Court',
          'Kew Road station forecourt',
          'A316 underpass'
        ],
        correctIndex: 0,
        insiderReveal: 'Linking Paved Court with Brewers Lane and Golden Court keeps you 100% inside Richmond’s historic pedestrian lanes.'
      },
      {
        id: 'rich-curiosity-3',
        question: 'How fast is the winter hop from Richmond Station to Kew Gardens for the 3km Christmas at Kew illuminated trail?',
        options: [
          'One stop on the District Line / Overground (or 10 mins by car)',
          '45 minutes via central Waterloo',
          'Two river ferries and a bus change'
        ],
        correctIndex: 0,
        insiderReveal: 'Kew Gardens sits just one stop from Richmond Station — easy to pair with dinner back in Richmond TW9/TW10.'
      }
    ],
    awe: [
      {
        id: 'rich-awe-1',
        question: 'Which Richmond viewpoint is the only view in England protected by a 1902 Act of Parliament?',
        options: [
          'The Thames bend from Richmond Hill & Terrace Gardens',
          'Kew Gardens Pagoda balcony',
          'The towpath under Twickenham Bridge'
        ],
        correctIndex: 0,
        insiderReveal: 'The 1902 Act protects Turner’s exact painted sweep of the Thames from Richmond Hill & Terrace Gardens — best at dusk (15:30–17:00), 100% free.'
      },
      {
        id: 'rich-awe-2',
        question: 'Which TW10 hotel commands direct, unobstructed bedrooms and terrace dining straight over that protected Thames bend?',
        options: [
          'The Petersham Hotel (Nightingale Lane)',
          'The Orange Tree Boutique Rooms',
          'Tower House Brasserie'
        ],
        correctIndex: 0,
        insiderReveal: 'The Petersham Hotel overlooks Petersham Meadows and the sweeping Thames curve painted by J.M.W. Turner.'
      },
      {
        id: 'rich-awe-3',
        question: 'Walking 07:30 inside Richmond Park, where can you spot wild red deer silhouettes while still close to Richmond Hill?',
        options: [
          'Entering through Richmond Gate along Sawyer’s Hill woodland edge',
          'Along George Street high-street shops',
          'Inside Paved Court Alley'
        ],
        correctIndex: 0,
        insiderReveal: 'Richmond Gate sits just 2 minutes from Richmond Hill hotels and opens straight onto wide misty oak parkland with roaming red deer.'
      }
    ],
    nostalgia: [
      {
        id: 'rich-nostalgia-1',
        question: 'Across from Richmond Station on Kew Road (45 Kew Rd), which stay pairs historic London theatre-pub heritage with boutique bedrooms upstairs?',
        options: [
          'The Orange Tree Boutique Rooms',
          'Harbour Hotel HarSPA',
          'The Lodge Putney'
        ],
        correctIndex: 0,
        insiderReveal: 'The Orange Tree (45 Kew Rd) pairs classic Victorian pub warmth and theatre history downstairs with 13 freshly restored boutique rooms above.'
      },
      {
        id: 'rich-nostalgia-2',
        question: 'Built in Portland stone overlooking Petersham Meadows, quiet evenings after 21:30 define which classic 1865-era Richmond Hill stay?',
        options: [
          'The Petersham Hotel',
          'The Orange Tree Hotel',
          'citizenM Bankside'
        ],
        correctIndex: 0,
        insiderReveal: 'The Petersham blends Victorian Portland stone grandeur with quiet suites overlooking untouched river meadows.'
      },
      {
        id: 'rich-nostalgia-3',
        question: 'Which 29 The Green pub preserves traditional dark-timber Georgian tavern character away from crowded main strips?',
        options: [
          'The Coach & Horses',
          'Heron Square Pop-Up',
          'Fulham Pier Bar'
        ],
        correctIndex: 0,
        insiderReveal: 'The Coach & Horses (29 The Green) overlooks quiet cricket-field grass and historic 18th-century townhouses.'
      }
    ]
  },

  'fulham-putney': {
    unwind: [
      {
        id: 'fp-unwind-1',
        question: 'Walk 4 minutes north of Fulham Pier inside Bishop’s Park and you’ll step inside which free Tudor brick sanctuary?',
        options: [
          'Fulham Palace Walled Garden',
          'Kew Temperate Glasshouse',
          'Holland Park Kyoto Garden'
        ],
        correctIndex: 0,
        insiderReveal: 'Fulham Palace Walled Garden (SW6 6EA) hides heirloom orchards, glasshouse benches, and quiet morning coffee from 09:30–12:00.'
      },
      {
        id: 'fp-unwind-2',
        question: 'If a Slow-Mornings Escapist wants independent apartment living with kitchenette calm along Fulham Road (949 Fulham Rd), which stay fits best?',
        options: [
          'Native Fulham (Aparthotel)',
          'Chelsea Harbour Marina Suites',
          'Aragon House Beer Garden'
        ],
        correctIndex: 0,
        insiderReveal: 'Native Fulham (949 Fulham Rd) gives you quiet self-contained studios away from bar clatter near Parsons Green.'
      },
      {
        id: 'fp-unwind-3',
        question: 'When is Bishop’s Park Plane-Tree Promenade alongside the river calmest for dappled morning light and unhurried walking?',
        options: [
          '08:30–11:00 before riverside lunch tables fill',
          '15:00–17:00 on match-day Saturdays',
          '21:00–23:00 after dark'
        ],
        correctIndex: 0,
        insiderReveal: '08:30–11:00 catches clear Thames light filtering under Bishop’s Park’s plane trees with only dog walkers and morning runners.'
      }
    ],
    awe: [
      {
        id: 'fp-awe-1',
        question: 'Which side of Putney Bridge gives Skyline Chasers wide western skies and glowing sunsets across Barnes Reach?',
        options: [
          'The western pavement looking upstream toward Barnes & Hammersmith',
          'The eastern pavement looking toward Wandsworth flats',
          'Underneath Putney Railway Bridge arches'
        ],
        correctIndex: 0,
        insiderReveal: 'Walk the western pavement looking upstream toward Barnes — wide river vistas light up gold between 15:45 and 17:15 in winter.'
      },
      {
        id: 'fp-awe-2',
        question: 'For all-suite harbour views, private waterfront balconies, and direct Uber Boat commuter links in SW10, where do you base yourself?',
        options: [
          'The Chelsea Harbour Hotel & Spa',
          'The Lodge Hotel Putney',
          'Aragon House, Parsons Green'
        ],
        correctIndex: 0,
        insiderReveal: 'Chelsea Harbour Hotel sits right on the marina (3 mins from Imperial Wharf & Uber Boat pier) with full-size balconies and an indoor spa.'
      },
      {
        id: 'fp-awe-3',
        question: 'Right beside Fulham Pier’s riverside deck, what early-morning river spectacle draws photographers to Putney Embankment at 07:45?',
        options: [
          'Historic Boat Race rowing crews launching onto glassy Thames water',
          'Container ships unloading at Nine Elms',
          'Heliport commuter takeoffs'
        ],
        correctIndex: 0,
        insiderReveal: '07:45–09:15 sees racing eights glide past the granite University Boat Race Starting Stone from Putney’s Victorian boathouses.'
      }
    ],
    connect: [
      {
        id: 'fp-connect-1',
        question: 'Where along SW6/SW15 do locals head between 16:15 and 19:30 for open-air chef-led waterfront dining overlooking Putney Reach?',
        options: [
          'Fulham Pier Riverside Dining Deck',
          'Putney High Street Bus Stand',
          'Imperial Wharf Underground Platform'
        ],
        correctIndex: 0,
        insiderReveal: 'Fulham Pier combines golden-hour Thames views with vibrant chef-led riverside kitchens steps from Bishop’s Park.'
      },
      {
        id: 'fp-connect-2',
        question: 'Over in leafy Parsons Green (247 New King’s Rd), which Georgian-fronted boutique pub-with-rooms features a sunny social courtyard garden?',
        options: [
          'Aragon House, Parsons Green',
          'The Chelsea Harbour Hotel',
          'Native Fulham'
        ],
        correctIndex: 0,
        insiderReveal: 'Aragon House (247 New King’s Rd) pairs lively Parsons Green pub and courtyard socialising downstairs with 15 boutique bedrooms above.'
      },
      {
        id: 'fp-connect-3',
        question: 'Which independent Putney townhouse hotel sits 5 minutes from East Putney Tube with warm dining and a garden courtyard from £159/nt?',
        options: [
          'The Lodge Hotel Putney',
          'The Petersham Hotel',
          'Broadwick Soho'
        ],
        correctIndex: 0,
        insiderReveal: 'The Lodge Hotel Putney (52–54 Upper Richmond Rd) brings relaxed boutique warmth and easy access down to Putney Embankment.'
      }
    ],
    curiosity: [
      {
        id: 'fp-curiosity-1',
        question: 'Look down by Putney Embankment’s Victorian boathouses upstream of the bridge — what historic stone marker sits beside the slipways?',
        options: [
          'The Oxford & Cambridge Boat Race Starting Stone',
          'A medieval tollgate boundary cross',
          'A WWII river lock plinth'
        ],
        correctIndex: 0,
        insiderReveal: 'The granite Starting Stone marks the exact line where Oxford and Cambridge crews push off for the annual Boat Race.'
      },
      {
        id: 'fp-curiosity-2',
        question: 'Where can you swap crowded Fulham Palace Road for tranquil glasshouse coffee hidden behind 16th-century orchard walls?',
        options: [
          'Fulham Palace Walled Garden inside Bishop’s Park',
          'Fulham Broadway shopping centre atrium',
          'Putney Exchange upper terrace'
        ],
        correctIndex: 0,
        insiderReveal: 'Step through the gate off Bishop’s Park into Fulham Palace Walled Garden — free admission, botanical beds, and a peaceful café.'
      },
      {
        id: 'fp-curiosity-3',
        question: 'Instead of taking the Tube every day from Chelsea Harbour, which scenic river transit stops steps from the hotel marina?',
        options: [
          'Thames Clippers / Uber Boat from Chelsea Harbour Pier',
          'Thames Cable Car',
          'Richmond Horse Ferry'
        ],
        correctIndex: 0,
        insiderReveal: 'Uber Boat at Chelsea Harbour Pier floats you straight downriver to Embankment, South Bank, or Tower without changing Underground lines.'
      }
    ],
    nostalgia: [
      {
        id: 'fp-nostalgia-1',
        question: 'Putney Embankment’s timber-gabled boathouse row has launched crews for London’s oldest university race since which century?',
        options: [
          'The 19th century (Victorian Boathouse Row)',
          'The 1970s concrete redevelopment',
          'Post-2012 Olympic legacy build'
        ],
        correctIndex: 0,
        insiderReveal: 'Putney’s historic Victorian rowing clubs (Thames RC, London RC, Leander ties) preserve timeless 08:00 riverfront ritual.'
      },
      {
        id: 'fp-nostalgia-2',
        question: 'Dating back to Bishops of London country estates, what surrounds the quiet orchard courtyard 4 minutes from Fulham Pier?',
        options: [
          'Tudor brickwork and historic walled gardens at Fulham Palace',
          'An Edwardian railway depot',
          'A 1960s brutalist library'
        ],
        correctIndex: 0,
        insiderReveal: 'Fulham Palace blends centuries-old Tudor courtyard brick with ancient specimen trees and serene river walks.'
      },
      {
        id: 'fp-nostalgia-3',
        question: 'Standing directly on 247 New King’s Road, Aragon House channels traditional village green heritage in which SW6 pocket?',
        options: [
          'Parsons Green',
          'Imperial Wharf Marina',
          'Battersea Nine Elms'
        ],
        correctIndex: 0,
        insiderReveal: 'Aragon House overlooks Parsons Green — leafy cricket-green heritage paired with classic pub hospitality.'
      }
    ]
  },

  'borough-bermondsey': {
    connect: [
      {
        id: 'bb-connect-1',
        question: 'How should a Table Hopper time Borough Market to enjoy artisanal food halls without getting wedged in midday tour-group crowds?',
        options: [
          'Arrive 09:00–10:45 (Wed–Fri), then walk east to Bermondsey Street',
          'Arrive Saturday 13:30–15:30 at Southwark St arches',
          'Wait until 18:30 when market stalls pack up'
        ],
        correctIndex: 0,
        insiderReveal: '09:00–10:45 Wednesday through Friday gives you warm pastries and chef stalls before Saturday crushes arrive.'
      },
      {
        id: 'bb-connect-2',
        question: 'Heading 10 minutes east from Borough along Druid Street, which independent railway-arch food alley brings Maltby Street’s social weekend energy?',
        options: [
          'Maltby Street Ropewalk Arches (Sat 10:00–12:00)',
          'More London office glass canyon',
          'Southwark Street bus lane'
        ],
        correctIndex: 0,
        insiderReveal: 'Arrive Saturday 10:00–12:00 (or Friday night) at Maltby Street Ropewalk before the narrow cobbled alley fills.'
      },
      {
        id: 'bb-connect-3',
        question: 'Which Bermondsey street pairs espresso mornings (08:30–10:30) with candlelit Spanish tapas and indie wine bars (18:30–22:00)?',
        options: [
          'Bermondsey Street SE1',
          'Tower Bridge approach road',
          'Stoney Street underpass'
        ],
        correctIndex: 0,
        insiderReveal: 'Bermondsey Street feels like an independent design village — 6 minutes from London Bridge, far warmer than main-road chains.'
      }
    ],
    curiosity: [
      {
        id: 'bb-curiosity-1',
        question: 'Step literally 30 seconds off Borough Market’s loudest cheese stalls to find complete flint-walled quiet inside which hidden garden?',
        options: [
          'Southwark Cathedral Courtyard Garden (SE1 9DA)',
          'London Bridge Station ticket hall',
          'Borough High Street crossroad'
        ],
        correctIndex: 0,
        insiderReveal: 'Duck beside Southwark Cathedral (SE1 9DA) — ancient stonework and peaceful courtyard benches just seconds from the market.'
      },
      {
        id: 'bb-curiosity-2',
        question: 'Which converted 1970s leather-and-tea warehouse on Bermondsey Street hosts museum-scale free contemporary art exhibitions Tue–Fri?',
        options: [
          'White Cube Bermondsey (144–152 Bermondsey St)',
          'Design Museum Kensington',
          'Hayward Gallery concrete box'
        ],
        correctIndex: 0,
        insiderReveal: 'White Cube Bermondsey is 100% free walk-in — visit 10:30–12:30 Tuesday to Friday for quiet white-walled gallery contemplation.'
      },
      {
        id: 'bb-curiosity-3',
        question: 'For Friday morning antique and mid-century silver hunters, what takes over Bermondsey Square right outside the boutique hotel?',
        options: [
          'Bermondsey Antique Market on Friday mornings',
          'Sunday flower auctions',
          'Wednesday office truck rally'
        ],
        correctIndex: 0,
        insiderReveal: 'Bermondsey Square Hotel sits directly on the historic Friday antiques square — 2 minutes from White Cube and Bermondsey Street.'
      }
    ],
    expressive: [
      {
        id: 'bb-expressive-1',
        question: 'Converted from a dramatic 1906 Edwardian magistrates’ court on 211 Tooley Street, which SE1 stay pours cocktails inside the Courtroom Bar?',
        options: [
          'The Dixon, Tower Bridge',
          'Bermondsey Square Hotel',
          'The Hoxton, Southwark'
        ],
        correctIndex: 0,
        insiderReveal: 'The Dixon (211 Tooley St) pairs Portland stone courthouse architecture, Shakedown coffee, and Courtroom Bar cocktails 5 mins from Shad Thames.'
      },
      {
        id: 'bb-expressive-2',
        question: 'Which Bear Gardens Bankside aparthotel transforms a historic Victorian tea warehouse into exposed-brick studio lofts steps from Globe Theatre?',
        options: [
          'Native Bankside (1–2 Bear Gardens)',
          'citizenM London Bankside',
          'Bermondsey Square Hotel'
        ],
        correctIndex: 0,
        insiderReveal: 'Native Bankside blends industrial iron beams and tactile timber inside quiet Bear Gardens 4 minutes from Borough Market.'
      },
      {
        id: 'bb-expressive-3',
        question: 'How close is Bermondsey Square Hotel to both White Cube contemporary art gallery and Maltby Street Arches?',
        options: [
          '2 mins to White Cube · 8 mins walk to Maltby Street',
          '15 mins walk uphill to Elephant & Castle',
          'Across Tower Bridge in Wapping'
        ],
        correctIndex: 0,
        insiderReveal: 'Stay right at the junction of Bermondsey Street’s design village (2 min to White Cube) and the railway-arch strip.'
      }
    ],
    unwind: [
      {
        id: 'bb-unwind-1',
        question: 'When Borough Market or Tooley Street feels noisy at lunch, where can an Escapist catch 15 quiet minutes beside historic stone arches?',
        options: [
          'Southwark Cathedral Courtyard Garden',
          'Tower Bridge pedestrian pavement',
          'Borough Underground escalator hall'
        ],
        correctIndex: 0,
        insiderReveal: 'Southwark Cathedral Courtyard Garden (10:30–16:00) sits hidden behind stone walls 30 seconds from Borough Market.'
      },
      {
        id: 'bb-unwind-2',
        question: 'In Bear Gardens off Bankside, which accommodation format gives slow mornings full kitchenettes and quiet courtyard apartments away from hotel lobby bars?',
        options: [
          'Native Bankside Warehouse Lofts',
          'The Dixon Courtroom Bar',
          'Bermondsey Beer Mile Arches'
        ],
        correctIndex: 0,
        insiderReveal: 'Native Bankside (1–2 Bear Gardens) offers calm self-contained warehouse suites with zero bustling ground-floor bar spillover.'
      },
      {
        id: 'bb-unwind-3',
        question: 'When does White Cube Bermondsey feel serenely uncrowded for a calm morning art stroll down Bermondsey Street?',
        options: [
          '10:30–12:30 Tuesday–Friday before afternoon footfall builds',
          '15:00–17:00 on sunny Saturdays',
          '19:00 Thursday private views only'
        ],
        correctIndex: 0,
        insiderReveal: 'Pair a 09:00 espresso on Bermondsey Street with 10:30 gallery opening calm at White Cube.'
      }
    ],
    nostalgia: [
      {
        id: 'bb-nostalgia-1',
        question: 'Over 1,000 years of Southwark trading history live beneath Victorian ironwork along which historic market arches?',
        options: [
          'Borough Market',
          'Spitalfields Market',
          'Heron Square'
        ],
        correctIndex: 0,
        insiderReveal: 'Arrive Wednesday–Friday 09:00–10:45 to hear the market bells and admire Borough’s cast-iron roofs without tourist bottlenecks.'
      },
      {
        id: 'bb-nostalgia-2',
        question: 'Originally built in 1906 as Tower Bridge Magistrates’ Court & Police Station, which hotel preserves heritage timber cells and court signage?',
        options: [
          'The Dixon, Tower Bridge',
          'Bermondsey Square Hotel',
          'Bankside Hotel'
        ],
        correctIndex: 0,
        insiderReveal: 'The Dixon celebrates its 1906 civic heritage right on Tooley Street — 8 mins from Maltby Street and 5 mins from Shad Thames.'
      },
      {
        id: 'bb-nostalgia-3',
        question: 'Before weekend beer crowds arrive, which railway-arch craft brewery trail stretches east from Enid Street toward South Bermondsey?',
        options: [
          'Bermondsey Beer Mile (Sat 13:00–19:00 peak pouring)',
          'Rotherhithe Tunnel Road',
          'Wapping High Street'
        ],
        correctIndex: 0,
        insiderReveal: 'Bermondsey’s historic Victorian brick railway arches now house independent taprooms every Saturday afternoon.'
      }
    ]
  },

  soho: {
    expressive: [
      {
        id: 'soho-expressive-1',
        question: 'Designed by Martin Brudnizki with velvet maximalism, Dear Jackie Italian dining, and the 7th-floor Flute rooftop — which Berwick St hotel stands out in W1?',
        options: [
          'Broadwick Soho (20 Broadwick St)',
          'The Resident Soho',
          'citizenM Shoreditch'
        ],
        correctIndex: 0,
        insiderReveal: 'Broadwick Soho sits right on the Broadwick & Berwick corner — maximalist W1 design glamour with rooftop views from Flute.'
      },
      {
        id: 'soho-expressive-2',
        question: 'Tucked down cobbled Richmond Mews, which Kit Kemp Firmdale hotel swaps maximalist party vibes for tactile English fabric craft & private screening rooms?',
        options: [
          'The Soho Hotel (4 Richmond Mews)',
          'Mimi’s Hotel Soho',
          'Broadwick Soho'
        ],
        correctIndex: 0,
        insiderReveal: 'The Soho Hotel offers Kit Kemp’s signature textures, quiet Richmond Mews sleep, and two private stadium-seated cinemas.'
      },
      {
        id: 'soho-expressive-3',
        question: 'Off Carnaby Street near Oxford Circus, which dedicated photography museum makes an ideal 15:30 afternoon art stop before dusk?',
        options: [
          'The Photographers’ Gallery (16–18 Ramillies St)',
          'White Cube Bermondsey',
          'Courtauld Somerset House'
        ],
        correctIndex: 0,
        insiderReveal: 'Visit The Photographers’ Gallery (15:30–17:45) and step right out as Carnaby Street lights switch on at dusk.'
      }
    ],
    play: [
      {
        id: 'soho-play-1',
        question: 'On Frith Street, which legendary 1959 Soho basement keeps live horns and basslines rolling until 01:30–03:00?',
        options: [
          'Ronnie Scott’s Jazz Club (47 Frith St)',
          'Soho Square Bandstand',
          'Berwick Street Tailors'
        ],
        correctIndex: 0,
        insiderReveal: 'Ronnie Scott’s at 47 Frith St stays electric late — try either the main club room or the intimate upstairs Late Late Show.'
      },
      {
        id: 'soho-play-2',
        question: 'Walking into Gerrard Street between 17:30 and 22:30, what transforms Chinatown from daytime bustle into peak W1 visual energy?',
        options: [
          'Overhead crimson lanterns & steaming bakery windows',
          'Silent Georgian library hours',
          'Sunday morning antique stalls'
        ],
        correctIndex: 0,
        insiderReveal: 'Gerrard Street glows crimson after dusk — pair lantern walks with steaming dim sum counters along the pedestrian strip.'
      },
      {
        id: 'soho-play-3',
        question: 'Staying right on buzzing Frith Street or wanting quick sleep near the action — which townhouse stay puts you at 56–57 Frith Street?',
        options: [
          'Mimi’s Hotel Soho',
          'The Soho Hotel (Richmond Mews)',
          'Redchurch Townhouse'
        ],
        correctIndex: 0,
        insiderReveal: 'Mimi’s Hotel Soho (56–57 Frith St) is great value for central W1 nightlife proximity — choose higher-tier double-glazed rooms if sensitive to bar noise.'
      }
    ],
    curiosity: [
      {
        id: 'soho-curiosity-1',
        question: 'Slip just 40 metres through the archway off Carnaby Street to find three open-air storeys of strictly independent kitchens in which courtyard?',
        options: [
          'Kingly Court (W1B 5PW)',
          'Leicester Square Odeon Court',
          'Tottenham Court Plaza'
        ],
        correctIndex: 0,
        insiderReveal: 'Kingly Court shields three independent dining tiers completely away from Oxford Street fast-food chains.'
      },
      {
        id: 'soho-curiosity-2',
        question: 'Looking for calm sleeping base 2 minutes from Berwick Street yet shielded off Soho Square on Carlisle Street — which stay fits best?',
        options: [
          'The Resident Soho (10 Carlisle St)',
          'Broadwick Street corner suites',
          'Old Compton Street above bars'
        ],
        correctIndex: 0,
        insiderReveal: 'The Resident Soho on Carlisle Street combines tranquil side-street calm with smart in-room mini-kitchens.'
      },
      {
        id: 'soho-curiosity-3',
        question: 'When does Soho feel unexpectedly like a peaceful neighbourhood village with film editors grabbing morning espressos?',
        options: [
          '08:30–09:45 around Soho Square & Dean Street',
          '18:30–20:00 Friday pre-theatre crush',
          '13:00–14:30 Regent Street sales'
        ],
        correctIndex: 0,
        insiderReveal: 'Before 09:45, Soho Square gardens, Bar Italia on Frith St, and Dean St espresso windows belong almost purely to locals.'
      }
    ],
    connect: [
      {
        id: 'soho-connect-1',
        question: 'At Kingly Court, when should a Table Hopper arrive to snag balcony-tier tables before the Friday/Saturday dinner queue locks in?',
        options: [
          '17:30–19:30 pre-peak twilight window',
          '21:00 without a reservation',
          '07:30 morning'
        ],
        correctIndex: 0,
        insiderReveal: 'Aim for 17:30–19:30 under the courtyard lights — independent kitchens fill quickly once theatre and after-work crowds merge.'
      },
      {
        id: 'soho-connect-2',
        question: 'Standing at 22 Frith Street since 1949, which historic Italian coffee bar anchors Soho’s sociable late-night & early-morning street rhythm?',
        options: [
          'Bar Italia (Frith St)',
          'Sister Ray Records',
          'Beigel Bake Brick Lane'
        ],
        correctIndex: 0,
        insiderReveal: 'Bar Italia on Frith Street fuels Soho from 07:30 espressos through midnight people-watching beside Ronnie Scott’s.'
      },
      {
        id: 'soho-connect-3',
        question: 'Where do The Soho Hotel and Broadwick Soho guests step out in under 4 minutes for zero-chain courtyard dining?',
        options: [
          'Kingly Court off Carnaby Street',
          'Oxford Street department basement',
          'Piccadilly traffic island'
        ],
        correctIndex: 0,
        insiderReveal: 'Broadwick Soho is 3 mins to Kingly Court and 1 min to Berwick Street; The Soho Hotel is 4 mins via Dean Street.'
      }
    ],
    nostalgia: [
      {
        id: 'soho-nostalgia-1',
        question: 'Nicknamed the "Golden Mile of Vinyl" and featured on Oasis’s 1995 album cover, which W1 street houses Sister Ray and Reckless Records?',
        options: [
          'Berwick Street',
          'Old Compton Street',
          'Regent Street'
        ],
        correctIndex: 0,
        insiderReveal: 'Berwick Street stays calmer for crate-digging between 10:30 and 12:30 before Soho lunch crowds swell.'
      },
      {
        id: 'soho-nostalgia-2',
        question: 'What timeless 1950s Soho ritual survives nightly on Frith Street where Miles Davis, Jimi Hendrix, and Nina Simone once played?',
        options: [
          'Live late-night jazz sets inside Ronnie Scott’s basement',
          'Afternoon tea on Carnaby St roof',
          'Sunday flower markets on Dean St'
        ],
        correctIndex: 0,
        insiderReveal: 'Ronnie Scott’s (est. 1959 at 47 Frith St) keeps Soho’s postwar jazz pulse alive well past midnight.'
      },
      {
        id: 'soho-nostalgia-3',
        question: 'Sitting tucked down cobbled Richmond Mews, which hotel honours Soho’s historic cinema-editing roots with two private screening rooms?',
        options: [
          'The Soho Hotel (4 Richmond Mews)',
          'citizenM Shoreditch',
          'Aragon House'
        ],
        correctIndex: 0,
        insiderReveal: 'The Soho Hotel keeps Richmond Mews quiet all night while celebrating W1’s Soho post-production heritage.'
      }
    ]
  },

  shoreditch: {
    connect: [
      {
        id: 'sd-connect-1',
        question: 'At 81 Great Eastern Street, which East London hotel famously invites locals to treat its wood-panelled fireplace lobby as a neighbourhood living room?',
        options: [
          'The Hoxton, Shoreditch',
          'Redchurch Townhouse private bar',
          'Arnold Circus bandstand'
        ],
        correctIndex: 0,
        insiderReveal: 'The Hoxton, Shoreditch keeps ground-floor coffee, courtyard grills, and resident lobby DJs lively while keeping upstairs rooms calm.'
      },
      {
        id: 'sd-connect-2',
        question: 'Just 2 minutes from Redchurch Street, can non-guests visit Cecconi’s pasta tables and Boundary’s heated rooftop orangery?',
        options: [
          'Yes — both welcome non-members (advance evening booking advised Thu–Sun)',
          'No — both require private club keys 24/7',
          'Only on Tuesday mornings'
        ],
        correctIndex: 0,
        insiderReveal: 'Both Cecconi’s Redchurch Street (below Redchurch Townhouse) and Boundary Rooftop welcome all diners and cocktail guests.'
      },
      {
        id: 'sd-connect-3',
        question: 'Which covered Spitalfields market pairs local makers by day with sunny Georgian Huguenot backstreets minutes from Brick Lane?',
        options: [
          'Old Spitalfields Market & Fournier/Elder Streets',
          'Columbia Road overnight auction',
          'Holywell Lane car park'
        ],
        correctIndex: 0,
        insiderReveal: 'Browse Old Spitalfields 10:30–14:30, then drift straight onto quiet Georgian terraces along Fournier Street and Elder Street.'
      }
    ],
    play: [
      {
        id: 'sd-play-1',
        question: 'Heading toward Brick Lane’s 159 Brick Lane icon (24/7 since 1974), when do locals grab hot salt-beef beigels with almost zero queue?',
        options: [
          '08:30–10:30 morning or late night 22:30–01:00',
          'Sunday 13:30–15:00 peak market crush',
          'Monday 12:30 lunchtime rush'
        ],
        correctIndex: 0,
        insiderReveal: 'Beigel Bake (159 Brick Lane) runs 24 hours — hit 08:30–10:30 for crispy fresh trays or late after midnight.'
      },
      {
        id: 'sd-play-2',
        question: 'For sharpest morning light and clean sightlines on Shoreditch’s rotating murals around Hanbury & Fashion Streets, when do you walk?',
        options: [
          '09:30–12:00 before delivery vans and weekend tours block the alleys',
          '15:00–17:30 Saturday evening rush',
          'After 23:00 in pitch dark'
        ],
        correctIndex: 0,
        insiderReveal: '09:30–12:00 leaves Hanbury Street’s crane mural walls bright and unobstructed for street-art explorers.'
      },
      {
        id: 'sd-play-3',
        question: 'Staying right near Curtain Road nightlife on 6 Holywell Lane with blackout smart-cabin sleep, which E2 hotel keeps noise sealed out?',
        options: [
          'citizenM London Shoreditch',
          'Columbia Road cottages',
          'Old Spitalfields Stalls'
        ],
        correctIndex: 0,
        insiderReveal: 'citizenM Shoreditch (6 Holywell Ln) sits 3 mins from Brick Lane and Curtain Road bars behind acoustic triple-glazed pods.'
      }
    ],
    expressive: [
      {
        id: 'sd-expressive-1',
        question: 'On the corner of Boundary Street inside a converted 19th-century tea warehouse, which hotel caps its loft suites with a heated winter orangery?',
        options: [
          'Boundary Shoreditch (2–4 Boundary St)',
          'The Hoxton Shoreditch',
          'citizenM Shoreditch'
        ],
        correctIndex: 0,
        insiderReveal: 'Boundary Shoreditch offers individually themed designer suites (Bauhaus, Young British Artists, Eileen Gray) beneath its heated glass rooftop.'
      },
      {
        id: 'sd-expressive-2',
        question: 'Right on Whitby & Redchurch Street, which Soho House-designed 37-room stay delivers effortless E2 studio energy without hotel stiffness?',
        options: [
          'Redchurch Townhouse (25–27 Whitby St)',
          'Bermondsey Square Hotel',
          'Broadwick Soho'
        ],
        correctIndex: 0,
        insiderReveal: 'Redchurch Townhouse places mid-century interiors right beside Aesop, Sunspel, and indie design galleries along Redchurch Street.'
      },
      {
        id: 'sd-expressive-3',
        question: 'When is Redchurch Street’s independent design & gallery strip best experienced before switching into wood-fired evening dining?',
        options: [
          '10:30–16:00 for indie boutiques · 19:00–22:30 for dinner',
          '06:00–07:30 dawn deliveries',
          'Monday 08:00 when galleries are closed'
        ],
        correctIndex: 0,
        insiderReveal: 'Browsing starts lazily around 10:30 before Redchurch’s bakeries, wine bars, and dining rooms light up at 19:00.'
      }
    ],
    curiosity: [
      {
        id: 'sd-curiosity-1',
        question: 'Walking just 3 minutes north of Redchurch Street’s design crowds, what serene 1900 Arts & Crafts circle rewards a quick detour?',
        options: [
          'Arnold Circus Bandstand (E2 7JN)',
          'Liverpool Street taxi rank',
          'Great Eastern Street dual carriageway'
        ],
        correctIndex: 0,
        insiderReveal: 'Arnold Circus (London’s pioneering 1900 Boundary Estate circle) offers quiet raised garden benches and bakery coffee mornings.'
      },
      {
        id: 'sd-curiosity-2',
        question: 'To beat the impenetrable midday flower crush on Columbia Road without missing eucalyptus buckets, which window works best?',
        options: [
          'Sunday 08:30–10:00 (or Dec Wednesday nights 17:30–20:30)',
          'Sunday 12:30–14:30',
          'Tuesday afternoon'
        ],
        correctIndex: 0,
        insiderReveal: '08:30–10:00 Sunday morning (or December Christmas Wednesdays with carols!) lets you browse 60+ Victorian indie shops comfortably.'
      },
      {
        id: 'sd-curiosity-3',
        question: 'South of Commercial Street near Spitalfields, which quiet Georgian lanes preserve Huguenot silk-weavers’ houses minutes off Brick Lane?',
        options: [
          'Fournier Street & Elder Street',
          'Shoreditch High St viaduct',
          'Bishopsgate glass plaza'
        ],
        correctIndex: 0,
        insiderReveal: 'Elder Street and Fournier Street preserve atmospheric 18th-century timber shutters and fanlights inches off bustling Brick Lane.'
      }
    ],
    nostalgia: [
      {
        id: 'sd-nostalgia-1',
        question: 'Open continuously at 159 Brick Lane since 1974, what classic East End bakery staple keeps Brick Lane nostalgia alive 24 hours a day?',
        options: [
          'Hot salt-beef and smoked-salmon beigels at Beigel Bake',
          'Neapolitan rooftop sourdough',
          'French macarons in Kingly Court'
        ],
        correctIndex: 0,
        insiderReveal: 'Beigel Bake (159 Brick Lane) has rolled traditional boiled bagels nonstop for half a century.'
      },
      {
        id: 'sd-nostalgia-2',
        question: 'At the centre of the 1900 Boundary Estate (3 mins from Redchurch St), what Victorian-Edwardian focal point hosts hushed E2 mornings?',
        options: [
          'The raised tree-lined Arnold Circus Bandstand',
          'Shoreditch Overground flyover',
          'Hoxton Street betting arcades'
        ],
        correctIndex: 0,
        insiderReveal: 'Arnold Circus Bandstand sits atop rubble from the historic Old Nichol slum, creating E2’s calmest circular village green.'
      },
      {
        id: 'sd-nostalgia-3',
        question: 'Walking Brick Lane’s historic markets and Vintage Emporiums, which Georgian street off Commercial St preserves weavers’ loft windows?',
        options: [
          'Fournier Street & Elder Street',
          'Holywell Lane courtyard',
          'Curtain Road basement strip'
        ],
        correctIndex: 0,
        insiderReveal: 'Look up along Fournier Street and Elder Street for wide attic windows built to flood 1720s Huguenot silk looms with daylight.'
      }
    ]
  }
};

export function getMoodPersonaQuiz(slug, moodId, fallbackQuiz = []) {
  const norm = normaliseMoodId(moodId);
  if (!norm || !MOOD_PERSONAS[norm]) {
    return {
      persona: MOOD_PERSONAS.default,
      isMoodSpecific: false,
      moodId: null,
      questions: Array.isArray(fallbackQuiz) ? fallbackQuiz : []
    };
  }
  const persona = MOOD_PERSONAS[norm];
  const hoodMap = NEIGHBOURHOOD_MOOD_QUIZZES[slug] || {};
  const moodQuestions = Array.isArray(hoodMap[norm]) && hoodMap[norm].length > 0
    ? hoodMap[norm]
    : (Array.isArray(fallbackQuiz) ? fallbackQuiz : []);

  return {
    persona,
    isMoodSpecific: Boolean(hoodMap[norm]?.length),
    moodId: norm,
    questions: moodQuestions
  };
}

export function getPersonaRankLabel(correctCount, totalCount, persona = MOOD_PERSONAS.default) {
  const shortLabel = persona?.shortLabel || 'Local Insider';
  if (!totalCount || correctCount >= totalCount) {
    return `Certified ${shortLabel}`;
  }
  if (correctCount >= Math.ceil(totalCount / 2)) {
    return `Rising ${shortLabel}`;
  }
  return 'Scout-in-Training';
}
