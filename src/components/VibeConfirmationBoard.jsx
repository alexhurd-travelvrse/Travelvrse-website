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
  MapPin,
  Music,
  RefreshCw,
  SlidersHorizontal
} from 'lucide-react';
import { useSpotifyPlayer } from '../context/SpotifyPlayerContext';
import { resolveVibeSoundtrack, triggerVibeHaptic } from '../services/vibeSoundtrackService';
import { rankPhotosByVibe } from '../services/nuiteeLiveFeedService';
import { trackCoreFunnelEvent } from '../services/vibeIntentTelemetry';
import { writeAtmosvibeIntent } from '../services/atmosvibeIntentService';
import QuickAnswerFitStrip from './QuickAnswerFitStrip';
import {
  ACOUSTIC_PREFERENCES,
  CANONICAL_MOODS,
  DISCOVERY_INTERESTS,
  INTENT_EVENTS,
  MOOD_INTENT_EVENTS,
  SCENE_PREFERENCES,
  STAY_AESTHETICS,
  STAY_EXCLUSION_TRAITS,
  getAvailableStayExclusions,
  normaliseMoodId,
  rankItemsForLens
} from '../data/atmosvibeMoodTaxonomy';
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
      photo: '/media/southbank/pull-rooftop-buzz.jpg',
      vibeWalkUrl: '/play/sea-containers'
    },
    {
      id: 'agua-spa-se1',
      name: 'Agua Spa Sanctuary',
      hotel: 'Sea Containers London',
      tag: 'Wellness & Calm',
      note: 'Quiet subterranean Tom Dixon sanctuary with steam rooms, botanical treatments and serene relaxation pods.',
      photo: '/media/southbank/teleport/sea-containers_experience_4_preview.jpg',
      vibeWalkUrl: '/play/sea-containers'
    },
    {
      id: 'sea-containers-lobby-bar',
      name: 'Nautical Lobby & Lyaness Bar',
      hotel: 'Sea Containers London',
      tag: 'Design & Cocktails',
      note: 'Copper-hull lobby leading into Ryan Chetiyawardana\'s world-renowned riverfront cocktail bar.',
      photo: '/media/southbank/teleport/sea-containers_experience_2_preview.jpg',
      vibeWalkUrl: '/play/sea-containers'
    }
  ],
  richmond: [
    {
      id: 'petersham-river-terrace',
      name: 'The Petersham River Terrace',
      hotel: 'The Petersham Hotel',
      tag: 'Thames Panorama',
      note: 'Iconic dining room and sweeping balcony overlooking the exact bend of the Thames painted by Turner.',
      photo: '/media/london/richmond.jpg'
    },
    {
      id: 'richmond-hill-conservatory',
      name: '144 On The Hill & Snug Bar',
      hotel: 'Richmond Hill Hotel',
      tag: 'Georgian Lounge',
      note: 'Warm fireside lounge, afternoon tea conservatory and craft cocktails steps from Richmond Park gates.',
      photo: '/media/london/richmond/b1-right.jpg'
    }
  ],
  'fulham-putney': [
    {
      id: 'fulham-pier-terrace',
      name: 'Riverside Pier & Sunset Deck',
      hotel: 'Fulham Pier & SW6 Stays',
      tag: 'Waterfront Dining',
      note: 'Open-air Thameside dining terrace catching golden hour reflections across Putney Bridge.',
      photo: '/media/london/fulham-putney.jpg'
    },
    {
      id: 'putney-boathouse-bar',
      name: 'Embankment Boathouse Bar',
      hotel: 'Putney Riverside Stays',
      tag: 'Morning Espresso & Evening Wine',
      note: 'Early-morning rowers\' coffee window that shifts into a relaxed riverside wine bar at dusk.',
      photo: '/media/london/fulham-putney/b1-left.jpg'
    }
  ],
  'borough-bermondsey': [
    {
      id: 'bermondsey-roastery-lounge',
      name: 'The Roastery & Arch Lounge',
      hotel: 'Bermondsey Boutique Stays',
      tag: 'Craft Coffee & Natural Wine',
      note: 'Small-batch coffee counter by morning and low-lit natural wine lounge once the market shutters drop.',
      photo: '/media/london/borough-bermondsey/b2-left.jpg'
    },
    {
      id: 'shard-skyline-terrace',
      name: 'Skyline Dusk Cocktail Lounge',
      hotel: 'London Bridge Stays',
      tag: 'Twilight Views',
      note: 'Intimate evening terrace framing The Shard and illuminated railway arches.',
      photo: '/media/london/borough-bermondsey/b2-right.jpg'
    }
  ],
  soho: [
    {
      id: 'soho-vinyl-listening-bar',
      name: 'Subterranean Listening Lounge',
      hotel: 'Soho Boutique Stays',
      tag: 'Vinyl & Cocktails',
      note: 'Warm wood acoustics, curated Berwick Street vinyl shelves and late-night aperitifs.',
      photo: '/media/london/soho/b1-left.jpg'
    },
    {
      id: 'soho-courtyard-terrace',
      name: 'Tucked-Away Courtyard Bar',
      hotel: 'Soho W1 Stays',
      tag: 'Hidden Oasis',
      note: 'Quiet lantern-lit courtyard sanctuary just off Old Compton Street.',
      photo: '/media/london/soho.jpg'
    }
  ],
  shoreditch: [
    {
      id: 'shoreditch-rooftop-deck',
      name: 'East End Rooftop Deck',
      hotel: 'Shoreditch Boutique Stays',
      tag: 'Skyline & Sundowners',
      note: 'Heated rooftop terrace with City skyline views, indie DJs and craft spritzes.',
      photo: '/media/london/shoreditch/b2-right.jpg'
    },
    {
      id: 'redchurch-design-lobby',
      name: 'Redchurch Living Room & Bar',
      hotel: 'Redchurch Street Stays',
      tag: 'Creative Hangout',
      note: 'Design-led lobby bar filled with local studio creatives, espresso by day and negronis by night.',
      photo: '/media/london/shoreditch/b1-right.jpg'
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
  picks = [],
  gems = [],
  stays = [],
  tours = [],
  heroPhoto = '/media/southbank/southbank-hero-sunlit.jpg',
  liveHotelsById = {},
  tripContext = { checkin: '', checkout: '', nights: 2, guests: 2 },
  loadingRates = false,
  onUpdateTrip,
  trendSignal = null,
  activeTrendTag = null,
  onSelectTrendTag = null,
  beforeGridSlot = null,
  layoutMode = 'classic',
  surfacedMoods = [],
  activeMood: controlledMood = null,
  moodSource = null,
  onSelectMood = null,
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
  onConfirmMood = null
}) {
  const isDestinationDeck = layoutMode === 'destination';
  const spotifyPlayer = useSpotifyPlayer();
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

  // Swappable index per slot (a -> f) + swap counters for BI telemetry
  const [slotIdx, setSlotIdx] = useState({
    vibe_gem: 0,
    upgraded_stay: 0,
    normal_stay: stays.length > 1 ? 1 : 0,
    hotel_onsite: 0,
    tour: 0,
    music: 0
  });
  const [swapCounts, setSwapCounts] = useState({
    vibe_gem: 0,
    upgraded_stay: 0,
    normal_stay: 0,
    hotel_onsite: 0,
    tour: 0,
    music: 0
  });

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
  const [internalScene, setInternalScene] = useState('balanced');
  const [internalInterest, setInternalInterest] = useState(null);
  const [internalAesthetic, setInternalAesthetic] = useState(null);
  const [internalAcoustic, setInternalAcoustic] = useState(null);
  const [internalExcluded, setInternalExcluded] = useState([]);
  const [showSceneInterests, setShowSceneInterests] = useState(false);
  const [showStayRefine, setShowStayRefine] = useState(false);

  const activeMood = onSelectMood ? controlledMood : internalMood;
  const normMoodId = normaliseMoodId(activeMood);
  const activeMoodObj = useMemo(() => {
    if (!normMoodId) return null;
    return surfacedMoods.find((m) => m.id === normMoodId) || CANONICAL_MOODS[normMoodId] || null;
  }, [surfacedMoods, normMoodId]);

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
      (stay.onsiteVenues || []).map((v) => ({
        ...v,
        hotel: stay.name,
        vibeWalkUrl: stay.vibeWalk?.enabled ? stay.vibeWalk.url : v.vibeWalkUrl
      }))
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

  // Active trend config (when a Trending Vibe pill is selected)
  const activeTrendObj = useMemo(() => {
    if (!trendSignal?.topTrendingTags || !activeTrendTag) return null;
    return trendSignal.topTrendingTags.find((t) => t.tagId === activeTrendTag) || null;
  }, [trendSignal, activeTrendTag]);

  const effectiveActiveTag = activeTrendTag || trendSignal?.topTrendingTags?.[0]?.tagId || null;

  const availableExclusions = useMemo(
    () => getAvailableStayExclusions(stayItems),
    [stayItems]
  );

  // Deterministic lens-ranked inventory for Destination Deck & Classic Board
  const rankedGems = useMemo(
    () =>
      rankItemsForLens(gemItems, {
        mood: activeMoodObj,
        preferredTrendId: activeTrendObj?.slotPreferences?.vibe_gem || null,
        scenePreference: effectiveScene,
        interestTag: effectiveInterest,
        slotType: 'gem'
      }),
    [gemItems, activeMoodObj, activeTrendObj, effectiveScene, effectiveInterest]
  );

  const rankedStays = useMemo(
    () =>
      rankItemsForLens(stayItems, {
        mood: activeMoodObj,
        preferredTrendId: activeTrendObj?.slotPreferences?.upgraded_stay || null,
        scenePreference: effectiveScene,
        stayAesthetic: effectiveAesthetic,
        acousticPreference: effectiveAcoustic,
        excludedTraits: effectiveExcluded,
        slotType: 'stay'
      }),
    [
      stayItems,
      activeMoodObj,
      activeTrendObj,
      effectiveScene,
      effectiveAesthetic,
      effectiveAcoustic,
      effectiveExcluded
    ]
  );

  const rankedTours = useMemo(
    () =>
      rankItemsForLens(tourItems, {
        mood: activeMoodObj,
        preferredTrendId: activeTrendObj?.slotPreferences?.tour || null,
        scenePreference: effectiveScene,
        interestTag: effectiveInterest,
        slotType: 'tour'
      }),
    [tourItems, activeMoodObj, activeTrendObj, effectiveScene, effectiveInterest]
  );

  const rankedMusicItems = useMemo(() => {
    if (!activeMoodObj?.musicMood) return musicItems;
    const matchIdx = musicItems.findIndex((m) => m.moodKey === activeMoodObj.musicMood);
    if (matchIdx <= 0) return musicItems;
    return [musicItems[matchIdx], ...musicItems.filter((_, idx) => idx !== matchIdx)];
  }, [musicItems, activeMoodObj]);

  const displayGemItems = rankedGems.items;
  const displayStayItems = rankedStays.items;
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
        : [{ url: stay.photo || heroPhoto, caption: stay.name }];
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
      const moodPhoto = !aestheticPhoto && activeMoodObj ? pickPhotoByKeywords(activeMoodObj.photoKeywords) : null;
      const trendPhoto =
        !aestheticPhoto && !moodPhoto && activeTrendObj
          ? pickPhotoByKeywords(activeTrendObj.photoKeywords)
          : null;
      if (aestheticPhoto) {
        selectedPhoto = aestheticPhoto;
        vibePhotoLabel = `Showing for: ${aestheticObj.shortLabel}`;
      } else if (moodPhoto) {
        selectedPhoto = moodPhoto;
        vibePhotoLabel = `Showing for: ${activeMoodObj.label}`;
      } else if (trendPhoto) {
        selectedPhoto = trendPhoto;
        vibePhotoLabel = `Showing for: ${activeTrendObj.tag?.label || activeTrendObj.tagId}`;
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
      setSlotIdx({
        vibe_gem: hasDiscoveryLens ? 0 : findIdx(displayGemItems, prefs.vibe_gem),
        upgraded_stay: hasStayLens ? 0 : findIdx(displayStayItems, prefs.upgraded_stay),
        normal_stay: hasStayLens
          ? (displayStayItems.length > 1 ? 1 : 0)
          : findIdx(displayStayItems, prefs.normal_stay),
        hotel_onsite: findIdx(onsiteItems, prefs.hotel_onsite),
        tour: hasDiscoveryLens ? 0 : findIdx(displayTourItems, prefs.tour),
        music: activeMoodObj ? 0 : findIdx(displayMusicItems, prefs.music, 'moodKey')
      });
      return;
    }

    if (activeTrendObj?.slotPreferences) {
      const prefs = activeTrendObj.slotPreferences;
      setSlotIdx({
        vibe_gem: findIdx(displayGemItems, prefs.vibe_gem),
        upgraded_stay: findIdx(displayStayItems, prefs.upgraded_stay),
        normal_stay: findIdx(displayStayItems, prefs.normal_stay),
        hotel_onsite: findIdx(onsiteItems, prefs.hotel_onsite),
        tour: findIdx(displayTourItems, prefs.tour),
        music: findIdx(displayMusicItems, prefs.music, 'moodKey')
      });
      return;
    }

    setSlotIdx({
      vibe_gem: 0,
      upgraded_stay: 0,
      normal_stay: displayStayItems.length > 1 ? 1 : 0,
      hotel_onsite: 0,
      tour: 0,
      music: 0
    });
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
    const nextMood = !forceConfirm && normMoodId === moodId ? null : moodId;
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
    const nextTag = tagId || null;
    if (onSelectTrendTag) onSelectTrendTag(nextTag);
    trackCoreFunnelEvent('vcb_trend_pill_select', {
      neighbourhood: slug,
      trend_tag: nextTag || 'all',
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
          activeMood: activeMood || null,
          moodSource: moodSource || null,
          slot: 'vibe_selector'
        });
      } catch {
      /* ignore telemetry storage errors */
    }
    }
  };

  // Active item for each of the 6 slots (a -> f)
  const activeGem = displayGemItems[slotIdx.vibe_gem % displayGemItems.length];
  const activeUpgradedStay = resolveStayCard(displayStayItems[slotIdx.upgraded_stay % Math.max(1, displayStayItems.length)], 'upgraded');
  const activeNormalStay = resolveStayCard(displayStayItems[slotIdx.normal_stay % Math.max(1, displayStayItems.length)], 'normal');
  const activeOnsite = onsiteItems[slotIdx.hotel_onsite % onsiteItems.length];
  const activeTour = displayTourItems[slotIdx.tour % displayTourItems.length];
  const activeMusic = displayMusicItems[slotIdx.music % displayMusicItems.length];

  const getCardMatchBadge = (item, slotKey) => {
    if (!item) return null;
    const isMoodMatch = Boolean(
      activeMoodObj &&
      (slotKey === 'music'
        ? item.moodKey === activeMoodObj.musicMood
        : Array.isArray(item.moodTags) && item.moodTags.includes(activeMoodObj.id))
    );
    const isTrendMatch = Boolean(
      activeTrendObj &&
      activeTrendObj.slotPreferences?.[slotKey] === (slotKey === 'music' ? item.moodKey : item.id)
    );
    if (isMoodMatch && isTrendMatch) {
      return {
        label: 'Mood + Vibe',
        isMood: true,
        title: `Matched for ${activeMoodObj.label} & ${activeTrendObj.tag?.label || activeTrendObj.tagId}`
      };
    }
    if (isMoodMatch) {
      return {
        label: 'Mood Match',
        isMood: true,
        title: `Matched for ${activeMoodObj.label}`
      };
    }
    if (isTrendMatch) {
      return {
        label: 'Matched',
        isMood: false,
        title: `Matched for ${activeTrendObj.tag?.label || activeTrendObj.tagId}`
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
      music: displayMusicItems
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

  const handleToggleLike = (slot, itemId, itemName) => {
    triggerVibeHaptic('tap');
    const compositeKey = `${slot}:${itemId}`;
    const nextLiked = !likedMap[compositeKey];
    const nextMap = { ...likedMap, [compositeKey]: nextLiked };
    setLikedMap(nextMap);
    try {
      window.localStorage.setItem(getLikesKey(slug), JSON.stringify(nextMap));
    } catch {
      /* ignore telemetry storage errors */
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

  const handlePlayMusic = () => {
    triggerVibeHaptic('tap');
    if (!spotifyPlayer) return;
    if (spotifyPlayer.activeCityKey === cityKey && spotifyPlayer.hasStartedPlayback) {
      spotifyPlayer.togglePlay();
    } else {
      spotifyPlayer.activateNeighbourhood(cityKey, { mood: activeMusic.moodKey, autoOpenDesktop: true });
      spotifyPlayer.openDock({ manual: true });
    }
  };

  const totalLikedCount = Object.values(likedMap).filter(Boolean).length;
  const stickyStay = selectedTier === 'upgraded' ? activeUpgradedStay : activeNormalStay;
  const drawerStay = hotelDrawer
    ? (hotelDrawer.tier === 'upgraded' ? activeUpgradedStay : activeNormalStay)
    : null;

  const isMusicPlaying = Boolean(spotifyPlayer?.isPlaying && spotifyPlayer?.activeCityKey === cityKey);
  const gemBadge = getCardMatchBadge(activeGem, 'vibe_gem');
  const tourBadge = getCardMatchBadge(activeTour, 'tour');
  const musicBadge = getCardMatchBadge(activeMusic, 'music');

  // Reusable Swap Footer (always visible on Mobile, Tablet & Desktop)
  const renderSwapBar = (slot, idx, total, label, matchedCount = 0) => (
    <div className="vcb-swap-bar">
      <span style={{ fontSize: '11px', fontWeight: 600, color: 'rgba(248, 247, 244, 0.56)', letterSpacing: '0.04em' }}>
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
    const showRefineControls = isUpgraded;
    const activeRefineCount =
      (effectiveAesthetic ? 1 : 0) + (effectiveAcoustic ? 1 : 0) + effectiveExcluded.length;

    return (
      <article
        className={`vcb-card ${isUpgraded ? 'vcb-card-upgraded' : ''}`}
        {...makeSwipeHandlers(slotKey, displayStayItems.length)}
      >
        <div>
          <div className="vcb-photo-stage">
            <img src={stay.heroImg} alt={`${stay.name} — ${stay.roomTitle}`} />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, rgba(11,13,16,0.42) 0%, rgba(11,13,16,0.06) 45%, rgba(17,20,25,0.92) 100%)',
                pointerEvents: 'none'
              }}
            />
            <span
              style={{
                position: 'absolute',
                top: '12px',
                left: '12px',
                fontSize: '10px',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                background: isUpgraded ? '#e6c587' : 'rgba(11, 13, 16, 0.78)',
                color: isUpgraded ? '#0b0d10' : '#f8f7f4',
                border: isUpgraded ? 'none' : '1px solid rgba(255, 255, 255, 0.18)',
                padding: '4px 10px',
                borderRadius: '999px'
              }}
            >
              {isDestinationDeck
                ? '02 · Your Stay'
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
              onClick={() => handleToggleLike(slotKey, stay.id, `${stay.name} (${tier})`)}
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
                <div style={{ fontSize: '11px', fontWeight: 600, color: isUpgraded ? '#e6c587' : 'rgba(248, 247, 244, 0.72)' }}>
                  {stay.roomTitle}
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '21px', fontWeight: 500, color: '#f8f7f4', margin: '2px 0 0 0', lineHeight: 1.15 }}>
                  {stay.name}
                </h3>
              </div>
              <div style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                <div style={{ fontSize: '16px', fontWeight: 700, color: '#f8f7f4' }}>
                  {loadingRates ? '…' : `£${stay.nightlyRate}/nt`}
                </div>
                <div style={{ fontSize: '10px', color: 'rgba(248, 247, 244, 0.56)' }}>
                  {stay.isLiveRate ? 'Live rate' : 'Est. rate'}
                </div>
              </div>
            </div>
          </div>

          <div style={{ padding: '14px 16px 14px 16px' }}>
            {isStayFlagged && matchedExclusionLabels.length > 0 && (
              <div className="vcb-flagged-notice" role="status">
                <span>Not for me match: {matchedExclusionLabels.join(' · ')}</span>
              </div>
            )}
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: 'rgba(248, 247, 244, 0.6)', marginBottom: '8px' }}>
              <MapPin size={12} />
              <span>{stay.walkability || `${cityName} · ${postcode}`}</span>
            </div>
            <p style={{ fontSize: '13px', color: 'rgba(248, 247, 244, 0.78)', lineHeight: 1.5, margin: '0 0 8px 0' }}>
              {stay.loveThisIf || stay.vibeAlignment || `Curated ${cityName} stay matched to your vibe profile.`}
            </p>
            {stay.avoidThisIf && (
              <p style={{ fontSize: '11.5px', color: 'rgba(248, 247, 244, 0.54)', lineHeight: 1.45, margin: '0 0 10px 0' }}>
                <strong style={{ color: 'rgba(251, 191, 36, 0.85)' }}>Skip if:</strong> {stay.avoidThisIf}
              </p>
            )}
            {stay.bestWindow && (
              <div style={{ fontSize: '11px', color: '#e6c587', marginBottom: '12px', fontWeight: 600 }}>
                Best window: {stay.bestWindow}
              </div>
            )}

            {showRefineControls && (
              <div style={{ marginBottom: '12px' }}>
                <button
                  type="button"
                  onClick={() => setShowStayRefine((v) => !v)}
                  aria-expanded={showStayRefine || activeRefineCount > 0}
                  className="vcb-refine-chip"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', marginBottom: (showStayRefine || activeRefineCount > 0) ? '8px' : 0 }}
                >
                  <SlidersHorizontal size={11} />
                  <span>
                    Refine Stay Fit{activeRefineCount > 0 ? ` (${activeRefineCount} active)` : ''} {(showStayRefine || activeRefineCount > 0) ? '▴' : '▾'}
                  </span>
                </button>

                {(showStayRefine || activeRefineCount > 0) && (
                  <div className="vcb-stay-refine-panel">
                    <div className="vcb-stay-refine-row">
                      <span className="vcb-stay-refine-label">Aesthetic</span>
                      <button
                        type="button"
                        className={`vcb-refine-chip ${!effectiveAesthetic ? 'is-active' : ''}`}
                        onClick={() => effectiveAesthetic && handleSelectAesthetic(effectiveAesthetic)}
                      >
                        All
                      </button>
                      {Object.values(STAY_AESTHETICS).map((aes) => (
                        <button
                          key={aes.id}
                          type="button"
                          className={`vcb-refine-chip ${effectiveAesthetic === aes.id ? 'is-active' : ''}`}
                          onClick={() => handleSelectAesthetic(aes.id)}
                        >
                          {aes.shortLabel}
                        </button>
                      ))}
                    </div>

                    <div className="vcb-stay-refine-row">
                      <span className="vcb-stay-refine-label">Sound</span>
                      <button
                        type="button"
                        className={`vcb-refine-chip ${!effectiveAcoustic ? 'is-active' : ''}`}
                        onClick={() => effectiveAcoustic && handleSelectAcoustic(effectiveAcoustic)}
                      >
                        Any
                      </button>
                      {Object.values(ACOUSTIC_PREFERENCES).map((ac) => (
                        <button
                          key={ac.id}
                          type="button"
                          className={`vcb-refine-chip ${effectiveAcoustic === ac.id ? 'is-active' : ''}`}
                          onClick={() => handleSelectAcoustic(ac.id)}
                        >
                          {ac.label}
                        </button>
                      ))}
                    </div>

                    {availableExclusions.length > 0 && (
                      <div className="vcb-stay-refine-row">
                        <span className="vcb-stay-refine-label">Not for me</span>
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
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Hotel Action Row: Photos & Room Details + Add Dates */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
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
                  background: isUpgraded ? '#ffffff' : 'rgba(255, 255, 255, 0.08)',
                  border: isUpgraded ? 'none' : '1px solid rgba(255, 255, 255, 0.18)',
                  color: isUpgraded ? '#0b0d10' : '#f8f7f4',
                  fontSize: '12px',
                  fontWeight: 600,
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

              <button
                type="button"
                onClick={() => {
                  triggerVibeHaptic('tap');
                  setSelectedTier(tier);
                  setShowDatesSheet(true);
                  try {
                    writeAtmosvibeIntent({
                      eventType: 'add_dates',
                      moodEventType: activeMood ? MOOD_INTENT_EVENTS.qualified : null,
                      cityKey,
                      neighbourhoodSlug: slug,
                      activeTrendTag: effectiveActiveTag,
                      activeMood: activeMood || null,
                      moodSource: moodSource || null,
                      slot: 'stay',
                      entityId: stay.id,
                      entityName: stay.name,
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
                  minHeight: '42px',
                  padding: '8px 10px',
                  borderRadius: '999px',
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.18)',
                  color: '#f8f7f4',
                  fontSize: '12px',
                  fontWeight: 600,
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
            </div>

            {isSelected && (
              <div style={{ marginTop: '9px', fontSize: '11px', color: isUpgraded ? '#e6c587' : '#6ee7b7', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <Check size={12} /> Selected in your trip bar
              </div>
            )}
          </div>
        </div>

        {renderSwapBar(
          slotKey,
          slotIdx[slotKey],
          displayStayItems.length,
          isDestinationDeck ? 'Explore another stay' : (isUpgraded ? 'Swap Upgrade' : 'Swap Stay'),
          rankedStays.matchedCount
        )}
      </article>
    );
  };

  return (
    <div className="vcb-shell">
      {/* TOP COMPACT VIBE HEADER + SYNCED DATES PILL */}
      <div className="vcb-header">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
            <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#e6c587' }}>
              {cityName} · {postcode}
            </span>
            <span style={{ color: 'rgba(248, 247, 244, 0.28)' }}>·</span>
            <Link
              to={`/vibe-match/${matchSlug}?autostart=1`}
              style={{ fontSize: '11.5px', fontWeight: 600, color: 'rgba(248, 247, 244, 0.72)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
            >
              <RefreshCw size={11} />
              <span>Retake 30s Match</span>
            </Link>
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(26px, 3.6vw, 38px)', fontWeight: 500, margin: 0, lineHeight: 1.1, letterSpacing: '-0.02em', color: '#f8f7f4' }}>
            {isDestinationDeck ? (
              hubH1 || <>Find your kind of <em style={{ fontStyle: 'italic', color: '#e6c587' }}>{cityName}</em></>
            ) : (
              <>Your curated {cityName} <em style={{ fontStyle: 'italic', color: '#e6c587' }}>trip board</em></>
            )}
          </h1>
          {isDestinationDeck && quickAnswer && (
            <>
              <p style={{ margin: '8px 0 0 0', fontSize: '13.5px', color: 'rgba(248, 247, 244, 0.78)', lineHeight: 1.55, maxWidth: '780px' }}>
                <strong style={{ color: '#e6c587' }}>Quick Answer:</strong> {quickAnswer}
              </p>
              <QuickAnswerFitStrip loveThisIf={loveThisIf} skipThisIf={skipThisIf} compact />
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setShowDatesSheet(true)}
          style={{
            minHeight: '42px',
            padding: '8px 16px',
            borderRadius: '999px',
            background: '#111419',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            color: '#f8f7f4',
            fontSize: '12.5px',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <Calendar size={14} style={{ color: '#e6c587' }} />
          <span>
            {tripContext.checkin ? `${formatShortDate(tripContext.checkin)} · ` : ''}
            {tripContext.nights || 2} nts · {tripContext.guests || 2} guests
          </span>
        </button>
      </div>

      {/* IN DESTINATION DECK MODE: Put Inline Beat 01 Vibe Match cleanly above the Visual Vibe Story Tiles */}
      {isDestinationDeck && beforeGridSlot}

      {/* UNIFIED TOP 5 CAS VIBE SELECTOR (Visual Story Tiles in Destination Deck mode, sleek pills in Classic mode) */}
      {trendSignal?.topTrendingTags?.length > 0 && (
        <div className="vcb-trend-bar" aria-label={`Trending vibes in ${cityName}`}>
          <div className="vcb-trend-bar-head">
            <span className="vcb-trend-eyebrow">
              <Sparkles size={12} />
              <span>{isDestinationDeck ? `Trending in ${cityName} · ${trendSignal.periodLabel}` : `Filter by Vibe · ${cityName} · ${trendSignal.periodLabel}`}</span>
            </span>
            <span className="vcb-trend-attr">
              <span className="vcb-pulse-dot" aria-hidden="true" /> Live Dec Pulse · Powered by Atmosvibe
            </span>
          </div>

          {isDestinationDeck ? (
            <div className="vcb-story-strip" role="tablist" aria-label="Choose a destination vibe">
              <button
                type="button"
                role="tab"
                aria-selected={!activeTrendTag}
                className={`vcb-story-tile ${!activeTrendTag ? 'is-active' : ''}`}
                onClick={() => handleSelectTrendPill(null)}
              >
                <img src={heroPhoto} alt={`All ${cityName} vibes`} />
                <div className="vcb-story-tile-scrim" />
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
                    onClick={() => handleSelectTrendPill(item.tagId)}
                  >
                    <img src={item.tilePhoto || heroPhoto} alt={item.tag?.label || item.tagId} />
                    <div className="vcb-story-tile-scrim" />
                    {item.isPulse && (
                      <span className="vcb-story-tile-pulse">
                        <span className="vcb-pulse-dot" aria-hidden="true" />
                        <span>Pulse</span>
                      </span>
                    )}
                    <span className="vcb-story-tile-label">{item.tag?.label || item.tagId}</span>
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
                All Vibes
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
                    onClick={() => handleSelectTrendPill(item.tagId)}
                  >
                    {item.isPulse && <span className="vcb-pulse-dot" aria-hidden="true" />}
                    <span>{item.tag?.label || item.tagId}</span>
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

      {/* IN CLASSIC MODE: Inline Beat 01 sits right above the 6-card grid */}
      {!isDestinationDeck && beforeGridSlot}

      {/* COMPACT OPTIONAL MOOD LENS IN DESTINATION DECK HEADER (4–5 Dynamic Neighbourhood Moods + Scene Dial & Interests) */}
      {surfacedMoods.length > 0 && (
        <div
          style={{
            marginBottom: '16px',
            padding: '13px 16px',
            borderRadius: '14px',
            background: 'rgba(17, 20, 25, 0.88)',
            border: '1px solid rgba(255, 255, 255, 0.09)',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px'
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
            <div>
              <span style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#e6c587', marginRight: '8px' }}>
                Set Your Mood
              </span>
              <span style={{ fontSize: '13px', fontWeight: 600, color: '#f8f7f4' }}>
                How do you want {cityName} to feel?
              </span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px' }}>
              {activeMoodObj && moodSource === 'vibe_match' && (
                <button
                  type="button"
                  onClick={() =>
                    onConfirmMood
                      ? onConfirmMood(activeMoodObj.id)
                      : handleSelectMood(activeMoodObj.id, { forceConfirm: true })
                  }
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    padding: '4px 10px',
                    borderRadius: '999px',
                    background: 'rgba(230, 197, 135, 0.16)',
                    border: '1px solid rgba(230, 197, 135, 0.45)',
                    color: '#e6c587',
                    fontSize: '11px',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  <span>Suggested · Confirm</span>
                </button>
              )}

              {activeMoodObj && (
                <button
                  type="button"
                  onClick={() => handleSelectMood(activeMoodObj.id)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '4px 10px',
                    borderRadius: '999px',
                    background: 'rgba(110, 231, 183, 0.14)',
                    border: '1px solid rgba(110, 231, 183, 0.45)',
                    color: '#6ee7b7',
                    fontSize: '11px',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  <span>
                    {activeMoodObj.label}
                    {moodSource === 'vibe_match' ? ' · from Vibe Match' : ''}
                  </span>
                  <X size={12} />
                </button>
              )}

              <button
                type="button"
                aria-expanded={showSceneInterests || effectiveScene !== 'balanced' || Boolean(effectiveInterest)}
                onClick={() => setShowSceneInterests((v) => !v)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '4px 10px',
                  borderRadius: '999px',
                  background: (effectiveScene !== 'balanced' || effectiveInterest) ? 'rgba(255, 255, 255, 0.12)' : 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                  color: '#f8f7f4',
                  fontSize: '11px',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                <span>
                  Scene: {SCENE_PREFERENCES[effectiveScene]?.label || 'Balanced'}
                  {effectiveInterest ? ` · ${DISCOVERY_INTERESTS[effectiveInterest]?.label || effectiveInterest}` : ''} ▾
                </span>
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
            {surfacedMoods.map((mood) => {
              const selected = normMoodId === mood.id;
              return (
                <button
                  key={mood.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => handleSelectMood(mood.id)}
                  style={{
                    padding: '6px 13px',
                    borderRadius: '999px',
                    fontSize: '12px',
                    fontWeight: selected ? 700 : 500,
                    background: selected ? '#f8f7f4' : 'rgba(255, 255, 255, 0.05)',
                    border: selected ? '1px solid #f8f7f4' : '1px solid rgba(255, 255, 255, 0.14)',
                    color: selected ? '#0b0d10' : 'rgba(248, 247, 244, 0.84)',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                >
                  {mood.label}
                </button>
              );
            })}
          </div>

          {(showSceneInterests || effectiveScene !== 'balanced' || effectiveInterest) && (
            <div className="vcb-stay-refine-panel" style={{ marginBottom: 0 }}>
              <div className="vcb-stay-refine-row">
                <span className="vcb-stay-refine-label">Scene</span>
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
              <div className="vcb-stay-refine-row">
                <span className="vcb-stay-refine-label">Interests</span>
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
          )}

          {activeMoodObj && (
            <div style={{ fontSize: '12px', color: 'rgba(248, 247, 244, 0.68)' }}>
              {activeMoodObj.description} — ranked{' '}
              {activeTrendObj ? (
                <>
                  for <strong style={{ color: '#f8f7f4' }}>{activeMoodObj.label} × {activeTrendObj.tag?.label || activeTrendObj.tagId}</strong>
                </>
              ) : (
                <>
                  around <strong style={{ color: '#f8f7f4' }}>{activeMoodObj.label}</strong>
                </>
              )}
              {effectiveScene !== 'balanced' ? ` · ${SCENE_PREFERENCES[effectiveScene]?.label} lean` : ''}
              {effectiveInterest ? ` · ${DISCOVERY_INTERESTS[effectiveInterest]?.label}` : ''}.
            </div>
          )}
        </div>
      )}

      {/* RESPONSIVE DECK GRID (4 Primary Containers 2x2 in Destination Deck mode | 6 Cards 3x2 in Classic mode) */}
      <div id="vcb-board-grid" className={`vcb-grid ${isDestinationDeck ? 'vcb-grid-destination' : ''}`}>
        {/* 01 / a) SELECTED VIBE DISCOVERY (LOCAL GEM) */}
        <article className="vcb-card" {...makeSwipeHandlers('vibe_gem', displayGemItems.length)}>
          <div>
            <div className="vcb-photo-stage">
              <img src={activeGem.photo || activeGem.image || heroPhoto} alt={activeGem.name} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(11,13,16,0.4) 0%, rgba(11,13,16,0.06) 45%, rgba(17,20,25,0.92) 100%)', pointerEvents: 'none' }} />
              <span style={{ position: 'absolute', top: '12px', left: '12px', maxWidth: 'calc(100% - 165px)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', background: 'rgba(11, 13, 16, 0.78)', border: '1px solid rgba(110, 231, 183, 0.45)', color: '#6ee7b7', padding: '4px 10px', borderRadius: '999px' }}>
                {isDestinationDeck
                  ? `01 · ${activeTrendObj?.tag?.label || 'Local Discovery'}`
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
                onClick={() => handleToggleLike('vibe_gem', activeGem.id || activeGem.name, activeGem.name)}
              >
                <Heart size={16} fill={likedMap[`vibe_gem:${activeGem.id || activeGem.name}`] ? '#ffffff' : 'none'} />
              </button>
              <div style={{ position: 'absolute', bottom: '12px', left: '14px', right: '14px' }}>
                <div style={{ fontSize: '11px', fontWeight: 600, color: '#6ee7b7' }}>
                  {activeGem.badge || activeGem.category || activeGem.walkTime || 'Local Neighbourhood Pick'}
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '21px', fontWeight: 500, color: '#f8f7f4', margin: '2px 0 0 0', lineHeight: 1.15 }}>
                  {activeGem.name}
                </h3>
              </div>
            </div>
            <div style={{ padding: '14px 16px' }}>
              <p style={{ fontSize: '13px', color: 'rgba(248, 247, 244, 0.78)', lineHeight: 1.55, margin: '0 0 10px 0' }}>
                {activeGem.why || activeGem.desc || activeGem.tagline || activeGem.description || `Independent local gem in ${cityName}, field-checked by Travelvrse.`}
              </p>
              {activeGem.bestWindow && (
                <div style={{ fontSize: '11px', color: '#6ee7b7', fontWeight: 600, marginBottom: '10px' }}>
                  Best window: {activeGem.bestWindow}
                </div>
              )}
              {(activeGem.whoYoullMeet || activeGem.insiderTip || activeGem.sensoryScores) && (
                <button
                  type="button"
                  onClick={() => {
                    triggerVibeHaptic('tap');
                    setGemDrawer(activeGem);
                  }}
                  style={{
                    width: '100%',
                    minHeight: '38px',
                    padding: '7px 12px',
                    borderRadius: '999px',
                    background: 'rgba(110, 231, 183, 0.12)',
                    border: '1px solid rgba(110, 231, 183, 0.38)',
                    color: '#6ee7b7',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px'
                  }}
                >
                  <Sparkles size={13} />
                  <span>Step Inside · Vibe Signature &amp; Insider Tip →</span>
                </button>
              )}
            </div>
          </div>
          {renderSwapBar('vibe_gem', slotIdx.vibe_gem, displayGemItems.length, isDestinationDeck ? 'Explore another spot' : 'Swap Local Gem', rankedGems.matchedCount)}
        </article>

        {/* 02 / b) STAY (Single swappable Stay container in Destination Deck mode; Upgraded Stay in Classic mode) */}
        {renderStayCard(activeUpgradedStay, 'upgraded', 'upgraded_stay', 'b')}

        {/* c) NORMAL STAY (Classic / White-Label Hotel mode only) */}
        {!isDestinationDeck && renderStayCard(activeNormalStay, 'normal', 'normal_stay', 'c')}

        {/* d) HOTEL ONSITE ATTRACTIONS (Classic / White-Label Hotel mode only) */}
        {!isDestinationDeck && (
        <article className="vcb-card" {...makeSwipeHandlers('hotel_onsite', onsiteItems.length)}>
          <div>
            <div className="vcb-photo-stage">
              <img src={activeOnsite.photo || heroPhoto} alt={activeOnsite.name} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(11,13,16,0.4) 0%, rgba(11,13,16,0.06) 45%, rgba(17,20,25,0.92) 100%)', pointerEvents: 'none' }} />
              <span style={{ position: 'absolute', top: '12px', left: '12px', fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', background: 'rgba(11, 13, 16, 0.78)', border: '1px solid rgba(255, 255, 255, 0.18)', color: '#f8f7f4', padding: '4px 10px', borderRadius: '999px' }}>
                d · Hotel Onsite
              </span>
              {activeTrendObj && activeTrendObj.slotPreferences?.hotel_onsite === activeOnsite.id && (
                <span className="vcb-matched-badge">Matched</span>
              )}
              <button
                type="button"
                className={`vcb-like-btn ${likedMap[`hotel_onsite:${activeOnsite.id}`] ? 'is-liked' : ''}`}
                aria-label={`Like ${activeOnsite.name}`}
                onClick={() => handleToggleLike('hotel_onsite', activeOnsite.id, activeOnsite.name)}
              >
                <Heart size={16} fill={likedMap[`hotel_onsite:${activeOnsite.id}`] ? '#ffffff' : 'none'} />
              </button>
              <div style={{ position: 'absolute', bottom: '12px', left: '14px', right: '14px' }}>
                <div style={{ fontSize: '11px', fontWeight: 600, color: '#e6c587' }}>
                  {activeOnsite.hotel} · {activeOnsite.tag}
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '21px', fontWeight: 500, color: '#f8f7f4', margin: '2px 0 0 0', lineHeight: 1.15 }}>
                  {activeOnsite.name}
                </h3>
              </div>
            </div>
            <div style={{ padding: '14px 16px' }}>
              <p style={{ fontSize: '13px', color: 'rgba(248, 247, 244, 0.78)', lineHeight: 1.55, margin: '0 0 12px 0' }}>
                {activeOnsite.note}
              </p>
              {activeOnsite.vibeWalkUrl && (
                <a
                  href={activeOnsite.vibeWalkUrl}
                  style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    color: '#f8f7f4',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 12px',
                    borderRadius: '999px',
                    background: 'rgba(255, 255, 255, 0.06)',
                    border: '1px solid rgba(255, 255, 255, 0.16)'
                  }}
                >
                  <Box size={13} />
                  <span>Preview in Vibe Walk</span>
                </a>
              )}
            </div>
          </div>
          {renderSwapBar('hotel_onsite', slotIdx.hotel_onsite, onsiteItems.length, 'Swap Onsite Spot')}
        </article>
        )}

        {/* 03 / e) TOUR */}
        <article className="vcb-card" {...makeSwipeHandlers('tour', displayTourItems.length)}>
          <div>
            <div className="vcb-photo-stage">
              <img src={activeTour.photo || activeTour.image || heroPhoto} alt={activeTour.name || activeTour.title} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(11,13,16,0.4) 0%, rgba(11,13,16,0.06) 45%, rgba(17,20,25,0.92) 100%)', pointerEvents: 'none' }} />
              <span style={{ position: 'absolute', top: '12px', left: '12px', fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', background: 'rgba(11, 13, 16, 0.78)', border: '1px solid rgba(125, 211, 252, 0.4)', color: '#7dd3fc', padding: '4px 10px', borderRadius: '999px' }}>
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
                onClick={() => handleToggleLike('tour', activeTour.id || activeTour.name || activeTour.title, activeTour.name || activeTour.title)}
              >
                <Heart size={16} fill={likedMap[`tour:${activeTour.id || activeTour.name || activeTour.title}`] ? '#ffffff' : 'none'} />
              </button>
              <div style={{ position: 'absolute', bottom: '12px', left: '14px', right: '14px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '8px' }}>
                <div>
                  <div style={{ fontSize: '11px', fontWeight: 600, color: '#7dd3fc' }}>
                    {activeTour.duration || 'Guided Experience'}
                  </div>
                  <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '20px', fontWeight: 500, color: '#f8f7f4', margin: '2px 0 0 0', lineHeight: 1.15 }}>
                    {activeTour.name || activeTour.title}
                  </h3>
                </div>
                {activeTour.price && (
                  <span style={{ fontSize: '14px', fontWeight: 700, color: '#f8f7f4', whiteSpace: 'nowrap' }}>
                    £{activeTour.price}
                  </span>
                )}
              </div>
            </div>
            <div style={{ padding: '14px 16px' }}>
              <p style={{ fontSize: '13px', color: 'rgba(248, 247, 244, 0.78)', lineHeight: 1.55, margin: '0 0 10px 0' }}>
                {activeTour.summary || activeTour.whyShort || activeTour.description || activeTour.tagline || `Curated small-group experience exploring ${cityName}.`}
              </p>
              {activeTour.bestWindow && (
                <div style={{ fontSize: '11px', color: '#7dd3fc', fontWeight: 600, marginBottom: '10px' }}>
                  Best window: {activeTour.bestWindow}
                </div>
              )}
              {(activeTour.hostVibe || activeTour.sensoryScores || activeTour.insiderTip) && (
                <button
                  type="button"
                  onClick={() => {
                    triggerVibeHaptic('tap');
                    setTourDrawer(activeTour);
                  }}
                  style={{
                    width: '100%',
                    minHeight: '38px',
                    padding: '7px 12px',
                    borderRadius: '999px',
                    background: 'rgba(125, 211, 252, 0.12)',
                    border: '1px solid rgba(125, 211, 252, 0.36)',
                    color: '#7dd3fc',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px'
                  }}
                >
                  <Sparkles size={13} />
                  <span>Step Inside · Tour Vibe Signature →</span>
                </button>
              )}
            </div>
          </div>
          {renderSwapBar('tour', slotIdx.tour, displayTourItems.length, 'Swap Tour', rankedTours.matchedCount)}
        </article>

        {/* f) MUSIC (SPOTIFY SOUNDTRACK) */}
        <article className="vcb-card" {...makeSwipeHandlers('music', displayMusicItems.length)}>
          <div>
            <div className="vcb-photo-stage">
              <img src={activeMusic.photo || heroPhoto} alt={activeMusic.title} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(11,13,16,0.45) 0%, rgba(11,13,16,0.2) 45%, rgba(17,20,25,0.95) 100%)', pointerEvents: 'none' }} />
              <span style={{ position: 'absolute', top: '12px', left: '12px', fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', background: 'rgba(11, 13, 16, 0.78)', border: '1px solid rgba(30, 215, 96, 0.45)', color: '#1ed760', padding: '4px 10px', borderRadius: '999px', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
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
                onClick={() => handleToggleLike('music', activeMusic.id, activeMusic.title)}
              >
                <Heart size={16} fill={likedMap[`music:${activeMusic.id}`] ? '#ffffff' : 'none'} />
              </button>
              <div style={{ position: 'absolute', bottom: '12px', left: '14px', right: '14px' }}>
                <div style={{ fontSize: '11px', fontWeight: 600, color: '#1ed760' }}>
                  {activeMusic.moodLabel} · Spotify
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '20px', fontWeight: 500, color: '#f8f7f4', margin: '2px 0 0 0', lineHeight: 1.15 }}>
                  {activeMusic.title}
                </h3>
              </div>
            </div>
            <div style={{ padding: '14px 16px' }}>
              <p style={{ fontSize: '13px', color: 'rgba(248, 247, 244, 0.76)', lineHeight: 1.5, margin: '0 0 14px 0' }}>
                {activeMusic.subtitle}
              </p>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <button
                  type="button"
                  onClick={handlePlayMusic}
                  style={{
                    flex: 1,
                    minHeight: '42px',
                    padding: '8px 14px',
                    borderRadius: '999px',
                    background: '#1ed760',
                    border: 'none',
                    color: '#04101d',
                    fontSize: '12.5px',
                    fontWeight: 700,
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
                    border: '1px solid rgba(255, 255, 255, 0.18)',
                    background: 'rgba(255, 255, 255, 0.05)',
                    color: '#f8f7f4',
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
      </div>

      {/* STICKY BOTTOM "YOUR TRIP" BAR (Hero-first: appears after scrolling past hero in Destination Deck mode) */}
      {stickyStay && (!isDestinationDeck || (hasScrolledPastHero && !hotelDrawer && !gemDrawer && !tourDrawer && !showDatesSheet)) && (
        <div className="vcb-sticky-bar">
          <div className="vcb-sticky-inner">
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
              <div>
                <div style={{ fontSize: '10.5px', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: selectedTier === 'upgraded' || isDestinationDeck ? '#e6c587' : 'rgba(248, 247, 244, 0.56)' }}>
                  {isDestinationDeck
                    ? 'Your Matched Stay'
                    : (selectedTier === 'upgraded' ? 'Upgraded Stay Selected' : 'Normal Stay Selected')}
                </div>
                <div style={{ fontSize: '14px', fontWeight: 600, color: '#f8f7f4' }}>
                  {stickyStay.name} · <strong>£{stickyStay.nightlyRate}/nt</strong>
                </div>
              </div>

              {!isDestinationDeck && (
                <div style={{ display: 'inline-flex', gap: '6px', background: 'rgba(255,255,255,0.05)', padding: '3px', borderRadius: '999px', border: '1px solid rgba(255,255,255,0.1)' }}>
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
                        background: selectedTier === t ? '#ffffff' : 'transparent',
                        color: selectedTier === t ? '#0b0d10' : 'rgba(248, 247, 244, 0.72)',
                        fontSize: '11px',
                        fontWeight: 600,
                        cursor: 'pointer'
                      }}
                    >
                      {t === 'upgraded' ? 'Upgraded' : 'Normal'}
                    </button>
                  ))}
                </div>
              )}

              <span style={{ fontSize: '12px', color: 'rgba(248, 247, 244, 0.64)' }}>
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
                  background: 'transparent',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  color: '#f8f7f4',
                  fontSize: '12.5px',
                  fontWeight: 600,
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
                  background: '#ffffff',
                  border: 'none',
                  color: '#0b0d10',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                Check Availability →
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
                <div style={{ fontSize: '10.5px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: hotelDrawer.tier === 'upgraded' ? '#e6c587' : 'rgba(248, 247, 244, 0.56)' }}>
                  {hotelDrawer.tier === 'upgraded' ? 'Upgraded Stay Tier' : 'Normal Stay Tier'}
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '24px', fontWeight: 500, margin: '2px 0 0 0', color: '#f8f7f4' }}>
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
                  background: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                  color: '#f8f7f4',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <X size={17} />
              </button>
            </div>

            {/* 1-Click Toggle: Compare Upgraded vs Normal */}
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
                    borderRadius: '10px',
                    border: hotelDrawer.tier === tierOpt
                      ? (tierOpt === 'upgraded' ? '1px solid #e6c587' : '1px solid #ffffff')
                      : '1px solid rgba(255, 255, 255, 0.14)',
                    background: hotelDrawer.tier === tierOpt ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.03)',
                    color: '#f8f7f4',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  {tierOpt === 'upgraded'
                    ? `Upgraded · £${activeUpgradedStay?.nightlyRate || 0}/nt`
                    : `Normal · £${activeNormalStay?.nightlyRate || 0}/nt`}
                </button>
              ))}
            </div>

            {/* Large Photo Stage */}
            <div style={{ position: 'relative', height: '240px', borderRadius: '16px', overflow: 'hidden', marginBottom: '10px', background: '#0b0d10' }}>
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
                    style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', width: '36px', height: '36px', minHeight: 0, minWidth: 0, padding: 0, borderRadius: '50%', background: 'rgba(11,13,16,0.75)', border: '1px solid rgba(255,255,255,0.22)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => setHotelDrawer((prev) => ({ ...prev, photoIdx: (prev.photoIdx + 1) % drawerStay.photos.length }))}
                    style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', width: '36px', height: '36px', minHeight: 0, minWidth: 0, padding: 0, borderRadius: '50%', background: 'rgba(11,13,16,0.75)', border: '1px solid rgba(255,255,255,0.22)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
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
                      border: idx === (hotelDrawer.photoIdx % drawerStay.photos.length) ? '2px solid #e6c587' : '1px solid rgba(255,255,255,0.16)',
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
            <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.09)', borderRadius: '14px', padding: '16px', marginBottom: '18px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '10px' }}>
                <div style={{ fontSize: '15px', fontWeight: 600, color: '#f8f7f4' }}>{drawerStay.roomTitle}</div>
                <div style={{ fontSize: '16px', fontWeight: 700, color: '#e6c587' }}>
                  £{drawerStay.nightlyRate}/nt
                </div>
              </div>
              <div style={{ fontSize: '12.5px', color: 'rgba(248, 247, 244, 0.62)', marginBottom: '12px' }}>
                Est. £{drawerStay.totalRate} total for {tripContext.nights || 2} nights · {tripContext.guests || 2} guests
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {drawerStay.perks.map((perk) => (
                  <div key={perk} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'rgba(248, 247, 244, 0.84)' }}>
                    <Check size={14} style={{ color: '#6ee7b7', flexShrink: 0 }} />
                    <span>{perk}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Full Atmosvibe Hotel Vibe Signature (All 5 Pillars) */}
            {(drawerStay.whoYoullMeet || drawerStay.sensoryScores || drawerStay.sixtyMetrePairing || drawerStay.sleepAndSound) && (
              <div style={{ background: 'rgba(230, 197, 135, 0.05)', border: '1px solid rgba(230, 197, 135, 0.22)', borderRadius: '14px', padding: '16px', marginBottom: '18px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '10px', flexWrap: 'wrap' }}>
                  <div style={{ fontSize: '10.5px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#e6c587' }}>
                    Atmosvibe Property Signature
                  </div>
                  <Link
                    to={`/destinations/london/${slug}/stays/${drawerStay.id}`}
                    style={{ fontSize: '11.5px', fontWeight: 600, color: '#7dd3fc', textDecoration: 'underline', textUnderlineOffset: '2px' }}
                  >
                    Full Hotel Signature Page →
                  </Link>
                </div>

                {drawerStay.sensoryScores && (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '12px' }}>
                    {[
                      { label: 'Sleep & Sound', val: drawerStay.sensoryScores.acousticCalm, color: '#6ee7b7' },
                      { label: 'Local Character', val: drawerStay.sensoryScores.localCharacter, color: '#38bdf8' },
                      { label: 'Design Edge', val: drawerStay.sensoryScores.designEdge, color: '#e6c587' }
                    ].map((bar) => (
                      <div key={bar.label}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10.5px', marginBottom: '4px' }}>
                          <span style={{ color: 'rgba(248,247,244,0.68)' }}>{bar.label}</span>
                          <span style={{ color: bar.color, fontWeight: 700 }}>{bar.val}</span>
                        </div>
                        <div style={{ height: '5px', borderRadius: '999px', background: 'rgba(255,255,255,0.1)', overflow: 'hidden' }}>
                          <div style={{ width: `${Math.min(100, bar.val)}%`, height: '100%', background: bar.color, borderRadius: '999px' }} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {drawerStay.sleepAndSound && (
                  <div style={{ fontSize: '12.5px', color: 'rgba(248,247,244,0.86)', lineHeight: 1.5, marginBottom: '8px' }}>
                    <strong style={{ color: '#6ee7b7' }}>Sleep &amp; Sound:</strong> {drawerStay.sleepAndSound.headline} — {drawerStay.sleepAndSound.bedroomQuiet}
                  </div>
                )}
                {drawerStay.designAndLight && (
                  <div style={{ fontSize: '12.5px', color: 'rgba(248,247,244,0.86)', lineHeight: 1.5, marginBottom: '8px' }}>
                    <strong style={{ color: '#e6c587' }}>Design &amp; Light:</strong> {drawerStay.designAndLight.headline} ({drawerStay.designAndLight.materials})
                  </div>
                )}
                {drawerStay.hostVibe && (
                  <div style={{ fontSize: '12.5px', color: 'rgba(248,247,244,0.86)', lineHeight: 1.5, marginBottom: '8px' }}>
                    <strong style={{ color: '#7dd3fc' }}>Host Vibe:</strong> {drawerStay.hostVibe.warmthVerdict} — {drawerStay.hostVibe.archetype}
                  </div>
                )}
                {drawerStay.bestWindow && (
                  <div style={{ fontSize: '12.5px', color: 'rgba(248,247,244,0.86)', lineHeight: 1.5, marginBottom: '8px' }}>
                    <strong style={{ color: '#f8f7f4' }}>Best Time of Day:</strong> {drawerStay.bestWindow}
                  </div>
                )}
                {drawerStay.timeOfDayShift && (
                  <div style={{ fontSize: '12px', color: 'rgba(248,247,244,0.74)', lineHeight: 1.5, marginBottom: '8px', padding: '8px 10px', borderRadius: '10px', background: 'rgba(255,255,255,0.03)' }}>
                    <strong style={{ color: '#f8f7f4', display: 'block', marginBottom: '3px' }}>Time-of-Day Shift:</strong>
                    <div>• Morning: {drawerStay.timeOfDayShift.morning}</div>
                    <div>• Golden Hour: {drawerStay.timeOfDayShift.goldenHour}</div>
                    <div>• After Dark: {drawerStay.timeOfDayShift.afterDark}</div>
                  </div>
                )}
                {drawerStay.whoYoullMeet && (
                  <div style={{ fontSize: '12.5px', color: 'rgba(248,247,244,0.84)', lineHeight: 1.5, marginBottom: '8px' }}>
                    <strong style={{ color: '#f8f7f4' }}>Who you’ll meet:</strong> {drawerStay.whoYoullMeet}
                  </div>
                )}
                {drawerStay.avoidThisIf && (
                  <div style={{ fontSize: '12.5px', color: 'rgba(248,247,244,0.72)', lineHeight: 1.5, marginBottom: '8px' }}>
                    <strong style={{ color: '#fbbf24' }}>Honest trade-off (skip if):</strong> {drawerStay.avoidThisIf}
                  </div>
                )}
                {drawerStay.sixtyMetrePairing && (
                  <div style={{ fontSize: '12.5px', color: '#6ee7b7', lineHeight: 1.5 }}>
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
                  background: 'rgba(255, 255, 255, 0.06)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  color: '#f8f7f4',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                Change Dates
              </button>
              <Link
                to={`/booking/confirm?hotel=${encodeURIComponent(drawerStay.id || drawerStay.name)}&tier=${hotelDrawer.tier}&checkin=${encodeURIComponent(tripContext.checkin || '')}&nights=${tripContext.nights || 2}&guests=${tripContext.guests || 2}&vibe=${encodeURIComponent(effectiveActiveTag || '')}&mood=${encodeURIComponent(normMoodId || '')}&scene=${encodeURIComponent(effectiveScene || 'balanced')}&aesthetic=${encodeURIComponent(effectiveAesthetic || '')}&hood=${encodeURIComponent(slug)}`}
                onClick={() => {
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
                  background: '#ffffff',
                  color: '#0b0d10',
                  fontSize: '13px',
                  fontWeight: 600,
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                Continue to Book →
              </Link>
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
          aria-label={`${gemDrawer.name} Vibe Signature`}
          onClick={() => setGemDrawer(null)}
        >
          <div className="vcb-sheet" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
              <div>
                <div style={{ fontSize: '10.5px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#6ee7b7' }}>
                  Atmosvibe Local Gem Signature · {gemDrawer.badge || cityName}
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '23px', fontWeight: 500, margin: '2px 0 0 0', color: '#f8f7f4' }}>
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
                  background: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                  color: '#f8f7f4',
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

            <p style={{ fontSize: '13.5px', color: 'rgba(248, 247, 244, 0.84)', lineHeight: 1.6, margin: '0 0 16px 0' }}>
              {gemDrawer.desc || gemDrawer.why}
            </p>

            {gemDrawer.sensoryScores && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '16px', padding: '14px', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.09)' }}>
                {[
                  { label: 'Acoustic Calm', val: gemDrawer.sensoryScores.acousticCalm, color: '#6ee7b7' },
                  { label: 'Local Character', val: gemDrawer.sensoryScores.localCharacter, color: '#38bdf8' },
                  { label: 'Design Edge', val: gemDrawer.sensoryScores.designEdge, color: '#e6c587' }
                ].map((bar) => (
                  <div key={bar.label}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '5px' }}>
                      <span style={{ color: 'rgba(248,247,244,0.7)' }}>{bar.label}</span>
                      <span style={{ color: bar.color, fontWeight: 700 }}>{bar.val}</span>
                    </div>
                    <div style={{ height: '6px', borderRadius: '999px', background: 'rgba(255,255,255,0.1)', overflow: 'hidden' }}>
                      <div style={{ width: `${Math.min(100, bar.val)}%`, height: '100%', background: bar.color, borderRadius: '999px' }} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '18px' }}>
              {gemDrawer.bestWindow && (
                <div style={{ padding: '11px 13px', borderRadius: '10px', background: 'rgba(110, 231, 183, 0.08)', border: '1px solid rgba(110, 231, 183, 0.22)', fontSize: '13px', color: '#ecfdf5' }}>
                  <strong>Best Window:</strong> {gemDrawer.bestWindow}
                </div>
              )}
              {gemDrawer.soundAndAtmosphere && (
                <div style={{ padding: '11px 13px', borderRadius: '10px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', fontSize: '12.5px', color: 'rgba(248,247,244,0.88)', lineHeight: 1.5 }}>
                  <strong>Sound &amp; Atmosphere:</strong> {gemDrawer.soundAndAtmosphere.headline} — {gemDrawer.soundAndAtmosphere.conversationEase}
                </div>
              )}
              {gemDrawer.designAndSetting && (
                <div style={{ padding: '11px 13px', borderRadius: '10px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', fontSize: '12.5px', color: 'rgba(248,247,244,0.88)', lineHeight: 1.5 }}>
                  <strong>Design &amp; Setting:</strong> {gemDrawer.designAndSetting.headline} — {gemDrawer.designAndSetting.lightingMood}
                </div>
              )}
              {gemDrawer.hostVibe && (
                <div style={{ padding: '11px 13px', borderRadius: '10px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', fontSize: '12.5px', color: 'rgba(248,247,244,0.88)', lineHeight: 1.5 }}>
                  <strong>Host / Welcome Vibe:</strong> {gemDrawer.hostVibe.warmthVerdict} ({gemDrawer.hostVibe.welcomeStyle})
                </div>
              )}
              {gemDrawer.timeOfDayShift && (
                <div style={{ padding: '11px 13px', borderRadius: '10px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', fontSize: '12px', color: 'rgba(248,247,244,0.84)', lineHeight: 1.5 }}>
                  <strong style={{ display: 'block', marginBottom: '3px', color: '#f8f7f4' }}>Time-of-Day Shift:</strong>
                  <div>• Morning: {gemDrawer.timeOfDayShift.morning}</div>
                  <div>• Midday: {gemDrawer.timeOfDayShift.midday}</div>
                  <div>• Evening: {gemDrawer.timeOfDayShift.evening}</div>
                </div>
              )}
              {gemDrawer.whoYoullMeet && (
                <div style={{ padding: '11px 13px', borderRadius: '10px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', fontSize: '13px', color: 'rgba(248,247,244,0.88)', lineHeight: 1.5 }}>
                  <strong>Who You’ll Meet:</strong> {gemDrawer.whoYoullMeet}
                </div>
              )}
              {gemDrawer.insiderTip && (
                <div style={{ padding: '11px 13px', borderRadius: '10px', background: 'rgba(230, 197, 135, 0.08)', border: '1px solid rgba(230, 197, 135, 0.25)', fontSize: '13px', color: '#fef3c7', lineHeight: 1.5 }}>
                  <strong>Local Insider Tip:</strong> {gemDrawer.insiderTip}
                </div>
              )}
              {gemDrawer.skipThisIf && (
                <div style={{ padding: '11px 13px', borderRadius: '10px', background: 'rgba(251, 113, 133, 0.08)', border: '1px solid rgba(251, 113, 133, 0.22)', fontSize: '12.5px', color: '#fecdd3', lineHeight: 1.5 }}>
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
                  background: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.18)',
                  color: '#f8f7f4',
                  fontSize: '13px',
                  fontWeight: 600,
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
                  background: '#ffffff',
                  color: '#0b0d10',
                  fontSize: '13px',
                  fontWeight: 600,
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                Full Place Signature →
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
          aria-label={`${tourDrawer.name} Tour Vibe Signature`}
          onClick={() => setTourDrawer(null)}
        >
          <div className="vcb-sheet" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
              <div>
                <div style={{ fontSize: '10.5px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#7dd3fc' }}>
                  Atmosvibe Tour Signature · {tourDrawer.category}
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '22px', fontWeight: 500, margin: '2px 0 0 0', color: '#f8f7f4' }}>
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
                  background: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                  color: '#f8f7f4',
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

            <p style={{ fontSize: '13.5px', color: 'rgba(248, 247, 244, 0.86)', lineHeight: 1.6, margin: '0 0 14px 0' }}>
              {tourDrawer.whyShort || tourDrawer.summary}
            </p>

            {tourDrawer.sensoryScores && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '16px', padding: '14px', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.09)' }}>
                {[
                  { label: 'Acoustic Calm', val: tourDrawer.sensoryScores.acousticCalm, color: '#6ee7b7' },
                  { label: 'Local Character', val: tourDrawer.sensoryScores.localCharacter, color: '#38bdf8' },
                  { label: 'Design Edge', val: tourDrawer.sensoryScores.designEdge, color: '#e6c587' }
                ].map((bar) => (
                  <div key={bar.label}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '5px' }}>
                      <span style={{ color: 'rgba(248,247,244,0.7)' }}>{bar.label}</span>
                      <span style={{ color: bar.color, fontWeight: 700 }}>{bar.val}</span>
                    </div>
                    <div style={{ height: '6px', borderRadius: '999px', background: 'rgba(255,255,255,0.1)', overflow: 'hidden' }}>
                      <div style={{ width: `${Math.min(100, bar.val)}%`, height: '100%', background: bar.color, borderRadius: '999px' }} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '18px' }}>
              {tourDrawer.bestWindow && (
                <div style={{ padding: '11px 13px', borderRadius: '10px', background: 'rgba(125, 211, 252, 0.08)', border: '1px solid rgba(125, 211, 252, 0.25)', fontSize: '13px', color: '#e0f2fe' }}>
                  <strong>Best Window:</strong> {tourDrawer.bestWindow}
                </div>
              )}
              {tourDrawer.hostVibe && (
                <div style={{ padding: '11px 13px', borderRadius: '10px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', fontSize: '12.5px', color: 'rgba(248,247,244,0.88)', lineHeight: 1.5 }}>
                  <strong>Storyteller / Guide Tone:</strong> {tourDrawer.hostVibe.archetype} ({tourDrawer.hostVibe.warmthVerdict})
                </div>
              )}
              {tourDrawer.whoYoullMeet && (
                <div style={{ padding: '11px 13px', borderRadius: '10px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', fontSize: '12.5px', color: 'rgba(248,247,244,0.88)', lineHeight: 1.5 }}>
                  <strong>Who Joins:</strong> {tourDrawer.whoYoullMeet}
                </div>
              )}
              {tourDrawer.insiderTip && (
                <div style={{ padding: '11px 13px', borderRadius: '10px', background: 'rgba(230, 197, 135, 0.08)', border: '1px solid rgba(230, 197, 135, 0.25)', fontSize: '12.5px', color: '#fef3c7', lineHeight: 1.5 }}>
                  <strong>Insider Tip:</strong> {tourDrawer.insiderTip}
                </div>
              )}
              {tourDrawer.skipThisIf && (
                <div style={{ padding: '11px 13px', borderRadius: '10px', background: 'rgba(251, 113, 133, 0.08)', border: '1px solid rgba(251, 113, 133, 0.22)', fontSize: '12.5px', color: '#fecdd3', lineHeight: 1.5 }}>
                  <strong>Skip If:</strong> {tourDrawer.skipThisIf}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setTourDrawer(null)}
              style={{
                width: '100%',
                minHeight: '44px',
                borderRadius: '999px',
                background: '#ffffff',
                border: 'none',
                color: '#0b0d10',
                fontSize: '13.5px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              Back to {cityName} Deck
            </button>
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
                <div style={{ fontSize: '10.5px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#e6c587' }}>
                  Synced Across Both Stay Cards
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '22px', fontWeight: 500, margin: '2px 0 0 0', color: '#f8f7f4' }}>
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
                  background: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                  color: '#f8f7f4',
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
                style={{ background: '#0b0d10', border: '1px solid rgba(255,255,255,0.18)', borderRadius: '10px', color: '#f8f7f4', padding: '11px', fontSize: '13.5px', fontWeight: 600 }}
              />
              <select
                value={tripContext.nights || 2}
                onChange={(e) => onUpdateTrip?.({ nights: Number(e.target.value) })}
                style={{ background: '#0b0d10', border: '1px solid rgba(255,255,255,0.18)', borderRadius: '10px', color: '#f8f7f4', padding: '11px', fontSize: '13.5px', fontWeight: 600 }}
              >
                {[1, 2, 3, 4, 5, 7].map((n) => <option key={n} value={n}>{n} nt{n > 1 ? 's' : ''}</option>)}
              </select>
              <select
                value={tripContext.guests || 2}
                onChange={(e) => onUpdateTrip?.({ guests: Number(e.target.value) })}
                style={{ background: '#0b0d10', border: '1px solid rgba(255,255,255,0.18)', borderRadius: '10px', color: '#f8f7f4', padding: '11px', fontSize: '13.5px', fontWeight: 600 }}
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
                background: '#ffffff',
                border: 'none',
                color: '#0b0d10',
                fontSize: '13.5px',
                fontWeight: 600,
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
