/**
 * Atmosvibe Non-Bookable Local Moment Pools — All 6 London Neighbourhoods
 * Designed for:
 *  1. Genuine traveller utility (tickable, swappable, copy-to-WhatsApp/Notes pocket checklist)
 *  2. Zero-OTA differentiation (free, time-anchored, counter-crowd local moments)
 *  3. SEO & GEO Information Gain (prerendered ItemList HTML + Schema.org JSON-LD)
 */

export const ATMOSVIBE_CHECKLIST_POOLS = {
  southbank: [
    {
      id: 'sb-misty-tate-walk',
      placeSlug: 'tate-modern-winter-light',
      slot: 'Quiet Window',
      timeWindow: '08:30–09:45',
      walkFromAnchor: '2 min along Queen’s Walk',
      title: 'Walk the riverfront outside Tate Modern before the doors open',
      why: 'The riverside benches face St Paul’s across the water with almost zero footfall before 10am.',
      intentTags: ['big_art', 'misty_830', 'deep_quiet'],
      nominatedBy: '@AlexCulture',
      isFree: true
    },
    {
      id: 'sb-gabriels-wharf',
      placeSlug: 'gabriels-wharf',
      slot: '2-Min Detour',
      timeWindow: '10:30–17:00',
      walkFromAnchor: '2 min inland (120m)',
      title: 'Slip into Gabriel’s Wharf independent makers courtyard',
      why: 'Independent printmakers, jewellers and wood-fired cafés tucked quietly off the main tourist strip.',
      intentTags: ['hidden_lanes', 'deep_quiet'],
      nominatedBy: '@AlexCulture',
      isFree: true
    },
    {
      id: 'sb-winter-light-dusk',
      placeSlug: 'tate-modern-winter-light',
      slot: 'What’s Vibing Now',
      timeWindow: '17:30–20:30 · Winter',
      walkFromAnchor: 'Along Southbank Centre',
      title: 'Catch Winter Light & St Paul’s glowing from Waterloo Bridge',
      why: 'Outdoor light installations and the best unobstructed dusk skyline view in central London.',
      intentTags: ['golden_6pm', 'river_buzz', 'big_art'],
      nominatedBy: '@AlexCulture',
      isFree: true
    },
    {
      id: 'sb-bfi-mediatheque',
      placeSlug: 'bfi-mediatheque',
      slot: 'Rainy-Day Secret',
      timeWindow: '11:00–20:00',
      walkFromAnchor: '4 min from Tate (280m)',
      title: 'Duck into BFI Mediatheque’s free private film booths',
      why: 'Sound-dampened viewing carrels with 10,000+ rare British films and TV archives — completely free.',
      intentTags: ['deep_quiet', 'big_art', 'hidden_lanes'],
      nominatedBy: '@AlexCulture',
      isFree: true
    },
    {
      id: 'sb-leake-street-tunnel',
      placeSlug: 'leake-street',
      slot: 'Hidden Energy',
      timeWindow: 'Anytime · Best after 17:00',
      walkFromAnchor: '6 min inland (400m)',
      title: 'Walk the 300m legal graffiti tunnel at Leake Street Arches',
      why: 'The walls change weekly with live spray-paint artists — plus indie subterranean bars under the tracks.',
      intentTags: ['hidden_walls', 'rooftop_buzz'],
      nominatedBy: '@AlexCulture',
      isFree: true
    },
    {
      id: 'sb-waterloo-books',
      placeSlug: 'waterloo-bookmarket',
      slot: 'Local Ritual',
      timeWindow: '10:00–18:00',
      walkFromAnchor: 'Under Waterloo Bridge',
      title: 'Browse the open-air antique book & print stalls under the arches',
      why: 'Sheltered from rain beneath the concrete span of Waterloo Bridge — vintage maps, classics and prints.',
      intentTags: ['hidden_lanes', 'misty_830', 'big_art'],
      nominatedBy: '@AlexCulture',
      isFree: true
    },
    {
      id: 'sb-lower-marsh-coffee',
      placeSlug: 'lower-marsh-se1',
      slot: 'Zero-Chain Street',
      timeWindow: '08:30–14:30',
      walkFromAnchor: '5 min inland from Waterloo',
      title: 'Grab a flat white on Lower Marsh instead of the station concourse',
      why: 'One of SE1’s last proper independent lunch and coffee streets — zero tourist-strip markup.',
      intentTags: ['hidden_lanes', 'misty_830', 'hidden_walls'],
      nominatedBy: '@AlexCulture',
      isFree: true
    }
  ],

  richmond: [
    {
      id: 'rm-coach-and-horses',
      placeSlug: 'coach-and-horses-tw9',
      slot: '60-Metre Detour',
      timeWindow: '12:00–22:30',
      walkFromAnchor: '60m across Richmond Green',
      title: 'Cross Richmond Green to The Coach & Horses (29 The Green)',
      why: '60 metres from the busiest Ted Lasso pub queues — proper pints, quiet tables and local character.',
      intentTags: ['georgian_green', 'fireside_pub'],
      nominatedBy: '@AlexCulture',
      isFree: true
    },
    {
      id: 'rm-paved-court-morning',
      placeSlug: 'paved-court-tw9',
      slot: 'Quiet Window',
      timeWindow: '09:15–10:30',
      walkFromAnchor: '2 min off George Street',
      title: 'Walk 3.5m-wide Paved Court as the independent shutters open',
      why: 'Georgian lane of independent bookshops, vintage watches and small cafés before midday footfall.',
      intentTags: ['paved_court', 'georgian_green', 'towpath_dawn'],
      nominatedBy: '@AlexCulture',
      isFree: true
    },
    {
      id: 'rm-petersham-towpath',
      placeSlug: 'petersham-meadows-tw9',
      slot: 'Local Ritual',
      timeWindow: '08:30–11:00',
      walkFromAnchor: '15 min flat Thames Path',
      title: 'Follow the flat river towpath to Petersham Meadows',
      why: 'Cattle-grazed meadows under Richmond Hill leading straight to Petersham Nurseries’ glasshouses.',
      intentTags: ['towpath_dawn', 'deer_park', 'glasshouse_calm'],
      nominatedBy: '@AlexCulture',
      isFree: true
    },
    {
      id: 'rm-hill-protected-view',
      placeSlug: 'terrace-gardens-richmond-hill',
      slot: 'What’s Vibing Now',
      timeWindow: '15:45–16:45 · Dusk',
      walkFromAnchor: '10 min up Richmond Hill',
      title: 'Stand at Terrace Gardens for England’s only legally protected view',
      why: 'Unbroken sweep of the Thames bend framed by ancient trees — golden light without paying a penny.',
      intentTags: ['hilltop_dusk', 'river_terraces', 'glasshouse_calm'],
      nominatedBy: '@AlexCulture',
      isFree: true
    },
    {
      id: 'rm-park-dawn-deer',
      slot: 'Insider Secret',
      timeWindow: '07:45–09:00',
      walkFromAnchor: '2 min from Richmond Gate',
      title: 'Enter Richmond Park via Richmond Gate at first light',
      why: 'Red deer grazing in low mist beneath ancient oaks before weekend cyclists and cars arrive.',
      intentTags: ['deer_park', 'towpath_dawn', 'glasshouse_calm'],
      nominatedBy: '@AlexCulture',
      isFree: true
    },
    {
      id: 'rm-heron-square-market',
      placeSlug: 'heron-square-market-tw9',
      slot: 'Dec Weekends',
      timeWindow: 'Sat & Sun · 10:30–16:00',
      walkFromAnchor: '2 min from Richmond Bridge',
      title: 'Browse Richmond Artisan Market at Heron Square',
      why: 'Free weekend market beside the river with independent makers, winter skincare, artisan jewellery, street food and fresh bakes.',
      intentTags: ['festive_artisan_markets', 'paved_court', 'georgian_green'],
      nominatedBy: '@AlexCulture',
      isFree: true
    },
    {
      id: 'rm-white-cross-tide',
      slot: 'River Moment',
      timeWindow: 'Check high tide',
      walkFromAnchor: '1 min from Richmond Bridge',
      title: 'Watch the Thames tide creep across the riverside terrace at White Cross',
      why: 'A classic West London quirk — the pub garden literally floods at spring high tide.',
      intentTags: ['river_terraces', 'fireside_pub', 'hilltop_dusk'],
      nominatedBy: '@AlexCulture',
      isFree: true
    }
  ],

  'fulham-putney': [
    {
      id: 'fp-putney-boathouses',
      placeSlug: 'putney-boathouse-row',
      slot: 'Quiet Window',
      timeWindow: '07:45–09:15',
      walkFromAnchor: '2 min west of Putney Bridge',
      title: 'Walk Putney Embankment as the rowing clubs launch at dawn',
      why: 'Victorian boathouses, glassy water and the historic Oxford–Cambridge Boat Race start line.',
      intentTags: ['rowing_water', 'pier_morning', 'quiet_waterfront'],
      nominatedBy: '@AlexCulture',
      isFree: true
    },
    {
      id: 'fp-fulham-palace-garden',
      placeSlug: 'fulham-palace-gardens',
      slot: '2-Min Detour',
      timeWindow: '10:00–16:30',
      walkFromAnchor: '4 min north in Bishop’s Park',
      title: 'Step inside Fulham Palace’s free walled botanical garden',
      why: 'A peaceful Tudor walled orchard and knot garden hidden just off the Thames Path.',
      intentTags: ['palace_park', 'palace_orchard', 'quiet_waterfront'],
      nominatedBy: '@AlexCulture',
      isFree: true
    },
    {
      id: 'fp-putney-bridge-dusk',
      placeSlug: 'putney-bridge-sunset-towpath',
      slot: 'What’s Vibing Now',
      timeWindow: '16:15–17:30 · Dusk',
      walkFromAnchor: 'Putney Bridge east walkway',
      title: 'Cross Putney Bridge at sunset looking west toward Barnes',
      why: 'Wide open West London skies with river lights reflecting off the arches and Fulham Pier.',
      intentTags: ['bridge_sunset', 'fulham_pier_food', 'boathouse_bar'],
      nominatedBy: '@AlexCulture',
      isFree: true
    },
    {
      id: 'fp-bishops-park-riverside',
      placeSlug: 'bishops-park-promenade',
      slot: 'Local Ritual',
      timeWindow: '09:00–12:00',
      walkFromAnchor: 'Direct on Thames Path',
      title: 'Stroll the plane-tree riverside promenade through Bishop’s Park',
      why: 'Flat, leafy Thames walk connecting Fulham Pier, Craven Cottage and Hammersmith.',
      intentTags: ['palace_park', 'pier_morning', 'quiet_waterfront'],
      nominatedBy: '@AlexCulture',
      isFree: true
    },
    {
      id: 'fp-fulham-pier-deck',
      placeSlug: 'fulham-pier-deck',
      slot: 'Waterfront Buzz',
      timeWindow: '12:00–21:00',
      walkFromAnchor: 'Fulham Riverside',
      title: 'Grab a riverside bench along the open timber deck at Fulham Pier',
      why: 'One of London’s newest riverfront spaces with open Thames views and independent food traders.',
      intentTags: ['fulham_pier_food', 'bridge_sunset', 'boathouse_bar'],
      nominatedBy: '@AlexCulture',
      isFree: true
    },
    {
      id: 'fp-winter-towpath-dusk',
      placeSlug: 'putney-bridge-sunset-towpath',
      slot: 'Dec Dusk',
      timeWindow: '15:30–16:30 · Winter',
      walkFromAnchor: '1 min from Fulham Pier',
      title: 'Follow the flat winter Thames towpath west toward Hammersmith',
      why: 'Crisp river air, historic rowing clubs lit up at dusk and wide open West London skies.',
      intentTags: ['palace_winter_walk', 'bridge_sunset', 'rowing_water'],
      nominatedBy: '@AlexCulture',
      isFree: true
    }
  ],

  'borough-bermondsey': [
    {
      id: 'bb-bermondsey-street-morning',
      placeSlug: 'bermondsey-street-indie',
      slot: 'Quiet Window',
      timeWindow: '08:30–10:00',
      walkFromAnchor: '6 min east of Borough Market',
      title: 'Start with a coffee along Bermondsey Street instead of Borough High St',
      why: 'Independent roasters, bakeries and zero chain storefronts — calm before lunchtime.',
      intentTags: ['arch_roasters', 'white_cube', 'cathedral_calm'],
      nominatedBy: '@AlexCulture',
      isFree: true
    },
    {
      id: 'bb-white-cube-free',
      placeSlug: 'white-cube-bermondsey',
      slot: 'Insider Secret',
      timeWindow: '10:00–18:00 · Tue–Sun',
      walkFromAnchor: 'On Bermondsey Street',
      title: 'Walk straight into White Cube Bermondsey (free contemporary art)',
      why: 'Museum-scale contemporary exhibitions inside a converted 1970s warehouse — zero entry fee.',
      intentTags: ['white_cube', 'cathedral_calm', 'arch_roasters'],
      nominatedBy: '@AlexCulture',
      isFree: true
    },
    {
      id: 'bb-maltby-ropewalk',
      placeSlug: 'maltby-street-ropewalk',
      slot: '10-Min Detour',
      timeWindow: 'Sat 10:00–17:00 · Sun 11:00–16:00',
      walkFromAnchor: '10 min east of Borough Market',
      title: 'Trade Borough Market’s crush for Maltby Street’s railway arches',
      why: 'Narrow bunting-strung ropewalk lined with small-batch bakers, tapas counters and wine vaults.',
      intentTags: ['maltby_arches', 'beer_mile', 'white_cube'],
      nominatedBy: '@AlexCulture',
      isFree: true
    },
    {
      id: 'bb-southwark-cathedral',
      placeSlug: 'southwark-cathedral-garden',
      slot: 'Acoustic Calm',
      timeWindow: '09:00–17:30',
      walkFromAnchor: '1 min beside Borough Market',
      title: 'Step into Southwark Cathedral’s quiet courtyard garden',
      why: 'Literally 30 seconds from Borough Market’s noise, yet completely hushed under Gothic stonework.',
      intentTags: ['cathedral_calm', 'borough_stalls', 'borough_feast'],
      nominatedBy: '@AlexCulture',
      isFree: true
    },
    {
      id: 'bb-shard-dusk-arches',
      slot: 'What’s Vibing Now',
      timeWindow: '17:00–19:30 · Dusk',
      walkFromAnchor: 'Stoney Street & Clink Street',
      title: 'Catch the Shard glowing above Borough’s Victorian iron viaducts',
      why: 'Classic old-meets-new London framing right as the market shutters drop and wine bars light up.',
      intentTags: ['shard_dusk', 'borough_feast', 'beer_mile'],
      nominatedBy: '@AlexCulture',
      isFree: true
    },
    {
      id: 'bb-borough-festive-morning',
      placeSlug: 'borough-market-morning',
      slot: 'Dec Mornings',
      timeWindow: '09:30–10:30 · Wed–Fri',
      walkFromAnchor: '2 min from London Bridge',
      title: 'Walk beneath Borough Market’s festive December garlands before the rush',
      why: 'See the Victorian ironwork dressed for winter with fresh pastries and mulled cider before midday crowds arrive.',
      intentTags: ['borough_festive_market', 'borough_stalls', 'borough_feast'],
      nominatedBy: '@AlexCulture',
      isFree: true
    }
  ],

  soho: [
    {
      id: 'sh-berwick-vinyl',
      placeSlug: 'berwick-street-records',
      slot: '2-Min Detour',
      timeWindow: '10:30–18:30',
      walkFromAnchor: '2 min south of Oxford Street',
      title: 'Crate-dig along Berwick Street’s independent record shops',
      why: 'Sister Ray and Reckless Records still anchor London’s legendary vinyl strip right off the main crowd.',
      intentTags: ['vinyl_streets', 'basement_jazz'],
      nominatedBy: '@AlexCulture',
      isFree: true
    },
    {
      id: 'sh-soho-square-9am',
      placeSlug: 'soho-square-bar-italia',
      slot: 'Quiet Window',
      timeWindow: '08:30–09:45',
      walkFromAnchor: '1 min off Oxford Street',
      title: 'Take a morning espresso into Soho Square before the West End wakes',
      why: 'The rare calm hour when Soho feels like a village — Italian espresso bars and birdsong.',
      intentTags: ['soho_morning', 'vinyl_streets'],
      nominatedBy: '@AlexCulture',
      isFree: true
    },
    {
      id: 'sh-kingly-court',
      placeSlug: 'kingly-court-w1',
      slot: 'Hidden Courtyard',
      timeWindow: '11:30–22:00',
      walkFromAnchor: '1 min off Carnaby Street',
      title: 'Slip through the archway into three-storey Kingly Court',
      why: 'Open-air courtyard packed with independent kitchens — sheltered from Oxford Street footfall.',
      intentTags: ['kingly_courtyard', 'neon_dusk'],
      nominatedBy: '@AlexCulture',
      isFree: true
    },
    {
      id: 'sh-chinatown-lanterns',
      placeSlug: 'gerrard-street-chinatown',
      slot: 'What’s Vibing Now',
      timeWindow: '17:30–22:30',
      walkFromAnchor: 'Gerrard Street & Wardour St',
      title: 'Walk Gerrard Street after dusk under the red lanterns',
      why: 'Glowing lanterns, bakery windows and late-night steam — unbeatable West End evening energy.',
      intentTags: ['chinatown_lanterns', 'neon_dusk', 'old_compton_bars'],
      nominatedBy: '@AlexCulture',
      isFree: true
    },
    {
      id: 'sh-old-compton-dusk',
      slot: 'Local Ritual',
      timeWindow: '18:00–23:00',
      walkFromAnchor: 'Heart of Soho W1',
      title: 'People-watch along Old Compton Street as theatre lights switch on',
      why: 'Historic Italian delis, neon theatre marquees and Soho’s liveliest evening street rhythm.',
      intentTags: ['west_end_stage', 'old_compton_bars', 'neon_dusk'],
      nominatedBy: '@AlexCulture',
      isFree: true
    },
    {
      id: 'sh-carnaby-winter-lights',
      placeSlug: 'photographers-gallery-carnaby',
      slot: 'Dec Dusk',
      timeWindow: '16:30–17:45 · Weekdays',
      walkFromAnchor: '2 min off Berwick Street',
      title: 'Walk under the Carnaby Street Christmas lights before evening crowds',
      why: 'Catch Soho’s signature winter light installation just after dusk, then duck 40 metres into Kingly Court.',
      intentTags: ['carnaby_winter_lights', 'kingly_courtyard', 'neon_dusk'],
      nominatedBy: '@AlexCulture',
      isFree: true
    }
  ],

  shoreditch: [
    {
      id: 'sd-arnold-circus',
      placeSlug: 'arnold-circus-e2',
      slot: 'Quiet Window',
      timeWindow: '08:30–11:00',
      walkFromAnchor: '3 min north of Redchurch St',
      title: 'Sit by the Victorian bandstand at Arnold Circus',
      why: 'A hushed raised garden circled by red-brick Arts & Crafts flats and independent neighbourhood cafés.',
      intentTags: ['arnold_circus_calm', 'redchurch_studios', 'columbia_morning'],
      nominatedBy: '@AlexCulture',
      isFree: true
    },
    {
      id: 'sd-redchurch-street',
      placeSlug: 'redchurch-street-studios',
      slot: '2-Min Detour',
      timeWindow: '10:30–18:00',
      walkFromAnchor: '3 min from Shoreditch High St',
      title: 'Browse Redchurch Street’s independent studios and ceramics',
      why: 'East London’s sharpest design strip — independent fashion, homeware and coffee with zero chain clutter.',
      intentTags: ['redchurch_studios', 'spitalfields_makers'],
      nominatedBy: '@AlexCulture',
      isFree: true
    },
    {
      id: 'sd-hanbury-murals',
      placeSlug: 'hanbury-street-murals',
      slot: 'Hidden Energy',
      timeWindow: 'Anytime · Daylight best',
      walkFromAnchor: 'Off Brick Lane',
      title: 'Hunt fresh large-scale street murals down Hanbury & Fashion Street',
      why: 'An open-air rotating gallery where international street artists repaint walls every few weeks.',
      intentTags: ['street_murals', 'brick_lane_spice'],
      nominatedBy: '@AlexCulture',
      isFree: true
    },
    {
      id: 'sd-columbia-road',
      placeSlug: 'columbia-road-e2',
      slot: 'What’s Vibing Now',
      timeWindow: 'Sundays 08:30–10:30 (or weekdays for shops)',
      walkFromAnchor: '7 min north of Shoreditch High St',
      title: 'Beat the midday crush at Columbia Road Flower Market at 8:30am',
      why: 'Buckets of eucalyptus, cockney stall calls and 60 independent Victorian shopfronts.',
      intentTags: ['columbia_morning', 'spitalfields_makers', 'arnold_circus_calm'],
      nominatedBy: '@AlexCulture',
      isFree: true
    },
    {
      id: 'sd-brick-lane-beigel',
      placeSlug: 'brick-lane-beigels-vintage',
      slot: 'Local Ritual',
      timeWindow: 'Open 24 hours',
      walkFromAnchor: '159 Brick Lane E1',
      title: 'Pick up a hot salt-beef or cream-cheese beigel on Brick Lane',
      why: 'A genuine East End institution since 1974 — best eaten warm while wandering the vintage alleys.',
      intentTags: ['brick_lane_spice', 'shoreditch_dusk', 'listening_rooftop'],
      nominatedBy: '@AlexCulture',
      isFree: true
    },
    {
      id: 'sd-columbia-christmas-wed',
      placeSlug: 'columbia-road-e2',
      slot: 'Dec Wednesdays',
      timeWindow: '17:00–21:00 · Dec Weds',
      walkFromAnchor: '8 min from Redchurch Street',
      title: 'Catch Columbia Road Christmas Wednesdays with carols & late-night shops',
      why: 'Fairy-lit Victorian independent shopfronts, live carol singing, makers and mulled wine every Wednesday in December.',
      intentTags: ['columbia_christmas_night', 'columbia_morning', 'spitalfields_makers'],
      nominatedBy: '@AlexCulture',
      isFree: true
    }
  ]
};

/**
 * Dynamically rank a neighbourhood's non-bookable moment pool based on the user's Vibe Match pick IDs
 */
export function rankChecklistForUser(neighbourhoodId, pickIds = []) {
  const pool = ATMOSVIBE_CHECKLIST_POOLS[neighbourhoodId] || ATMOSVIBE_CHECKLIST_POOLS.southbank;
  if (!Array.isArray(pickIds) || pickIds.length === 0) return pool;
  const pickSet = new Set(pickIds);
  return [...pool].sort((a, b) => {
    const scoreA = (a.intentTags || []).reduce((acc, tag) => acc + (pickSet.has(tag) ? 1 : 0), 0);
    const scoreB = (b.intentTags || []).reduce((acc, tag) => acc + (pickSet.has(tag) ? 1 : 0), 0);
    return scoreB - scoreA;
  });
}
