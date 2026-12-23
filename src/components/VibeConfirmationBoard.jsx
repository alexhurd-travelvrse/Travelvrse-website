// src/components/VibeConfirmationBoard.jsx
// Unified 6-Slot Responsive Confirmation Board across ALL 6 London Neighbourhoods:
//   a) Vibe - Local Gem
//   b) Upgraded Stay (champagne highlight + Photos & Room Details + Add Dates)
//   c) Normal Stay (Photos & Room Details + Add Dates)
//   d) Hotel Onsite Attractions (rooftops, bars, spas & lounges)
//   e) Tour (local walks & experiences)
//   f) Music (neighbourhood Spotify soundtrack with inline Play/Pause)
//
// Responsive 3-Breakpoint Hybrid:
//   - Mobile (< 768px): 1-Column vertical stack (a -> f), horizontal touch-swipe inside each card + bottom sheets
//   - Tablet Portrait (768px - 1023px): 2-Column x 3-Row touch grid + bottom sheets
//   - Tablet Landscape & Desktop (>= 1024px): 3-Column x 2-Row Trip Board + right slide-over drawer + Sticky Trip Bar

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Heart,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Images,
  Play,
  Pause,
  ExternalLink,
  X,
  Box,
  Sparkles,
  Check,
  CheckCircle2,
  Clock,
  Coffee,
  Compass,
  Eye,
  Flame,
  HelpCircle,
  Leaf,
  MapPin,
  Music,
  Palette,
  RefreshCw,
  SlidersHorizontal,
  Star,
  Sun,
  TrendingUp,
  Users,
  Utensils
} from 'lucide-react';
import { useSpotifyPlayer } from '../context/SpotifyPlayerContext';
import { extractCoordsFromEvent, useTripBackpack } from '../context/TripBackpackContext';
import { normalizeSoundtrackCityKey, resolveVibeSoundtrack, triggerVibeHaptic } from '../services/vibeSoundtrackService';
import { buildNuiteeStorefrontUrl, rankPhotosByVibe } from '../services/nuiteeLiveFeedService';
import { trackCoreFunnelEvent } from '../services/vibeIntentTelemetry';
import { writeAtmosvibeIntent } from '../services/atmosvibeIntentService';
import {
  buildNeighbourhoodDiningAndBars,
  enrichToursWithBookingAndTrends,
  getDiningProfileById
} from '../data/londonExperiencesBookingRegistry';
import {
  buildDiningBookingUrl,
  buildTourBookingUrl,
  trackDiningBookingClick,
  trackTourBookingClick
} from '../services/experienceBookingService';
import { getScout3DForPlace, getScout3DForStay } from '../data/southBankScoutPins';
import QuickAnswerFitStrip from './QuickAnswerFitStrip';
import {
  ACOUSTIC_PREFERENCES,
  CANONICAL_MOODS,
  DISCOVERY_INTERESTS,
  INTENT_EVENTS,
  MOOD_ACCENTS,
  MOOD_INTENT_EVENTS,
  SCENE_PREFERENCES,
  STAY_AESTHETICS,
  STAY_EXCLUSION_TRAITS,
  getAvailableStayExclusions,
  getMoodAccent,
  isLocalEatItem,
  isNonTouristyGem,
  normaliseMoodId,
  rankItemsForLens
} from '../data/atmosvibeMoodTaxonomy';
import { getMoodPersonaQuiz, getPersonaRankLabel } from '../data/moodPersonaQuizzes';
import './VibeConfirmationBoard.css';

// Authentic Hotel Onsite Attractions catalog per London neighbourhood (Slot d)
const HOTEL_ONSITE_BY_NEIGHBOURHOOD = {
  southbank: [
    {
      id: '12th-knot-rooftop',
      name: '12th Knot Rooftop Bar',
      hotel: 'Sea Containers London',
      tag: 'Rooftop & Views',
      note: 'Candlelit Thames skyline cocktails on the 12th floor with live vinyl sets and wrap-around river terrace.',
      photo: 'https://static.cupid.travel/hotels/96912856.jpg',
      sceneId: 'sea-containers-lobby',
      vibeWalkUrl: '/destinations/london/south-bank/stays/sea-containers#step-inside-3d'
    },
    {
      id: 'agua-spa-se1',
      name: 'Agua Spa Sanctuary',
      hotel: 'Sea Containers London',
      tag: 'Wellness & Calm',
      note: 'Quiet subterranean Tom Dixon sanctuary with steam rooms, botanical treatments and serene relaxation pods.',
      photo: 'https://static.cupid.travel/hotels/37483771.jpg',
      sceneId: 'sea-containers-agua-spa',
      vibeWalkUrl: '/destinations/london/south-bank/stays/sea-containers#step-inside-3d'
    },
    {
      id: 'sea-containers-lobby-bar',
      name: 'Nautical Lobby & Lyaness Bar',
      hotel: 'Sea Containers London',
      tag: 'Design & Cocktails',
      note: 'Copper-hull lobby leading into Ryan Chetiyawardana\'s world-renowned riverfront cocktail bar.',
      photo: 'https://static.cupid.travel/hotels/209696632.jpg',
      sceneId: 'sea-containers-lobby',
      vibeWalkUrl: '/destinations/london/south-bank/stays/sea-containers#step-inside-3d'
    }
  ],
  richmond: [
    {
      id: 'petersham-river-terrace',
      name: 'The Petersham River Terrace',
      hotel: 'The Petersham Hotel',
      tag: 'Thames Panorama',
      note: 'Iconic dining room and sweeping balcony overlooking the exact bend of the Thames painted by Turner.',
      photo: 'https://static.cupid.travel/hotels/66613741.jpg',
      sceneId: 'richmond-thames-towpath',
      vibeWalkUrl: '/destinations/london/richmond/stays/the-petersham#step-inside-3d'
    },
    {
      id: 'richmond-hill-conservatory',
      name: '144 On The Hill & Snug Bar',
      hotel: 'Richmond Hill Hotel',
      tag: 'Georgian Lounge',
      note: 'Warm fireside lounge, afternoon tea conservatory and craft cocktails steps from Richmond Park gates.',
      photo: 'https://static.cupid.travel/hotels/178181010.jpg',
      sceneId: 'richmond-coach-and-horses',
      vibeWalkUrl: '/destinations/london/richmond/stays/harbour-hotel-richmond#step-inside-3d'
    }
  ],
  'fulham-putney': [
    {
      id: 'fulham-pier-terrace',
      name: 'Riverside Pier & Sunset Deck',
      hotel: 'Fulham Pier & SW6 Stays',
      tag: 'Waterfront Dining',
      note: 'Open-air Thameside dining terrace catching golden hour reflections across Putney Bridge.',
      photo: 'https://static.cupid.travel/hotels/74830471.jpg'
    },
    {
      id: 'putney-boathouse-bar',
      name: 'Embankment Boathouse Bar',
      hotel: 'Putney Riverside Stays',
      tag: 'Morning Espresso & Evening Wine',
      note: 'Early-morning rowers\' coffee window that shifts into a relaxed riverside wine bar at dusk.',
      photo: 'https://static.cupid.travel/hotels/103943041.jpg'
    }
  ],
  'borough-bermondsey': [
    {
      id: 'bermondsey-roastery-lounge',
      name: 'The Roastery & Arch Lounge',
      hotel: 'Bermondsey Boutique Stays',
      tag: 'Craft Coffee & Natural Wine',
      note: 'Small-batch coffee counter by morning and low-lit natural wine lounge once the market shutters drop.',
      photo: 'https://static.cupid.travel/hotels/ex_8ec35ff3_z.jpg'
    },
    {
      id: 'shard-skyline-terrace',
      name: 'Skyline Dusk Cocktail Lounge',
      hotel: 'London Bridge Stays',
      tag: 'Twilight Views',
      note: 'Intimate evening terrace framing The Shard and illuminated railway arches.',
      photo: 'https://static.cupid.travel/hotels/434734077.jpg'
    }
  ],
  soho: [
    {
      id: 'soho-vinyl-listening-bar',
      name: 'Subterranean Listening Lounge',
      hotel: 'Soho Boutique Stays',
      tag: 'Vinyl & Cocktails',
      note: 'Warm wood acoustics, curated Berwick Street vinyl shelves and late-night aperitifs.',
      photo: 'https://static.cupid.travel/hotels/86248099.jpg'
    },
    {
      id: 'soho-courtyard-terrace',
      name: 'Tucked-Away Courtyard Bar',
      hotel: 'Soho W1 Stays',
      tag: 'Hidden Oasis',
      note: 'Quiet lantern-lit courtyard sanctuary just off Old Compton Street.',
      photo: 'https://static.cupid.travel/hotels/ex_9c0503b9_z.jpg'
    }
  ],
  shoreditch: [
    {
      id: 'shoreditch-rooftop-deck',
      name: 'East End Rooftop Deck',
      hotel: 'Shoreditch Boutique Stays',
      tag: 'Skyline & Sundowners',
      note: 'Heated rooftop terrace with City skyline views, indie DJs and craft spritzes.',
      photo: 'https://static.cupid.travel/hotels/218329304.jpg'
    },
    {
      id: 'redchurch-design-lobby',
      name: 'Redchurch Living Room & Bar',
      hotel: 'Redchurch Street Stays',
      tag: 'Creative Hangout',
      note: 'Design-led lobby bar filled with local studio creatives, espresso by day and negronis by night.',
      photo: 'https://static.cupid.travel/hotels/185052473.jpg'
    }
  ]
};

function getDeviceBucket() {
  if (typeof window === 'undefined') return 'desktop';
  const w = window.innerWidth;
  if (w < 768) return 'mobile';
  if (w < 1024) return 'tablet_portrait';
  return 'desktop';
}

function getMoodIconComponent(moodId) {
  switch (moodId) {
    case 'unwind':
      return Leaf;
    case 'awe':
      return Eye;
    case 'play':
      return Flame;
    case 'connect':
      return Users;
    case 'nostalgia':
      return Compass;
    case 'curiosity':
      return MapPin;
    case 'expressive':
      return Palette;
    default:
      return Sparkles;
  }
}

function getTrendIconComponent(tagId = '') {
  if (/coffee|morning/i.test(tagId)) return Coffee;
  if (/park|green|quiet|walk|seasonal/i.test(tagId)) return Leaf;
  if (/food|drink|market|supper|festival/i.test(tagId)) return Coffee;
  if (/art|design|hotel|new/i.test(tagId)) return Palette;
  if (/music|night/i.test(tagId)) return Music;
  if (/rooftop|sunset|view/i.test(tagId)) return Sun;
  if (/hidden|gem|courtyard|indie|street/i.test(tagId)) return Compass;
  return TrendingUp;
}

const TREND_ICON_SHORT_LABELS = {
  slow_mornings: 'Slow Mornings',
  indie_shops: 'Indie Shops',
  rooftop_sunset_views: 'Rooftops',
  quiet_escapes: 'Quiet Escapes',
  late_night_music: 'Live Music',
  great_coffee: 'Coffee',
  art_culture: 'Art & Culture',
  design_led_hotels: 'Design Stays',
  waterfront_riverside: 'Riverside',
  hidden_courtyards: 'Courtyards',
  food_drink_finds: 'Food & Drink',
  street_art_urban_culture: 'Street Art',
  wellness_reset: 'Wellness',
  parks_green_spaces: 'Parks',
  hidden_gems: 'Hidden Gems',
  seasonal_walks_views: 'Seasonal Walks',
  new_noteworthy: 'New & Hot',
  whats_on_art_exhibitions: 'Exhibitions',
  popups_supper_clubs: 'Pop-Ups',
  festivals_local_markets: 'Markets'
};

function getLikesKey(slug) {
  return `travelvrse_vcb_likes_v1_${slug}`;
}

function formatShortDate(iso) {
  if (!iso) return '';
  try {
    const d = new Date(`${iso}T12:00:00`);
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  } catch {
    return iso;
  }
}

export default function VibeConfirmationBoard({
  slug = 'south-bank',
  cityKey = 'southbank',
  cityName = 'South Bank',
  postcode = 'SE1',
  matchSlug = 'south-bank',
  hubH1 = '',
  quickAnswer = '',
  loveThisIf = '',
  skipThisIf = '',
  nonTouristyZones = null,
  tribes = [],
  quiz = [],
  picks = [],
  gems = [],
  stays = [],
  tours = [],
  heroPhoto = '/media/southbank/southbank-hero-sunlit.jpg?v=3',
  liveHotelsById = {},
  tripContext = { checkin: '', checkout: '', nights: 2, guests: 2 },
  loadingRates = false,
  onUpdateTrip,
  trendSignal = null,
  activeTrendTag = null,
  activeTrendTags: controlledTrendTags = undefined,
  onSelectTrendTag = null,
  onToggleTrendTag = null,
  beforeGridSlot = null,
  layoutMode = 'classic',
  surfacedMoods = [],
  activeMood: controlledMood = null,
  activeMoods: controlledMoods = undefined,
  moodSource = null,
  onSelectMood = null,
  onToggleMood = null,
  scenePreference: controlledScene = undefined,
  onSelectScenePreference = null,
  discoveryInterest: controlledInterest = undefined,
  onSelectDiscoveryInterest = null,
  stayAesthetic: controlledAesthetic = undefined,
  onSelectStayAesthetic = null,
  acousticPreference: controlledAcoustic = undefined,
  onSelectAcousticPreference = null,
  excludedTraits: controlledExcluded = undefined,
  onToggleExcludedTrait = null,
  onConfirmMood = null,
  hasMatched = false,
  provisionalProfile = null,
  onApplySavedMatch = null,
  onResetAllFilters = null,
  onOpenVibeMatch = null,
  onOpen3DScene = null,
  theme = 'vibrant'
}) {
  const isDestinationDeck = layoutMode === 'destination';
  const spotifyPlayer = useSpotifyPlayer();
  const tripBackpack = useTripBackpack();
  const [hasScrolledPastHero, setHasScrolledPastHero] = useState(false);

  useEffect(() => {
    if (!isDestinationDeck || typeof window === 'undefined') {
      setHasScrolledPastHero(true);
      return;
    }
    const onScroll = () => setHasScrolledPastHero(window.scrollY > 220);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isDestinationDeck]);

  // Swappable index per slot (a -> f + tribes/quiz) + swap counters for BI telemetry
  const [slotIdx, setSlotIdx] = useState({
    vibe_gem: 0,
    upgraded_stay: 0,
    normal_stay: stays.length > 1 ? 1 : 0,
    hotel_onsite: 0,
    tour: 0,
    music: 0,
    tribe: 0,
    quiz: 0
  });
  const [swapCounts, setSwapCounts] = useState({
    vibe_gem: 0,
    upgraded_stay: 0,
    normal_stay: 0,
    hotel_onsite: 0,
    tour: 0,
    music: 0,
    tribe: 0,
    quiz: 0
  });
  const [quizAnswers, setQuizAnswers] = useState({});

  // Persistent Like state across all 6 cards
  const [likedMap, setLikedMap] = useState(() => {
    if (typeof window === 'undefined') return {};
    try {
      const raw = window.localStorage.getItem(getLikesKey(slug));
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    setQuizAnswers({});
    if (typeof window === 'undefined') return;
    try {
      const raw = window.localStorage.getItem(getLikesKey(slug));
      setLikedMap(raw ? JSON.parse(raw) : {});
    } catch {
      setLikedMap({});
    }
  }, [slug]);

  // Selected stay tier for Sticky Trip Bar ('upgraded' | 'normal')
  const [selectedTier, setSelectedTier] = useState('upgraded');

  // Interactive Drawers / Sheets
  const [hotelDrawer, setHotelDrawer] = useState(null); // { tier: 'upgraded' | 'normal', photoIdx: 0 }
  const [gemDrawer, setGemDrawer] = useState(null); // active local gem object for Vibe Signature Sheet
  const [tourDrawer, setTourDrawer] = useState(null); // active tour object for Vibe Signature Sheet
  const [showDatesSheet, setShowDatesSheet] = useState(false);
  const [internalMood, setInternalMood] = useState(null);
  const [internalMoods, setInternalMoods] = useState([]);
  const [internalTrendTags, setInternalTrendTags] = useState([]);
  const [internalScene, setInternalScene] = useState('balanced');
  const [internalInterest, setInternalInterest] = useState(null);
  const [internalAesthetic, setInternalAesthetic] = useState(null);
  const [internalAcoustic, setInternalAcoustic] = useState(null);
  const [internalExcluded, setInternalExcluded] = useState([]);
  const [showFiltersDrawer, setShowFiltersDrawer] = useState(false);

  const selectedMoodIds = useMemo(() => {
    const rawList = Array.isArray(controlledMoods)
      ? controlledMoods
      : Array.isArray(controlledMood)
        ? controlledMood
        : (onToggleMood || onSelectMood)
          ? (controlledMood ? [controlledMood] : [])
          : (internalMoods.length > 0 ? internalMoods : (internalMood ? [internalMood] : []));
    const seen = new Set();
    const out = [];
    rawList.forEach((raw) => {
      const norm = normaliseMoodId(raw);
      if (norm && !seen.has(norm)) {
        seen.add(norm);
        out.push(norm);
      }
    });
    return out;
  }, [controlledMoods, controlledMood, onToggleMood, onSelectMood, internalMoods, internalMood]);

  const activeMood = selectedMoodIds[selectedMoodIds.length - 1] || null;
  const normMoodId = activeMood;
  const selectedMoodObjs = useMemo(
    () =>
      selectedMoodIds
        .map((id) => surfacedMoods.find((m) => m.id === id) || CANONICAL_MOODS[id] || null)
        .filter(Boolean),
    [surfacedMoods, selectedMoodIds]
  );
  const activeMoodObj = selectedMoodObjs[selectedMoodObjs.length - 1] || null;
  const activeAccent = useMemo(() => getMoodAccent(normMoodId), [normMoodId]);

  const effectiveScene =
    controlledScene !== undefined ? (controlledScene || 'balanced') : internalScene;
  const effectiveInterest =
    controlledInterest !== undefined ? controlledInterest : internalInterest;
  const effectiveAesthetic =
    controlledAesthetic !== undefined ? controlledAesthetic : internalAesthetic;
  const effectiveAcoustic =
    controlledAcoustic !== undefined ? controlledAcoustic : internalAcoustic;
  const effectiveExcluded = useMemo(
    () =>
      controlledExcluded !== undefined
        ? (Array.isArray(controlledExcluded) ? controlledExcluded : [])
        : internalExcluded,
    [controlledExcluded, internalExcluded]
  );

  // Touch swipe tracker per card (horizontal swap inside card without blocking vertical scroll)
  const touchStartRef = useRef({ x: 0, y: 0 });
  const staysRailRef = useRef(null);
  const gemsRailRef = useRef(null);
  const diningRailRef = useRef(null);
  const toursRailRef = useRef(null);
  const [diningScopeFilter, setDiningScopeFilter] = useState('all');

  const scrollRail = (railRef, dir) => {
    const el = railRef?.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(280, Math.round(el.clientWidth * 0.72)), behavior: 'smooth' });
  };

  // Normalise all 6 slot arrays cleanly
  const gemItems = useMemo(() => {
    if (Array.isArray(gems) && gems.length > 0) return gems;
    return [
      {
        id: `${slug}-local-gem`,
        name: `${cityName} Local Makers & Lanes`,
        tagline: `Independent zero-chain stops 2 minutes off the main strip in ${cityName}.`,
        photo: heroPhoto,
        walkTime: '2 min walk'
      }
    ];
  }, [gems, slug, cityName, heroPhoto]);

  const stayItems = useMemo(() => {
    if (Array.isArray(stays) && stays.length > 0) return stays;
    return [];
  }, [stays]);

  const onsiteItems = useMemo(() => {
    const stayVenues = (stays || []).flatMap((stay) =>
      (stay.onsiteVenues || []).map((v) => {
        const mappedSceneId =
          v.sceneId ||
          (/spa|agua/i.test(`${v.id || ''} ${v.name || ''}`)
            ? 'sea-containers-agua-spa'
            : getScout3DForStay(slug, stay.id)?.primaryScene?.id || null);
        return {
          ...v,
          hotel: stay.name,
          sceneId: mappedSceneId,
          vibeWalkUrl: v.vibeWalkUrl || (stay.vibeWalk?.enabled ? stay.vibeWalk.url : null)
        };
      })
    );
    if (stayVenues.length > 0) return stayVenues;
    const key = HOTEL_ONSITE_BY_NEIGHBOURHOOD[cityKey]
      ? cityKey
      : HOTEL_ONSITE_BY_NEIGHBOURHOOD[slug]
        ? slug
        : 'southbank';
    return HOTEL_ONSITE_BY_NEIGHBOURHOOD[key];
  }, [stays, cityKey, slug]);

  const tourItems = useMemo(() => {
    if (Array.isArray(tours) && tours.length > 0) return tours;
    return [
      {
        id: `${slug}-walking-tour`,
        name: `${cityName} Insider Architecture & Food Walk`,
        duration: '2.5 hrs · Small Group',
        price: 38,
        summary: `Explore hidden alleys, independent makers and local stories with a verified ${cityName} guide.`,
        photo: heroPhoto
      }
    ];
  }, [tours, slug, cityName, heroPhoto]);

  const musicItems = useMemo(() => {
    const calmTrack = resolveVibeSoundtrack(cityKey, 'calm');
    const buzzTrack = resolveVibeSoundtrack(cityKey, 'buzz');
    return [
      {
        id: `${cityKey}-calm`,
        moodKey: 'calm',
        title: calmTrack?.title || `${cityName} (${postcode}) · Morning Calm`,
        subtitle: calmTrack?.subtitle || `Soundtrack curated for quiet morning walks in ${cityName}.`,
        moodLabel: calmTrack?.moodLabel || `${postcode} Calm`,
        playlistUrl: calmTrack?.playlistUrl || 'https://open.spotify.com',
        photo: heroPhoto
      },
      {
        id: `${cityKey}-buzz`,
        moodKey: 'buzz',
        title: buzzTrack?.title || `${cityName} (${postcode}) · Golden Hour & Dusk`,
        subtitle: buzzTrack?.subtitle || `Evening rhythm curated for rooftops and late-night spots in ${cityName}.`,
        moodLabel: buzzTrack?.moodLabel || `${postcode} After-Dark`,
        playlistUrl: buzzTrack?.playlistUrl || 'https://open.spotify.com',
        photo: onsiteItems[0]?.photo || heroPhoto
      }
    ];
  }, [cityKey, cityName, postcode, heroPhoto, onsiteItems]);

  // Active trend config (supports single or multi-select Trending Vibe icons)
  const selectedTrendIds = useMemo(() => {
    if (Array.isArray(controlledTrendTags)) return Array.from(new Set(controlledTrendTags.filter(Boolean)));
    if (onToggleTrendTag || onSelectTrendTag) return activeTrendTag ? [activeTrendTag] : [];
    return internalTrendTags.length > 0 ? internalTrendTags : (activeTrendTag ? [activeTrendTag] : []);
  }, [controlledTrendTags, onToggleTrendTag, onSelectTrendTag, activeTrendTag, internalTrendTags]);

  const selectedTrendObjs = useMemo(() => {
    if (!trendSignal?.topTrendingTags || selectedTrendIds.length === 0) return [];
    return trendSignal.topTrendingTags.filter((t) => selectedTrendIds.includes(t.tagId));
  }, [trendSignal, selectedTrendIds]);

  const activeTrendObj = selectedTrendObjs[selectedTrendObjs.length - 1] || null;
  const effectiveActiveTag = selectedTrendIds[selectedTrendIds.length - 1] || trendSignal?.topTrendingTags?.[0]?.tagId || null;

  const availableExclusions = useMemo(
    () => getAvailableStayExclusions(stayItems),
    [stayItems]
  );

  const nonTouristySlugSet = useMemo(
    () =>
      new Set(
        (nonTouristyZones?.items || [])
          .map((z) => z.href?.split('/').pop())
          .filter(Boolean)
      ),
    [nonTouristyZones]
  );

  const activeTrendTagIds = useMemo(
    () => selectedTrendObjs.map((t) => t.tagId).filter(Boolean),
    [selectedTrendObjs]
  );

  const diningItems = useMemo(
    () => buildNeighbourhoodDiningAndBars({ slug, stays, gems, heroPhoto }),
    [slug, stays, gems, heroPhoto]
  );

  const scopedDiningItems = useMemo(
    () => (diningScopeFilter === 'all' ? diningItems : diningItems.filter((d) => d.venueScope === diningScopeFilter)),
    [diningItems, diningScopeFilter]
  );

  const enrichedTourItems = useMemo(
    () => enrichToursWithBookingAndTrends(tourItems),
    [tourItems]
  );

  // Deterministic lens-ranked inventory for Destination Deck & Classic Board
  const rankedGems = useMemo(
    () =>
      rankItemsForLens(gemItems, {
        moods: selectedMoodObjs,
        preferredTrendIds: selectedTrendObjs.map((t) => t.slotPreferences?.vibe_gem).filter(Boolean),
        activeTrendTagIds,
        scenePreference: effectiveScene,
        interestTag: effectiveInterest,
        nonTouristySlugs: nonTouristySlugSet,
        slotType: 'gem'
      }),
    [gemItems, selectedMoodObjs, selectedTrendObjs, activeTrendTagIds, effectiveScene, effectiveInterest, nonTouristySlugSet]
  );

  const rankedStays = useMemo(
    () =>
      rankItemsForLens(stayItems, {
        moods: selectedMoodObjs,
        preferredTrendIds: selectedTrendObjs
          .flatMap((t) => [t.slotPreferences?.upgraded_stay, t.slotPreferences?.normal_stay])
          .filter(Boolean),
        activeTrendTagIds,
        scenePreference: effectiveScene,
        interestTag: effectiveInterest,
        stayAesthetic: effectiveAesthetic,
        acousticPreference: effectiveAcoustic,
        excludedTraits: effectiveExcluded,
        slotType: 'stay'
      }),
    [
      stayItems,
      selectedMoodObjs,
      selectedTrendObjs,
      activeTrendTagIds,
      effectiveScene,
      effectiveInterest,
      effectiveAesthetic,
      effectiveAcoustic,
      effectiveExcluded
    ]
  );

  const rankedDining = useMemo(
    () =>
      rankItemsForLens(scopedDiningItems, {
        moods: selectedMoodObjs,
        preferredTrendIds: selectedTrendObjs
          .flatMap((t) => [t.slotPreferences?.hotel_onsite, t.slotPreferences?.vibe_gem])
          .filter(Boolean),
        activeTrendTagIds,
        scenePreference: effectiveScene,
        interestTag: effectiveInterest,
        slotType: 'dining'
      }),
    [scopedDiningItems, selectedMoodObjs, selectedTrendObjs, activeTrendTagIds, effectiveScene, effectiveInterest]
  );

  const rankedTours = useMemo(
    () =>
      rankItemsForLens(enrichedTourItems, {
        moods: selectedMoodObjs,
        preferredTrendIds: selectedTrendObjs.map((t) => t.slotPreferences?.tour).filter(Boolean),
        activeTrendTagIds,
        scenePreference: effectiveScene,
        interestTag: effectiveInterest,
        slotType: 'tour'
      }),
    [enrichedTourItems, selectedMoodObjs, selectedTrendObjs, activeTrendTagIds, effectiveScene, effectiveInterest]
  );

  const rankedMusicItems = useMemo(() => {
    if (!activeMoodObj?.musicMood) return musicItems;
    const matchIdx = musicItems.findIndex((m) => m.moodKey === activeMoodObj.musicMood);
    if (matchIdx <= 0) return musicItems;
    return [musicItems[matchIdx], ...musicItems.filter((_, idx) => idx !== matchIdx)];
  }, [musicItems, activeMoodObj]);

  const displayGemItems = rankedGems.items;
  const displayStayItems = rankedStays.items;
  const displayDiningItems = rankedDining.items;
  const displayTourItems = rankedTours.items;
  const displayMusicItems = rankedMusicItems;

  // Helper to resolve stay visuals, live Nuitée rate, and tier details
  const resolveStayCard = (stay, tier) => {
    if (!stay) return null;
    const live = liveHotelsById[stay.id] || {};
    const rawPhotos = (live.photos && live.photos.length > 0)
      ? live.photos
      : (stay.photos && stay.photos.length > 0)
        ? stay.photos
        : [{ url: stay.image || stay.photo || heroPhoto, caption: stay.name }];
    const rankedPhotos = rankPhotosByVibe ? rankPhotosByVibe(rawPhotos, picks) : rawPhotos;
    const isUpgraded = tier === 'upgraded' && !isDestinationDeck;
    // Dynamic Aesthetic / Mood / Vibe-Matched Photography (honest match only — never fake a label!)
    let selectedPhoto = rankedPhotos[isUpgraded && rankedPhotos.length > 1 ? 1 : 0] || rankedPhotos[0];
    let vibePhotoLabel = null;
    if (isDestinationDeck && rankedPhotos.length > 0) {
      const pickPhotoByKeywords = (kws) => {
        if (!Array.isArray(kws) || kws.length === 0) return null;
        return (
          rankedPhotos.find((p) => {
            const cap = String(p?.caption || '').toLowerCase();
            return cap && kws.some((kw) => cap.includes(kw));
          }) || null
        );
      };
      const aestheticObj = effectiveAesthetic ? STAY_AESTHETICS[effectiveAesthetic] : null;
      const aestheticPhoto = aestheticObj ? pickPhotoByKeywords(aestheticObj.photoKeywords) : null;
      let matchedPhotoMood = null;
      let moodPhoto = null;
      if (!aestheticPhoto && selectedMoodObjs.length > 0) {
        for (let i = selectedMoodObjs.length - 1; i >= 0; i -= 1) {
          const cand = pickPhotoByKeywords(selectedMoodObjs[i].photoKeywords);
          if (cand) {
            matchedPhotoMood = selectedMoodObjs[i];
            moodPhoto = cand;
            break;
          }
        }
      }
      let matchedPhotoTrend = null;
      let trendPhoto = null;
      if (!aestheticPhoto && !moodPhoto && selectedTrendObjs.length > 0) {
        for (let i = selectedTrendObjs.length - 1; i >= 0; i -= 1) {
          const cand = pickPhotoByKeywords(selectedTrendObjs[i].photoKeywords);
          if (cand) {
            matchedPhotoTrend = selectedTrendObjs[i];
            trendPhoto = cand;
            break;
          }
        }
      }
      if (aestheticPhoto) {
        selectedPhoto = aestheticPhoto;
        vibePhotoLabel = `Showing for: ${aestheticObj.shortLabel}`;
      } else if (moodPhoto && matchedPhotoMood) {
        selectedPhoto = moodPhoto;
        vibePhotoLabel = `Showing for: ${matchedPhotoMood.label}`;
      } else if (trendPhoto && matchedPhotoTrend) {
        selectedPhoto = trendPhoto;
        vibePhotoLabel = `Showing for: ${matchedPhotoTrend.tag?.label || matchedPhotoTrend.tagId}`;
      } else {
        selectedPhoto = rankedPhotos[0];
      }
    }
    const baseRate = Number(live.liveRate || live.retailRate || stay.fallbackRetail || stay.nightlyRate || stay.indicativeRate || 245);
    const nightlyRate = isUpgraded ? Math.round(baseRate * 1.28) : baseRate;
    const roomTitle = isUpgraded
      ? (stay.upgradedRoomName || 'River / City View Balcony Suite')
      : (live.roomName || stay.roomDetails?.roomType || stay.bestFor || 'Signature Boutique Double');
    const perks = isUpgraded
      ? ['Upper-floor panoramic view', 'Late 1pm check-out & welcome pour', 'Priority rooftop / lounge seating']
      : ['Verified acoustic quiet room', 'Flexible cancellation available', 'Steps from top local gems'];

    return {
      ...stay,
      tier,
      nightlyRate,
      totalRate: nightlyRate * (tripContext.nights || 2),
      isLiveRate: Boolean(live.isLiveRate || live.liveRate || live.retailRate),
      roomTitle,
      perks,
      photos: rankedPhotos,
      vibePhotoLabel,
      heroImg: selectedPhoto?.url || rankedPhotos[0]?.url || heroPhoto
    };
  };

  // Single deterministic lens effect synchronizing Mood, Scene Dial, Interests & Stay Refinement
  useEffect(() => {
    const findIdx = (arr, targetId, key = 'id') => {
      if (!targetId || !Array.isArray(arr) || arr.length === 0) return 0;
      const idx = arr.findIndex((item) => item?.[key] === targetId);
      return idx >= 0 ? idx : 0;
    };

    const hasDiscoveryLens =
      Boolean(activeMoodObj) ||
      (Boolean(effectiveScene) && effectiveScene !== 'balanced') ||
      Boolean(effectiveInterest);
    const hasStayLens =
      Boolean(activeMoodObj) ||
      (Boolean(effectiveScene) && effectiveScene !== 'balanced') ||
      Boolean(effectiveAesthetic) ||
      Boolean(effectiveAcoustic) ||
      effectiveExcluded.length > 0;

    if (hasDiscoveryLens || hasStayLens) {
      const prefs = activeTrendObj?.slotPreferences || {};
      setSlotIdx((prev) => ({
        ...prev,
        vibe_gem: hasDiscoveryLens ? 0 : findIdx(displayGemItems, prefs.vibe_gem),
        upgraded_stay: hasStayLens ? 0 : findIdx(displayStayItems, prefs.upgraded_stay),
        normal_stay: hasStayLens
          ? (displayStayItems.length > 1 ? 1 : 0)
          : findIdx(displayStayItems, prefs.normal_stay),
        hotel_onsite: findIdx(onsiteItems, prefs.hotel_onsite),
        tour: hasDiscoveryLens ? 0 : findIdx(displayTourItems, prefs.tour),
        music: activeMoodObj ? 0 : findIdx(displayMusicItems, prefs.music, 'moodKey')
      }));
      return;
    }

    if (activeTrendObj?.slotPreferences) {
      const prefs = activeTrendObj.slotPreferences;
      setSlotIdx((prev) => ({
        ...prev,
        vibe_gem: findIdx(displayGemItems, prefs.vibe_gem),
        upgraded_stay: findIdx(displayStayItems, prefs.upgraded_stay),
        normal_stay: findIdx(displayStayItems, prefs.normal_stay),
        hotel_onsite: findIdx(onsiteItems, prefs.hotel_onsite),
        tour: findIdx(displayTourItems, prefs.tour),
        music: findIdx(displayMusicItems, prefs.music, 'moodKey')
      }));
      return;
    }

    setSlotIdx((prev) => ({
      ...prev,
      vibe_gem: 0,
      upgraded_stay: 0,
      normal_stay: displayStayItems.length > 1 ? 1 : 0,
      hotel_onsite: 0,
      tour: 0,
      music: 0
    }));
  }, [
    slug,
    activeMood,
    activeMoodObj,
    effectiveScene,
    effectiveInterest,
    effectiveAesthetic,
    effectiveAcoustic,
    effectiveExcluded,
    activeTrendTag,
    activeTrendObj,
    displayGemItems,
    displayStayItems,
    onsiteItems,
    displayTourItems,
    displayMusicItems
  ]);

  const handleSelectMood = (moodId, { forceConfirm = false } = {}) => {
    triggerVibeHaptic('tap');
    if (isDestinationDeck) {
      if (moodId === null) {
        if (onToggleMood) onToggleMood(null, 'user');
        else if (onSelectMood) onSelectMood(null, 'user');
        else {
          setInternalMood(null);
          setInternalMoods([]);
        }
        return;
      }
      const norm = normaliseMoodId(moodId);
      if (!norm) return;
      const wasActive = selectedMoodIds.includes(norm);
      if (onToggleMood) {
        onToggleMood(norm, 'user', { replace: forceConfirm });
      } else if (onSelectMood) {
        onSelectMood(!forceConfirm && wasActive ? null : norm, 'user');
      } else {
        setInternalMoods((prev) =>
          forceConfirm ? [norm] : (prev.includes(norm) ? prev.filter((id) => id !== norm) : [...prev, norm])
        );
      }
      if (!forceConfirm && wasActive) return;

      const moodDef = surfacedMoods.find((m) => m.id === norm) || CANONICAL_MOODS[norm];
      try {
        writeAtmosvibeIntent({
          eventType: INTENT_EVENTS.MODE_CONFIRMED,
          moodEventType: MOOD_INTENT_EVENTS.preference,
          cityKey,
          neighbourhoodSlug: slug,
          activeTrendTag: effectiveActiveTag,
          activeMood: norm,
          moodSource: 'user',
          slot: 'mood_lens',
          entityId: norm,
          entityName: moodDef?.label || norm
        });
      } catch {
        /* ignore telemetry storage errors */
      }
      return;
    }

    const nextMood = moodId === null ? null : (!forceConfirm && normMoodId === moodId ? null : moodId);
    if (onSelectMood) {
      onSelectMood(nextMood, 'user');
    } else {
      setInternalMood(nextMood);
    }
    if (!nextMood) return;

    const moodDef = surfacedMoods.find((m) => m.id === nextMood) || CANONICAL_MOODS[normaliseMoodId(nextMood)];
    try {
      writeAtmosvibeIntent({
        eventType: INTENT_EVENTS.MODE_CONFIRMED,
        moodEventType: MOOD_INTENT_EVENTS.preference,
        cityKey,
        neighbourhoodSlug: slug,
        activeTrendTag: effectiveActiveTag,
        activeMood: nextMood,
        moodSource: 'user',
        slot: 'mood_lens',
        entityId: nextMood,
        entityName: moodDef?.label || nextMood
      });
    } catch {
      /* ignore telemetry storage errors */
    }
  };

  const handleSelectScene = (sceneId) => {
    triggerVibeHaptic('tap');
    const nextScene = sceneId || 'balanced';
    if (onSelectScenePreference) {
      onSelectScenePreference(nextScene);
    } else {
      setInternalScene(nextScene);
    }
    try {
      writeAtmosvibeIntent({
        eventType: INTENT_EVENTS.SCENE_PREFERENCE_SELECTED,
        cityKey,
        neighbourhoodSlug: slug,
        activeTrendTag: effectiveActiveTag,
        activeMood: normMoodId || null,
        scenePreference: nextScene,
        slot: 'scene_dial',
        entityId: nextScene,
        entityName: SCENE_PREFERENCES[nextScene]?.label || nextScene
      });
    } catch {
      /* ignore telemetry storage errors */
    }
  };

  const handleSelectInterest = (interestId) => {
    triggerVibeHaptic('tap');
    const nextInterest = effectiveInterest === interestId ? null : interestId;
    if (onSelectDiscoveryInterest) {
      onSelectDiscoveryInterest(nextInterest);
    } else {
      setInternalInterest(nextInterest);
    }
    try {
      writeAtmosvibeIntent({
        eventType: INTENT_EVENTS.INTEREST_TAG_SELECTED,
        cityKey,
        neighbourhoodSlug: slug,
        activeTrendTag: effectiveActiveTag,
        activeMood: normMoodId || null,
        interestTag: nextInterest,
        slot: 'discovery_interest',
        entityId: nextInterest || 'all',
        entityName: nextInterest ? DISCOVERY_INTERESTS[nextInterest]?.label || nextInterest : 'All'
      });
    } catch {
      /* ignore telemetry storage errors */
    }
  };

  const handleSelectAesthetic = (aesId) => {
    triggerVibeHaptic('tap');
    const nextAes = effectiveAesthetic === aesId ? null : aesId;
    if (onSelectStayAesthetic) {
      onSelectStayAesthetic(nextAes);
    } else {
      setInternalAesthetic(nextAes);
    }
    try {
      writeAtmosvibeIntent({
        eventType: INTENT_EVENTS.STAY_AESTHETIC_SELECTED,
        cityKey,
        neighbourhoodSlug: slug,
        activeTrendTag: effectiveActiveTag,
        activeMood: normMoodId || null,
        stayAesthetic: nextAes,
        slot: 'stay_aesthetic',
        entityId: nextAes || 'all',
        entityName: nextAes ? STAY_AESTHETICS[nextAes]?.label || nextAes : 'All'
      });
    } catch {
      /* ignore telemetry storage errors */
    }
  };

  const handleSelectAcoustic = (acId) => {
    triggerVibeHaptic('tap');
    const nextAc = effectiveAcoustic === acId ? null : acId;
    if (onSelectAcousticPreference) {
      onSelectAcousticPreference(nextAc);
    } else {
      setInternalAcoustic(nextAc);
    }
    try {
      writeAtmosvibeIntent({
        eventType: INTENT_EVENTS.ACOUSTIC_PREFERENCE_SELECTED,
        cityKey,
        neighbourhoodSlug: slug,
        activeTrendTag: effectiveActiveTag,
        activeMood: normMoodId || null,
        acousticPreference: nextAc,
        slot: 'acoustic_preference',
        entityId: nextAc || 'any',
        entityName: nextAc ? ACOUSTIC_PREFERENCES[nextAc]?.label || nextAc : 'Any'
      });
    } catch {
      /* ignore telemetry storage errors */
    }
  };

  const handleToggleExclusion = (traitId) => {
    triggerVibeHaptic('tap');
    const nextList = effectiveExcluded.includes(traitId)
      ? effectiveExcluded.filter((t) => t !== traitId)
      : [...effectiveExcluded, traitId];
    if (onToggleExcludedTrait) {
      onToggleExcludedTrait(traitId);
    } else {
      setInternalExcluded(nextList);
    }
    try {
      writeAtmosvibeIntent({
        eventType: INTENT_EVENTS.STAY_EXCLUSION_TOGGLED,
        cityKey,
        neighbourhoodSlug: slug,
        activeTrendTag: effectiveActiveTag,
        activeMood: normMoodId || null,
        excludedTraits: nextList,
        slot: 'stay_exclusion',
        entityId: traitId,
        entityName: STAY_EXCLUSION_TRAITS[traitId]?.label || traitId
      });
    } catch {
      /* ignore telemetry storage errors */
    }
  };

  const handleSelectTrendPill = (tagId) => {
    triggerVibeHaptic('tap');
    if (isDestinationDeck) {
      const nextTag = tagId || null;
      const wasActive = Boolean(nextTag && selectedTrendIds.includes(nextTag));
      const matchedTrend = nextTag ? trendSignal?.topTrendingTags?.find((t) => t.tagId === nextTag) || null : null;
      if (onToggleTrendTag) {
        onToggleTrendTag(nextTag);
      } else if (onSelectTrendTag) {
        onSelectTrendTag(wasActive ? null : nextTag);
      } else {
        setInternalTrendTags((prev) => {
          if (!nextTag) return [];
          return prev.includes(nextTag) ? prev.filter((id) => id !== nextTag) : [...prev, nextTag];
        });
      }
      trackCoreFunnelEvent('vcb_trend_pill_select', {
        neighbourhood: slug,
        trend_tag: nextTag || 'all',
        trend_entity_id: matchedTrend?.trendEntityId || 'all',
        local_label: matchedTrend?.displayLabel || 'all',
        is_live_pulse: Boolean(matchedTrend?.isActiveLive),
        active_mood: activeMood || 'none',
        device: getDeviceBucket()
      });
      if (nextTag && !wasActive) {
        try {
          writeAtmosvibeIntent({
            eventType: 'vibe_tile_select',
            cityKey,
            neighbourhoodSlug: slug,
            activeTrendTag: nextTag,
            trendEntityId: matchedTrend?.trendEntityId || null,
            localLabel: matchedTrend?.displayLabel || null,
            activeMood: activeMood || null,
            moodSource: moodSource || null,
            slot: 'vibe_selector'
          });
        } catch {
          /* ignore telemetry storage errors */
        }
      }
      return;
    }

    const nextTag = tagId || null;
    const matchedTrend = nextTag ? trendSignal?.topTrendingTags?.find((t) => t.tagId === nextTag) || null : null;
    if (onSelectTrendTag) onSelectTrendTag(nextTag);
    trackCoreFunnelEvent('vcb_trend_pill_select', {
      neighbourhood: slug,
      trend_tag: nextTag || 'all',
      trend_entity_id: matchedTrend?.trendEntityId || 'all',
      local_label: matchedTrend?.displayLabel || 'all',
      is_live_pulse: Boolean(matchedTrend?.isActiveLive),
      active_mood: activeMood || 'none',
      device: getDeviceBucket()
    });
    if (nextTag) {
      try {
        writeAtmosvibeIntent({
          eventType: 'vibe_tile_select',
          cityKey,
          neighbourhoodSlug: slug,
          activeTrendTag: nextTag,
          trendEntityId: matchedTrend?.trendEntityId || null,
          localLabel: matchedTrend?.displayLabel || null,
          activeMood: activeMood || null,
          moodSource: moodSource || null,
          slot: 'vibe_selector'
        });
      } catch {
      /* ignore telemetry storage errors */
    }
    }
  };

  const handleClearMoodsAndTrends = () => {
    triggerVibeHaptic('tap');
    setInternalMood(null);
    setInternalMoods([]);
    setInternalTrendTags([]);
    if (onToggleMood) onToggleMood(null, 'user');
    else if (onSelectMood) onSelectMood(null, null);
    if (onToggleTrendTag) onToggleTrendTag(null);
    else if (onSelectTrendTag) onSelectTrendTag(null);
  };

  const drawerFilterCount =
    (effectiveInterest && effectiveInterest !== 'food_drink' ? 1 : 0) +
    (effectiveAesthetic ? 1 : 0) +
    (effectiveAcoustic ? 1 : 0) +
    effectiveExcluded.length;

  const hasAnyActiveFilter = Boolean(
    selectedMoodObjs.length > 0 ||
    (effectiveScene && effectiveScene !== 'balanced') ||
    selectedTrendObjs.length > 0 ||
    effectiveInterest ||
    drawerFilterCount > 0
  );

  const secondaryModes = useMemo(
    () => (provisionalProfile?.secondaryModes || []).filter((m) => m.id !== normMoodId),
    [provisionalProfile, normMoodId]
  );

  const matchedModeId = hasMatched ? normaliseMoodId(provisionalProfile?.provisionalMode?.id || null) : null;
  const matchedModeObj = matchedModeId
    ? (surfacedMoods.find((m) => m.id === matchedModeId) || CANONICAL_MOODS[matchedModeId] || null)
    : null;

  const orderedSurfacedMoods = useMemo(() => {
    if (!Array.isArray(surfacedMoods) || surfacedMoods.length === 0) return [];
    if (!matchedModeId) return surfacedMoods;
    const winnerIdx = surfacedMoods.findIndex((m) => m.id === matchedModeId);
    if (winnerIdx <= 0) return surfacedMoods;
    return [
      surfacedMoods[winnerIdx],
      ...surfacedMoods.slice(0, winnerIdx),
      ...surfacedMoods.slice(winnerIdx + 1)
    ];
  }, [surfacedMoods, matchedModeId]);

  const moodThumbMap = useMemo(() => {
    const map = {};
    const usedUrls = new Set();
    if (heroPhoto) usedUrls.add(heroPhoto);

    const getGemImg = (g) => g?.photo || g?.image || null;
    const getStayImg = (s) => {
      const liveFirst = s?.id && liveHotelsById?.[s.id]?.photos?.[0]?.url;
      return s?.photo || s?.image || s?.photos?.[0]?.url || liveFirst || null;
    };

    const pickUnused = (candidates = []) => {
      const valid = candidates.filter(Boolean);
      const fresh = valid.find((u) => !usedUrls.has(u));
      if (fresh) {
        usedUrls.add(fresh);
        return fresh;
      }
      return valid[0] || heroPhoto;
    };

    orderedSurfacedMoods.forEach((mood, idx) => {
      const moodDef = CANONICAL_MOODS[mood.id] || mood;
      const gemMatches = gemItems
        .filter((g) => Array.isArray(g?.moodTags) && g.moodTags.includes(mood.id))
        .map(getGemImg);
      const stayMatches = stayItems
        .filter((s) => Array.isArray(s?.moodTags) && s.moodTags.includes(mood.id))
        .map(getStayImg);
      const rankedTrends = [...(trendSignal?.topTrendingTags || [])]
        .filter((t) => t?.tilePhoto)
        .sort(
          (a, b) =>
            (moodDef?.tagRelevance?.[b.tagId] || 0) -
            (moodDef?.tagRelevance?.[a.tagId] || 0)
        )
        .map((t) => t.tilePhoto);
      const onsiteMatches = onsiteItems.map((o) => o?.photo).filter(Boolean);
      const fallbackPool = [
        ...gemItems.map(getGemImg),
        ...stayItems.map(getStayImg),
        heroPhoto
      ];

      map[mood.id] = pickUnused([
        ...gemMatches,
        ...stayMatches,
        ...rankedTrends,
        ...onsiteMatches,
        fallbackPool[idx % Math.max(1, fallbackPool.length)]
      ]);
    });

    return map;
  }, [orderedSurfacedMoods, gemItems, stayItems, liveHotelsById, trendSignal, onsiteItems, heroPhoto]);

  const handleResetAll = () => {
    triggerVibeHaptic('tap');
    setInternalMood(null);
    setInternalMoods([]);
    setInternalTrendTags([]);
    setInternalScene('balanced');
    setInternalInterest(null);
    setInternalAesthetic(null);
    setInternalAcoustic(null);
    setInternalExcluded([]);
    if (onResetAllFilters) {
      onResetAllFilters();
      return;
    }
    if (onToggleTrendTag) onToggleTrendTag(null);
    else if (onSelectTrendTag) onSelectTrendTag(null);
    if (onToggleMood) onToggleMood(null, null);
    else if (onSelectMood) onSelectMood(null, null);
    if (onSelectScenePreference) onSelectScenePreference('balanced');
    if (onSelectDiscoveryInterest) onSelectDiscoveryInterest(null);
    if (onSelectStayAesthetic) onSelectStayAesthetic(null);
    if (onSelectAcousticPreference) onSelectAcousticPreference(null);
  };

  useEffect(() => {
    setSlotIdx((prev) => (prev.quiz === 0 ? prev : { ...prev, quiz: 0 }));
  }, [slug, normMoodId]);

  // Active item for each of the slots (a -> f + tribes + mood-specific persona quiz)
  const activeGem = displayGemItems[slotIdx.vibe_gem % displayGemItems.length];
  const activeUpgradedStay = resolveStayCard(displayStayItems[slotIdx.upgraded_stay % Math.max(1, displayStayItems.length)], 'upgraded');
  const activeNormalStay = resolveStayCard(displayStayItems[slotIdx.normal_stay % Math.max(1, displayStayItems.length)], 'normal');
  const activeOnsite = onsiteItems[slotIdx.hotel_onsite % onsiteItems.length];
  const activeTour = displayTourItems[slotIdx.tour % displayTourItems.length];
  const activeMusic = displayMusicItems[slotIdx.music % displayMusicItems.length];
  const activeTribe = tribes.length > 0 ? tribes[slotIdx.tribe % tribes.length] : null;
  const activeQuizBundle = useMemo(
    () => getMoodPersonaQuiz(slug, normMoodId, quiz),
    [slug, normMoodId, quiz]
  );
  const displayQuiz = activeQuizBundle.questions;
  const quizPersona = activeQuizBundle.persona;
  const activeQuizIdx = displayQuiz.length > 0 ? (slotIdx.quiz % displayQuiz.length) : 0;
  const activeQuiz = displayQuiz.length > 0 ? displayQuiz[activeQuizIdx] : null;
  const quizAnsweredCount = displayQuiz.filter((q) => typeof quizAnswers[q.id] === 'number').length;
  const quizCorrectCount = displayQuiz.filter((q) => quizAnswers[q.id] === q.correctIndex).length;
  const quizRankLabel = getPersonaRankLabel(quizCorrectCount, displayQuiz.length, quizPersona);

  const getCardMatchBadge = (item, slotKey) => {
    if (!item) return null;
    const matchedMood =
      selectedMoodObjs.find((m) =>
        slotKey === 'music'
          ? item.moodKey === m.musicMood
          : Array.isArray(item.moodTags) && item.moodTags.includes(m.id)
      ) || null;
    const matchedTrend =
      selectedTrendObjs.find(
        (t) =>
          t.slotPreferences?.[slotKey] === (slotKey === 'music' ? item.moodKey : item.id) ||
          (slotKey !== 'music' && Array.isArray(item.trendTags) && item.trendTags.includes(t.tagId))
      ) || null;
    if (matchedMood && matchedTrend) {
      return {
        label: 'Mood + Vibe',
        isMood: true,
        title: `Matched for ${matchedMood.label} & ${matchedTrend.tag?.label || matchedTrend.tagId}`
      };
    }
    if (matchedMood) {
      return {
        label: 'Mood Match',
        isMood: true,
        title: `Matched for ${matchedMood.label}`
      };
    }
    if (matchedTrend) {
      return {
        label: 'Matched',
        isMood: false,
        title: `Matched for ${matchedTrend.tag?.label || matchedTrend.tagId}`
      };
    }
    return null;
  };

  const handleSwap = (slot, total, dir) => {
    if (total <= 1) return;
    triggerVibeHaptic('tap');
    const prevIndex = slotIdx[slot] || 0;
    const nextIndex = (prevIndex + dir + total) % total;
    const slotListMap = {
      vibe_gem: displayGemItems,
      upgraded_stay: displayStayItems,
      normal_stay: displayStayItems,
      hotel_onsite: onsiteItems,
      tour: displayTourItems,
      music: displayMusicItems,
      tribe: tribes,
      quiz: displayQuiz
    };
    const list = slotListMap[slot] || [];
    const fromItem = list[prevIndex % Math.max(1, list.length)];
    const toItem = list[nextIndex % Math.max(1, list.length)];

    setSlotIdx((prev) => ({
      ...prev,
      [slot]: nextIndex
    }));
    setSwapCounts((prev) => ({
      ...prev,
      [slot]: (prev[slot] || 0) + 1
    }));
    trackCoreFunnelEvent('vcb_card_swap', {
      neighbourhood: slug,
      slot,
      active_trend_tag: activeTrendTag || 'all',
      active_mood: activeMood || 'none',
      direction: dir > 0 ? 'next' : 'prev',
      device: getDeviceBucket()
    });
    try {
      writeAtmosvibeIntent({
        eventType: 'card_swap',
        cityKey,
        neighbourhoodSlug: slug,
        activeTrendTag: effectiveActiveTag,
        activeMood: activeMood || null,
        moodSource: moodSource || null,
        slot: slot === 'upgraded_stay' || slot === 'normal_stay' ? 'stay' : slot,
        fromEntityId: fromItem?.id || fromItem?.name || fromItem?.title || null,
        fromEntityName: fromItem?.name || fromItem?.title || null,
        entityId: toItem?.id || toItem?.name || toItem?.title || null,
        entityName: toItem?.name || toItem?.title || null
      });
    } catch {
      /* ignore telemetry storage errors */
    }
  };

  const handleToggleLike = (slot, itemId, itemName, event = null, packMeta = null) => {
    triggerVibeHaptic('tap');
    const compositeKey = `${slot}:${itemId}`;
    const fallbackType = slot === 'upgraded_stay' || slot === 'normal_stay'
      ? 'stay'
      : slot === 'vibe_gem'
        ? 'gem'
        : 'move';
    const packId = packMeta?.id || `${fallbackType}:${slug}:${itemId}`;
    const nextLiked = tripBackpack ? !tripBackpack.isPacked(packId) : !likedMap[compositeKey];
    const nextMap = { ...likedMap, [compositeKey]: nextLiked };
    setLikedMap(nextMap);
    try {
      window.localStorage.setItem(getLikesKey(slug), JSON.stringify(nextMap));
    } catch {
      /* ignore telemetry storage errors */
    }

    if (tripBackpack) {
      if (nextLiked) {
        tripBackpack.packItem(
          {
            id: packId,
            type: packMeta?.type || fallbackType,
            shortLabel: packMeta?.shortLabel || itemName,
            title: packMeta?.title || itemName,
            subtitle: packMeta?.subtitle || '',
            hoodSlug: slug,
            hoodName: cityName,
            href: packMeta?.href || `/destinations/london/${slug}`,
            rate: packMeta?.rate || null,
            emoji: packMeta?.emoji || (fallbackType === 'stay' ? '🏨' : fallbackType === 'gem' ? '📍' : '✨')
          },
          extractCoordsFromEvent(event)
        );
      } else {
        tripBackpack.unpackItem(packId);
      }
    }

    const telemetryPayload = {
      neighbourhood: slug,
      slot,
      item_id: itemId,
      item_name: itemName,
      active_trend_tag: activeTrendTag || 'all',
      active_mood: activeMood || 'none',
      liked: nextLiked,
      swap_count: swapCounts[slot] || 0,
      device: getDeviceBucket()
    };
    trackCoreFunnelEvent('vcb_card_like', telemetryPayload);
    try {
      writeAtmosvibeIntent({
        eventType: 'card_like',
        moodEventType: activeMood && nextLiked && slot === 'vibe_gem' ? MOOD_INTENT_EVENTS.dispersionIntent : null,
        cityKey,
        neighbourhoodSlug: slug,
        activeTrendTag: effectiveActiveTag,
        activeMood: activeMood || null,
        moodSource: moodSource || null,
        slot: slot === 'upgraded_stay' || slot === 'normal_stay' ? 'stay' : slot,
        entityId: itemId,
        entityName: itemName,
        liked: nextLiked
      });
    } catch {
      /* ignore telemetry storage errors */
    }
  };

  const makeSwipeHandlers = (slot, total) => {
    if (isDestinationDeck) return {};
    return {
      onTouchStart: (e) => {
        const t = e.touches[0];
        touchStartRef.current = { x: t.clientX, y: t.clientY };
      },
      onTouchEnd: (e) => {
        if (total <= 1) return;
        const t = e.changedTouches[0];
        const dx = t.clientX - touchStartRef.current.x;
        const dy = t.clientY - touchStartRef.current.y;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.25) {
          handleSwap(slot, total, dx < 0 ? 1 : -1);
        }
      }
    };
  };

  const normalizedMusicCityKey = normalizeSoundtrackCityKey(cityKey);

  const handlePlayMusic = () => {
    triggerVibeHaptic('tap');
    if (!spotifyPlayer) return;
    const sameCityAndMood =
      spotifyPlayer.activeCityKey === normalizedMusicCityKey &&
      spotifyPlayer.activeMood === activeMusic.moodKey;

    if (sameCityAndMood && spotifyPlayer.hasStartedPlayback) {
      spotifyPlayer.togglePlay();
    } else if (sameCityAndMood) {
      spotifyPlayer.openDock({ manual: true });
    } else {
      spotifyPlayer.switchSoundtrack(normalizedMusicCityKey, activeMusic.moodKey);
      if (!spotifyPlayer.hasStartedPlayback) {
        spotifyPlayer.openDock({ manual: true });
      }
    }
  };

  const totalLikedCount = Object.values(likedMap).filter(Boolean).length;
  const stickyStay = selectedTier === 'upgraded' ? activeUpgradedStay : activeNormalStay;
  const drawerStay = hotelDrawer
    ? (hotelDrawer.stay || (hotelDrawer.tier === 'upgraded' ? activeUpgradedStay : activeNormalStay))
    : null;

  const isMusicPlaying = Boolean(
    spotifyPlayer?.isPlaying &&
    spotifyPlayer?.activeCityKey === normalizedMusicCityKey &&
    spotifyPlayer?.activeMood === activeMusic.moodKey
  );
  const gemBadge = getCardMatchBadge(activeGem, 'vibe_gem');
  const tourBadge = getCardMatchBadge(activeTour, 'tour');
  const musicBadge = getCardMatchBadge(activeMusic, 'music');

  // Reusable Swap Footer (always visible on Mobile, Tablet & Desktop)
  const renderSwapBar = (slot, idx, total, label, matchedCount = 0) => (
    <div className="vcb-swap-bar">
      <span style={{ fontSize: '11.5px', fontWeight: 700, color: '#4B5563', letterSpacing: '0.02em' }}>
        {label} · {(idx % Math.max(1, total)) + 1}/{Math.max(1, total)}
        {activeMoodObj && matchedCount > 0
          ? ` · ${matchedCount} ${matchedCount === 1 ? 'match' : 'matches'}`
          : ''}
      </span>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
        <button
          type="button"
          className="vcb-swap-btn"
          aria-label={`Previous ${label}`}
          disabled={total <= 1}
          onClick={() => handleSwap(slot, total, -1)}
          style={{ opacity: total <= 1 ? 0.35 : 1 }}
        >
          <ChevronLeft size={16} />
        </button>
        <button
          type="button"
          className="vcb-swap-btn"
          aria-label={`Next ${label}`}
          disabled={total <= 1}
          onClick={() => handleSwap(slot, total, 1)}
          style={{ opacity: total <= 1 ? 0.35 : 1 }}
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );

  // Reusable Hotel Card Renderer for Slot b (Upgraded) and Slot c (Normal)
  const renderStayCard = (stay, tier, slotKey, letter) => {
    if (!stay) return null;
    const isUpgraded = tier === 'upgraded';
    const isLiked = Boolean(likedMap[`${slotKey}:${stay.id}`]);
    const isSelected = selectedTier === tier;
    const stayBadge = getCardMatchBadge(stay, slotKey);
    const isStayFlagged = rankedStays.flaggedIds.includes(stay.id);
    const matchedExclusionLabels = isStayFlagged
      ? (stay.exclusionTraits || [])
          .filter((t) => effectiveExcluded.includes(t))
          .map((t) => STAY_EXCLUSION_TRAITS[t]?.label || t)
      : [];
    const stayDetailHref = isDestinationDeck && stay.id ? `/destinations/london/${slug}/stays/${stay.id}` : null;

    return (
      <article
        id={isDestinationDeck && tier === 'upgraded' ? 'vcb-stay-card-01' : undefined}
        className={`vcb-card ${isUpgraded ? 'vcb-card-upgraded' : ''}`}
        {...makeSwipeHandlers(slotKey, displayStayItems.length)}
      >
        <div className="vcb-card-top">
          <div className="vcb-photo-stage">
            <img
              src={stay.heroImg}
              alt={`${stay.name} — ${stay.roomTitle}`}
              onError={(e) => {
                const fb = (stay.image && e.currentTarget.src !== stay.image) ? stay.image : heroPhoto;
                if (fb && !e.currentTarget.dataset.fb) {
                  e.currentTarget.dataset.fb = '1';
                  e.currentTarget.src = fb;
                }
              }}
            />
            <div className="vcb-photo-scrim" />
            <span
              style={{
                position: 'absolute',
                top: '12px',
                left: '12px',
                fontSize: '10px',
                fontWeight: 800,
                letterSpacing: '0.09em',
                textTransform: 'uppercase',
                background: isUpgraded ? activeAccent.hex : 'rgba(255, 255, 255, 0.94)',
                color: isUpgraded ? '#FFFFFF' : '#111318',
                border: isUpgraded ? 'none' : '1px solid rgba(17, 19, 24, 0.12)',
                padding: '4px 10px',
                borderRadius: '999px',
                boxShadow: '0 3px 10px rgba(0, 0, 0, 0.16)'
              }}
            >
              {isDestinationDeck
                ? '01 · Your Stay'
                : `${letter} · ${isUpgraded ? 'Upgraded Stay' : 'Normal Stay'}`}
            </span>
            {stayBadge && (
              <span
                className={`vcb-matched-badge ${stayBadge.isMood ? 'vcb-matched-badge--mood' : ''}`}
                title={stayBadge.title}
              >
                {stayBadge.label}
              </span>
            )}

            <button
              type="button"
              className={`vcb-like-btn ${isLiked ? 'is-liked' : ''}`}
              aria-label={`Like ${stay.name}`}
              onClick={(e) =>
                handleToggleLike(slotKey, stay.id, `${stay.name} (${tier})`, e, {
                  id: `stay:${slug}:${stay.id}`,
                  type: 'stay',
                  shortLabel: stay.name,
                  title: stay.name,
                  subtitle: stay.bestFor || stay.walkability || `${cityName} Hotel`,
                  href: `/destinations/london/${slug}/stays/${stay.id}`,
                  rate: stay.nightlyRate || stay.indicativeRate,
                  emoji: '🏨'
                })
              }
            >
              <Heart size={16} fill={isLiked ? '#ffffff' : 'none'} />
            </button>

            <div style={{ position: 'absolute', bottom: '12px', left: '14px', right: '14px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '8px' }}>
              <div>
                {stay.vibePhotoLabel && (
                  <div className="vcb-photo-vibe-label">
                    <Sparkles size={10} />
                    <span>{stay.vibePhotoLabel}</span>
                  </div>
                )}
                <div style={{ fontSize: '11px', fontWeight: 700, color: isUpgraded ? '#FDE68A' : 'rgba(255, 255, 255, 0.86)' }}>
                  {stay.roomTitle}
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '21px', fontWeight: 600, color: '#FFFFFF', margin: '2px 0 0 0', lineHeight: 1.15 }}>
                  {stay.name}
                </h3>
              </div>
              <div style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                <div style={{ fontSize: '16px', fontWeight: 800, color: '#FFFFFF' }}>
                  {loadingRates ? '…' : `£${stay.nightlyRate}/nt`}
                </div>
                <div style={{ fontSize: '10px', color: 'rgba(255, 255, 255, 0.78)', fontWeight: 600 }}>
                  {stay.isLiveRate ? 'Live rate' : 'Est. rate'}
                </div>
              </div>
            </div>
          </div>

          <div className="vcb-card-body">
            <div className="vcb-card-copy">
              {isStayFlagged && matchedExclusionLabels.length > 0 && (
                <div className="vcb-flagged-notice" role="status">
                  <span>Dealbreaker match: {matchedExclusionLabels.join(' · ')}</span>
                </div>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: '#6B7280', fontWeight: 600 }}>
                <MapPin size={12} />
                <span>{stay.walkability || `${cityName} · ${postcode}`}</span>
              </div>
              <p style={{ fontSize: '13px', color: '#1F2937', lineHeight: 1.5, margin: 0 }}>
                {stay.loveThisIf || stay.vibeAlignment || `Curated ${cityName} stay matched to your vibe profile.`}
              </p>
              {stay.avoidThisIf && (
                <p style={{ fontSize: '11.5px', color: '#4B5563', lineHeight: 1.45, margin: 0 }}>
                  <strong style={{ color: '#B45309' }}>Skip if:</strong> {stay.avoidThisIf}
                </p>
              )}
              {stay.bestWindow && (
                <div style={{ fontSize: '11.5px', color: activeAccent.text, fontWeight: 700 }}>
                  Best window: {stay.bestWindow}
                </div>
              )}
              {(() => {
                const stay3D = isDestinationDeck && onOpen3DScene ? getScout3DForStay(slug, stay.id) : null;
                const primary3DId = stay3D?.primaryScene?.id;
                if (!primary3DId) return null;
                return (
                  <div style={{ marginTop: '2px' }}>
                    <button
                      type="button"
                      className="vcb-card-3d-btn"
                      onClick={() => {
                        triggerVibeHaptic('tap');
                        onOpen3DScene(primary3DId);
                      }}
                    >
                      <Sparkles size={11} />
                      <span>
                        {stay.id === 'sea-containers' ? 'Step Inside 3D · Lobby & Spa' : 'Step Inside 3D · Walk Nearby'}
                      </span>
                    </button>
                  </div>
                );
              })()}
            </div>

            <div>
              {/* Hotel Action Row: Direct Full Stay Guide CTA (Destination Deck) + Photos & Room */}
              <div className="vcb-card-actions">
                {stayDetailHref ? (
                  <Link
                    to={stayDetailHref}
                    style={{
                      minHeight: '42px',
                      padding: '8px 10px',
                      borderRadius: '999px',
                      background: activeAccent.gradient,
                      color: '#FFFFFF',
                      fontSize: '12px',
                      fontWeight: 700,
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '5px'
                    }}
                  >
                    <span>Full Hotel Guide</span>
                    <ArrowRight size={13} />
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      triggerVibeHaptic('tap');
                      setSelectedTier(tier);
                      setShowDatesSheet(true);
                    }}
                    style={{
                      minHeight: '42px',
                      padding: '8px 10px',
                      borderRadius: '999px',
                      background: '#111318',
                      border: 'none',
                      color: '#FFFFFF',
                      fontSize: '12px',
                      fontWeight: 700,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px'
                    }}
                  >
                    <Calendar size={13} />
                    <span>Add Dates</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    triggerVibeHaptic('tap');
                    setSelectedTier(tier);
                    setHotelDrawer({ tier, photoIdx: 0 });
                    try {
                      writeAtmosvibeIntent({
                        eventType: 'view_availability',
                        moodEventType: activeMood
                          ? (tier === 'upgraded' && !isDestinationDeck
                              ? MOOD_INTENT_EVENTS.upgradeIntent
                              : MOOD_INTENT_EVENTS.hotelIntent)
                          : null,
                        cityKey,
                        neighbourhoodSlug: slug,
                        activeTrendTag: effectiveActiveTag,
                        activeMood: activeMood || null,
                        moodSource: moodSource || null,
                        slot: 'stay',
                        entityId: stay.id,
                        entityName: stay.name
                      });
                    } catch {
        /* ignore telemetry storage errors */
      }
                  }}
                  style={{
                    minHeight: '42px',
                    padding: '8px 10px',
                    borderRadius: '999px',
                    background: stayDetailHref ? '#FFFFFF' : (isUpgraded ? activeAccent.gradient : '#111318'),
                    border: stayDetailHref ? '1px solid #D1D5DB' : 'none',
                    color: stayDetailHref ? '#111318' : '#FFFFFF',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px'
                  }}
                >
                  <Images size={13} />
                  <span>Photos &amp; Room</span>
                </button>
              </div>

              {isSelected && (
                <div style={{ marginTop: '9px', fontSize: '11.5px', color: '#059669', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <Check size={12} /> Selected in your trip bar
                </div>
              )}
            </div>
          </div>
        </div>

        {renderSwapBar(
          slotKey,
          slotIdx[slotKey],
          displayStayItems.length,
          isDestinationDeck ? 'Explore another hotel' : (isUpgraded ? 'Swap Upgrade' : 'Swap Stay'),
          rankedStays.matchedCount
        )}
      </article>
    );
  };

  const activeFilterDescriptors = [];
  selectedMoodObjs.forEach((m) => activeFilterDescriptors.push(m.label));
  if (effectiveScene && effectiveScene !== 'balanced') {
    activeFilterDescriptors.push(SCENE_PREFERENCES[effectiveScene]?.label || effectiveScene);
  }
  selectedTrendObjs.forEach((t) => activeFilterDescriptors.push(t.displayLabel || t.tag?.label || t.tagId));
  if (effectiveInterest) activeFilterDescriptors.push(DISCOVERY_INTERESTS[effectiveInterest]?.label || effectiveInterest);
  if (effectiveAesthetic) activeFilterDescriptors.push(`${STAY_AESTHETICS[effectiveAesthetic]?.shortLabel || effectiveAesthetic} stays`);
  if (effectiveAcoustic) activeFilterDescriptors.push(ACOUSTIC_PREFERENCES[effectiveAcoustic]?.label || effectiveAcoustic);
  if (effectiveExcluded.length > 0) activeFilterDescriptors.push(`${effectiveExcluded.length} dealbreaker${effectiveExcluded.length > 1 ? 's' : ''}`);

  const stayRatesForHero = (displayStayItems.length ? displayStayItems : stays)
    .map((s) => {
      const live = liveHotelsById[s.id] || {};
      return Number(live.liveRate || live.retailRate || s.nightlyRate || s.indicativeRate);
    })
    .filter((n) => Number.isFinite(n) && n > 0);
  const lowestHeroStayRate = stayRatesForHero.length ? Math.min(...stayRatesForHero) : null;
  const heroStayCount = (displayStayItems.length ? displayStayItems : stays).length;

  const cycleScenePreference = () => {
    const order = ['balanced', 'insider', 'iconic'];
    const next = order[(order.indexOf(effectiveScene) + 1) % order.length] || 'balanced';
    handleSelectScene(next);
  };

  const renderAirbnbDestinationHub = () => {
    const formattedDateLabel = tripContext.checkin
      ? `${formatShortDate(tripContext.checkin)} · ${tripContext.nights || 2} nts`
      : `${tripContext.nights || 2} nights`;
    const activeTrendLabel = activeTrendObj?.tag?.label || activeTrendObj?.tagId || '';

    return (
      <div className="abnb-container" style={{ gap: '24px' }}>
        {/* 1. CLEAN TITLE + AIRBNB FLOATING SEARCH/TRIP PILL */}
        <header className="abnb-hub-header">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: '8px' }}>
            <div>
              <div style={{ fontSize: '11.5px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#6A6A6A', marginBottom: '4px' }}>
                {cityName} · {postcode}
              </div>
              <h1 className="abnb-h1 vcb-hub-h1">
                {hubH1 || `${cityName} Boutique Hotels & Local Insider Guide`}
              </h1>
            </div>
            {lowestHeroStayRate && (
              <div style={{ fontSize: '13.5px', fontWeight: 600, color: '#222222', whiteSpace: 'nowrap' }}>
                {heroStayCount} stays from <strong>£{lowestHeroStayRate}</strong>/night
              </div>
            )}
          </div>

          <div className="abnb-search-pill-wrap">
            <div className="abnb-search-pill" role="region" aria-label={`${cityName} trip preferences`}>
              <button type="button" className="abnb-search-seg" onClick={cycleScenePreference}>
                <span className="abnb-search-seg-label">Crowd</span>
                <span className="abnb-search-seg-val">
                  {SCENE_PREFERENCES[effectiveScene]?.label || 'Balanced'}
                </span>
              </button>
              <span className="abnb-search-divider" aria-hidden="true" />
              <button type="button" className="abnb-search-seg" onClick={() => setShowDatesSheet(true)}>
                <span className="abnb-search-seg-label">When</span>
                <span className="abnb-search-seg-val">{formattedDateLabel}</span>
              </button>
              <span className="abnb-search-divider" aria-hidden="true" />
              <button
                type="button"
                className="abnb-search-seg"
                onClick={() => setShowDatesSheet(true)}
              >
                <span className="abnb-search-seg-label">Who</span>
                <span className="abnb-search-seg-val">{tripContext.guests || 2} guests</span>
              </button>
            </div>
          </div>
        </header>

        {/* 1b. TOP-LEVEL NON-TOURISTY / BALANCED / MUST-SEE + WHERE LOCALS EAT FILTER STRIP */}
        <div className="abnb-discovery-strip" role="region" aria-label={`${cityName} crowd and local eats filters`}>
          <div className="abnb-crowd-segment" role="group" aria-label="Touristy or non-touristy filter">
            {Object.values(SCENE_PREFERENCES).map((sc) => {
              const isActive = effectiveScene === sc.id;
              return (
                <button
                  key={sc.id}
                  type="button"
                  data-crowd-option={sc.id}
                  aria-pressed={isActive}
                  className={`abnb-crowd-seg-btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => handleSelectScene(sc.id)}
                >
                  {sc.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            data-eats-toggle="food_drink"
            aria-pressed={effectiveInterest === 'food_drink'}
            className={`abnb-eats-toggle ${effectiveInterest === 'food_drink' ? 'is-active' : ''}`}
            onClick={() => handleSelectInterest('food_drink')}
          >
            <Utensils size={14} strokeWidth={2.1} />
            <span>Where Locals Eat</span>
          </button>
        </div>

        {/* 2. BORDERLESS ANIMATED ICON-ONLY BAR: MOODS + TRENDING VIBES (ZERO PHOTOS, ZERO BOXES) */}
        <div role="region" aria-label={`${cityName} moods and trending filters`} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div className="abnb-icon-bar-wrap">
            <div className="abnb-icon-bar">
              <div className="abnb-icon-section">
                <span className="abnb-icon-eyebrow">Mood</span>
                <div className="abnb-icon-group" role="group" aria-label="Choose one or more moods">
                  <button
                    type="button"
                    aria-pressed={selectedMoodIds.length === 0 && selectedTrendIds.length === 0}
                    className={`abnb-icon-tab vcb-mood-card is-all ${selectedMoodIds.length === 0 && selectedTrendIds.length === 0 ? 'is-active' : ''}`}
                    onClick={handleClearMoodsAndTrends}
                  >
                    <span className="abnb-icon-tab-glyph">
                      <Sparkles size={20} strokeWidth={selectedMoodIds.length === 0 && selectedTrendIds.length === 0 ? 2.2 : 1.75} />
                    </span>
                    <span className="abnb-icon-tab-label">All</span>
                  </button>

                  {orderedSurfacedMoods.map((mood) => {
                    const selected = selectedMoodIds.includes(mood.id);
                    const isMatchedWinner = Boolean(hasMatched && matchedModeId === mood.id);
                    const MoodGlyph = getMoodIconComponent(mood.id);
                    return (
                      <button
                        key={mood.id}
                        type="button"
                        aria-pressed={selected}
                        data-mood-id={mood.id}
                        className={`abnb-icon-tab vcb-mood-card ${selected ? 'is-active' : ''} ${isMatchedWinner ? 'is-matched-winner' : ''}`}
                        onClick={() => handleSelectMood(mood.id)}
                      >
                        <span className="abnb-icon-tab-glyph">
                          <MoodGlyph size={20} strokeWidth={selected ? 2.2 : 1.75} />
                          {(selected || isMatchedWinner) && <span className="abnb-icon-match-dot" aria-hidden="true" />}
                        </span>
                        <span className="abnb-icon-tab-label">{mood.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {trendSignal?.topTrendingTags?.length > 0 && (
                <>
                  <span className="abnb-icon-sep" aria-hidden="true" />
                  <div className="abnb-icon-section">
                    <span className="abnb-icon-eyebrow is-trending">
                      <span className="abnb-icon-pulse" aria-hidden="true" />
                      Trending now
                    </span>
                    <div className="abnb-icon-group" role="tablist" aria-label="Choose one or more trending vibes">
                      {trendSignal.topTrendingTags.map((item) => {
                        const isActive = selectedTrendIds.includes(item.tagId);
                        const TrendGlyph = getTrendIconComponent(item.tagId);
                        const fullLabel = item.displayAnchor || item.tag?.label || item.tagId;
                        const shortLabel =
                          item.displayLabel ||
                          TREND_ICON_SHORT_LABELS[item.tagId] ||
                          item.tag?.shortLabel ||
                          fullLabel;
                        return (
                          <button
                            key={item.tagId}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            aria-label={fullLabel}
                            title={fullLabel}
                            data-trend-entity={item.trendEntityId || item.tagId}
                            className={`abnb-icon-tab ${item.isActiveLive ? 'is-live-pulse' : ''} ${isActive ? 'is-active' : ''}`}
                            onClick={() => handleSelectTrendPill(item.tagId)}
                          >
                            <span className="abnb-icon-tab-glyph">
                              <TrendGlyph size={20} strokeWidth={isActive ? 2.2 : 1.75} />
                              {isActive && <span className="abnb-icon-match-dot" aria-hidden="true" />}
                              {!isActive && item.isActiveLive && <span className="abnb-icon-live-dot" aria-hidden="true" />}
                            </span>
                            <span className="abnb-icon-tab-label">
                              <span>{shortLabel}</span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="abnb-icon-controls">
              <button
                type="button"
                aria-expanded={showFiltersDrawer}
                className={`abnb-filters-pill ${drawerFilterCount > 0 ? 'has-filters' : ''}`}
                onClick={() => {
                  triggerVibeHaptic('tap');
                  setShowFiltersDrawer(true);
                }}
              >
                <SlidersHorizontal size={14} />
                <span>Filters{drawerFilterCount > 0 ? ` (${drawerFilterCount})` : ''}</span>
              </button>

              {hasAnyActiveFilter && (
                <button
                  type="button"
                  className="abnb-inline-action"
                  onClick={handleResetAll}
                  style={{ padding: '4px 6px' }}
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {trendSignal?.trendingThisWeek?.length > 0 && (
            <nav className="abnb-trending-strip" aria-label={`Trending this week in ${cityName}`}>
              <span className="abnb-trending-strip-eyebrow">
                <span className="abnb-icon-pulse" aria-hidden="true" />
                <span>Trending in {cityName}:</span>
              </span>
              {trendSignal.trendingThisWeek.map((ent) => (
                <Link
                  key={ent.placeSlug}
                  to={`/destinations/london/${slug}/places/${ent.placeSlug}`}
                  className="abnb-trending-link"
                  onClick={() =>
                    trackCoreFunnelEvent('vcb_trending_entity_click', {
                      neighbourhood: slug,
                      trend_entity_id: ent.trendEntityId,
                      trend_tag: ent.tagId,
                      place_slug: ent.placeSlug,
                      device: getDeviceBucket()
                    })
                  }
                >
                  {ent.label}
                </Link>
              ))}
            </nav>
          )}

          {(hasAnyActiveFilter || (hasMatched && secondaryModes.length > 0)) && (
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px', fontSize: '12.5px', color: '#6A6A6A' }}>
              <span>
                {selectedTrendObjs.length === 1 && selectedMoodObjs.length === 0 && !effectiveInterest && drawerFilterCount === 0 && effectiveScene === 'balanced' && (selectedTrendObjs[0]?.displayAnchor || selectedTrendObjs[0]?.displayWhisper)
                  ? (
                    <>
                      <strong style={{ color: '#222222' }}>{selectedTrendObjs[0].displayAnchor || selectedTrendObjs[0].displayLabel}</strong>
                      {(selectedTrendObjs[0].displayWhisper || selectedTrendObjs[0].whisper) ? ` — ${selectedTrendObjs[0].displayWhisper || selectedTrendObjs[0].whisper}` : ''}
                    </>
                  )
                  : (selectedMoodObjs.length > 0 || selectedTrendObjs.length > 0)
                    ? `Ranked for ${activeFilterDescriptors.join(' + ')} — ${displayStayItems.length} stays · ${displayGemItems.length} spots`
                    : `Filtered by ${activeFilterDescriptors.join(' · ')} — ${displayStayItems.length} stays · ${displayGemItems.length} spots`}
              </span>
              {selectedTrendObjs.length > 0 && selectedMoodObjs.length > 0 && (
                <span style={{ fontWeight: 600, color: '#222222' }}>
                  {selectedTrendObjs.map((t) => t.displayLabel || t.tag?.label || t.tagId).join(' + ')}
                </span>
              )}
            </div>
          )}
        </div>

        {/* 3. SLEEK 2-CARD HORIZONTAL FEATURE STRIP (STEP INSIDE 3D + 20S VIBE MATCH) */}
        {(onOpen3DScene || onOpenVibeMatch) && (
          <div className="abnb-promo-grid">
            {onOpen3DScene && (
              <div className="abnb-promo-strip">
                <div className="abnb-promo-left">
                  <div className="abnb-promo-thumb">
                    <img src={heroPhoto} alt={`${cityName} 3D Vibe Walk`} />
                  </div>
                  <div className="abnb-promo-text">
                    <div className="abnb-promo-title">Step inside {cityName} in 3D</div>
                    <div className="abnb-promo-sub">Walk key spaces &amp; streets before booking</div>
                  </div>
                </div>
                <button
                  type="button"
                  className="abnb-promo-btn"
                  onClick={() => {
                    triggerVibeHaptic('tap');
                    onOpen3DScene(null);
                  }}
                >
                  Step inside
                </button>
              </div>
            )}

            {onOpenVibeMatch && (
              <div className="abnb-promo-strip">
                <div className="abnb-promo-left">
                  <div className="abnb-promo-thumb" style={{ background: '#FFF1F2', color: '#FF385C' }}>
                    <Sparkles size={22} />
                  </div>
                  <div className="abnb-promo-text">
                    <div className="abnb-promo-title">
                      {hasMatched && provisionalProfile?.provisionalMode?.label
                        ? `Your match: ${provisionalProfile.provisionalMode.label}`
                        : `Find your ${cityName} match`}
                    </div>
                    <div className="abnb-promo-sub">4 quick picks rank stays &amp; gems for you</div>
                  </div>
                </div>
                <button
                  type="button"
                  className="abnb-promo-btn"
                  onClick={() => {
                    triggerVibeHaptic('tap');
                    onOpenVibeMatch();
                  }}
                >
                  {hasMatched ? 'Retake' : 'Start match'}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Modal Host for 4-beat Vibe Match */}
        {beforeGridSlot}

        {/* 4. AIRBNB BORDERLESS PHOTO RAILS */}
        <div id="vcb-board-grid" style={{ display: 'flex', flexDirection: 'column', gap: '34px' }}>
          {/* RAIL 1: STAYS IN NEIGHBOURHOOD */}
          {displayStayItems.length > 0 && (
            <section className="abnb-rail-section" aria-label={`Stays in ${cityName}`}>
              <div className="abnb-rail-head">
                <a
                  href="#hotel-compare-table"
                  className="abnb-rail-title-link"
                  onClick={(e) => {
                    const el = document.getElementById('hotel-compare-table');
                    if (el) {
                      e.preventDefault();
                      el.open = true;
                      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                >
                  <h2 className="abnb-h2">Stays in {cityName}</h2>
                  <span className="abnb-rail-chev" aria-hidden="true">
                    <ChevronRight size={14} />
                  </span>
                </a>
                {effectiveInterest === 'food_drink' ? (
                  <span style={{ fontSize: '12px', color: '#6A6A6A', fontWeight: 500, marginRight: 'auto', paddingLeft: '6px' }}>
                    · Ranked closest to independent local eats
                  </span>
                ) : effectiveScene === 'insider' ? (
                  <span style={{ fontSize: '12px', color: '#6A6A6A', fontWeight: 500, marginRight: 'auto', paddingLeft: '6px' }}>
                    · Ranked for non-touristy local streets
                  </span>
                ) : null}
                {displayStayItems.length > 1 && (
                  <div className="abnb-rail-arrows">
                    <button
                      type="button"
                      className="abnb-rail-arrow"
                      aria-label={`Previous stays in ${cityName}`}
                      onClick={() => scrollRail(staysRailRef, -1)}
                    >
                      <ChevronLeft size={15} />
                    </button>
                    <button
                      type="button"
                      className="abnb-rail-arrow"
                      aria-label={`Next stays in ${cityName}`}
                      onClick={() => scrollRail(staysRailRef, 1)}
                    >
                      <ChevronRight size={15} />
                    </button>
                  </div>
                )}
              </div>

              <div className="abnb-rail-track" ref={staysRailRef}>
                {displayStayItems.map((stayItem, idx) => {
                  const s = resolveStayCard(stayItem, 'normal');
                  if (!s) return null;
                  const stayHref = `/destinations/london/${slug}/stays/${s.id}`;
                  const stayBadge = getCardMatchBadge(s, 'upgraded_stay');
                  const packId = `stay:${slug}:${s.id}`;
                  const isSaved = Boolean(tripBackpack?.isPacked(packId) || likedMap[`upgraded_stay:${s.id}`]);
                  const staysRankLabel =
                    effectiveInterest === 'food_drink' && isLocalEatItem(stayItem) && idx === 0
                      ? '#1 Local Eats Base'
                      : effectiveScene === 'insider' && idx === 0
                        ? '#1 Non-Touristy Base'
                        : null;
                  const stay3D = getScout3DForStay(slug, s.id);
                  const stayPrimary3DId = stay3D?.primaryScene?.id || null;
                  const badgeLabel = stayPrimary3DId ? '3D Walk' : (staysRankLabel || stayBadge?.label || s.stayFormat || 'Scout Pick');

                  return (
                    <article
                      key={s.id}
                      id={idx === 0 ? 'vcb-stay-card-01' : undefined}
                      className="abnb-card"
                      style={{ animationDelay: `${idx * 45}ms` }}
                    >
                      <div className="abnb-card-media">
                        <Link to={stayHref} style={{ display: 'block', width: '100%', height: '100%' }}>
                          <img
                            src={s.heroImg}
                            alt={s.name}
                            loading="lazy"
                            onError={(e) => {
                              const fb = (s.image && e.currentTarget.src !== s.image) ? s.image : heroPhoto;
                              if (fb && !e.currentTarget.dataset.fb) {
                                e.currentTarget.dataset.fb = '1';
                                e.currentTarget.src = fb;
                              }
                            }}
                          />
                        </Link>
                        <span className="abnb-badge">{badgeLabel}</span>
                        <button
                          type="button"
                          className={`abnb-heart-btn ${isSaved ? 'is-liked' : ''}`}
                          aria-label={isSaved ? `Remove ${s.name} from My Backpack` : `Save ${s.name} to My Backpack`}
                          onClick={(e) =>
                            handleToggleLike('upgraded_stay', s.id, s.name, e, {
                              id: packId,
                              type: 'stay',
                              shortLabel: s.name,
                              title: s.name,
                              subtitle: s.bestFor || s.walkability || `${cityName} Hotel`,
                              href: stayHref,
                              rate: s.nightlyRate || s.indicativeRate,
                              emoji: '🏨'
                            })
                          }
                        >
                          <Heart
                            size={20}
                            fill={isSaved ? '#FF385C' : 'rgba(0, 0, 0, 0.45)'}
                            stroke="#FFFFFF"
                            strokeWidth={2}
                          />
                        </button>
                      </div>

                      <div className="abnb-card-meta">
                        <div className="abnb-card-row1">
                          <Link to={stayHref} className="abnb-card-title">
                            {s.name}
                          </Link>
                          <span className="abnb-card-metric">
                            <Star size={11} fill="#222222" /> {s.vibeMatchBase}%
                          </span>
                        </div>
                        <div className="abnb-card-sub">{s.bestFor || s.roomTitle}</div>
                        <div className="abnb-card-row3">
                          <span>
                            <strong>{loadingRates ? '…' : `£${s.nightlyRate}`}</strong>{' '}
                            <span style={{ color: '#6A6A6A' }}>night</span>
                          </span>
                          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
                            {stayPrimary3DId && onOpen3DScene && (
                              <button
                                type="button"
                                className="abnb-inline-action"
                                style={{ color: '#FF385C' }}
                                onClick={() => {
                                  triggerVibeHaptic('tap');
                                  onOpen3DScene(stayPrimary3DId);
                                }}
                              >
                                3D
                              </button>
                            )}
                            <button
                              type="button"
                              className="abnb-inline-action"
                              onClick={() => {
                                triggerVibeHaptic('tap');
                                setHotelDrawer({ tier: 'normal', photoIdx: 0, stay: s });
                              }}
                            >
                              Quick look
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* RAIL 2: INDEPENDENT LOCAL GEMS */}
          {displayGemItems.length > 0 && (() => {
            const isLocalEatsActive = effectiveInterest === 'food_drink';
            const isNonTouristyActive = effectiveScene === 'insider';
            const gemsHeadingText =
              isNonTouristyActive && isLocalEatsActive
                ? `Non-touristy local eats in ${cityName} (${displayGemItems.length})`
                : isLocalEatsActive
                  ? `Where locals eat in ${cityName} (${displayGemItems.length})`
                  : isNonTouristyActive
                    ? `Non-touristy ${cityName} spots (${displayGemItems.length})`
                    : 'Independent local gems';
            return (
              <section id="local-gems-directory" className="abnb-rail-section" aria-label={gemsHeadingText}>
                <div className="abnb-rail-head">
                  <div className="abnb-rail-title-link">
                    <h2 className="abnb-h2">{gemsHeadingText}</h2>
                    <span className="abnb-rail-chev" aria-hidden="true">
                      <ChevronRight size={14} />
                    </span>
                  </div>
                  {displayGemItems.length > 1 && (
                    <div className="abnb-rail-arrows">
                      <button
                        type="button"
                        className="abnb-rail-arrow"
                        aria-label={`Previous local gems in ${cityName}`}
                        onClick={() => scrollRail(gemsRailRef, -1)}
                      >
                        <ChevronLeft size={15} />
                      </button>
                      <button
                        type="button"
                        className="abnb-rail-arrow"
                        aria-label={`Next local gems in ${cityName}`}
                        onClick={() => scrollRail(gemsRailRef, 1)}
                      >
                        <ChevronRight size={15} />
                      </button>
                    </div>
                  )}
                </div>

                <div className="abnb-rail-track" ref={gemsRailRef}>
                  {displayGemItems.map((gem, idx) => {
                    const gemIdKey = gem.id || gem.name;
                    const gemHref = gem.id ? `/destinations/london/${slug}/places/${gem.id}` : `/destinations/london/${slug}`;
                    const badge = getCardMatchBadge(gem, 'vibe_gem');
                    const packId = `gem:${slug}:${gemIdKey}`;
                    const isSaved = Boolean(tripBackpack?.isPacked(packId) || likedMap[`vibe_gem:${gemIdKey}`]);
                    const gemScout3D = getScout3DForPlace(slug, gemIdKey);
                    const gemPrimary3DId = gemScout3D?.primaryScene?.id || null;
                    const has3DGem = Boolean(gemPrimary3DId);
                    const gemIsNonTouristy = isNonTouristyGem(gem, nonTouristySlugSet);
                    const gemIsFood = isLocalEatItem(gem);
                    const pillText = has3DGem
                      ? '3D Walk'
                      : isLocalEatsActive && gemIsFood
                        ? (gemIsNonTouristy ? 'Zero-Chain Eat' : 'Local Eat')
                        : isNonTouristyActive && gemIsNonTouristy
                          ? 'Non-Touristy'
                          : (badge?.label || gem.badge || 'Local Gem');

                    return (
                      <article
                        key={gemIdKey}
                        className="abnb-card"
                        style={{ animationDelay: `${idx * 45}ms` }}
                      >
                        <div className="abnb-card-media">
                          <Link to={gemHref} style={{ display: 'block', width: '100%', height: '100%' }}>
                            <img
                              src={gem.photo || gem.image || heroPhoto}
                              alt={gem.name}
                              loading="lazy"
                            />
                          </Link>
                          <span className="abnb-badge">{pillText}</span>
                          <button
                            type="button"
                            className={`abnb-heart-btn ${isSaved ? 'is-liked' : ''}`}
                            aria-label={isSaved ? `Remove ${gem.name} from My Backpack` : `Save ${gem.name} to My Backpack`}
                            onClick={(e) =>
                              handleToggleLike('vibe_gem', gemIdKey, gem.name, e, {
                                id: packId,
                                type: 'gem',
                                shortLabel: gem.name,
                                title: gem.name,
                                subtitle: gem.walkTime || gem.bestWindow || cityName,
                                href: gemHref,
                                emoji: '📍'
                              })
                            }
                          >
                            <Heart
                              size={20}
                              fill={isSaved ? '#FF385C' : 'rgba(0, 0, 0, 0.45)'}
                              stroke="#FFFFFF"
                              strokeWidth={2}
                            />
                          </button>
                        </div>

                        <div className="abnb-card-meta">
                          <div className="abnb-card-row1">
                            <Link to={gemHref} className="abnb-card-title">
                              {gem.name}
                            </Link>
                            {gem.walkTime && <span className="abnb-card-metric">{gem.walkTime}</span>}
                          </div>
                          <div className="abnb-card-sub">{gem.bestWindow || gem.desc || gem.tagline}</div>
                          <div className="abnb-card-row3">
                            <Link to={gemHref} className="abnb-inline-action">
                              Spot guide
                            </Link>
                            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
                              {has3DGem && onOpen3DScene && (
                                <button
                                  type="button"
                                  className="abnb-inline-action"
                                  style={{ color: '#FF385C' }}
                                  onClick={() => {
                                    triggerVibeHaptic('tap');
                                    onOpen3DScene(gemPrimary3DId);
                                  }}
                                >
                                  3D
                                </button>
                              )}
                              <button
                                type="button"
                                className="abnb-inline-action"
                                onClick={() => {
                                  triggerVibeHaptic('tap');
                                  setGemDrawer(gem);
                                }}
                              >
                                Quick look
                              </button>
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })()}

          {/* RAIL 3: BARS & RESTAURANTS (HOTEL + NON-HOTEL, RANKED BY VIBE & TRENDING) */}
          {diningItems.length > 0 && (() => {
            const hotelCount = diningItems.filter((d) => d.venueScope === 'hotel').length;
            const localCount = diningItems.filter((d) => d.venueScope === 'local').length;
            const diningHeading = activeMoodObj
              ? `Bars & restaurants for ${activeMoodObj.label} in ${cityName}`
              : `Bars & restaurants in ${cityName}`;
            return (
              <section id="dining-bars-directory" className="abnb-rail-section" aria-label={diningHeading}>
                <div className="abnb-rail-head" style={{ flexWrap: 'wrap', gap: '10px' }}>
                  <div className="abnb-rail-title-link">
                    <h2 className="abnb-h2">{diningHeading}</h2>
                    <span className="abnb-rail-chev" aria-hidden="true">
                      <ChevronRight size={14} />
                    </span>
                  </div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginLeft: 'auto' }}>
                    <div role="tablist" aria-label="Filter bars and restaurants by source" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      {[
                        { id: 'all', label: `All (${diningItems.length})` },
                        { id: 'hotel', label: `Hotel (${hotelCount})` },
                        ...(localCount > 0 ? [{ id: 'local', label: `Local (${localCount})` }] : [])
                      ].map((tab) => {
                        const isActive = diningScopeFilter === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => {
                              triggerVibeHaptic('tap');
                              setDiningScopeFilter(tab.id);
                              if (diningRailRef.current) diningRailRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                            }}
                            style={{
                              minHeight: '30px',
                              padding: '4px 11px',
                              borderRadius: '999px',
                              fontSize: '11.5px',
                              fontWeight: 700,
                              background: isActive ? '#222222' : '#FFFFFF',
                              color: isActive ? '#FFFFFF' : '#222222',
                              border: isActive ? '1px solid #222222' : '1px solid #DDDDDD',
                              cursor: 'pointer'
                            }}
                          >
                            {tab.label}
                          </button>
                        );
                      })}
                    </div>
                    {displayDiningItems.length > 1 && (
                      <div className="abnb-rail-arrows">
                        <button
                          type="button"
                          className="abnb-rail-arrow"
                          aria-label={`Previous bars and restaurants in ${cityName}`}
                          onClick={() => scrollRail(diningRailRef, -1)}
                        >
                          <ChevronLeft size={15} />
                        </button>
                        <button
                          type="button"
                          className="abnb-rail-arrow"
                          aria-label={`Next bars and restaurants in ${cityName}`}
                          onClick={() => scrollRail(diningRailRef, 1)}
                        >
                          <ChevronRight size={15} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="abnb-rail-track" ref={diningRailRef}>
                  {displayDiningItems.map((venue, idx) => {
                    const badge = getCardMatchBadge(venue, 'hotel_onsite');
                    const bookUrl = buildDiningBookingUrl(venue.booking, { hoodSlug: slug });
                    const guideHref = venue.stayHref || venue.gemHref || `/destinations/london/${slug}`;
                    const packId = `dining:${slug}:${venue.id}`;
                    const isSaved = Boolean(tripBackpack?.isPacked(packId) || likedMap[`hotel_onsite:${venue.id}`]);
                    const pillText = badge?.label || (venue.venueScope === 'hotel' ? 'Hotel Bar & Dining' : 'Local Spot');
                    const isWalkin = venue.booking?.provider === 'walkin';

                    return (
                      <article
                        key={venue.id}
                        className="abnb-card"
                        style={{ animationDelay: `${idx * 45}ms` }}
                      >
                        <div className="abnb-card-media">
                          <Link to={guideHref} style={{ display: 'block', width: '100%', height: '100%' }}>
                            <img
                              src={venue.photo || heroPhoto}
                              alt={venue.name}
                              loading="lazy"
                            />
                          </Link>
                          <span className="abnb-badge">{pillText}</span>
                          <button
                            type="button"
                            className={`abnb-heart-btn ${isSaved ? 'is-liked' : ''}`}
                            aria-label={isSaved ? `Remove ${venue.name} from My Backpack` : `Save ${venue.name} to My Backpack`}
                            onClick={(e) =>
                              handleToggleLike('hotel_onsite', venue.id, venue.name, e, {
                                id: packId,
                                type: 'gem',
                                shortLabel: venue.name,
                                title: venue.name,
                                subtitle: venue.hotelName ? `${venue.hotelName} · ${venue.tag}` : venue.tag,
                                href: guideHref,
                                emoji: '🍸'
                              })
                            }
                          >
                            <Heart
                              size={20}
                              fill={isSaved ? '#FF385C' : 'rgba(0, 0, 0, 0.45)'}
                              stroke="#FFFFFF"
                              strokeWidth={2}
                            />
                          </button>
                        </div>

                        <div className="abnb-card-meta">
                          <div className="abnb-card-row1">
                            <Link to={guideHref} className="abnb-card-title">
                              {venue.name}
                            </Link>
                            {(() => {
                              const shortWin = String(venue.bestWindow || '').split('·')[0].split('(')[0].split(' or ')[0].trim();
                              return shortWin && shortWin.length <= 13 ? (
                                <span className="abnb-card-metric">{shortWin}</span>
                              ) : null;
                            })()}
                          </div>
                          <div className="abnb-card-sub">
                            {venue.hotelName ? `${venue.hotelName} · ${venue.tag}` : venue.tag}
                            {venue.note ? ` — ${venue.note}` : ''}
                          </div>
                          <div className="abnb-card-row3">
                            <Link to={guideHref} className="abnb-inline-action">
                              {venue.venueScope === 'hotel' ? 'Hotel guide' : 'Spot guide'}
                            </Link>
                            {bookUrl ? (
                              <a
                                href={bookUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="abnb-inline-action"
                                style={{ color: isWalkin ? '#4B5563' : '#222222', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                                onClick={() =>
                                  trackDiningBookingClick(venue, {
                                    hoodSlug: slug,
                                    activeMood: activeMoodObj?.id || null,
                                    activeTrendTag: activeTrendTagIds[0] || null
                                  })
                                }
                              >
                                <span>{venue.booking?.ctaLabel || 'Book a Table'}</span>
                                <ExternalLink size={11} />
                              </a>
                            ) : (
                              <span style={{ fontSize: '11.5px', fontWeight: 600, color: '#6A6A6A' }}>
                                {venue.booking?.ctaLabel || 'Walk-in'}
                              </span>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })()}

          {/* RAIL 4: GUIDED WALKS & TOURS (RANKED BY VIBE & TRENDING) */}
          {displayTourItems.length > 0 && (() => {
            const toursHeading = activeMoodObj
              ? `Walks & tours for ${activeMoodObj.label} in ${cityName}`
              : `Guided walks & tours in ${cityName}`;
            return (
              <section id="tours-experiences-directory" className="abnb-rail-section" aria-label={toursHeading}>
                <div className="abnb-rail-head">
                  <div className="abnb-rail-title-link">
                    <h2 className="abnb-h2">{toursHeading}</h2>
                    <span className="abnb-rail-chev" aria-hidden="true">
                      <ChevronRight size={14} />
                    </span>
                  </div>
                  {displayTourItems.length > 1 && (
                    <div className="abnb-rail-arrows">
                      <button
                        type="button"
                        className="abnb-rail-arrow"
                        aria-label={`Previous tours in ${cityName}`}
                        onClick={() => scrollRail(toursRailRef, -1)}
                      >
                        <ChevronLeft size={15} />
                      </button>
                      <button
                        type="button"
                        className="abnb-rail-arrow"
                        aria-label={`Next tours in ${cityName}`}
                        onClick={() => scrollRail(toursRailRef, 1)}
                      >
                        <ChevronRight size={15} />
                      </button>
                    </div>
                  )}
                </div>

                <div className="abnb-rail-track" ref={toursRailRef}>
                  {displayTourItems.map((tour, idx) => {
                    const tourKey = tour.id || tour.name;
                    const badge = getCardMatchBadge(tour, 'tour');
                    const tourBookUrl = buildTourBookingUrl(tour, { hoodSlug: slug });
                    const packId = `tour:${slug}:${tourKey}`;
                    const isSaved = Boolean(tripBackpack?.isPacked(packId) || likedMap[`tour:${tourKey}`]);
                    const pillText = badge?.label || tour.category || 'Guided Experience';
                    return (
                      <article
                        key={tourKey}
                        className="abnb-card"
                        style={{ animationDelay: `${idx * 45}ms` }}
                      >
                        <div className="abnb-card-media">
                          <img
                            src={tour.photo || tour.image || heroPhoto}
                            alt={tour.name || tour.title}
                            loading="lazy"
                            style={{ cursor: 'pointer' }}
                            onClick={() => {
                              triggerVibeHaptic('tap');
                              setTourDrawer(tour);
                            }}
                          />
                          <span className="abnb-badge">{pillText}</span>
                          <button
                            type="button"
                            className={`abnb-heart-btn ${isSaved ? 'is-liked' : ''}`}
                            aria-label={isSaved ? `Remove ${tour.name} from My Backpack` : `Save ${tour.name} to My Backpack`}
                            onClick={(e) =>
                              handleToggleLike('tour', tourKey, tour.name, e, {
                                id: packId,
                                type: 'tour',
                                shortLabel: tour.name,
                                title: tour.name,
                                subtitle: `${tour.duration || 'Guided Walk'}${tour.price ? ` · £${tour.price}` : ''}`,
                                href: `/destinations/london/${slug}#tours-experiences-directory`,
                                emoji: '🚶'
                              })
                            }
                          >
                            <Heart
                              size={20}
                              fill={isSaved ? '#FF385C' : 'rgba(0, 0, 0, 0.45)'}
                              stroke="#FFFFFF"
                              strokeWidth={2}
                            />
                          </button>
                        </div>

                        <div className="abnb-card-meta">
                          <div className="abnb-card-row1">
                            <span
                              className="abnb-card-title"
                              style={{ cursor: 'pointer' }}
                              onClick={() => {
                                triggerVibeHaptic('tap');
                                setTourDrawer(tour);
                              }}
                            >
                              {tour.name || tour.title}
                            </span>
                            {tour.price ? <span className="abnb-card-metric">£{tour.price}</span> : null}
                          </div>
                          <div className="abnb-card-sub">{tour.duration || 'Guided Walk'}</div>
                          <div className="abnb-card-row3">
                            <button
                              type="button"
                              className="abnb-inline-action"
                              onClick={() => {
                                triggerVibeHaptic('tap');
                                setTourDrawer(tour);
                              }}
                            >
                              Quick look
                            </button>
                            {tourBookUrl && (
                              <a
                                href={tourBookUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="abnb-inline-action"
                                style={{ color: '#222222', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                                onClick={() =>
                                  trackTourBookingClick(tour, {
                                    hoodSlug: slug,
                                    activeMood: activeMoodObj?.id || null,
                                    activeTrendTag: activeTrendTagIds[0] || null
                                  })
                                }
                              >
                                <span>{tour.booking?.ctaLabel || 'Book Experience'}</span>
                                <ExternalLink size={11} />
                              </a>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })()}

          {/* STRIP 3: AIRBNB-STYLE COMPACT BOTTOM FEATURE STRIPS (SOUNDTRACK & CROWD) */}
          <div className="abnb-promo-grid">

            {activeMusic && (
              <div className="abnb-promo-strip">
                <div className="abnb-promo-left">
                  <div className="abnb-promo-thumb" style={{ background: '#ECFDF5', color: '#16A34A' }}>
                    <Music size={20} />
                  </div>
                  <div className="abnb-promo-text">
                    <div className="abnb-promo-title">{activeMusic.title}</div>
                    <div className="abnb-promo-sub">{isMusicPlaying ? 'Playing on Spotify' : `${activeMusic.moodLabel} · Spotify`}</div>
                  </div>
                </div>
                <button type="button" className="abnb-promo-btn" onClick={handlePlayMusic}>
                  {isMusicPlaying ? <Pause size={12} /> : <Play size={12} />}
                  <span>{isMusicPlaying ? 'Pause' : 'Play'}</span>
                </button>
              </div>
            )}

            {activeTribe && (
              <div className="abnb-promo-strip">
                <div className="abnb-promo-left">
                  <div className="abnb-promo-thumb" style={{ background: '#F7F7F7', color: '#222222' }}>
                    <Users size={20} />
                  </div>
                  <div className="abnb-promo-text">
                    <div className="abnb-promo-title">{activeTribe.title}</div>
                    <div className="abnb-promo-sub">{activeTribe.window}</div>
                  </div>
                </div>
                <button
                  type="button"
                  className="abnb-promo-btn"
                  aria-label="Next time of day"
                  onClick={() => handleSwap('tribe', tribes.length, 1)}
                >
                  <span>Next</span>
                </button>
              </div>
            )}
          </div>

          {/* 5. MINIMAL PURE-WHITE HAIRLINE INSIDER QUIZ */}
          {activeQuiz && (() => {
            const pickedOptIdx = quizAnswers[activeQuiz.id];
            const isQuizAnswered = typeof pickedOptIdx === 'number';
            const isQuizRight = pickedOptIdx === activeQuiz.correctIndex;
            const allQuizDone = quizAnsweredCount === displayQuiz.length && displayQuiz.length > 0;
            return (
              <article
                aria-label="Local Insider Persona Quiz"
                style={{
                  borderTop: '1px solid #EBEBEB',
                  paddingTop: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px'
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                  <div style={{ fontSize: '12px', fontWeight: 600, color: '#6A6A6A', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <HelpCircle size={13} color="#222222" />
                    <span>
                      {activeQuizBundle.isMoodSpecific && activeMoodObj
                        ? `${quizPersona.emoji} ${quizPersona.title} · ${cityName} · ${activeMoodObj.label} Persona · Q0${activeQuizIdx + 1}`
                        : `${cityName} Insider Check · Q0${activeQuizIdx + 1}`}
                    </span>
                  </div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', fontSize: '12px', fontWeight: 600, color: '#222222' }}>
                    <span>
                      {quizAnsweredCount === 0
                        ? `Question 0${activeQuizIdx + 1} / 0${displayQuiz.length}`
                        : allQuizDone
                          ? `${quizCorrectCount}/${displayQuiz.length} · ${quizRankLabel}`
                          : `Score ${quizCorrectCount}/${displayQuiz.length}`}
                    </span>
                    <button
                      type="button"
                      className="abnb-inline-action"
                      aria-label="Next question"
                      onClick={() => handleSwap('quiz', displayQuiz.length, 1)}
                    >
                      Next →
                    </button>
                  </div>
                </div>

                <h3 style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif", fontSize: '17px', fontWeight: 700, color: '#222222', margin: 0, lineHeight: 1.3 }}>
                  {activeQuiz.question}
                </h3>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '8px' }}>
                  {(activeQuiz.options || []).map((opt, optIdx) => {
                    const isThisPicked = pickedOptIdx === optIdx;
                    const isThisCorrect = optIdx === activeQuiz.correctIndex;
                    const stateClass = isQuizAnswered
                      ? (isThisCorrect ? 'is-correct' : (isThisPicked ? 'is-wrong' : ''))
                      : '';
                    return (
                      <button
                        key={opt}
                        type="button"
                        className={`vcb-quiz-option-btn ${stateClass}`}
                        style={{ background: '#FFFFFF' }}
                        onClick={() => {
                          triggerVibeHaptic('tap');
                          setQuizAnswers((prev) => ({ ...prev, [activeQuiz.id]: optIdx }));
                        }}
                      >
                        <span>{opt}</span>
                        {isQuizAnswered && isThisCorrect && <CheckCircle2 size={14} style={{ color: '#059669', flexShrink: 0 }} />}
                      </button>
                    );
                  })}
                </div>

                {isQuizAnswered && (
                  <p style={{ margin: 0, fontSize: '13px', color: '#484848', lineHeight: 1.5 }}>
                    <strong style={{ color: isQuizRight ? '#059669' : '#222222' }}>
                      {isQuizRight ? 'Spot on — ' : 'Scout note — '}
                    </strong>
                    {activeQuiz.insiderReveal}
                    {allQuizDone ? ` (${quizPersona.emoji} ${quizRankLabel}: ${quizCorrectCount}/${displayQuiz.length})` : ''}
                  </p>
                )}
              </article>
            );
          })()}
        </div>
      </div>
    );
  };

  return (
    <div
      className={`vcb-shell ${isDestinationDeck ? 'is-destination' : 'is-classic'} ${theme === 'vibrant' ? 'is-vibrant' : ''}`}
      style={{
        '--vcb-accent': activeAccent.hex,
        '--vcb-accent-soft': activeAccent.soft,
        '--vcb-accent-border': activeAccent.border,
        '--vcb-accent-text': activeAccent.text,
        '--vcb-accent-gradient': activeAccent.gradient,
        '--vcb-accent-glow': activeAccent.glow
      }}
    >
      {isDestinationDeck ? (
        renderAirbnbDestinationHub()
      ) : (
        <>
          {/* TOP COMPACT VIBE HEADER + SYNCED DATES PILL (Zero Duplicate Retake Link) */}
      <div className="vcb-header">
        <div className="vcb-header-top">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <span className="vcb-postcode-badge">
              {cityName} · {postcode}
            </span>
            {isDestinationDeck && (
              <span className="vcb-header-kicker">
                Boutique Hotels · Local Gems · Walks
              </span>
            )}
          </div>

          <div className="vcb-header-actions">
            {isDestinationDeck && onOpenVibeMatch && (
              <button
                type="button"
                className={`vcb-match-hero-pill ${hasMatched ? 'is-matched' : ''}`}
                onClick={() => {
                  triggerVibeHaptic('tap');
                  onOpenVibeMatch();
                }}
              >
                <Sparkles size={12} />
                <span>
                  {hasMatched && provisionalProfile?.provisionalMode?.label
                    ? `Matched: ${provisionalProfile.provisionalMode.label}`
                    : '20s Vibe Match'}
                </span>
              </button>
            )}

            {isDestinationDeck && onOpen3DScene && (
              <button
                type="button"
                className="vcb-3d-hero-pill"
                onClick={() => {
                  triggerVibeHaptic('tap');
                  onOpen3DScene(null);
                }}
              >
                <Box size={12} />
                <span>3D Walk</span>
              </button>
            )}

            {isDestinationDeck && heroStayCount > 0 && (
              <button
                type="button"
                className="vcb-hotels-jump-pill"
                onClick={() => {
                  triggerVibeHaptic('tap');
                  const targetEl = document.getElementById('vcb-stay-card-01') || document.getElementById('hotel-compare-table');
                  if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
              >
                <span>
                  {heroStayCount} Hotels{lowestHeroStayRate ? ` · from £${lowestHeroStayRate}/nt` : ''} ↓
                </span>
              </button>
            )}

            <button
              type="button"
              className="vcb-dates-pill"
              onClick={() => setShowDatesSheet(true)}
            >
              <Calendar size={14} style={{ color: activeAccent.hex }} />
              <span>
                {tripContext.checkin ? `${formatShortDate(tripContext.checkin)} · ` : ''}
                {tripContext.nights || 2} nts · {tripContext.guests || 2} guests
              </span>
            </button>
          </div>
        </div>

        <h1 className="vcb-hub-h1">
          {isDestinationDeck ? (
            hubH1 || <>Find your kind of <em style={{ fontStyle: 'italic', color: activeAccent.hex }}>{cityName}</em></>
          ) : (
            <>Your curated {cityName} <em style={{ fontStyle: 'italic', color: activeAccent.hex }}>trip board</em></>
          )}
        </h1>

        {isDestinationDeck && (loveThisIf || skipThisIf || nonTouristyZones?.items?.length > 0) && (
          <QuickAnswerFitStrip
            loveThisIf={loveThisIf}
            skipThisIf={skipThisIf}
            nonTouristyZones={nonTouristyZones}
            compact
            tone="light"
            variant="editorial"
            swipeOnMobile
          />
        )}

        {isDestinationDeck && (
          <nav className="vcb-jump-nav" aria-label={`Jump to sections in ${cityName}`}>
            <button
              type="button"
              className="vcb-jump-pill is-primary"
              onClick={() => {
                triggerVibeHaptic('tap');
                document.getElementById('vcb-board-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            >
              <span>Vibe Deck</span>
            </button>
            {onOpen3DScene && (
              <button
                type="button"
                className="vcb-jump-pill is-accent"
                onClick={() => {
                  triggerVibeHaptic('tap');
                  onOpen3DScene(null);
                }}
              >
                <Sparkles size={11} />
                <span>Step Inside 3D</span>
              </button>
            )}
            <button
              type="button"
              className="vcb-jump-pill"
              onClick={() => {
                triggerVibeHaptic('tap');
                document.getElementById('hotel-compare-table')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            >
              <span>Compare Hotels</span>
            </button>
            <button
              type="button"
              className="vcb-jump-pill"
              onClick={() => {
                triggerVibeHaptic('tap');
                document.getElementById('local-gems-directory')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            >
              <span>Local Gems</span>
            </button>
            <button
              type="button"
              className="vcb-jump-pill"
              onClick={() => {
                triggerVibeHaptic('tap');
                document.querySelector('article[aria-label="Local Insider Persona Quiz"]')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
            >
              <span>Insider Quiz</span>
            </button>
            <button
              type="button"
              className="vcb-jump-pill"
              onClick={() => {
                triggerVibeHaptic('tap');
                document.querySelector('section[aria-label*="Vibe Checklist"]')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            >
              <span>Checklist</span>
            </button>
          </nav>
        )}
      </div>

      {/* IN DESTINATION DECK MODE: Inline 4-Tap Vibe Match Launcher (collapses completely once matched) */}
      {isDestinationDeck && beforeGridSlot}

      {/* ROW 1: BRIGHT TRENDING VIBES STORY TILES */}
      {trendSignal?.topTrendingTags?.length > 0 && (
        <div className="vcb-trend-bar" aria-label={`Trending vibes in ${cityName}`}>
          <div className="vcb-trend-bar-head">
            <span className="vcb-trend-eyebrow">
              <Sparkles size={13} style={{ color: activeAccent.hex }} />
              <span>{isDestinationDeck ? `Trending in ${cityName} · ${trendSignal.periodLabel}` : `Filter by Vibe · ${cityName} · ${trendSignal.periodLabel}`}</span>
            </span>
            <span className="vcb-trend-attr">
              <span className="vcb-pulse-dot" aria-hidden="true" /> Live Dec Pulse · Powered by Atmosvibe
            </span>
          </div>

          {isDestinationDeck ? (
            <div className={`vcb-story-strip ${activeTrendTag ? 'has-selection' : ''}`} role="tablist" aria-label="Choose a destination vibe">
              <button
                type="button"
                role="tab"
                aria-selected={!activeTrendTag}
                className={`vcb-story-tile ${!activeTrendTag ? 'is-active' : ''}`}
                onClick={() => handleSelectTrendPill(null)}
              >
                <img src={heroPhoto} alt={`All ${cityName} vibes`} />
                <div className="vcb-story-tile-scrim" />
                {!activeTrendTag && (
                  <span className="vcb-story-tile-active-badge">
                    <Check size={10} strokeWidth={3} /> All
                  </span>
                )}
                <span className="vcb-story-tile-label">All {cityName} Vibes</span>
              </button>
              {trendSignal.topTrendingTags.map((item) => {
                const isActive = activeTrendTag === item.tagId;
                return (
                  <button
                    key={item.tagId}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`vcb-story-tile ${isActive ? 'is-active' : ''}`}
                    onClick={() => handleSelectTrendPill(isActive ? null : item.tagId)}
                  >
                    <img src={item.tilePhoto || heroPhoto} alt={item.tag?.label || item.tagId} />
                    <div className="vcb-story-tile-scrim" />
                    {isActive && (
                      <span className="vcb-story-tile-active-badge">
                        <Check size={10} strokeWidth={3} /> Active
                      </span>
                    )}
                    {item.isActiveLive && (
                      <span className="vcb-story-tile-pulse">
                        <span className="vcb-pulse-dot" aria-hidden="true" />
                        <span>Live</span>
                      </span>
                    )}
                    <span className="vcb-story-tile-label">{item.displayLabel || item.tag?.label || item.tagId}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="vcb-trend-pills" role="tablist" aria-label="Filter by vibe">
              <button
                type="button"
                role="tab"
                aria-selected={!activeTrendTag}
                className={`vcb-trend-pill ${!activeTrendTag ? 'is-active' : ''}`}
                onClick={() => handleSelectTrendPill(null)}
              >
                {!activeTrendTag && <Check size={12} strokeWidth={2.5} />}
                <span>All Vibes</span>
              </button>
              {trendSignal.topTrendingTags.map((item) => {
                const isActive = activeTrendTag === item.tagId;
                return (
                  <button
                    key={item.tagId}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`vcb-trend-pill ${isActive ? 'is-active' : ''}`}
                    onClick={() => handleSelectTrendPill(isActive ? null : item.tagId)}
                  >
                    {isActive && <Check size={12} strokeWidth={2.5} />}
                    {!isActive && item.isActiveLive && <span className="vcb-pulse-dot" aria-hidden="true" />}
                    <span>{item.displayLabel || item.tag?.label || item.tagId}</span>
                  </button>
                );
              })}
            </div>
          )}

          {activeTrendObj && (
            <div className="vcb-trend-whisper">
              <span>{activeTrendObj.whisper}</span>
              {activeTrendObj.evidenceSources?.length > 0 && (
                <span className="vcb-trend-sources">
                  Sources: {activeTrendObj.evidenceSources.join(' · ')}
                </span>
              )}
            </div>
          )}
        </div>
      )}

      {/* IN CLASSIC MODE: Inline Beat 01 sits right above the filter deck */}
      {!isDestinationDeck && beforeGridSlot}

      {/* ROW 2: OPTION A VISUAL MOOD SWIPE RAIL + COMPACT UTILITY ROW */}
      {(() => {
        const hasNonMoodFilters = Boolean(
          (effectiveScene && effectiveScene !== 'balanced') ||
          activeTrendObj ||
          drawerFilterCount > 0
        );
        const showActiveRow = hasNonMoodFilters || (hasMatched && secondaryModes.length > 0);
        return (
          <div
            className={`vcb-filter-deck ${activeMoodObj ? 'has-active-mood' : ''}`}
            role="region"
            aria-label={`${cityName} mood and filter controls`}
          >
            <div className="vcb-deck-header">
              <span className="vcb-filter-kicker">Set Your Mood</span>
              {hasMatched && moodSource === 'vibe_match' && activeMoodObj ? (
                <span className="vcb-deck-status is-matched" style={{ color: activeAccent.text }}>
                  ✨ Matched to your 4-tap vibe
                </span>
              ) : (
                <span className="vcb-deck-status">
                  {displayGemItems.length} spots · {displayStayItems.length} stays
                </span>
              )}
            </div>

            {orderedSurfacedMoods.length > 0 && (
              <div className="vcb-mood-rail-wrap">
                <div className="vcb-mood-rail" role="group" aria-label="Choose a mood">
                  <button
                    type="button"
                    aria-pressed={!normMoodId}
                    className={`vcb-mood-card is-all ${!normMoodId ? 'is-active' : ''}`}
                    onClick={() => handleSelectMood(null)}
                  >
                    <span className="vcb-mood-thumb-wrap">
                      <img
                        src={heroPhoto}
                        alt=""
                        className="vcb-mood-thumb"
                        decoding="async"
                      />
                      {!normMoodId && (
                        <span className="vcb-mood-thumb-check" aria-hidden="true">
                          <Check size={13} strokeWidth={3} />
                        </span>
                      )}
                    </span>
                    <span className="vcb-mood-card-text">
                      <span className="vcb-mood-card-title">All</span>
                      <span className="vcb-mood-card-cue">Full Guide</span>
                    </span>
                  </button>

                  {orderedSurfacedMoods.map((mood) => {
                    const selected = normMoodId === mood.id;
                    const isMatchedWinner = Boolean(hasMatched && matchedModeId === mood.id);
                    const moodAccent = MOOD_ACCENTS[mood.id] || getMoodAccent(mood.id);
                    const cue = mood.shortCue || CANONICAL_MOODS[mood.id]?.shortCue || '';
                    const thumbSrc = moodThumbMap[mood.id] || heroPhoto;
                    return (
                      <button
                        key={mood.id}
                        type="button"
                        aria-pressed={selected}
                        data-mood-id={mood.id}
                        className={`vcb-mood-card ${selected ? 'is-active' : ''} ${isMatchedWinner ? 'is-matched-winner' : ''}`}
                        onClick={() => handleSelectMood(mood.id)}
                        style={
                          selected
                            ? {
                                background: moodAccent.gradient,
                                borderColor: moodAccent.hex,
                                color: '#FFFFFF',
                                boxShadow: `0 8px 20px ${moodAccent.glow}`
                              }
                            : isMatchedWinner
                              ? { borderColor: moodAccent.border }
                              : undefined
                        }
                      >
                        <span
                          className="vcb-mood-thumb-wrap"
                          style={{
                            borderColor: selected ? 'rgba(255, 255, 255, 0.85)' : moodAccent.hex
                          }}
                        >
                          <img
                            src={thumbSrc}
                            alt=""
                            className="vcb-mood-thumb"
                            decoding="async"
                            onError={(e) => {
                              if (heroPhoto && !e.currentTarget.dataset.fb) {
                                e.currentTarget.dataset.fb = '1';
                                e.currentTarget.src = heroPhoto;
                              }
                            }}
                          />
                          {selected && (
                            <span className="vcb-mood-thumb-check" aria-hidden="true">
                              <Check size={13} strokeWidth={3} />
                            </span>
                          )}
                        </span>
                        <span className="vcb-mood-card-text">
                          <span className="vcb-mood-card-title">
                            <span>{mood.label}</span>
                            {isMatchedWinner && (
                              <span
                                className={`vcb-mood-match-tag ${selected ? 'is-on-active' : ''}`}
                                style={!selected ? { background: moodAccent.soft, color: moodAccent.text } : undefined}
                              >
                                ✨ Match
                              </span>
                            )}
                          </span>
                          {cue && <span className="vcb-mood-card-cue">{cue}</span>}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="vcb-utility-row">
              <div className="vcb-scene-group">
                <span className="vcb-filter-kicker">Scene</span>
                <div className="vcb-scene-segment" role="group" aria-label="Scene preference">
                  {Object.values(SCENE_PREFERENCES).map((sc) => {
                    const isSceneActive = effectiveScene === sc.id;
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        aria-pressed={isSceneActive}
                        className={`vcb-scene-btn ${isSceneActive ? 'is-active' : ''}`}
                        onClick={() => handleSelectScene(sc.id)}
                      >
                        {sc.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="vcb-utility-actions">
                <button
                  type="button"
                  aria-expanded={showFiltersDrawer}
                  className={`vcb-filters-trigger-btn ${drawerFilterCount > 0 ? 'has-filters' : ''}`}
                  onClick={() => {
                    triggerVibeHaptic('tap');
                    setShowFiltersDrawer(true);
                  }}
                >
                  <SlidersHorizontal size={14} />
                  <span>Filters</span>
                  {drawerFilterCount > 0 && (
                    <span className="vcb-filters-badge">{drawerFilterCount}</span>
                  )}
                </button>

                {hasMatched && !activeMoodObj && matchedModeObj && (
                  <button
                    type="button"
                    className="vcb-apply-match-btn"
                    onClick={() => {
                      triggerVibeHaptic('tap');
                      if (onApplySavedMatch) {
                        onApplySavedMatch();
                      } else {
                        handleSelectMood(matchedModeObj.id, { forceConfirm: true });
                      }
                    }}
                  >
                    <Sparkles size={12} />
                    <span>Apply {matchedModeObj.label} match</span>
                  </button>
                )}

                {hasMatched && onOpenVibeMatch && (
                  <button
                    type="button"
                    className="vcb-link-action-btn"
                    onClick={onOpenVibeMatch}
                  >
                    <RefreshCw size={11} />
                    <span>Retake</span>
                  </button>
                )}

                {hasAnyActiveFilter && (
                  <button
                    type="button"
                    className="vcb-reset-btn"
                    onClick={handleResetAll}
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>

            {showActiveRow && (
              <div className="vcb-active-row">
                <div className="vcb-active-chips-wrap">
                  {hasNonMoodFilters && (
                    <>
                      <span className="vcb-filter-kicker" style={{ color: activeAccent.text }}>
                        Refined:
                      </span>

                      {effectiveScene && effectiveScene !== 'balanced' && (
                        <button
                          type="button"
                          className="vcb-active-chip"
                          aria-label={`Remove Scene: ${SCENE_PREFERENCES[effectiveScene]?.label || effectiveScene}`}
                          onClick={() => handleSelectScene('balanced')}
                        >
                          <span>Scene: {SCENE_PREFERENCES[effectiveScene]?.label || effectiveScene}</span>
                          <X size={12} />
                        </button>
                      )}

                      {selectedTrendObjs.map((tObj) => (
                        <button
                          key={tObj.tagId}
                          type="button"
                          className="vcb-active-chip"
                          aria-label={`Remove Trend: ${tObj.displayLabel || tObj.tag?.label || tObj.tagId}`}
                          onClick={() => handleSelectTrendPill(tObj.tagId)}
                        >
                          <span>Trend: {tObj.displayLabel || tObj.tag?.label || tObj.tagId}</span>
                          <X size={12} />
                        </button>
                      ))}

                      {effectiveInterest && (
                        <button
                          type="button"
                          className="vcb-active-chip"
                          aria-label={`Remove Interest: ${DISCOVERY_INTERESTS[effectiveInterest]?.label || effectiveInterest}`}
                          onClick={() => handleSelectInterest(effectiveInterest)}
                        >
                          <span>Interest: {DISCOVERY_INTERESTS[effectiveInterest]?.label || effectiveInterest}</span>
                          <X size={12} />
                        </button>
                      )}

                      {effectiveAesthetic && (
                        <button
                          type="button"
                          className="vcb-active-chip"
                          aria-label={`Remove Stay: ${STAY_AESTHETICS[effectiveAesthetic]?.shortLabel || effectiveAesthetic}`}
                          onClick={() => handleSelectAesthetic(effectiveAesthetic)}
                        >
                          <span>Stay: {STAY_AESTHETICS[effectiveAesthetic]?.shortLabel || effectiveAesthetic}</span>
                          <X size={12} />
                        </button>
                      )}

                      {effectiveAcoustic && (
                        <button
                          type="button"
                          className="vcb-active-chip"
                          aria-label={`Remove Sound: ${ACOUSTIC_PREFERENCES[effectiveAcoustic]?.label || effectiveAcoustic}`}
                          onClick={() => handleSelectAcoustic(effectiveAcoustic)}
                        >
                          <span>Sound: {ACOUSTIC_PREFERENCES[effectiveAcoustic]?.label || effectiveAcoustic}</span>
                          <X size={12} />
                        </button>
                      )}

                      {effectiveExcluded.map((exId) => (
                        <button
                          key={exId}
                          type="button"
                          className="vcb-active-chip is-dealbreaker"
                          aria-label={`Remove Skip: ${STAY_EXCLUSION_TRAITS[exId]?.label || exId}`}
                          onClick={() => handleToggleExclusion(exId)}
                        >
                          <span>Skip: {STAY_EXCLUSION_TRAITS[exId]?.label || exId}</span>
                          <X size={12} />
                        </button>
                      ))}
                    </>
                  )}

                  {hasMatched && secondaryModes.length > 0 && (
                    <span className="vcb-also-close-wrap">
                      <span>Also close:</span>
                      {secondaryModes.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          className="vcb-also-close-btn"
                          onClick={() => handleSelectMood(m.id, { forceConfirm: true })}
                        >
                          {m.label}
                        </button>
                      ))}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        );
      })()}

      {/* LIVE RESULT SUMMARY LINE */}
      <p className="vcb-results-summary">
        {hasAnyActiveFilter ? (
          <>
            Ranked for <strong>{activeFilterDescriptors.join(' · ')}</strong> —{' '}
            {displayGemItems.length} local spots · {displayStayItems.length} stays · {displayTourItems.length} tours
          </>
        ) : (
          <>
            Showing all <strong>{cityName}</strong> picks — {displayGemItems.length} local spots · {displayStayItems.length} stays · {displayTourItems.length} tours
          </>
        )}
      </p>

      {/* RESPONSIVE DECK GRID (6 Symmetrical Cards 3x2 in Destination Deck mode | 6 Cards 3x2 in Classic mode) */}
      {(() => {
        const localDiscoveryCard = (
          <article className="vcb-card" {...makeSwipeHandlers('vibe_gem', displayGemItems.length)}>
            <div className="vcb-card-top">
              <div className="vcb-photo-stage">
                <img src={activeGem.photo || activeGem.image || heroPhoto} alt={activeGem.name} />
                <div className="vcb-photo-scrim" />
                <span style={{ position: 'absolute', top: '12px', left: '12px', maxWidth: 'calc(100% - 165px)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: '10px', fontWeight: 800, letterSpacing: '0.09em', textTransform: 'uppercase', background: 'rgba(255, 255, 255, 0.94)', color: '#065F46', border: '1px solid #6EE7B7', padding: '4px 10px', borderRadius: '999px', boxShadow: '0 3px 10px rgba(0, 0, 0, 0.14)' }}>
                  {isDestinationDeck
                    ? `02 · ${activeTrendObj?.tag?.label || 'Local Discovery'}`
                    : 'a · Vibe · Local Gem'}
                </span>
                {gemBadge && (
                  <span
                    className={`vcb-matched-badge ${gemBadge.isMood ? 'vcb-matched-badge--mood' : ''}`}
                    title={gemBadge.title}
                  >
                    {gemBadge.label}
                  </span>
                )}
                <button
                  type="button"
                  className={`vcb-like-btn ${likedMap[`vibe_gem:${activeGem.id || activeGem.name}`] ? 'is-liked' : ''}`}
                  aria-label={`Like ${activeGem.name}`}
                  onClick={(e) =>
                    handleToggleLike('vibe_gem', activeGem.id || activeGem.name, activeGem.name, e, {
                      id: `gem:${slug}:${activeGem.id || activeGem.name}`,
                      type: 'gem',
                      shortLabel: activeGem.name,
                      title: activeGem.name,
                      subtitle: activeGem.walkTime || activeGem.bestWindow || cityName,
                      href: activeGem.id ? `/destinations/london/${slug}/places/${activeGem.id}` : `/destinations/london/${slug}`,
                      emoji: '📍'
                    })
                  }
                >
                  <Heart size={16} fill={likedMap[`vibe_gem:${activeGem.id || activeGem.name}`] ? '#ffffff' : 'none'} />
                </button>
                <div style={{ position: 'absolute', bottom: '12px', left: '14px', right: '14px' }}>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: '#6EE7B7' }}>
                    {activeGem.badge || activeGem.category || activeGem.walkTime || 'Local Neighbourhood Pick'}
                  </div>
                  <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '21px', fontWeight: 600, color: '#FFFFFF', margin: '2px 0 0 0', lineHeight: 1.15 }}>
                    {activeGem.name}
                  </h3>
                </div>
              </div>
              <div className="vcb-card-body">
                <div className="vcb-card-copy">
                  {(activeGem.walkTime || postcode) && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: '#6B7280', fontWeight: 600 }}>
                      <MapPin size={12} />
                      <span>{activeGem.walkTime || `${cityName} · ${postcode}`}</span>
                    </div>
                  )}
                  <p style={{ fontSize: '13px', color: '#1F2937', lineHeight: 1.5, margin: 0 }}>
                    {activeGem.why || activeGem.desc || activeGem.tagline || activeGem.description || `Independent local gem in ${cityName}, field-checked by Travelvrse.`}
                  </p>
                  {activeGem.skipThisIf && (
                    <p style={{ fontSize: '11.5px', color: '#4B5563', lineHeight: 1.45, margin: 0 }}>
                      <strong style={{ color: '#B45309' }}>Skip if:</strong> {activeGem.skipThisIf}
                    </p>
                  )}
                  {activeGem.bestWindow && (
                    <div style={{ fontSize: '11.5px', color: '#059669', fontWeight: 700 }}>
                      Best window: {activeGem.bestWindow}
                    </div>
                  )}
                  {(() => {
                    const activeGem3D = isDestinationDeck && onOpen3DScene ? getScout3DForPlace(slug, activeGem.id) : null;
                    const activeGemSceneId = activeGem3D?.primaryScene?.id;
                    if (!activeGemSceneId) return null;
                    return (
                      <div style={{ marginTop: '2px' }}>
                        <button
                          type="button"
                          className="vcb-card-3d-btn"
                          onClick={() => {
                            triggerVibeHaptic('tap');
                            onOpen3DScene(activeGemSceneId);
                          }}
                        >
                          <Sparkles size={11} />
                          <span>Step Inside 3D</span>
                        </button>
                      </div>
                    );
                  })()}
                </div>

                {isDestinationDeck && activeGem.id ? (
                  <div className="vcb-card-actions">
                    <Link
                      to={`/destinations/london/${slug}/places/${activeGem.id}`}
                      style={{
                        minHeight: '42px',
                        padding: '8px 10px',
                        borderRadius: '999px',
                        background: '#059669',
                        color: '#FFFFFF',
                        fontSize: '12px',
                        fontWeight: 700,
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '5px'
                      }}
                    >
                      <span>Full Guide</span>
                      <ArrowRight size={13} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        triggerVibeHaptic('tap');
                        setGemDrawer(activeGem);
                      }}
                      style={{
                        minHeight: '42px',
                        padding: '8px 10px',
                        borderRadius: '999px',
                        background: '#FFFFFF',
                        border: '1px solid #D1D5DB',
                        color: '#111318',
                        fontSize: '12px',
                        fontWeight: 700,
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px'
                      }}
                    >
                      <Sparkles size={13} />
                      <span>Quick Preview</span>
                    </button>
                  </div>
                ) : (activeGem.whoYoullMeet || activeGem.insiderTip || activeGem.sensoryScores) && (
                  <button
                    type="button"
                    onClick={() => {
                      triggerVibeHaptic('tap');
                      setGemDrawer(activeGem);
                    }}
                    style={{
                      width: '100%',
                      minHeight: '42px',
                      padding: '8px 14px',
                      borderRadius: '999px',
                      background: '#ECFDF5',
                      border: '1px solid #6EE7B7',
                      color: '#065F46',
                      fontSize: '12px',
                      fontWeight: 700,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px'
                    }}
                  >
                    <Sparkles size={13} />
                    <span>Quick Preview &amp; Insider Tip →</span>
                  </button>
                )}
              </div>
            </div>
            {renderSwapBar('vibe_gem', slotIdx.vibe_gem, displayGemItems.length, isDestinationDeck ? 'Explore another spot' : 'Swap Local Gem', rankedGems.matchedCount)}
          </article>
        );

        return (
          <div id="vcb-board-grid" className={`vcb-grid ${isDestinationDeck ? 'vcb-grid-destination' : ''}`}>
            {/* 01) YOUR STAY (Hotel-first in Destination Deck mode) */}
            {isDestinationDeck && renderStayCard(activeUpgradedStay, 'upgraded', 'upgraded_stay', 'b')}

            {/* 02 / a) SELECTED VIBE DISCOVERY (LOCAL GEM) */}
            {localDiscoveryCard}

            {/* b) UPGRADED STAY (Classic / White-Label Hotel mode only) */}
            {!isDestinationDeck && renderStayCard(activeUpgradedStay, 'upgraded', 'upgraded_stay', 'b')}

            {/* c) NORMAL STAY (Classic / White-Label Hotel mode only) */}
            {!isDestinationDeck && renderStayCard(activeNormalStay, 'normal', 'normal_stay', 'c')}

        {/* d) HOTEL ONSITE ATTRACTIONS (Classic / White-Label Hotel mode only) */}
        {!isDestinationDeck && (
        <article className="vcb-card" {...makeSwipeHandlers('hotel_onsite', onsiteItems.length)}>
          <div>
            <div className="vcb-photo-stage">
              <img src={activeOnsite.photo || heroPhoto} alt={activeOnsite.name} />
              <div className="vcb-photo-scrim" />
              <span style={{ position: 'absolute', top: '12px', left: '12px', fontSize: '10px', fontWeight: 800, letterSpacing: '0.09em', textTransform: 'uppercase', background: 'rgba(255, 255, 255, 0.94)', border: '1px solid rgba(17, 19, 24, 0.12)', color: '#111318', padding: '4px 10px', borderRadius: '999px', boxShadow: '0 3px 10px rgba(0, 0, 0, 0.14)' }}>
                d · Hotel Onsite
              </span>
              {activeTrendObj && activeTrendObj.slotPreferences?.hotel_onsite === activeOnsite.id && (
                <span className="vcb-matched-badge">Matched</span>
              )}
              <button
                type="button"
                className={`vcb-like-btn ${likedMap[`hotel_onsite:${activeOnsite.id}`] ? 'is-liked' : ''}`}
                aria-label={`Like ${activeOnsite.name}`}
                onClick={(e) =>
                  handleToggleLike('hotel_onsite', activeOnsite.id, activeOnsite.name, e, {
                    id: `onsite:${slug}:${activeOnsite.id}`,
                    type: 'gem',
                    shortLabel: activeOnsite.name,
                    title: activeOnsite.name,
                    subtitle: `${activeOnsite.hotel} · ${activeOnsite.tag}`,
                    href: `/destinations/london/${slug}`,
                    emoji: '🍸'
                  })
                }
              >
                <Heart size={16} fill={likedMap[`hotel_onsite:${activeOnsite.id}`] ? '#ffffff' : 'none'} />
              </button>
              <div style={{ position: 'absolute', bottom: '12px', left: '14px', right: '14px' }}>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#FDE68A' }}>
                  {activeOnsite.hotel} · {activeOnsite.tag}
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '21px', fontWeight: 600, color: '#FFFFFF', margin: '2px 0 0 0', lineHeight: 1.15 }}>
                  {activeOnsite.name}
                </h3>
              </div>
            </div>
            <div style={{ padding: '16px' }}>
              <p style={{ fontSize: '13px', color: '#1F2937', lineHeight: 1.55, margin: '0 0 12px 0' }}>
                {activeOnsite.note}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
              {(() => {
                const prof = getDiningProfileById(activeOnsite.id);
                const bookUrl = prof ? buildDiningBookingUrl(prof.booking, { hoodSlug: slug }) : null;
                if (!bookUrl) return null;
                return (
                  <a
                    href={bookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackDiningBookingClick(
                        { id: activeOnsite.id, name: activeOnsite.name, venueScope: 'hotel', booking: prof.booking },
                        { hoodSlug: slug, activeMood: activeMoodObj?.id || null, activeTrendTag: activeTrendTagIds[0] || null }
                      )
                    }
                    style={{
                      fontSize: '12px',
                      fontWeight: 700,
                      color: '#FFFFFF',
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '7px 13px',
                      borderRadius: '999px',
                      background: '#111318',
                      border: '1px solid #111318'
                    }}
                  >
                    <span>{prof.booking?.ctaLabel || 'Book a Table'}</span>
                    <ExternalLink size={12} />
                  </a>
                );
              })()}
              {onOpen3DScene && activeOnsite.sceneId ? (
                <button
                  type="button"
                  onClick={() => onOpen3DScene(activeOnsite.sceneId)}
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    color: '#111318',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '7px 13px',
                    borderRadius: '999px',
                    background: '#F3F4F6',
                    border: '1px solid #D1D5DB',
                    cursor: 'pointer',
                    fontFamily: 'inherit'
                  }}
                >
                  <Box size={13} />
                  <span>Step Inside 3D</span>
                </button>
              ) : (
                activeOnsite.vibeWalkUrl && (
                  <Link
                    to={activeOnsite.vibeWalkUrl}
                    style={{
                      fontSize: '12px',
                      fontWeight: 700,
                      color: '#111318',
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '7px 13px',
                      borderRadius: '999px',
                      background: '#F3F4F6',
                      border: '1px solid #D1D5DB'
                    }}
                  >
                    <Box size={13} />
                    <span>Step Inside 3D</span>
                  </Link>
                )
              )}
              </div>
            </div>
          </div>
          {renderSwapBar('hotel_onsite', slotIdx.hotel_onsite, onsiteItems.length, 'Swap Onsite Spot')}
        </article>
        )}

        {/* 03 / e) TOUR */}
        <article className="vcb-card" {...makeSwipeHandlers('tour', displayTourItems.length)}>
          <div className="vcb-card-top">
            <div className="vcb-photo-stage">
              <img src={activeTour.photo || activeTour.image || heroPhoto} alt={activeTour.name || activeTour.title} />
              <div className="vcb-photo-scrim" />
              <span style={{ position: 'absolute', top: '12px', left: '12px', fontSize: '10px', fontWeight: 800, letterSpacing: '0.09em', textTransform: 'uppercase', background: 'rgba(255, 255, 255, 0.94)', border: '1px solid #C7D2FE', color: '#3730A3', padding: '4px 10px', borderRadius: '999px', boxShadow: '0 3px 10px rgba(0, 0, 0, 0.14)' }}>
                {isDestinationDeck ? '03 · Explore' : 'e · Local Tour'}
              </span>
              {tourBadge && (
                <span
                  className={`vcb-matched-badge ${tourBadge.isMood ? 'vcb-matched-badge--mood' : ''}`}
                  title={tourBadge.title}
                >
                  {tourBadge.label}
                </span>
              )}
              <button
                type="button"
                className={`vcb-like-btn ${likedMap[`tour:${activeTour.id || activeTour.name || activeTour.title}`] ? 'is-liked' : ''}`}
                aria-label={`Like ${activeTour.name || activeTour.title}`}
                onClick={(e) =>
                  handleToggleLike(
                    'tour',
                    activeTour.id || activeTour.name || activeTour.title,
                    activeTour.name || activeTour.title,
                    e,
                    {
                      id: `tour:${slug}:${activeTour.id || activeTour.name || activeTour.title}`,
                      type: 'move',
                      shortLabel: activeTour.name || activeTour.title,
                      title: activeTour.name || activeTour.title,
                      subtitle: activeTour.duration || 'Guided Walk',
                      href: `/destinations/london/${slug}`,
                      emoji: '🧭'
                    }
                  )
                }
              >
                <Heart size={16} fill={likedMap[`tour:${activeTour.id || activeTour.name || activeTour.title}`] ? '#ffffff' : 'none'} />
              </button>
              <div style={{ position: 'absolute', bottom: '12px', left: '14px', right: '14px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '8px' }}>
                <div>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: '#BAE6FD' }}>
                    {activeTour.duration || 'Guided Experience'}
                  </div>
                  <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '20px', fontWeight: 600, color: '#FFFFFF', margin: '2px 0 0 0', lineHeight: 1.15 }}>
                    {activeTour.name || activeTour.title}
                  </h3>
                </div>
                {activeTour.price && (
                  <span style={{ fontSize: '14px', fontWeight: 800, color: '#FFFFFF', whiteSpace: 'nowrap' }}>
                    £{activeTour.price}
                  </span>
                )}
              </div>
            </div>
            <div className="vcb-card-body">
              <div className="vcb-card-copy">
                <p style={{ fontSize: '13px', color: '#1F2937', lineHeight: 1.5, margin: 0 }}>
                  {activeTour.summary || activeTour.whyShort || activeTour.description || activeTour.tagline || `Curated small-group experience exploring ${cityName}.`}
                </p>
                {activeTour.skipThisIf && (
                  <p style={{ fontSize: '11.5px', color: '#4B5563', lineHeight: 1.45, margin: 0 }}>
                    <strong style={{ color: '#B45309' }}>Skip if:</strong> {activeTour.skipThisIf}
                  </p>
                )}
                {activeTour.bestWindow && (
                  <div style={{ fontSize: '11.5px', color: '#4F46E5', fontWeight: 700 }}>
                    Best window: {activeTour.bestWindow}
                  </div>
                )}
              </div>
              {(activeTour.hostVibe || activeTour.sensoryScores || activeTour.insiderTip) && (
                <button
                  type="button"
                  onClick={() => {
                    triggerVibeHaptic('tap');
                    setTourDrawer(activeTour);
                  }}
                  style={{
                    width: '100%',
                    minHeight: '42px',
                    padding: '8px 14px',
                    borderRadius: '999px',
                    background: '#EEF2FF',
                    border: '1px solid #C7D2FE',
                    color: '#3730A3',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px'
                  }}
                >
                  <Sparkles size={13} />
                  <span>Step Inside · Tour Guide &amp; Tips →</span>
                </button>
              )}
            </div>
          </div>
          {renderSwapBar('tour', slotIdx.tour, displayTourItems.length, 'Swap Tour', rankedTours.matchedCount)}
        </article>

        {/* 04 / f) MUSIC (SPOTIFY SOUNDTRACK) */}
        <article className="vcb-card" {...makeSwipeHandlers('music', displayMusicItems.length)}>
          <div className="vcb-card-top">
            <div className="vcb-photo-stage">
              <img src={activeMusic.photo || heroPhoto} alt={activeMusic.title} />
              <div className="vcb-photo-scrim" />
              <span style={{ position: 'absolute', top: '12px', left: '12px', fontSize: '10px', fontWeight: 800, letterSpacing: '0.09em', textTransform: 'uppercase', background: 'rgba(255, 255, 255, 0.94)', border: '1px solid #6EE7B7', color: '#065F46', padding: '4px 10px', borderRadius: '999px', display: 'inline-flex', alignItems: 'center', gap: '5px', boxShadow: '0 3px 10px rgba(0, 0, 0, 0.14)' }}>
                <Music size={10} /> {isDestinationDeck ? '04 · Listen' : 'f · Music'}
              </span>
              {musicBadge && (
                <span
                  className={`vcb-matched-badge ${musicBadge.isMood ? 'vcb-matched-badge--mood' : ''}`}
                  title={musicBadge.title}
                >
                  {musicBadge.label}
                </span>
              )}
              <button
                type="button"
                className={`vcb-like-btn ${likedMap[`music:${activeMusic.id}`] ? 'is-liked' : ''}`}
                aria-label={`Like ${activeMusic.title}`}
                onClick={(e) =>
                  handleToggleLike('music', activeMusic.id, activeMusic.title, e, {
                    id: `music:${slug}:${activeMusic.id}`,
                    type: 'move',
                    shortLabel: activeMusic.title,
                    title: activeMusic.title,
                    subtitle: `${activeMusic.moodLabel} Soundtrack`,
                    href: `/destinations/london/${slug}`,
                    emoji: '🎵'
                  })
                }
              >
                <Heart size={16} fill={likedMap[`music:${activeMusic.id}`] ? '#ffffff' : 'none'} />
              </button>
              <div style={{ position: 'absolute', bottom: '12px', left: '14px', right: '14px' }}>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#6EE7B7' }}>
                  {activeMusic.moodLabel} · Spotify
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '20px', fontWeight: 600, color: '#FFFFFF', margin: '2px 0 0 0', lineHeight: 1.15 }}>
                  {activeMusic.title}
                </h3>
              </div>
            </div>
            <div className="vcb-card-body">
              <div className="vcb-card-copy">
                <p style={{ fontSize: '13px', color: '#1F2937', lineHeight: 1.5, margin: 0 }}>
                  {activeMusic.subtitle}
                </p>
                <div style={{ fontSize: '11.5px', color: '#059669', fontWeight: 700 }}>
                  {isMusicPlaying ? 'Playing continuously in dock below' : 'Streams across routes with zero interruption'}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <button
                  type="button"
                  onClick={handlePlayMusic}
                  style={{
                    flex: 1,
                    minHeight: '42px',
                    padding: '8px 14px',
                    borderRadius: '999px',
                    background: '#16A34A',
                    border: 'none',
                    color: '#FFFFFF',
                    fontSize: '12.5px',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px'
                  }}
                >
                  {isMusicPlaying ? <Pause size={14} /> : <Play size={14} />}
                  <span>{isMusicPlaying ? 'Pause Track' : 'Play Soundtrack'}</span>
                </button>
                <a
                  href={activeMusic.playlistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open playlist in Spotify"
                  style={{
                    width: '42px',
                    height: '42px',
                    minWidth: '42px',
                    minHeight: '42px',
                    borderRadius: '50%',
                    border: '1px solid #D1D5DB',
                    background: '#FFFFFF',
                    color: '#111318',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textDecoration: 'none'
                  }}
                >
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
          {renderSwapBar('music', slotIdx.music, displayMusicItems.length, 'Swap Mood', activeMoodObj ? 1 : 0)}
        </article>

        {/* 05) WHO YOU'LL MEET (SWAPPABLE TIME-OF-DAY CROWD PORTRAIT) */}
        {isDestinationDeck && activeTribe && (
          <article className="vcb-card" {...makeSwipeHandlers('tribe', tribes.length)}>
            <div className="vcb-card-top">
              <div className="vcb-photo-stage">
                <img
                  src={displayGemItems[slotIdx.tribe % Math.max(1, displayGemItems.length)]?.image || displayGemItems[0]?.photo || heroPhoto}
                  alt={activeTribe.title}
                />
                <div className="vcb-photo-scrim" />
                <span style={{ position: 'absolute', top: '12px', left: '12px', fontSize: '10px', fontWeight: 800, letterSpacing: '0.09em', textTransform: 'uppercase', background: 'rgba(255, 255, 255, 0.94)', border: '1px solid #F9A8D4', color: '#9D174D', padding: '4px 10px', borderRadius: '999px', display: 'inline-flex', alignItems: 'center', gap: '5px', boxShadow: '0 3px 10px rgba(0, 0, 0, 0.14)' }}>
                  <Users size={10} /> 05 · Who You’ll Meet
                </span>
                {activeTribe.acousticFeel && (
                  <span style={{ position: 'absolute', top: '12px', right: '12px', fontSize: '10px', fontWeight: 800, background: 'rgba(253, 242, 248, 0.96)', border: '1px solid #F9A8D4', color: '#9D174D', padding: '4px 10px', borderRadius: '999px', boxShadow: '0 3px 10px rgba(0, 0, 0, 0.14)' }}>
                    {activeTribe.acousticFeel}
                  </span>
                )}
                <div style={{ position: 'absolute', bottom: '12px', left: '14px', right: '14px' }}>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: '#F9A8D4', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <Clock size={11} />
                    <span>{activeTribe.window}</span>
                  </div>
                  <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '20px', fontWeight: 600, color: '#FFFFFF', margin: '2px 0 0 0', lineHeight: 1.15 }}>
                    {activeTribe.title}
                  </h3>
                </div>
              </div>
              <div className="vcb-card-body">
                <div className="vcb-card-copy">
                  <p style={{ fontSize: '13px', color: '#1F2937', lineHeight: 1.5, margin: 0 }}>
                    {activeTribe.crowd}
                  </p>
                </div>
                <div style={{ background: '#EEF2FF', border: '1px solid #C7D2FE', borderRadius: '12px', padding: '10px 12px', fontSize: '12px', color: '#1E1B4B', lineHeight: 1.45 }}>
                  <strong style={{ color: '#4F46E5' }}>Local move:</strong> {activeTribe.localMove}
                </div>
              </div>
            </div>
            {renderSwapBar('tribe', slotIdx.tribe, tribes.length, 'Time of day')}
          </article>
        )}

        {/* 06) LOCAL INSIDER QUIZ (MOOD-PERSONA TAILORED, SWAPPABLE 1-QUESTION-AT-A-TIME) */}
        {isDestinationDeck && activeQuiz && (() => {
          const pickedOptIdx = quizAnswers[activeQuiz.id];
          const isQuizAnswered = typeof pickedOptIdx === 'number';
          const isQuizRight = pickedOptIdx === activeQuiz.correctIndex;
          const allQuizDone = quizAnsweredCount === displayQuiz.length && displayQuiz.length > 0;
          return (
            <article className="vcb-card" aria-label="Local Insider Persona Quiz" {...makeSwipeHandlers('quiz', displayQuiz.length)}>
              <div className="vcb-card-top">
                <div className="vcb-quiz-stage" style={{ background: quizPersona.stageGradient }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.09em', textTransform: 'uppercase', background: 'rgba(255, 255, 255, 0.94)', color: '#111318', padding: '4px 10px', borderRadius: '999px', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <HelpCircle size={10} /> 06 · Insider Quiz
                      </span>
                      {activeQuizBundle.isMoodSpecific && (
                        <span style={{ fontSize: '10.5px', fontWeight: 700, padding: '4px 10px', borderRadius: '999px', background: 'rgba(255, 255, 255, 0.16)', color: '#FFFFFF', border: '1px solid rgba(255, 255, 255, 0.28)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <span>{quizPersona.emoji}</span>
                          <span>{quizPersona.title}</span>
                        </span>
                      )}
                    </div>
                    <span style={{ fontSize: '10.5px', fontWeight: 700, padding: '4px 10px', borderRadius: '999px', background: allQuizDone ? '#ECFDF5' : 'rgba(255, 255, 255, 0.14)', color: allQuizDone ? '#065F46' : '#E0E7FF', border: allQuizDone ? '1px solid #6EE7B7' : '1px solid rgba(255, 255, 255, 0.22)' }}>
                      {quizAnsweredCount === 0
                        ? `Question 0${activeQuizIdx + 1} / 0${displayQuiz.length}`
                        : allQuizDone
                          ? `${quizCorrectCount}/${displayQuiz.length} · ${quizRankLabel}`
                          : `Score ${quizCorrectCount}/${displayQuiz.length}`}
                    </span>
                  </div>
                  <div>
                    <div style={{ fontSize: '10.5px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#E0E7FF', marginBottom: '4px' }}>
                      {activeQuizBundle.isMoodSpecific && activeMoodObj
                        ? `${cityName} · ${activeMoodObj.label} Persona · Q0${activeQuizIdx + 1}`
                        : `${cityName} Insider Check · Q0${activeQuizIdx + 1}`}
                    </div>
                    <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '18px', fontWeight: 600, color: '#FFFFFF', margin: 0, lineHeight: 1.25 }}>
                      {activeQuiz.question}
                    </h3>
                  </div>
                </div>

                <div className="vcb-card-body">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
                    {(activeQuiz.options || []).map((opt, optIdx) => {
                      const isThisPicked = pickedOptIdx === optIdx;
                      const isThisCorrect = optIdx === activeQuiz.correctIndex;
                      const stateClass = isQuizAnswered
                        ? (isThisCorrect ? 'is-correct' : (isThisPicked ? 'is-wrong' : ''))
                        : '';
                      return (
                        <button
                          key={opt}
                          type="button"
                          className={`vcb-quiz-option-btn ${stateClass}`}
                          onClick={() => {
                            triggerVibeHaptic('tap');
                            setQuizAnswers((prev) => ({ ...prev, [activeQuiz.id]: optIdx }));
                          }}
                        >
                          <span>{opt}</span>
                          {isQuizAnswered && isThisCorrect && <CheckCircle2 size={14} style={{ color: '#059669', flexShrink: 0 }} />}
                        </button>
                      );
                    })}
                  </div>

                  {isQuizAnswered ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <div style={{
                        padding: '10px 12px',
                        borderRadius: '12px',
                        background: isQuizRight ? '#ECFDF5' : '#FFFBEB',
                        border: isQuizRight ? '1px solid #6EE7B7' : '1px solid #FCD34D',
                        fontSize: '12px',
                        color: '#1F2937',
                        lineHeight: 1.45,
                        display: 'flex',
                        gap: '7px',
                        alignItems: 'flex-start'
                      }}>
                        <Sparkles size={13} style={{ color: isQuizRight ? '#059669' : '#D97706', flexShrink: 0, marginTop: '2px' }} />
                        <span>{activeQuiz.insiderReveal}</span>
                      </div>
                      {allQuizDone && (
                        <div style={{
                          padding: '8px 11px',
                          borderRadius: '10px',
                          background: '#EEF2FF',
                          border: '1px solid #C7D2FE',
                          fontSize: '11.5px',
                          fontWeight: 700,
                          color: '#3730A3',
                          lineHeight: 1.4
                        }}>
                          {quizPersona.emoji} {quizRankLabel} ({quizCorrectCount}/{displayQuiz.length}) · {quizPersona.tagline}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div style={{ fontSize: '11.5px', color: '#6B7280', fontWeight: 600 }}>
                      {activeQuizBundle.isMoodSpecific
                        ? `Playing as ${quizPersona.title} — tap an option to unlock your scout note.`
                        : 'Tap an option to unlock the scout’s insider note — or pick a mood above for a persona quiz.'}
                    </div>
                  )}
                </div>
              </div>
              {renderSwapBar('quiz', slotIdx.quiz, displayQuiz.length, 'Next question')}
            </article>
          );
        })()}
          </div>
        );
      })()}

      {/* STICKY BOTTOM "YOUR TRIP" BAR (Hero-first: appears after scrolling past hero in Destination Deck mode) */}
      {stickyStay && (!isDestinationDeck || (hasScrolledPastHero && !hotelDrawer && !gemDrawer && !tourDrawer && !showDatesSheet && !showFiltersDrawer)) && (
        <div className="vcb-sticky-bar">
          <div className="vcb-sticky-inner">
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
              <div>
                <div style={{ fontSize: '10.5px', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: selectedTier === 'upgraded' || isDestinationDeck ? activeAccent.hex : '#6B7280' }}>
                  {isDestinationDeck
                    ? 'Your Matched Stay'
                    : (selectedTier === 'upgraded' ? 'Upgraded Stay Selected' : 'Normal Stay Selected')}
                </div>
                <div style={{ fontSize: '14px', fontWeight: 700, color: '#111318' }}>
                  {stickyStay.name} · <strong>£{stickyStay.nightlyRate}/nt</strong>
                </div>
              </div>

              {!isDestinationDeck && (
                <div style={{ display: 'inline-flex', gap: '6px', background: '#F3F4F6', padding: '3px', borderRadius: '999px', border: '1px solid #E5E7EB' }}>
                  {['upgraded', 'normal'].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setSelectedTier(t)}
                      style={{
                        minHeight: 0,
                        padding: '5px 11px',
                        borderRadius: '999px',
                        border: 'none',
                        background: selectedTier === t ? '#111318' : 'transparent',
                        color: selectedTier === t ? '#FFFFFF' : '#4B5563',
                        fontSize: '11px',
                        fontWeight: 700,
                        cursor: 'pointer'
                      }}
                    >
                      {t === 'upgraded' ? 'Upgraded' : 'Normal'}
                    </button>
                  ))}
                </div>
              )}

              <span style={{ fontSize: '12px', color: '#E11D74', fontWeight: 700 }}>
                ♥ {totalLikedCount} liked
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button
                type="button"
                onClick={() => setShowDatesSheet(true)}
                style={{
                  minHeight: '42px',
                  padding: '8px 14px',
                  borderRadius: '999px',
                  background: '#FFFFFF',
                  border: '1px solid #D1D5DB',
                  color: '#111318',
                  fontSize: '12.5px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                {tripContext.nights || 2} nts · {tripContext.guests || 2}p
              </button>
              <button
                type="button"
                onClick={() => {
                  setHotelDrawer({ tier: selectedTier, photoIdx: 0 });
                  const stickyStay = selectedTier === 'upgraded' ? activeUpgradedStay : activeNormalStay;
                  if (stickyStay) {
                    try {
                      writeAtmosvibeIntent({
                        eventType: 'view_availability',
                        moodEventType: activeMood
                          ? (selectedTier === 'upgraded' && !isDestinationDeck
                              ? MOOD_INTENT_EVENTS.upgradeIntent
                              : MOOD_INTENT_EVENTS.hotelIntent)
                          : null,
                        cityKey,
                        neighbourhoodSlug: slug,
                        activeTrendTag: effectiveActiveTag,
                        activeMood: activeMood || null,
                        moodSource: moodSource || null,
                        slot: 'stay',
                        entityId: stickyStay.id,
                        entityName: stickyStay.name
                      });
                    } catch {
      /* ignore telemetry storage errors */
    }
                  }
                }}
                style={{
                  minHeight: '42px',
                  padding: '9px 20px',
                  borderRadius: '999px',
                  background: activeAccent.gradient,
                  border: 'none',
                  color: '#FFFFFF',
                  fontSize: '13px',
                  fontWeight: 800,
                  cursor: 'pointer'
                }}
              >
                Check Availability →
              </button>
            </div>
          </div>
        </div>
      )}
        </>
      )}

      {/* UNIFIED FILTERS SLIDE-OVER DRAWER (DESKTOP) / BOTTOM SHEET (MOBILE/TABLET) */}
      {showFiltersDrawer && (
        <div
          className="vcb-overlay vcb-overlay-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={`Filter ${cityName} stays and local spots`}
          onClick={() => setShowFiltersDrawer(false)}
        >
          <div className="vcb-sheet" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
              <div>
                <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: activeAccent.hex }}>
                  {cityName} · {postcode}
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '24px', fontWeight: 600, margin: '2px 0 0 0', color: '#111318' }}>
                  All Filters
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close filters"
                onClick={() => setShowFiltersDrawer(false)}
                style={{
                  width: '38px',
                  height: '38px',
                  minWidth: '38px',
                  minHeight: '38px',
                  padding: 0,
                  borderRadius: '50%',
                  background: '#F3F4F6',
                  border: '1px solid #E5E7EB',
                  color: '#111318',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <X size={17} />
              </button>
            </div>

            <div className="vcb-drawer-section">
              <h4 className="vcb-drawer-section-title">1 · Scene &amp; Crowd</h4>
              <p className="vcb-drawer-section-sub">
                {SCENE_PREFERENCES[effectiveScene]?.description || 'Balance iconic landmarks with insider neighbourhood lanes.'}
              </p>
              <div className="vcb-chip-grid">
                {Object.values(SCENE_PREFERENCES).map((sc) => (
                  <button
                    key={sc.id}
                    type="button"
                    aria-pressed={effectiveScene === sc.id}
                    className={`vcb-refine-chip ${effectiveScene === sc.id ? 'is-active' : ''}`}
                    onClick={() => handleSelectScene(sc.id)}
                  >
                    {sc.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="vcb-drawer-section">
              <h4 className="vcb-drawer-section-title">2 · Local Interests</h4>
              <p className="vcb-drawer-section-sub">
                Focus local gems and walks around what excites you most right now.
              </p>
              <div className="vcb-chip-grid">
                <button
                  type="button"
                  aria-pressed={!effectiveInterest}
                  className={`vcb-refine-chip ${!effectiveInterest ? 'is-active' : ''}`}
                  onClick={() => effectiveInterest && handleSelectInterest(effectiveInterest)}
                >
                  All
                </button>
                {Object.values(DISCOVERY_INTERESTS).map((intObj) => (
                  <button
                    key={intObj.id}
                    type="button"
                    aria-pressed={effectiveInterest === intObj.id}
                    className={`vcb-refine-chip ${effectiveInterest === intObj.id ? 'is-active' : ''}`}
                    onClick={() => handleSelectInterest(intObj.id)}
                  >
                    {intObj.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="vcb-drawer-section">
              <h4 className="vcb-drawer-section-title">3 · Hotel Style</h4>
              <p className="vcb-drawer-section-sub">
                {effectiveAesthetic
                  ? STAY_AESTHETICS[effectiveAesthetic]?.description
                  : 'Filter stays toward calm minimalism or bold character.'}
              </p>
              <div className="vcb-chip-grid">
                <button
                  type="button"
                  aria-pressed={!effectiveAesthetic}
                  className={`vcb-refine-chip ${!effectiveAesthetic ? 'is-active' : ''}`}
                  onClick={() => effectiveAesthetic && handleSelectAesthetic(effectiveAesthetic)}
                >
                  Any
                </button>
                {Object.values(STAY_AESTHETICS).map((aes) => (
                  <button
                    key={aes.id}
                    type="button"
                    aria-pressed={effectiveAesthetic === aes.id}
                    className={`vcb-refine-chip ${effectiveAesthetic === aes.id ? 'is-active' : ''}`}
                    onClick={() => handleSelectAesthetic(aes.id)}
                  >
                    {aes.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="vcb-drawer-section">
              <h4 className="vcb-drawer-section-title">4 · Sleep &amp; Sound</h4>
              <p className="vcb-drawer-section-sub">
                {effectiveAcoustic
                  ? ACOUSTIC_PREFERENCES[effectiveAcoustic]?.description
                  : 'Dial in how quiet or lively your street & room should feel.'}
              </p>
              <div className="vcb-chip-grid">
                <button
                  type="button"
                  aria-pressed={!effectiveAcoustic}
                  className={`vcb-refine-chip ${!effectiveAcoustic ? 'is-active' : ''}`}
                  onClick={() => effectiveAcoustic && handleSelectAcoustic(effectiveAcoustic)}
                >
                  Any
                </button>
                {Object.values(ACOUSTIC_PREFERENCES).map((ac) => (
                  <button
                    key={ac.id}
                    type="button"
                    aria-pressed={effectiveAcoustic === ac.id}
                    className={`vcb-refine-chip ${effectiveAcoustic === ac.id ? 'is-active' : ''}`}
                    onClick={() => handleSelectAcoustic(ac.id)}
                  >
                    {ac.label}
                  </button>
                ))}
              </div>
            </div>

            {availableExclusions.length > 0 && (
              <div className="vcb-drawer-section">
                <h4 className="vcb-drawer-section-title">5 · Dealbreakers — Skip hotels with...</h4>
                <p className="vcb-drawer-section-sub">
                  Flag and push down stays with traits you want to avoid.
                </p>
                <div className="vcb-chip-grid">
                  {availableExclusions.map((ex) => {
                    const isExcluded = effectiveExcluded.includes(ex.id);
                    return (
                      <button
                        key={ex.id}
                        type="button"
                        aria-pressed={isExcluded}
                        className={`vcb-refine-chip is-exclusion ${isExcluded ? 'is-active' : ''}`}
                        onClick={() => handleToggleExclusion(ex.id)}
                      >
                        {ex.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="vcb-drawer-footer">
              <button
                type="button"
                className="vcb-reset-btn"
                onClick={handleResetAll}
              >
                Reset filters
              </button>
              <button
                type="button"
                onClick={() => setShowFiltersDrawer(false)}
                style={{
                  minHeight: '42px',
                  padding: '9px 20px',
                  borderRadius: '999px',
                  background: activeAccent.gradient,
                  border: 'none',
                  color: '#FFFFFF',
                  fontSize: '13px',
                  fontWeight: 800,
                  cursor: 'pointer'
                }}
              >
                Show {displayGemItems.length} spots &amp; {displayStayItems.length} stays
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PHOTOS & ROOM DETAILS DRAWER (RIGHT SLIDE-OVER ON DESKTOP, BOTTOM SHEET ON MOBILE/TABLET) */}
      {hotelDrawer && drawerStay && (
        <div
          className="vcb-overlay vcb-overlay-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={`${drawerStay.name} Photos and Room Details`}
          onClick={() => setHotelDrawer(null)}
        >
          <div className="vcb-sheet" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
              <div>
                <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: hotelDrawer.tier === 'upgraded' && !hotelDrawer.stay ? activeAccent.hex : '#6B7280' }}>
                  {hotelDrawer.stay ? 'On-Foot Verified Stay' : (hotelDrawer.tier === 'upgraded' ? 'Upgraded Stay Tier' : 'Normal Stay Tier')}
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '24px', fontWeight: 600, margin: '2px 0 0 0', color: '#111318' }}>
                  {drawerStay.name}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close room details"
                onClick={() => setHotelDrawer(null)}
                style={{
                  width: '38px',
                  height: '38px',
                  minWidth: '38px',
                  minHeight: '38px',
                  padding: 0,
                  borderRadius: '50%',
                  background: '#F3F4F6',
                  border: '1px solid #E5E7EB',
                  color: '#111318',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <X size={17} />
              </button>
            </div>

            {/* 1-Click Toggle: Compare Upgraded vs Normal (Classic mode only) */}
            {!isDestinationDeck && !hotelDrawer.stay && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '16px' }}>
              {['upgraded', 'normal'].map((tierOpt) => (
                <button
                  key={tierOpt}
                  type="button"
                  onClick={() => {
                    setSelectedTier(tierOpt);
                    setHotelDrawer({ tier: tierOpt, photoIdx: 0 });
                  }}
                  style={{
                    minHeight: '40px',
                    borderRadius: '12px',
                    border: hotelDrawer.tier === tierOpt
                      ? (tierOpt === 'upgraded' ? `1.5px solid ${activeAccent.hex}` : '1.5px solid #111318')
                      : '1px solid #E5E7EB',
                    background: hotelDrawer.tier === tierOpt ? (tierOpt === 'upgraded' ? activeAccent.soft : '#F3F4F6') : '#FFFFFF',
                    color: '#111318',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  {tierOpt === 'upgraded'
                    ? `Upgraded · £${activeUpgradedStay?.nightlyRate || 0}/nt`
                    : `Normal · £${activeNormalStay?.nightlyRate || 0}/nt`}
                </button>
              ))}
              </div>
            )}

            {/* Large Photo Stage */}
            <div style={{ position: 'relative', height: '240px', borderRadius: '16px', overflow: 'hidden', marginBottom: '10px', background: '#E5E7EB' }}>
              <img
                src={drawerStay.photos[hotelDrawer.photoIdx % drawerStay.photos.length]?.url || drawerStay.heroImg}
                alt={drawerStay.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              {drawerStay.photos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() => setHotelDrawer((prev) => ({ ...prev, photoIdx: (prev.photoIdx - 1 + drawerStay.photos.length) % drawerStay.photos.length }))}
                    style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', width: '36px', height: '36px', minHeight: 0, minWidth: 0, padding: 0, borderRadius: '50%', background: 'rgba(255,255,255,0.92)', border: '1px solid rgba(17,19,24,0.12)', color: '#111318', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.18)' }}
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => setHotelDrawer((prev) => ({ ...prev, photoIdx: (prev.photoIdx + 1) % drawerStay.photos.length }))}
                    style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', width: '36px', height: '36px', minHeight: 0, minWidth: 0, padding: 0, borderRadius: '50%', background: 'rgba(255,255,255,0.92)', border: '1px solid rgba(17,19,24,0.12)', color: '#111318', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.18)' }}
                  >
                    <ChevronRight size={16} />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Strip */}
            {drawerStay.photos.length > 1 && (
              <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '6px', marginBottom: '16px' }}>
                {drawerStay.photos.slice(0, 8).map((p, idx) => (
                  <button
                    key={p.url + idx}
                    type="button"
                    onClick={() => setHotelDrawer((prev) => ({ ...prev, photoIdx: idx }))}
                    style={{
                      width: '68px',
                      height: '48px',
                      minHeight: 0,
                      minWidth: '68px',
                      padding: 0,
                      borderRadius: '8px',
                      overflow: 'hidden',
                      border: idx === (hotelDrawer.photoIdx % drawerStay.photos.length) ? `2px solid ${activeAccent.hex}` : '1px solid #E5E7EB',
                      cursor: 'pointer',
                      flexShrink: 0
                    }}
                  >
                    <img src={p.url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  </button>
                ))}
              </div>
            )}

            {/* Room Details & Perks */}
            <div style={{ background: '#FAF9F6', border: '1px solid rgba(17,19,24,0.08)', borderRadius: '14px', padding: '16px', marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '8px' }}>
                <div style={{ fontSize: '15px', fontWeight: 700, color: '#111318' }}>{drawerStay.roomTitle}</div>
                <div style={{ fontSize: '16px', fontWeight: 800, color: activeAccent.hex }}>
                  £{drawerStay.nightlyRate}/nt
                </div>
              </div>
              <div style={{ fontSize: '12.5px', color: '#6B7280', marginBottom: '12px' }}>
                Est. £{drawerStay.totalRate} total for {tripContext.nights || 2} nights · {tripContext.guests || 2} guests
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {drawerStay.perks.map((perk) => (
                  <div key={perk} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#1F2937' }}>
                    <Check size={14} style={{ color: '#059669', flexShrink: 0 }} />
                    <span>{perk}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Full Atmosvibe Hotel Vibe Signature (All 5 Pillars) */}
            {(drawerStay.whoYoullMeet || drawerStay.sensoryScores || drawerStay.sixtyMetrePairing || drawerStay.sleepAndSound) && (
              <div style={{ background: '#F8FAFC', border: '1px solid rgba(17,19,24,0.09)', borderRadius: '14px', padding: '16px', marginBottom: '18px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '10px', flexWrap: 'wrap' }}>
                  <div style={{ fontSize: '10.5px', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: activeAccent.hex }}>
                    On-Foot Stay Breakdown
                  </div>
                  <Link
                    to={`/destinations/london/${slug}/stays/${drawerStay.id}`}
                    style={{ fontSize: '12px', fontWeight: 700, color: '#4F46E5', textDecoration: 'underline', textUnderlineOffset: '2px' }}
                  >
                    Full Hotel Guide →
                  </Link>
                </div>

                {drawerStay.sensoryScores && (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '12px' }}>
                    {[
                      { label: 'Sleep & Sound', val: drawerStay.sensoryScores.acousticCalm, color: '#059669' },
                      { label: 'Local Character', val: drawerStay.sensoryScores.localCharacter, color: '#4F46E5' },
                      { label: 'Design Edge', val: drawerStay.sensoryScores.designEdge, color: '#D97706' }
                    ].map((bar) => (
                      <div key={bar.label}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10.5px', marginBottom: '4px' }}>
                          <span style={{ color: '#4B5563', fontWeight: 600 }}>{bar.label}</span>
                          <span style={{ color: bar.color, fontWeight: 800 }}>{bar.val}</span>
                        </div>
                        <div style={{ height: '6px', borderRadius: '999px', background: 'rgba(17,19,24,0.08)', overflow: 'hidden' }}>
                          <div style={{ width: `${Math.min(100, bar.val)}%`, height: '100%', background: bar.color, borderRadius: '999px' }} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {drawerStay.sleepAndSound && (
                  <div style={{ fontSize: '12.5px', color: '#374151', lineHeight: 1.5, marginBottom: '8px' }}>
                    <strong style={{ color: '#059669' }}>Sleep &amp; Sound:</strong> {drawerStay.sleepAndSound.headline} — {drawerStay.sleepAndSound.bedroomQuiet}
                  </div>
                )}
                {drawerStay.designAndLight && (
                  <div style={{ fontSize: '12.5px', color: '#374151', lineHeight: 1.5, marginBottom: '8px' }}>
                    <strong style={{ color: '#D97706' }}>Design &amp; Light:</strong> {drawerStay.designAndLight.headline} ({drawerStay.designAndLight.materials})
                  </div>
                )}
                {drawerStay.hostVibe && (
                  <div style={{ fontSize: '12.5px', color: '#374151', lineHeight: 1.5, marginBottom: '8px' }}>
                    <strong style={{ color: '#4F46E5' }}>Host Vibe:</strong> {drawerStay.hostVibe.warmthVerdict} — {drawerStay.hostVibe.archetype}
                  </div>
                )}
                {drawerStay.bestWindow && (
                  <div style={{ fontSize: '12.5px', color: '#374151', lineHeight: 1.5, marginBottom: '8px' }}>
                    <strong style={{ color: '#111318' }}>Best Time of Day:</strong> {drawerStay.bestWindow}
                  </div>
                )}
                {drawerStay.timeOfDayShift && (
                  <div style={{ fontSize: '12px', color: '#4B5563', lineHeight: 1.5, marginBottom: '8px', padding: '8px 10px', borderRadius: '10px', background: '#FFFFFF', border: '1px solid rgba(17,19,24,0.06)' }}>
                    <strong style={{ color: '#111318', display: 'block', marginBottom: '3px' }}>Time-of-Day Shift:</strong>
                    <div>• Morning: {drawerStay.timeOfDayShift.morning}</div>
                    <div>• Golden Hour: {drawerStay.timeOfDayShift.goldenHour}</div>
                    <div>• After Dark: {drawerStay.timeOfDayShift.afterDark}</div>
                  </div>
                )}
                {drawerStay.whoYoullMeet && (
                  <div style={{ fontSize: '12.5px', color: '#374151', lineHeight: 1.5, marginBottom: '8px' }}>
                    <strong style={{ color: '#111318' }}>Who you’ll meet:</strong> {drawerStay.whoYoullMeet}
                  </div>
                )}
                {drawerStay.avoidThisIf && (
                  <div style={{ fontSize: '12.5px', color: '#4B5563', lineHeight: 1.5, marginBottom: '8px' }}>
                    <strong style={{ color: '#B45309' }}>Honest trade-off (skip if):</strong> {drawerStay.avoidThisIf}
                  </div>
                )}
                {drawerStay.sixtyMetrePairing && (
                  <div style={{ fontSize: '12.5px', color: '#059669', fontWeight: 600, lineHeight: 1.5 }}>
                    <strong>60-Metre Local Pairing:</strong> {drawerStay.sixtyMetrePairing}
                  </div>
                )}
              </div>
            )}

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                type="button"
                onClick={() => {
                  setHotelDrawer(null);
                  setShowDatesSheet(true);
                }}
                style={{
                  flex: 1,
                  minHeight: '44px',
                  borderRadius: '999px',
                  background: '#FFFFFF',
                  border: '1px solid #D1D5DB',
                  color: '#111318',
                  fontSize: '13px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Change Dates
              </button>
              <a
                href={buildNuiteeStorefrontUrl({
                  nuiteeHotelId: drawerStay.nuiteeHotelId,
                  checkin: tripContext.checkin,
                  nights: tripContext.nights || 2,
                  adults: tripContext.guests || 2
                })}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackCoreFunnelEvent('hotel_booking_clicked', {
                    hotelId: drawerStay.id || drawerStay.name,
                    hotelName: drawerStay.name,
                    city: slug
                  });
                  try {
                    writeAtmosvibeIntent({
                      eventType: 'booking_click',
                      moodEventType: activeMoodObj ? MOOD_INTENT_EVENTS.bookingIntent : null,
                      cityKey,
                      neighbourhoodSlug: slug,
                      activeTrendTag: effectiveActiveTag,
                      activeMood: normMoodId || null,
                      moodSource: moodSource || null,
                      scenePreference: effectiveScene || 'balanced',
                      stayAesthetic: effectiveAesthetic || null,
                      slot: 'stay',
                      entityId: drawerStay.id || drawerStay.name,
                      entityName: drawerStay.name,
                      tripIntent: {
                        checkin: tripContext.checkin || null,
                        nights: tripContext.nights || 2,
                        guests: tripContext.guests || 2
                      }
                    });
                  } catch {
      /* ignore telemetry storage errors */
    }
                }}
                style={{
                  flex: 1.3,
                  minHeight: '44px',
                  borderRadius: '999px',
                  background: activeAccent.gradient,
                  color: '#FFFFFF',
                  fontSize: '13px',
                  fontWeight: 800,
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                Continue to Book →
              </a>
            </div>
          </div>
        </div>
      )}

      {/* LOCAL GEM VIBE SIGNATURE & INSIDER SHEET */}
      {gemDrawer && (
        <div
          className="vcb-overlay vcb-overlay-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={`${gemDrawer.name} Local Guide`}
          onClick={() => setGemDrawer(null)}
        >
          <div className="vcb-sheet" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
              <div>
                <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#059669' }}>
                  On-Foot Local Guide · {gemDrawer.badge || cityName}
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '23px', fontWeight: 600, margin: '2px 0 0 0', color: '#111318' }}>
                  {gemDrawer.name}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close local gem sheet"
                onClick={() => setGemDrawer(null)}
                style={{
                  width: '36px',
                  height: '36px',
                  minWidth: '36px',
                  minHeight: '36px',
                  padding: 0,
                  borderRadius: '50%',
                  background: '#F3F4F6',
                  border: '1px solid #E5E7EB',
                  color: '#111318',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ borderRadius: '14px', overflow: 'hidden', height: '210px', marginBottom: '16px' }}>
              <img
                src={gemDrawer.photo || gemDrawer.image || heroPhoto}
                alt={gemDrawer.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>

            <p style={{ fontSize: '13.5px', color: '#374151', lineHeight: 1.6, margin: '0 0 16px 0' }}>
              {gemDrawer.desc || gemDrawer.why}
            </p>

            {gemDrawer.sensoryScores && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '16px', padding: '14px', borderRadius: '12px', background: '#FAF9F6', border: '1px solid rgba(17,19,24,0.08)' }}>
                {[
                  { label: 'Acoustic Calm', val: gemDrawer.sensoryScores.acousticCalm, color: '#059669' },
                  { label: 'Local Character', val: gemDrawer.sensoryScores.localCharacter, color: '#4F46E5' },
                  { label: 'Design Edge', val: gemDrawer.sensoryScores.designEdge, color: '#D97706' }
                ].map((bar) => (
                  <div key={bar.label}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '5px' }}>
                      <span style={{ color: '#4B5563', fontWeight: 600 }}>{bar.label}</span>
                      <span style={{ color: bar.color, fontWeight: 800 }}>{bar.val}</span>
                    </div>
                    <div style={{ height: '6px', borderRadius: '999px', background: 'rgba(17,19,24,0.08)', overflow: 'hidden' }}>
                      <div style={{ width: `${Math.min(100, bar.val)}%`, height: '100%', background: bar.color, borderRadius: '999px' }} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '18px' }}>
              {gemDrawer.bestWindow && (
                <div style={{ padding: '11px 13px', borderRadius: '10px', background: '#ECFDF5', border: '1px solid #6EE7B7', fontSize: '13px', color: '#065F46' }}>
                  <strong>Best Window:</strong> {gemDrawer.bestWindow}
                </div>
              )}
              {gemDrawer.soundAndAtmosphere && (
                <div style={{ padding: '11px 13px', borderRadius: '10px', background: '#FAF9F6', border: '1px solid rgba(17,19,24,0.08)', fontSize: '12.5px', color: '#374151', lineHeight: 1.5 }}>
                  <strong style={{ color: '#111318' }}>Sound &amp; Atmosphere:</strong> {gemDrawer.soundAndAtmosphere.headline} — {gemDrawer.soundAndAtmosphere.conversationEase}
                </div>
              )}
              {gemDrawer.designAndSetting && (
                <div style={{ padding: '11px 13px', borderRadius: '10px', background: '#FAF9F6', border: '1px solid rgba(17,19,24,0.08)', fontSize: '12.5px', color: '#374151', lineHeight: 1.5 }}>
                  <strong style={{ color: '#111318' }}>Design &amp; Setting:</strong> {gemDrawer.designAndSetting.headline} — {gemDrawer.designAndSetting.lightingMood}
                </div>
              )}
              {gemDrawer.hostVibe && (
                <div style={{ padding: '11px 13px', borderRadius: '10px', background: '#FAF9F6', border: '1px solid rgba(17,19,24,0.08)', fontSize: '12.5px', color: '#374151', lineHeight: 1.5 }}>
                  <strong style={{ color: '#111318' }}>Host / Welcome Vibe:</strong> {gemDrawer.hostVibe.warmthVerdict} ({gemDrawer.hostVibe.welcomeStyle})
                </div>
              )}
              {gemDrawer.timeOfDayShift && (
                <div style={{ padding: '11px 13px', borderRadius: '10px', background: '#F8FAFC', border: '1px solid rgba(17,19,24,0.08)', fontSize: '12px', color: '#374151', lineHeight: 1.5 }}>
                  <strong style={{ display: 'block', marginBottom: '3px', color: '#111318' }}>Time-of-Day Shift:</strong>
                  <div>• Morning: {gemDrawer.timeOfDayShift.morning}</div>
                  <div>• Midday: {gemDrawer.timeOfDayShift.midday}</div>
                  <div>• Evening: {gemDrawer.timeOfDayShift.evening}</div>
                </div>
              )}
              {gemDrawer.whoYoullMeet && (
                <div style={{ padding: '11px 13px', borderRadius: '10px', background: '#FAF9F6', border: '1px solid rgba(17,19,24,0.08)', fontSize: '13px', color: '#374151', lineHeight: 1.5 }}>
                  <strong style={{ color: '#111318' }}>Who You’ll Meet:</strong> {gemDrawer.whoYoullMeet}
                </div>
              )}
              {gemDrawer.insiderTip && (
                <div style={{ padding: '11px 13px', borderRadius: '10px', background: '#FFFBEB', border: '1px solid #FCD34D', fontSize: '13px', color: '#92400E', lineHeight: 1.5 }}>
                  <strong>Local Insider Tip:</strong> {gemDrawer.insiderTip}
                </div>
              )}
              {gemDrawer.skipThisIf && (
                <div style={{ padding: '11px 13px', borderRadius: '10px', background: '#FFF1F2', border: '1px solid #FDA4AF', fontSize: '12.5px', color: '#9F1239', lineHeight: 1.5 }}>
                  <strong>Honest Trade-Off (Skip If):</strong> {gemDrawer.skipThisIf}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                type="button"
                onClick={() => setGemDrawer(null)}
                style={{
                  flex: 1,
                  minHeight: '44px',
                  borderRadius: '999px',
                  background: '#FFFFFF',
                  border: '1px solid #D1D5DB',
                  color: '#111318',
                  fontSize: '13px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Back to Deck
              </button>
              <Link
                to={`/destinations/london/${slug}/places/${gemDrawer.id}`}
                style={{
                  flex: 1.3,
                  minHeight: '44px',
                  borderRadius: '999px',
                  background: '#111318',
                  color: '#FFFFFF',
                  fontSize: '13px',
                  fontWeight: 700,
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                Full Local Guide →
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* TOUR VIBE SIGNATURE & INSIDER SHEET */}
      {tourDrawer && (
        <div
          className="vcb-overlay vcb-overlay-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={`${tourDrawer.name} Tour Guide`}
          onClick={() => setTourDrawer(null)}
        >
          <div className="vcb-sheet" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
              <div>
                <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#4F46E5' }}>
                  Curated Tour Breakdown · {tourDrawer.category}
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '22px', fontWeight: 600, margin: '2px 0 0 0', color: '#111318' }}>
                  {tourDrawer.name}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close tour sheet"
                onClick={() => setTourDrawer(null)}
                style={{
                  width: '36px',
                  height: '36px',
                  minWidth: '36px',
                  minHeight: '36px',
                  padding: 0,
                  borderRadius: '50%',
                  background: '#F3F4F6',
                  border: '1px solid #E5E7EB',
                  color: '#111318',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ borderRadius: '14px', overflow: 'hidden', height: '200px', marginBottom: '16px' }}>
              <img
                src={tourDrawer.photo || tourDrawer.image || heroPhoto}
                alt={tourDrawer.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>

            <p style={{ fontSize: '13.5px', color: '#374151', lineHeight: 1.6, margin: '0 0 14px 0' }}>
              {tourDrawer.whyShort || tourDrawer.summary}
            </p>

            {tourDrawer.sensoryScores && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '16px', padding: '14px', borderRadius: '12px', background: '#FAF9F6', border: '1px solid rgba(17,19,24,0.08)' }}>
                {[
                  { label: 'Acoustic Calm', val: tourDrawer.sensoryScores.acousticCalm, color: '#059669' },
                  { label: 'Local Character', val: tourDrawer.sensoryScores.localCharacter, color: '#4F46E5' },
                  { label: 'Design Edge', val: tourDrawer.sensoryScores.designEdge, color: '#D97706' }
                ].map((bar) => (
                  <div key={bar.label}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '5px' }}>
                      <span style={{ color: '#4B5563', fontWeight: 600 }}>{bar.label}</span>
                      <span style={{ color: bar.color, fontWeight: 800 }}>{bar.val}</span>
                    </div>
                    <div style={{ height: '6px', borderRadius: '999px', background: 'rgba(17,19,24,0.08)', overflow: 'hidden' }}>
                      <div style={{ width: `${Math.min(100, bar.val)}%`, height: '100%', background: bar.color, borderRadius: '999px' }} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '18px' }}>
              {tourDrawer.bestWindow && (
                <div style={{ padding: '11px 13px', borderRadius: '10px', background: '#EEF2FF', border: '1px solid #C7D2FE', fontSize: '13px', color: '#3730A3' }}>
                  <strong>Best Window:</strong> {tourDrawer.bestWindow}
                </div>
              )}
              {tourDrawer.hostVibe && (
                <div style={{ padding: '11px 13px', borderRadius: '10px', background: '#FAF9F6', border: '1px solid rgba(17,19,24,0.08)', fontSize: '12.5px', color: '#374151', lineHeight: 1.5 }}>
                  <strong style={{ color: '#111318' }}>Storyteller / Guide Tone:</strong> {tourDrawer.hostVibe.archetype} ({tourDrawer.hostVibe.warmthVerdict})
                </div>
              )}
              {tourDrawer.whoYoullMeet && (
                <div style={{ padding: '11px 13px', borderRadius: '10px', background: '#FAF9F6', border: '1px solid rgba(17,19,24,0.08)', fontSize: '12.5px', color: '#374151', lineHeight: 1.5 }}>
                  <strong style={{ color: '#111318' }}>Who Joins:</strong> {tourDrawer.whoYoullMeet}
                </div>
              )}
              {tourDrawer.insiderTip && (
                <div style={{ padding: '11px 13px', borderRadius: '10px', background: '#FFFBEB', border: '1px solid #FCD34D', fontSize: '12.5px', color: '#92400E', lineHeight: 1.5 }}>
                  <strong>Insider Tip:</strong> {tourDrawer.insiderTip}
                </div>
              )}
              {tourDrawer.skipThisIf && (
                <div style={{ padding: '11px 13px', borderRadius: '10px', background: '#FFF1F2', border: '1px solid #FDA4AF', fontSize: '12.5px', color: '#9F1239', lineHeight: 1.5 }}>
                  <strong>Skip If:</strong> {tourDrawer.skipThisIf}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {(() => {
                const enrichedDrawerTour = enrichToursWithBookingAndTrends([tourDrawer])[0];
                const drawerBookUrl = buildTourBookingUrl(enrichedDrawerTour, { hoodSlug: slug });
                if (!drawerBookUrl) return null;
                return (
                  <a
                    href={drawerBookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackTourBookingClick(enrichedDrawerTour, {
                        hoodSlug: slug,
                        activeMood: activeMoodObj?.id || null,
                        activeTrendTag: activeTrendTagIds[0] || null
                      })
                    }
                    style={{
                      width: '100%',
                      minHeight: '44px',
                      borderRadius: '999px',
                      background: '#FF385C',
                      color: '#FFFFFF',
                      fontSize: '13.5px',
                      fontWeight: 700,
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '7px'
                    }}
                  >
                    <span>{enrichedDrawerTour?.booking?.ctaLabel || 'Check Availability & Book'}</span>
                    <ExternalLink size={14} />
                  </a>
                );
              })()}
              <button
                type="button"
                onClick={() => setTourDrawer(null)}
                style={{
                  width: '100%',
                  minHeight: '44px',
                  borderRadius: '999px',
                  background: '#111318',
                  border: 'none',
                  color: '#FFFFFF',
                  fontSize: '13.5px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Back to {cityName} Deck
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SYNCED ADD DATES / GUESTS SHEET (UPDATES BOTH UPGRADED & NORMAL STAYS) */}
      {showDatesSheet && (
        <div
          className="vcb-overlay vcb-overlay-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Select trip dates and guests"
          onClick={() => setShowDatesSheet(false)}
        >
          <div className="vcb-sheet" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <div>
                <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: activeAccent.hex }}>
                  Synced Across Stays
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '22px', fontWeight: 600, margin: '2px 0 0 0', color: '#111318' }}>
                  Add your {cityName} dates
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close dates picker"
                onClick={() => setShowDatesSheet(false)}
                style={{
                  width: '36px',
                  height: '36px',
                  minWidth: '36px',
                  minHeight: '36px',
                  padding: 0,
                  borderRadius: '50%',
                  background: '#F3F4F6',
                  border: '1px solid #E5E7EB',
                  color: '#111318',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', gap: '10px', marginBottom: '18px' }}>
              <input
                type="date"
                value={tripContext.checkin || ''}
                onChange={(e) => onUpdateTrip?.({ checkin: e.target.value })}
                style={{ background: '#F9FAFB', border: '1px solid #D1D5DB', borderRadius: '10px', color: '#111318', padding: '11px', fontSize: '13.5px', fontWeight: 600 }}
              />
              <select
                value={tripContext.nights || 2}
                onChange={(e) => onUpdateTrip?.({ nights: Number(e.target.value) })}
                style={{ background: '#F9FAFB', border: '1px solid #D1D5DB', borderRadius: '10px', color: '#111318', padding: '11px', fontSize: '13.5px', fontWeight: 600 }}
              >
                {[1, 2, 3, 4, 5, 7].map((n) => <option key={n} value={n}>{n} nt{n > 1 ? 's' : ''}</option>)}
              </select>
              <select
                value={tripContext.guests || 2}
                onChange={(e) => onUpdateTrip?.({ guests: Number(e.target.value) })}
                style={{ background: '#F9FAFB', border: '1px solid #D1D5DB', borderRadius: '10px', color: '#111318', padding: '11px', fontSize: '13.5px', fontWeight: 600 }}
              >
                {[1, 2, 3, 4].map((g) => <option key={g} value={g}>{g}p</option>)}
              </select>
            </div>

            <button
              type="button"
              onClick={() => setShowDatesSheet(false)}
              style={{
                width: '100%',
                minHeight: '44px',
                borderRadius: '999px',
                background: activeAccent.gradient,
                border: 'none',
                color: '#FFFFFF',
                fontSize: '13.5px',
                fontWeight: 800,
                cursor: 'pointer'
              }}
            >
              Update Live Rates
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
