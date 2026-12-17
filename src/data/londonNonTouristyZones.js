/**
 * Canonical Non-Touristy Zones Across All 6 London Neighbourhoods (Pure ESM)
 * Shared 1:1 across React pages (LondonNeighbourhoodPage, LondonNonTouristyZonesPage)
 * and build-time static prerendering / JSON-LD generation.
 *
 * Consumer-first framing ("Non-Touristy Zones") with direct deep-links into each
 * pocket's canonical /places/:placeSlug Vibe Signature page (zero keyword cannibalisation).
 */

export const LONDON_NON_TOURISTY_ZONES = {
  'south-bank': {
    slug: 'south-bank',
    avoidStrip: 'Queen’s Walk London Eye queue strip, overpriced chain burger terraces and Waterloo Station concourse coffee',
    crowdEscapeStat: '2–6 min inland (120m–480m)',
    loveThisIf: 'You want riverfront art and Thames views by day without getting stuck in tour-bus crowds, chains or station-front bottlenecks.',
    skipThisIf: 'You strictly want riverside chain dining directly facing the London Eye queuing barriers.',
    zoneVibeSignature: {
      sleepAndSound: {
        headline: 'Sound drops sharply two blocks inland from Queen’s Walk',
        summary: 'While buskers, street performers and weekend footfall cluster along the riverside promenade beside the London Eye, turning inland onto Roupell Street, Gabriel’s Wharf courtyard or Lower Marsh drops ambient noise to calm residential village levels.'
      },
      designAndLight: {
        headline: '1970s artisan courtyards, Grade II brick cottages & brutalist acoustic shelter',
        summary: 'Morning sun hits the open river-level makers courtyard at Gabriel’s Wharf, midday glare softens under BFI Southbank’s concrete overhangs, and yellow sodium-warm brick arches glow underneath Leake Street and Waterloo.'
      },
      hostVibe: {
        headline: 'Working printmakers, independent baristas & film archivists',
        summary: 'Zero script-following hospitality: shopkeepers along Gabriel’s Wharf and Lower Marsh chat easily when you browse slowly between 08:30 and 15:00.'
      },
      bestTimeOfDay: '08:30–11:30 for Lower Marsh & river benches; 12:00–16:30 for Gabriel’s Wharf studios & BFI Mediatheque',
      timeOfDayShift: {
        morning: '08:30–11:00 · Flat whites on Lower Marsh beside vintage book traders before Queen’s Walk fills.',
        goldenHour: '15:30–17:30 · Courtyard fairy lights wake at Gabriel’s Wharf while muralists spray fresh colour in Leake Street.',
        afterDark: '18:30–22:00 · Independent pizza & craft-beer arches under Waterloo feel tucked away and unhurried.'
      }
    },
    zones: [
      {
        id: 'gabriels-wharf',
        name: "Gabriel's Wharf Makers",
        walkFromPeak: '2 min inland (120m)',
        placeSlug: 'gabriels-wharf',
        replacesWhat: 'Queen’s Walk souvenir kiosks & chain coffee queues',
        whyItFeelsLocal: 'An independent riverfront courtyard of working jewellers, printmakers, screenwriters’ cafés and wood-fired kitchens that most visitors walk straight past on the embankment.',
        bestWindow: '11:00–16:00',
        acousticCalmScore: 81
      },
      {
        id: 'lower-marsh',
        name: 'Lower Marsh Market & Cafés',
        walkFromPeak: '5 min inland (400m)',
        placeSlug: 'lower-marsh-se1',
        replacesWhat: 'Waterloo Station concourse food chains',
        whyItFeelsLocal: 'Victorian local high street packed with independent bookshops, vintage rails, scooter cafés and SE1’s most authentic weekday lunch market.',
        bestWindow: '08:30–14:00',
        acousticCalmScore: 78
      },
      {
        id: 'leake-street',
        name: 'Leake Street Arches & Tunnel',
        walkFromPeak: '6 min inland (480m)',
        placeSlug: 'leake-street',
        replacesWhat: 'Overpriced West End theme bars',
        whyItFeelsLocal: 'A 300-metre legal graffiti tunnel hidden underneath Waterloo railway viaducts, shifting weekly with working muralists and indie arch bars.',
        bestWindow: '15:00–20:30',
        acousticCalmScore: 48
      },
      {
        id: 'bfi-mediatheque',
        name: 'BFI Mediatheque Archive Booths',
        walkFromPeak: '3 min walk',
        placeSlug: 'bfi-mediatheque',
        replacesWhat: 'Crowded rainy-day shopping arcades',
        whyItFeelsLocal: 'Sound-dampened private viewing booths inside BFI Southbank letting you watch 10,000+ archived British films completely free.',
        bestWindow: '12:00–17:30 · Tue–Sun',
        acousticCalmScore: 94
      },
      {
        id: 'the-cut-roupell',
        name: 'The Cut & Roupell Street Indie Eats',
        walkFromPeak: '4 min inland (340m)',
        placeSlug: 'the-cut-roupell-street-se1',
        replacesWhat: 'Riverfront chain restaurants and Waterloo concourse franchises',
        whyItFeelsLocal: 'Theatreland-adjacent dining street and preserved 1820s Georgian brick terrace filled with independent gastropubs, sourdough bakeries and zero chains.',
        bestWindow: '12:00–15:00 & 18:00–22:00',
        acousticCalmScore: 80
      }
    ],
    faqs: [
      {
        q: 'What are the best non-touristy zones on London’s South Bank?',
        a: 'Step 2 to 6 minutes inland off Queen’s Walk into Gabriel’s Wharf makers courtyard (120m), Lower Marsh Market behind Waterloo Station (400m), the free BFI Mediatheque film booths, and Leake Street’s railway arches.'
      },
      {
        q: 'How far do you have to walk on South Bank to escape the London Eye crowds?',
        a: 'Just 2 minutes inland onto Roupell Street or Gabriel’s Wharf, or 5 minutes south-east to Lower Marsh — ambient crowd density drops sharply almost immediately once you leave the riverside parapet.'
      },
      {
        q: 'When are South Bank’s quieter local streets most relaxed?',
        a: 'Weekday mornings 08:30–11:30 are calmest along Lower Marsh and Queen’s Walk before Tate and Southbank Centre matinee visitors build after 12:30.'
      }
    ]
  },

  richmond: {
    slug: 'richmond',
    avoidStrip: 'George Street high-street weekend crush and screen-tourism photo queues right outside The Prince’s Head on Paving Alley',
    crowdEscapeStat: '60m–15 min along Green & Towpath',
    loveThisIf: 'You love village greens, heritage bookshop alleys, peaceful riverside towpaths and proper neighbourhood pubs with room to sit.',
    skipThisIf: 'You specifically want flagship high-street shopping right beside Richmond Station on Saturday afternoon.',
    zoneVibeSignature: {
      sleepAndSound: {
        headline: 'Rowing blades, pasture wind & bird calls minutes from George Street',
        summary: 'Stepping 60 metres across Richmond Green or onto the Petersham towpath swaps bus traffic and pavement queues for soft gravel footpaths, birdsong and quiet riverside benches.'
      },
      designAndLight: {
        headline: 'Queen Anne brickwork, narrow 3.5m Georgian flagstones & misty Thames meadows',
        summary: 'Slanted low-angle sunlight sweeps past terracotta chimneys around Paved Court and bathes Petersham Meadows in golden pasture haze by 15:30.'
      },
      hostVibe: {
        headline: 'Multi-generation village shopkeepers, antiquarian booksellers & proper pub landlords',
        summary: 'Paved Court and North Green retain a proud West London village tempo where staff know regular dogs and local gardeners by name.'
      },
      bestTimeOfDay: '08:30–11:00 for Petersham Meadows & Paved Court shutters-up; 15:00–17:30 for North Green fireside pints',
      timeOfDayShift: {
        morning: '08:30–10:30 · Cattle-grazed river mist on Petersham Meadows and unhurried browse on Paved Court.',
        goldenHour: '15:00–17:00 · Amber light hitting North Green townhouses and Terrace Gardens protected views.',
        afterDark: '18:30–22:00 · Quiet candlelit neighbourhood tables well away from train-station pubs.'
      }
    },
    zones: [
      {
        id: 'coach-and-horses',
        name: 'The Coach & Horses & North Green',
        walkFromPeak: '60m across Richmond Green',
        placeSlug: 'coach-and-horses-tw9',
        replacesWhat: 'Shoulder-to-shoulder screen-tourism pub photo queues',
        whyItFeelsLocal: 'Sitting on the far quiet corner of Richmond Green, it keeps unhurried timber tables, crisp cellar ales and genuine TW9 local regulars.',
        bestWindow: '15:00–18:00',
        acousticCalmScore: 78
      },
      {
        id: 'petersham-meadows',
        name: 'Petersham Meadows & Nurseries Path',
        walkFromPeak: '15 min flat towpath walk',
        placeSlug: 'petersham-meadows-tw9',
        replacesWhat: 'Busy weekend brunch queues around Richmond Bridge',
        whyItFeelsLocal: 'Level grazing pastures directly beside the Thames leading to hidden botanical glasshouses and village allotments.',
        bestWindow: '08:30–11:00',
        acousticCalmScore: 95
      },
      {
        id: 'paved-court',
        name: 'Paved Court Independent Alley',
        walkFromPeak: '2 min off George Street',
        placeSlug: 'paved-court-tw9',
        replacesWhat: 'National retail chains on George Street',
        whyItFeelsLocal: 'A traffic-free 3.5-metre Georgian passageway anchored purely by independent bookshops, vintage watches, florists and small cafés.',
        bestWindow: '09:15–10:45',
        acousticCalmScore: 80
      },
      {
        id: 'brewers-lane',
        name: 'Brewers Lane Flagstone Shortcut',
        walkFromPeak: '1 min off George Street',
        placeSlug: 'brewers-lane-richmond-tw9',
        replacesWhat: 'Main-road junctions and packed pavement terraces on George Street',
        whyItFeelsLocal: 'Traffic-free Yorkstone cut-through lined with independent chocolatiers, Heritage cottages and local pub doors opening onto the quiet turf of Richmond Green.',
        bestWindow: '09:30–11:15',
        acousticCalmScore: 82
      },
      {
        id: 'richmond-green-tw9',
        name: 'Richmond Green & Maids of Honour Row',
        walkFromPeak: '2 min west of George Street',
        placeSlug: 'richmond-green-tw9',
        replacesWhat: 'The congested photo bottleneck beside Richmond Bridge',
        whyItFeelsLocal: 'Twelve open acres framed by listed Georgian brick terraces and Old Palace Yard, leading quietly onto Old Palace Lane and the Thames.',
        bestWindow: '08:30–10:30',
        acousticCalmScore: 87
      }
    ],
    faqs: [
      {
        q: 'Which parts of Richmond, London feel least touristy on weekends?',
        a: 'Cross to the northern edge of Richmond Green around The Coach & Horses, turn into narrow Paved Court (2 min off George Street), or follow the flat Thames Path south into Petersham Meadows.'
      },
      {
        q: 'How far is Petersham Meadows from central Richmond?',
        a: 'Around a 15-minute completely flat towpath walk south from Richmond Bridge along the Thames Path.'
      },
      {
        q: 'Can you still browse Paved Court without weekend crowds?',
        a: 'Yes — arrive between 09:15 and 10:45 just as the independent shutters lift, before lunch tables fill.'
      }
    ]
  },

  'fulham-putney': {
    slug: 'fulham-putney',
    avoidStrip: 'Putney High Street bus congestion and match-day Craven Cottage concourse crowds on home fixture afternoons',
    crowdEscapeStat: '2–4 min off Putney Bridge',
    loveThisIf: 'You enjoy leafy river walks, rowing-club mornings, Tudor walled gardens and relaxed waterfront terraces without central London density.',
    skipThisIf: 'You are chasing late-night neon street culture or West End sightseeing checklists.',
    zoneVibeSignature: {
      sleepAndSound: {
        headline: 'Coxswain megaphones at dawn, then hours of leafy park stillness',
        summary: 'Aside from early morning rowing launches along Putney Embankment and home match-days, SW6/SW15 stays one of Inner London’s quietest riverside residential pockets.'
      },
      designAndLight: {
        headline: 'Timber Victorian boathouses, mellow Tudor walled brickwork & broad west-facing river light',
        summary: 'Because the Thames widens cleanly past Putney Reach, sunsets catch the entire sky rather than hiding behind tall towers.'
      },
      hostVibe: {
        headline: 'Local rowers, botanical volunteers & relaxed SW6/SW15 neighbourhood dining teams',
        summary: 'Warm, grounded West London village pace where outdoor river benches and garden cafés invite long slow mornings.'
      },
      bestTimeOfDay: '07:45–09:30 along Boathouse Row; 16:00–17:30 for Fulham Pier & Bridge sunset',
      timeOfDayShift: {
        morning: '07:45–09:30 · Crews pushing boats onto mirror-flat water outside historic brick boathouses.',
        goldenHour: '15:45–17:30 · Plane-tree shadows stretch along Bishop’s Park while skies glow gold behind Putney Bridge.',
        afterDark: '18:30–22:00 · Unhurried local wine bars and riverside tables away from West End rush.'
      }
    },
    zones: [
      {
        id: 'putney-embankment',
        name: 'Putney Embankment Boathouses',
        walkFromPeak: '2 min west of Putney Bridge',
        placeSlug: 'putney-boathouse-row',
        replacesWhat: 'Busy Putney High Street junction traffic',
        whyItFeelsLocal: 'The working starting line of the Oxford–Cambridge Boat Race lined with Victorian clubhouses and waterside coffee counters.',
        bestWindow: '07:45–09:15',
        acousticCalmScore: 88
      },
      {
        id: 'bishops-park',
        name: 'Bishop’s Park & Fulham Palace Gardens',
        walkFromPeak: '4 min north along the river',
        placeSlug: 'bishops-park-promenade',
        replacesWhat: 'Manicured central parks packed with tour coaches',
        whyItFeelsLocal: 'Plane-tree riverside promenade curving beside historic walled orchard lawns with zero high-street noise.',
        bestWindow: '08:30–11:30',
        acousticCalmScore: 90
      }
    ],
    faqs: [
      {
        q: 'Where are the quietest non-touristy river walks in Fulham & Putney?',
        a: 'Turn west onto Putney Embankment past the Victorian boathouses, or cross the bridge north into Bishop’s Park and Fulham Palace’s walled botanical gardens.'
      },
      {
        q: 'Are Bishop’s Park and Putney Embankment good when Fulham FC is playing?',
        a: 'On home match days, visit before 12:30 or stay on the Putney Embankment south bank across the river, which stays calm throughout.'
      },
      {
        q: 'What makes SW6/SW15 different from central Thames destinations?',
        a: 'Wide open river views, authentic working rowing clubs and neighbourhood cafés with almost no tour coaches.'
      }
    ]
  },

  'borough-bermondsey': {
    slug: 'borough-bermondsey',
    avoidStrip: 'Borough Market central Green Market bottlenecks between 11:30 and 15:00 Thursday–Saturday',
    crowdEscapeStat: '6–10 min east off London Bridge',
    loveThisIf: 'You care about serious specialty coffee, contemporary art galleries, small-batch sourdough and rail-arch makers rather than tourist queues.',
    skipThisIf: 'You only want quick viral street-food clips inside central Borough Market at Saturday noon.',
    zoneVibeSignature: {
      sleepAndSound: {
        headline: 'Espresso grinder hum, gallery hushed concrete & muffled overhead train rumble',
        summary: 'Walking 6 minutes east off Borough High Street into Bermondsey Street drops Saturday street-stall volume sharply; Maltby Street wakes into focused weekend roastery & dining energy under low brick arches.'
      },
      designAndLight: {
        headline: 'White-cube timber galleries, Victorian leather warehouses & bunting-lit brick railway arches',
        summary: 'Clean daylight pours through converted 19th-century Tannery lofts along Bermondsey Street while Maltby Street glows warm beneath festive ironwork arches.'
      },
      hostVibe: {
        headline: 'Independent roasters, gallery front-of-house, natural wine sommeliers & small traders',
        summary: 'Craft-obsessed SE1 village community where conversations easily stretch from roast origin to local ceramics.'
      },
      bestTimeOfDay: '08:30–11:00 on Bermondsey Street; Sat 10:00–12:00 at Maltby Street before midday squeeze',
      timeOfDayShift: {
        morning: '08:30–11:00 · Pour-over coffee, warm pastries and quiet Tue–Fri gallery entry at White Cube.',
        goldenHour: '16:30–18:30 · Natural wine bars light candles as offices clear along Long Lane.',
        afterDark: '19:00–22:30 · Intimate Bermondsey Street restaurants and arch taprooms away from station crowds.'
      }
    },
    zones: [
      {
        id: 'bermondsey-street',
        name: 'Bermondsey Street Galleries & Dining',
        walkFromPeak: '6 min east of Borough Market',
        placeSlug: 'bermondsey-street-indie',
        replacesWhat: 'Borough High Street chain congestion',
        whyItFeelsLocal: 'SE1’s sharpest zero-chain village strip blending specialty roasters, White Cube gallery and neighbourhood Spanish/Italian kitchens.',
        bestWindow: '08:30–10:30 or 18:30–22:00',
        acousticCalmScore: 74
      },
      {
        id: 'maltby-street',
        name: 'Maltby Street Ropewalk Arches',
        walkFromPeak: '10 min east under the railway arches',
        placeSlug: 'maltby-street-ropewalk',
        replacesWhat: 'Standing-only peak lunchtime queues at Borough Market',
        whyItFeelsLocal: 'Narrow historic ropewalk beneath Victorian railway arches lined purely with independent bakers, fermenters and tapas hatches.',
        bestWindow: 'Sat 10:00–12:00',
        acousticCalmScore: 56
      }
    ],
    faqs: [
      {
        q: 'How do locals enjoy Borough & Bermondsey without Borough Market’s midday crush?',
        a: 'Walk 6 minutes east to Bermondsey Street for specialty coffee and free White Cube art, or hit Maltby Street Ropewalk arches between 10:00 and 12:00 on Saturday morning.'
      },
      {
        q: 'Is Bermondsey Street completely independent?',
        a: 'Yes — nearly every storefront between London Bridge and Bricklayers Arms is independent, spanning coffee roasters, glassblowers, florists and neighbourhood restaurants.'
      },
      {
        q: 'What is the calmest spot right next to Borough Market itself?',
        a: 'Southwark Cathedral Courtyard Garden sits 1 minute away from the main stalls yet drops ambient noise dramatically behind Gothic stone walls.'
      }
    ]
  },

  soho: {
    slug: 'soho',
    avoidStrip: 'Oxford Street retail pavements, Leicester Square tourist strips and crowded Piccadilly chain restaurants',
    crowdEscapeStat: '1–2 min off Oxford & Carnaby Streets',
    loveThisIf: 'You want central West End energy anchored in vinyl record shops, independent open-air courtyards and tucked-away espresso lanes.',
    skipThisIf: 'You want suburban quiet or wide green park lawns throughout the afternoon.',
    zoneVibeSignature: {
      sleepAndSound: {
        headline: 'Turntable needle drops & courtyard buzz sheltered from Oxford Street buses',
        summary: 'Turning 60 metres south off Oxford Street onto Berwick Street or stepping through Kingly Court’s narrow archway cuts bus roar immediately and swaps chain-store footfall for vinyl crates and kitchen chatter.'
      },
      designAndLight: {
        headline: '1980s timber record racks, Georgian silk-tailor shopfronts & three-tier open courtyard balconies',
        summary: 'Skylight filters gently between four-storey Soho brickwork by morning, then upper dining balconies glow warmly across Kingly Court after dusk.'
      },
      hostVibe: {
        headline: 'Encyclopaedic record clerks, independent restaurateurs & old-school W1 regulars',
        summary: 'High-taste and unpretentious: ask Sister Ray what to hear next or Bar Italia regulars for morning standing espresso.'
      },
      bestTimeOfDay: '08:30–11:30 for calm coffee & fresh vinyl crates; 17:30–19:00 for pre-peak Kingly Court balconies',
      timeOfDayShift: {
        morning: '08:30–11:30 · Soho Square birdsong, Bar Italia steam wands and zero-queue record dividers.',
        goldenHour: '16:30–18:30 · Duck under Carnaby installations early straight into three-storey Kingly Court.',
        afterDark: '19:30–23:30 · Late jazz sets on Frith Street while Berwick Street’s daytime bustle settles.'
      }
    },
    zones: [
      {
        id: 'berwick-street',
        name: 'Berwick Street Vinyl & Indie Tailors',
        walkFromPeak: '2 min off Oxford Street',
        placeSlug: 'berwick-street-records',
        replacesWhat: 'Oxford Street mega-store congestion',
        whyItFeelsLocal: 'London’s historic Golden Mile of Vinyl still thrives with Sister Ray, Reckless Records, fabric merchants and specialty espresso.',
        bestWindow: '10:30–12:30',
        acousticCalmScore: 58
      },
      {
        id: 'kingly-court',
        name: 'Kingly Court Three-Storey Courtyard',
        walkFromPeak: '1 min off Carnaby Street',
        placeSlug: 'kingly-court-w1',
        replacesWhat: 'Leicester Square tourist-trap chains',
        whyItFeelsLocal: 'Stepping through an unassuming archway reveals three open balconies packed purely with chef-led independent kitchens.',
        bestWindow: '17:30–19:30',
        acousticCalmScore: 44
      }
    ],
    faqs: [
      {
        q: 'Where are the best non-touristy zones right inside Soho?',
        a: 'Duck 2 minutes south off Oxford Street onto Berwick Street for independent vinyl shops and coffee counters, or slip behind Carnaby Street into three-storey Kingly Court courtyard.'
      },
      {
        q: 'When is Soho genuinely quiet enough to sit outdoors?',
        a: 'Between 08:30 and 09:45 around Soho Square and Berwick Street — film crews and baristas outnumber visitors completely.'
      },
      {
        q: 'How do I avoid long waits at Kingly Court?',
        a: 'Walk straight up the stairs to the second-floor balconies or arrive between 17:15 and 18:30 before West End dinner crowds build.'
      }
    ]
  },

  shoreditch: {
    slug: 'shoreditch',
    avoidStrip: 'Redchurch/Shoreditch High Street Saturday club queues and crowded midday Sunday Brick Lane bottleneck',
    crowdEscapeStat: '3–4 min north off Shoreditch High St',
    loveThisIf: 'You appreciate independent perfumers, wood-fired bakeries, Arts & Crafts architecture and calm raised garden benches.',
    skipThisIf: 'Your main priority is late-night clubbing around Curtain Road.',
    zoneVibeSignature: {
      sleepAndSound: {
        headline: 'Hushed raised garden trees & studio footsteps moments from Brick Lane',
        summary: 'Arnold Circus’s elevated lawn blocks East London arterial road hum almost completely, while Redchurch Street stays calmer and design-focused on weekday mornings and afternoons.'
      },
      designAndLight: {
        headline: '1890s Boundary Estate red brick, gallery shopfronts & clean East London warehouse sky',
        summary: 'Morning light wraps evenly around Arnold Circus’s octagonal Victorian bandstand and gleams across ceramic and menswear windows down Redchurch Street.'
      },
      hostVibe: {
        headline: 'Independent studio founders, wood-fired chefs & Boundary Estate locals',
        summary: 'Cool without frostiness — small design stores on Redchurch Street welcome unhurried browsing and studio conversation.'
      },
      bestTimeOfDay: '08:30–11:30 for Arnold Circus coffee & clean mural light; 12:00–16:00 for Redchurch studios',
      timeOfDayShift: {
        morning: '08:30–11:00 · Bakery buns on the raised bandstand lawn while studios sweep street pavements.',
        goldenHour: '16:00–18:30 · Independent stores glow warmly along Redchurch Street before wood-fired dinners start.',
        afterDark: '19:30–22:30 · Listening bars and intimate dining along Redchurch while Arnold Circus stays whisper-quiet.'
      }
    },
    zones: [
      {
        id: 'redchurch-street',
        name: 'Redchurch Street Design & Studios',
        walkFromPeak: '3 min from Shoreditch High St',
        placeSlug: 'redchurch-street-studios',
        replacesWhat: 'Loud late-night Curtain Road club strips',
        whyItFeelsLocal: 'Independent perfumers, ceramics studios, small menswear labels and wood-fired dining squeezed cleanly off Shoreditch High Street.',
        bestWindow: '10:30–16:00',
        acousticCalmScore: 72
      },
      {
        id: 'arnold-circus',
        name: 'Arnold Circus Bandstand & Boundary Estate',
        walkFromPeak: '4 min north of Redchurch St',
        placeSlug: 'arnold-circus-e2',
        replacesWhat: 'Crowded Sunday Flower Market pinch-points',
        whyItFeelsLocal: 'Britain’s earliest council-housing estate crowned by an octagonal raised garden ring where locals read and sip coffee in peace.',
        bestWindow: '08:30–11:00',
        acousticCalmScore: 89
      }
    ],
    faqs: [
      {
        q: 'Which parts of Shoreditch feel calm and non-touristy?',
        a: 'Walk north of Redchurch Street to Arnold Circus’s raised Victorian bandstand garden, and browse Redchurch Street’s design studios and cafés before weekend evening crowds.'
      },
      {
        q: 'How close is Arnold Circus to Redchurch Street and Brick Lane?',
        a: 'Roughly 3–4 minutes on foot north of Redchurch Street and 5 minutes from Brick Lane, yet dramatically quieter thanks to its raised tree-ring layout.'
      },
      {
        q: 'When should I visit Columbia Road and Brick Lane without getting stuck in crowds?',
        a: 'Arrive at Columbia Road between 08:30 and 10:00 on Sundays (or Wednesday evenings in December), and hit Brick Lane either before 10:30am or late night.'
      }
    ]
  }
};

export function getNonTouristyZonesBySlug(slug) {
  if (!slug) return null;
  const clean = String(slug).toLowerCase().trim();
  if (clean === 'southbank' || clean === 'south-bank') {
    return LONDON_NON_TOURISTY_ZONES['south-bank'];
  }
  return LONDON_NON_TOURISTY_ZONES[clean] || null;
}
