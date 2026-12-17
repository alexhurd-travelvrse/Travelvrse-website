import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, ChevronDown, MapPin, Sun, Users, Volume2 } from 'lucide-react';
import Layout from '../components/Layout';
import Footer from '../components/Footer';
import VibeChecklistCard from '../components/VibeChecklistCard';
import VibeConfirmationBoard from '../components/VibeConfirmationBoard';
import InlineVibeMatchTeaser from '../components/InlineVibeMatchTeaser';
import FieldVerificationPanel from '../components/FieldVerificationPanel';
import StepInside3DCard from '../components/StepInside3DCard';
import { getScout3DForHub } from '../data/southBankScoutPins';
import { ATMOSVIBE_CHECKLIST_POOLS } from '../data/atmosvibeChecklists';
import { getComparisonForNeighbourhood } from '../data/londonComparisons';
import { getNonTouristyZonesBySlug } from '../data/londonNonTouristyZones';
import {
  buildHubH1,
  buildHubMeta,
  buildNeighbourhoodFaqsList,
  buildNeighbourhoodJsonLd,
  getLondonNeighbourhoodBySlug
} from '../data/buildDestinationJsonLd';
import { getDestinationTrendSignal } from '../data/atmosvibeTrendSignals';
import {
  CANONICAL_MOODS,
  DISCOVERY_INTERESTS,
  SCENE_PREFERENCES,
  STAY_AESTHETICS,
  deriveVibeMatchProfile,
  getAvailableStayExclusions,
  getMoodAccent,
  getSurfacedMoodsForNeighbourhood,
  normaliseMoodId,
  rankItemsForLens
} from '../data/atmosvibeMoodTaxonomy';
import { computeTripDates, getDefaultTripContext, loadPortableVibeProfile, savePortableTripContext } from '../services/vibeProfileStore';
import { fetchLiveLondonNuiteeFeeds } from '../services/nuiteeLiveFeedService';

export default function LondonNeighbourhoodPage() {
  const { slug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const hood = useMemo(() => getLondonNeighbourhoodBySlug(slug), [slug]);
  const scout3D = useMemo(() => getScout3DForHub(hood?.slug), [hood?.slug]);
  const [open3DTrigger, setOpen3DTrigger] = useState(null);
  const trendSignal = useMemo(() => (hood ? getDestinationTrendSignal(hood.slug) : null), [hood]);
  const surfacedMoods = useMemo(
    () => (hood ? getSurfacedMoodsForNeighbourhood(hood, trendSignal) : []),
    [hood, trendSignal]
  );
  const comparison = useMemo(() => (hood ? getComparisonForNeighbourhood(hood.slug) : null), [hood]);
  const nonTouristyZoneProfile = useMemo(() => (hood ? getNonTouristyZonesBySlug(hood.slug) : null), [hood]);
  const nonTouristyZonesProp = useMemo(
    () =>
      hood && nonTouristyZoneProfile
        ? {
            guideUrl: `/destinations/london/${hood.slug}/non-touristy-zones`,
            items: (nonTouristyZoneProfile.zones || []).map((z) => ({
              id: z.id,
              name: z.name,
              walkFromPeak: z.walkFromPeak,
              href: `/destinations/london/${hood.slug}/places/${z.placeSlug}`
            }))
          }
        : null,
    [hood, nonTouristyZoneProfile]
  );
  const faqsList = useMemo(() => buildNeighbourhoodFaqsList(hood), [hood]);
  const jsonLd = useMemo(
    () =>
      hood
        ? buildNeighbourhoodJsonLd(hood, {
            trendSignal,
            checklistItems: ATMOSVIBE_CHECKLIST_POOLS[hood.id] || []
          })
        : null,
    [hood, trendSignal]
  );
  const [activeTrendTags, setActiveTrendTags] = useState(() => {
    const raw = searchParams.get('vibe') || '';
    return Array.from(
      new Set(
        raw
          .split(',')
          .map((v) => v.trim())
          .filter((v) => v && trendSignal?.topTrendingTags?.some((t) => t.tagId === v))
      )
    );
  });
  const [activeMoods, setActiveMoods] = useState(() => {
    const raw = searchParams.get('mood') || '';
    return Array.from(
      new Set(
        raw
          .split(',')
          .map((m) => normaliseMoodId(m))
          .filter((m) => m && CANONICAL_MOODS[m])
      )
    );
  });
  const [moodSource, setMoodSource] = useState(() => (searchParams.get('mood') ? 'user' : null)); // 'user' | 'vibe_match' | null
  const [scenePreference, setScenePreference] = useState(() => {
    const urlScene = searchParams.get('scene');
    return urlScene && SCENE_PREFERENCES[urlScene] ? urlScene : 'balanced';
  });
  const [discoveryInterest, setDiscoveryInterest] = useState(() => {
    const urlInterest = searchParams.get('interest');
    return urlInterest && DISCOVERY_INTERESTS[urlInterest] ? urlInterest : null;
  });
  const [stayAesthetic, setStayAesthetic] = useState(() => {
    const urlAesthetic = searchParams.get('aesthetic');
    return urlAesthetic && STAY_AESTHETICS[urlAesthetic] ? urlAesthetic : null;
  });
  const [acousticPreference, setAcousticPreference] = useState(null);
  const [excludedTraits, setExcludedTraits] = useState([]);
  const [provisionalProfile, setProvisionalProfile] = useState(null);
  const [retakeMatchSignal, setRetakeMatchSignal] = useState(0);

  const activeMood = activeMoods[activeMoods.length - 1] || null;
  const activeTrendTag = activeTrendTags[activeTrendTags.length - 1] || null;

  const activeMoodObjs = useMemo(() => {
    const seen = new Set();
    const out = [];
    activeMoods.forEach((raw) => {
      const norm = normaliseMoodId(raw);
      if (!norm || seen.has(norm)) return;
      seen.add(norm);
      const obj = surfacedMoods.find((m) => m.id === norm) || CANONICAL_MOODS[norm] || null;
      if (obj) out.push(obj);
    });
    return out;
  }, [surfacedMoods, activeMoods]);

  const activeMoodObj = activeMoodObjs[activeMoodObjs.length - 1] || null;

  const activeTrendObjs = useMemo(() => {
    const list = trendSignal?.topTrendingTags || [];
    if (list.length === 0 || activeTrendTags.length === 0) return [];
    return list.filter((t) => activeTrendTags.includes(t.tagId));
  }, [trendSignal, activeTrendTags]);

  const availableStayExclusions = useMemo(
    () => getAvailableStayExclusions(hood?.stays || []),
    [hood]
  );

  const nonTouristySlugSet = useMemo(
    () => new Set((nonTouristyZoneProfile?.zones || []).map((z) => z.placeSlug).filter(Boolean)),
    [nonTouristyZoneProfile]
  );

  const displayedGems = useMemo(
    () =>
      rankItemsForLens(hood?.gems || [], {
        moods: activeMoodObjs,
        preferredTrendIds: activeTrendObjs.map((t) => t.slotPreferences?.vibe_gem).filter(Boolean),
        scenePreference,
        interestTag: discoveryInterest,
        nonTouristySlugs: nonTouristySlugSet,
        slotType: 'gem'
      }).items,
    [hood, activeMoodObjs, activeTrendObjs, scenePreference, discoveryInterest, nonTouristySlugSet]
  );

  const rankedDirectoryStays = useMemo(
    () =>
      rankItemsForLens(hood?.stays || [], {
        moods: activeMoodObjs,
        preferredTrendIds: activeTrendObjs
          .flatMap((t) => [t.slotPreferences?.upgraded_stay, t.slotPreferences?.normal_stay])
          .filter(Boolean),
        scenePreference,
        interestTag: discoveryInterest,
        stayAesthetic,
        acousticPreference,
        excludedTraits,
        slotType: 'stay'
      }),
    [hood, activeMoodObjs, activeTrendObjs, scenePreference, discoveryInterest, stayAesthetic, acousticPreference, excludedTraits]
  );
  const displayedStays = rankedDirectoryStays.items;
  const flaggedDirectoryStayIds = rankedDirectoryStays.flaggedIds;
  const [savedProfile, setSavedProfile] = useState(null);
  const [, setDiscoveryTab] = useState('hotels');
  const [tripContext, setTripContext] = useState(() => getDefaultTripContext());
  const [liveHotelsById, setLiveHotelsById] = useState({});
  const [loadingRates, setLoadingRates] = useState(false);
  const [photoIdxByStay, setPhotoIdxByStay] = useState({});

  useEffect(() => {
    window.scrollTo(0, 0);
    setDiscoveryTab('hotels');
    setPhotoIdxByStay({});
    if (!hood) return;
    const loaded = loadPortableVibeProfile();
    const hasLoadedPicks = Boolean(loaded && loaded.city === hood.id && Array.isArray(loaded.picks) && loaded.picks.length > 0);
    const derivedProfile = hasLoadedPicks
      ? (loaded.v7Profile || deriveVibeMatchProfile(loaded.picks, surfacedMoods))
      : null;

    if (hasLoadedPicks) {
      setSavedProfile(loaded);
      setProvisionalProfile(derivedProfile);
    } else {
      setSavedProfile(null);
      setProvisionalProfile(null);
    }

    const justMatched = searchParams.get('matched') === '1';
    const rawUrlVibe = searchParams.get('vibe') || '';
    const parsedUrlVibes = rawUrlVibe
      .split(',')
      .map((v) => v.trim())
      .filter((v) => v && trendSignal?.topTrendingTags?.some((t) => t.tagId === v));
    setActiveTrendTags(Array.from(new Set(parsedUrlVibes)));

    const rawUrlMood = searchParams.get('mood') || '';
    const parsedUrlMoods = Array.from(
      new Set(
        rawUrlMood
          .split(',')
          .map((m) => normaliseMoodId(m))
          .filter((m) => m && CANONICAL_MOODS[m])
      )
    );
    if (parsedUrlMoods.length > 0) {
      setActiveMoods(parsedUrlMoods);
      setMoodSource('user');
    } else if (hasLoadedPicks && loaded.picks.length >= 4 && derivedProfile?.provisionalMode?.id) {
      setActiveMoods([derivedProfile.provisionalMode.id]);
      setMoodSource('vibe_match');
    } else {
      setActiveMoods([]);
      setMoodSource(null);
    }

    const urlScene = searchParams.get('scene');
    if (urlScene && SCENE_PREFERENCES[urlScene]) {
      setScenePreference(urlScene);
    } else if (justMatched && derivedProfile?.sceneLean && SCENE_PREFERENCES[derivedProfile.sceneLean]) {
      setScenePreference(derivedProfile.sceneLean);
    } else {
      setScenePreference('balanced');
    }

    const urlInterest = searchParams.get('interest');
    setDiscoveryInterest(urlInterest && DISCOVERY_INTERESTS[urlInterest] ? urlInterest : null);

    const urlAesthetic = searchParams.get('aesthetic');
    if (urlAesthetic && STAY_AESTHETICS[urlAesthetic]) {
      setStayAesthetic(urlAesthetic);
    } else if (justMatched && derivedProfile?.stayAesthetic && STAY_AESTHETICS[derivedProfile.stayAesthetic]) {
      setStayAesthetic(derivedProfile.stayAesthetic);
    } else {
      setStayAesthetic(null);
    }

    setAcousticPreference(null);
    setExcludedTraits([]);

    if (justMatched) {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.delete('matched');
          return next;
        },
        { replace: true }
      );
    }
  }, [slug, hood, trendSignal, surfacedMoods]);

  const handleSelectTrendTag = (tagId, { replace = false } = {}) => {
    let nextTags = [];
    if (!tagId) {
      nextTags = [];
    } else if (replace) {
      nextTags = [tagId];
    } else {
      nextTags = activeTrendTags.includes(tagId)
        ? activeTrendTags.filter((id) => id !== tagId)
        : [...activeTrendTags, tagId];
    }
    setActiveTrendTags(nextTags);
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (nextTags.length > 0) next.set('vibe', nextTags.join(','));
        else next.delete('vibe');
        return next;
      },
      { replace: true }
    );
  };

  const handleSelectMood = (moodId, source = 'user', { replace = false } = {}) => {
    let nextMoods = [];
    if (!moodId) {
      nextMoods = [];
    } else {
      const norm = normaliseMoodId(moodId);
      if (!norm) return;
      if (replace) {
        nextMoods = [norm];
      } else {
        nextMoods = activeMoods.includes(norm)
          ? activeMoods.filter((id) => id !== norm)
          : [...activeMoods, norm];
      }
    }
    setActiveMoods(nextMoods);
    setMoodSource(nextMoods.length > 0 ? source : null);
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (nextMoods.length > 0) next.set('mood', nextMoods.join(','));
        else next.delete('mood');
        return next;
      },
      { replace: true }
    );
  };

  const handleSelectScenePreference = (sceneId) => {
    const nextVal = sceneId && SCENE_PREFERENCES[sceneId] ? sceneId : 'balanced';
    setScenePreference(nextVal);
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (nextVal !== 'balanced') next.set('scene', nextVal);
        else next.delete('scene');
        return next;
      },
      { replace: true }
    );
  };

  const handleSelectDiscoveryInterest = (interestId) => {
    const nextVal = interestId && DISCOVERY_INTERESTS[interestId] ? interestId : null;
    setDiscoveryInterest(nextVal);
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (nextVal) next.set('interest', nextVal);
        else next.delete('interest');
        return next;
      },
      { replace: true }
    );
  };

  const handleSelectStayAesthetic = (aesId) => {
    const nextVal = aesId && STAY_AESTHETICS[aesId] ? aesId : null;
    setStayAesthetic(nextVal);
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (nextVal) next.set('aesthetic', nextVal);
        else next.delete('aesthetic');
        return next;
      },
      { replace: true }
    );
  };

  const handleToggleExcludedTrait = (traitId) => {
    setExcludedTraits((prev) =>
      prev.includes(traitId) ? prev.filter((t) => t !== traitId) : [...prev, traitId]
    );
  };

  const handleConfirmMood = (moodId) => {
    if (!moodId) return;
    handleSelectMood(moodId, 'user', { replace: true });
  };

  const handleApplySavedMatch = () => {
    if (!provisionalProfile) return;
    const nextMood = provisionalProfile.provisionalMode?.id || null;
    const nextScene =
      provisionalProfile.sceneLean && SCENE_PREFERENCES[provisionalProfile.sceneLean]
        ? provisionalProfile.sceneLean
        : 'balanced';
    const nextAesthetic =
      provisionalProfile.stayAesthetic && STAY_AESTHETICS[provisionalProfile.stayAesthetic]
        ? provisionalProfile.stayAesthetic
        : null;

    if (nextMood) {
      setActiveMoods([nextMood]);
      setMoodSource('vibe_match');
    }
    setScenePreference(nextScene);
    setStayAesthetic(nextAesthetic);

    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (nextMood) next.set('mood', nextMood);
        if (nextScene && nextScene !== 'balanced') next.set('scene', nextScene);
        else next.delete('scene');
        if (nextAesthetic) next.set('aesthetic', nextAesthetic);
        else next.delete('aesthetic');
        return next;
      },
      { replace: true }
    );
  };

  const handleResetAllFilters = () => {
    setActiveTrendTags([]);
    setActiveMoods([]);
    setMoodSource(null);
    setScenePreference('balanced');
    setDiscoveryInterest(null);
    setStayAesthetic(null);
    setAcousticPreference(null);
    setExcludedTraits([]);
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.delete('vibe');
        next.delete('mood');
        next.delete('scene');
        next.delete('interest');
        next.delete('aesthetic');
        return next;
      },
      { replace: true }
    );
  };

  const handleInlineMatchComplete = ({ savedProfile: nextProfile, picks: nextPicks, matchedTrendTag, v7Profile: nextV7Profile }) => {
    if (nextProfile) setSavedProfile(nextProfile);
    const computedProfile =
      nextV7Profile || deriveVibeMatchProfile(nextPicks || nextProfile?.picks || [], surfacedMoods);
    setProvisionalProfile(computedProfile);

    const nextAesthetic =
      computedProfile?.stayAesthetic && STAY_AESTHETICS[computedProfile.stayAesthetic]
        ? computedProfile.stayAesthetic
        : stayAesthetic;
    if (computedProfile?.stayAesthetic && STAY_AESTHETICS[computedProfile.stayAesthetic]) {
      setStayAesthetic(computedProfile.stayAesthetic);
    }

    const nextScene =
      computedProfile?.sceneLean && SCENE_PREFERENCES[computedProfile.sceneLean]
        ? computedProfile.sceneLean
        : 'balanced';
    setScenePreference(nextScene);

    if (matchedTrendTag) {
      setActiveTrendTags([matchedTrendTag]);
    }

    let nextMood = activeMood;
    const derivedMood = computedProfile?.provisionalMode?.id || null;
    if (derivedMood) {
      nextMood = derivedMood;
      setActiveMoods([derivedMood]);
      setMoodSource('vibe_match');
    }

    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (matchedTrendTag) next.set('vibe', matchedTrendTag);
        if (nextAesthetic) next.set('aesthetic', nextAesthetic);
        if (nextMood) next.set('mood', nextMood);
        if (nextScene && nextScene !== 'balanced') next.set('scene', nextScene);
        else next.delete('scene');
        return next;
      },
      { replace: true }
    );

    setTimeout(() => {
      const el = document.getElementById('vcb-board-grid');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  };

  // Fetch real Nuitée hotel photos & live GBP rates for this neighbourhood's curated stays
  useEffect(() => {
    if (!hood?.stays?.length) return;
    let cancelled = false;
    setLoadingRates(true);
    fetchLiveLondonNuiteeFeeds(hood.stays, {
      checkin: tripContext.checkin,
      checkout: tripContext.checkout,
      adults: tripContext.guests || 2,
      onPreliminary: (partial) => {
        if (!cancelled && partial?.hotelsById) {
          setLiveHotelsById(partial.hotelsById);
        }
      }
    })
      .then((res) => {
        if (!cancelled && res?.hotelsById) {
          setLiveHotelsById(res.hotelsById);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoadingRates(false);
      });
    return () => { cancelled = true; };
  }, [hood, tripContext.checkin, tripContext.checkout, tripContext.guests]);

  const updateTrip = (patch) => {
    const nextNights = patch.nights ?? tripContext.nights;
    const nextCheckin = patch.checkin ?? tripContext.checkin;
    const { checkin, checkout, nights } = computeTripDates('custom', nextNights, nextCheckin);
    const updated = {
      ...tripContext,
      ...patch,
      checkin,
      checkout,
      nights
    };
    setTripContext(updated);
    savePortableTripContext(updated);
  };

  if (!hood || !hood.stays) {
    return (
      <Layout>
        <Helmet>
          <title>Neighbourhood Not Found | Travelvrse</title>
          <meta name="robots" content="noindex" />
        </Helmet>
        <div style={{ minHeight: '70vh', background: '#050b14', color: '#ffffff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', textAlign: 'center' }}>
          <h1 style={{ fontSize: '28px', fontWeight: 900, marginBottom: '12px' }}>Neighbourhood Not Found</h1>
          <p style={{ color: '#94a3b8', marginBottom: '20px' }}>Explore our live London Vibe-First Travel Guides.</p>
          <Link to="/" style={{ background: 'linear-gradient(135deg, #38bdf8, #10b981)', color: '#04101d', padding: '12px 20px', borderRadius: '999px', fontWeight: 900, textDecoration: 'none' }}>
            Back to Travelvrse Home
          </Link>
        </div>
        <Footer />
      </Layout>
    );
  }

  const picks = savedProfile?.picks || [];
  const hasMatched = picks.length >= 4;
  const pickLabels = picks.map((p) => p.label);

  const pick0Side = picks[0]?.side || 'left';
  const pick2Side = picks[2]?.side || 'left';
  const pick3Side = picks[3]?.side || 'left';

  const topStay = (pick3Side === 'right' && hood.stays[1]) ? hood.stays[1] : hood.stays[0];
  const topTour = (pick0Side === 'right' && hood.tours[1]) ? hood.tours[1] : hood.tours[0];
  const topGem = (pick2Side === 'right' && hood.gems[1]) ? hood.gems[1] : hood.gems[0];
  const activeVibeWalkStay = hood.stays.find((s) => s.vibeWalk?.enabled);

  const getStayVisuals = (stay) => {
    const live = liveHotelsById[stay.id];
    const photos = live?.photos?.length ? live.photos : [{ url: stay.image, caption: stay.name }];
    const idx = (photoIdxByStay[stay.id] || 0) % photos.length;
    return {
      photos,
      activePhoto: photos[idx] || photos[0],
      activeIdx: idx,
      nightlyRate: live?.liveRate || stay.indicativeRate,
      isLiveRate: Boolean(live?.isLiveRate),
      roomName: live?.roomName || stay.bestFor,
      address: live?.address || null
    };
  };

  const topStayVis = topStay ? getStayVisuals(topStay) : null;

  const personalStory = hasMatched
    ? `Your ${hood.cityName} starts with ${pickLabels[0].toLowerCase()}, leans into ${pickLabels[1].toLowerCase()}, wanders through ${pickLabels[2].toLowerCase()} and finishes with ${pickLabels[3].toLowerCase()}. Every stay, walk and independent spot below is matched to that rhythm.`
    : `${hood.tagline} Take the 20-second Vibe Match to tailor this guide to your exact mood.`;

  const jumpToTab = (tabId) => {
    setDiscoveryTab(tabId);
    setTimeout(() => {
      const el = document.getElementById('curated-discovery');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const canonicalUrl = `https://www.travelvrse.com/destinations/london/${hood.slug}`;
  const { title: pageTitle, description: pageDesc } = buildHubMeta(hood);

  const activeAccent = useMemo(() => getMoodAccent(activeMoodObj?.id), [activeMoodObj]);
  const vibeMatchHref = `/vibe-match/${hood?.matchSlug || hood?.slug || slug}`;

  return (
    <Layout>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Travelvrse" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:image" content={`https://www.travelvrse.com${hood.heroPhoto}`} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <div style={{ background: '#FFFFFF', color: '#222222', minHeight: '100vh', fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif" }}>
        <VibeConfirmationBoard
          slug={hood.slug}
          cityKey={hood.id}
          cityName={hood.cityName}
          postcode={hood.postcode}
          matchSlug={hood.matchSlug || hood.slug}
          hubH1={buildHubH1(hood)}
          loveThisIf={hood.loveThisIf || ''}
          skipThisIf={hood.skipThisIf || ''}
          nonTouristyZones={nonTouristyZonesProp}
          tribes={hood.whoYoullMeetTribes || []}
          quiz={hood.localVibeQuiz || []}
          layoutMode="destination"
          theme="vibrant"
          picks={picks}
          gems={hood.gems || []}
          stays={hood.stays || []}
          tours={hood.tours || []}
          heroPhoto={hood.heroPhoto}
          liveHotelsById={liveHotelsById}
          tripContext={tripContext}
          loadingRates={loadingRates}
          onUpdateTrip={updateTrip}
          trendSignal={trendSignal}
          activeTrendTag={activeTrendTag}
          activeTrendTags={activeTrendTags}
          onSelectTrendTag={handleSelectTrendTag}
          onToggleTrendTag={handleSelectTrendTag}
          surfacedMoods={surfacedMoods}
          activeMood={activeMood}
          activeMoods={activeMoods}
          moodSource={moodSource}
          onSelectMood={handleSelectMood}
          onToggleMood={handleSelectMood}
          onConfirmMood={handleConfirmMood}
          scenePreference={scenePreference}
          onSelectScenePreference={handleSelectScenePreference}
          discoveryInterest={discoveryInterest}
          onSelectDiscoveryInterest={handleSelectDiscoveryInterest}
          stayAesthetic={stayAesthetic}
          onSelectStayAesthetic={handleSelectStayAesthetic}
          acousticPreference={acousticPreference}
          onSelectAcousticPreference={setAcousticPreference}
          excludedTraits={excludedTraits}
          onToggleExcludedTrait={handleToggleExcludedTrait}
          hasMatched={Boolean(savedProfile?.picks?.length >= 4)}
          provisionalProfile={provisionalProfile}
          onApplySavedMatch={handleApplySavedMatch}
          onResetAllFilters={handleResetAllFilters}
          onOpenVibeMatch={() => setRetakeMatchSignal((n) => n + 1)}
          onOpen3DScene={scout3D ? (sceneId) => setOpen3DTrigger({ ts: Date.now(), sceneId }) : undefined}
          beforeGridSlot={
            trendSignal ? (
              <InlineVibeMatchTeaser
                hood={hood}
                trendSignal={trendSignal}
                savedProfile={savedProfile}
                tripContext={tripContext}
                surfacedMoods={surfacedMoods}
                provisionalProfile={provisionalProfile}
                activeMood={activeMood}
                moodSource={moodSource}
                onConfirmMood={handleConfirmMood}
                onMatchComplete={handleInlineMatchComplete}
                hidePostMatchCard
                hideInlineLauncher
                openSignal={retakeMatchSignal}
              />
            ) : null
          }
        />

        {/* BELOW-THE-FOLD EDITORIAL DETAILS, 3D PREVIEW & SEO DISCLOSURES (PURE WHITE AIRBNB HAIRLINE STYLE) */}
        <div className="abnb-container abnb-hub-below">
          {/* QUICK FIT & NON-TOURISTY ZONES (OPEN HAIRLINE 3-COLUMN SUMMARY, ZERO BOXES) */}
          {(hood.loveThisIf || hood.skipThisIf || nonTouristyZonesProp?.items?.length > 0) && (
            <section
              aria-label={`${hood.cityName} quick fit and non-touristy zones`}
              style={{
                borderTop: '1px solid #EBEBEB',
                paddingTop: '22px',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                gap: '18px 28px'
              }}
            >
              {hood.loveThisIf && (
                <div>
                  <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#222222', marginBottom: '4px' }}>
                    Love this if:
                  </div>
                  <p style={{ margin: 0, fontSize: '13.5px', color: '#484848', lineHeight: 1.55 }}>
                    {hood.loveThisIf}
                  </p>
                </div>
              )}

              {hood.skipThisIf && (
                <div>
                  <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#222222', marginBottom: '4px' }}>
                    Skip if:
                  </div>
                  <p style={{ margin: 0, fontSize: '13.5px', color: '#484848', lineHeight: 1.55 }}>
                    {hood.skipThisIf}
                  </p>
                </div>
              )}

              {nonTouristyZonesProp?.items?.length > 0 && (
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '4px' }}>
                    <span style={{ fontSize: '12.5px', fontWeight: 700, color: '#222222' }}>
                      Non-Touristy Zones
                    </span>
                    <Link
                      to={nonTouristyZonesProp.guideUrl}
                      style={{ fontSize: '12px', fontWeight: 600, color: '#222222', textDecoration: 'underline', textUnderlineOffset: '2px' }}
                    >
                      Full Vibe Guide →
                    </Link>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {nonTouristyZonesProp.items.map((z) => (
                      <Link
                        key={z.id}
                        to={z.href}
                        style={{ fontSize: '13px', color: '#484848', textDecoration: 'none', display: 'flex', justifyContent: 'space-between', gap: '8px' }}
                      >
                        <span style={{ fontWeight: 600, color: '#222222' }}>{z.name}</span>
                        <span style={{ color: '#6A6A6A', whiteSpace: 'nowrap' }}>{z.walkFromPeak}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}

          {scout3D && (
            <StepInside3DCard
              scout3D={scout3D}
              hoodSlug={hood.slug}
              hoodName={hood.cityName}
              openTrigger={open3DTrigger}
            />
          )}

          {/* 1. COLLAPSIBLE HOTEL COMPARISON & FILTERS (CLOSED BY DEFAULT FOR AIRY WHITESPACE, 100% IN DOM) */}
          {hood.stays?.length > 0 && (
            <details id="hotel-compare-table" className="abnb-disclosure" style={{ padding: '20px 0 4px 0' }}>
              <summary>
                <div>
                  <h2 className="abnb-h2">
                    Compare {hood.slug === 'south-bank' ? 'South Bank (Southbank)' : hood.cityName} Hotels Side-by-Side
                  </h2>
                  <div style={{ fontSize: '13px', fontWeight: 500, color: '#6A6A6A', marginTop: '3px' }}>
                    {hood.stays.length} verified hotels{activeMoodObj ? ` · Ranked for ${activeMoodObj.label}` : ''} · Rates, walkability &amp; style filters
                  </div>
                </div>
                <ChevronDown size={18} className="abnb-disclosure-chevron" />
              </summary>

              <div className="abnb-disclosure-body">
                {comparison && (
                  <div
                    style={{
                      padding: '12px 0',
                      borderBottom: '1px solid #EBEBEB',
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px',
                      marginBottom: '14px'
                    }}
                  >
                    <span style={{ fontSize: '13.5px', color: '#222222', fontWeight: 600 }}>
                      Head-to-Head Breakdown: {comparison.headline}
                    </span>
                    <Link
                      to={`/compare/${comparison.slug}`}
                      style={{
                        fontSize: '13px',
                        fontWeight: 700,
                        color: '#222222',
                        textDecoration: 'underline',
                        textUnderlineOffset: '2px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px'
                      }}
                    >
                      <span>Read Full Comparison</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                )}

                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '14px' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px' }}>
                    <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#6A6A6A', marginRight: '2px' }}>
                      Style
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSelectStayAesthetic(null)}
                      style={{
                        minHeight: '34px',
                        padding: '5px 12px',
                        borderRadius: '999px',
                        fontSize: '12px',
                        fontWeight: 600,
                        background: !stayAesthetic ? '#222222' : '#FFFFFF',
                        border: !stayAesthetic ? '1px solid #222222' : '1px solid #DDDDDD',
                        color: !stayAesthetic ? '#FFFFFF' : '#222222',
                        cursor: 'pointer'
                      }}
                    >
                      All
                    </button>
                    {Object.values(STAY_AESTHETICS).map((aes) => (
                      <button
                        key={aes.id}
                        type="button"
                        onClick={() => handleSelectStayAesthetic(stayAesthetic === aes.id ? null : aes.id)}
                        style={{
                          minHeight: '34px',
                          padding: '5px 12px',
                          borderRadius: '999px',
                          fontSize: '12px',
                          fontWeight: 600,
                          background: stayAesthetic === aes.id ? '#222222' : '#FFFFFF',
                          border: stayAesthetic === aes.id ? '1px solid #222222' : '1px solid #DDDDDD',
                          color: stayAesthetic === aes.id ? '#FFFFFF' : '#222222',
                          cursor: 'pointer'
                        }}
                      >
                        {aes.shortLabel}
                      </button>
                    ))}
                  </div>

                  {availableStayExclusions.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px' }}>
                      <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#6A6A6A', marginRight: '2px' }}>
                        Dealbreakers
                      </span>
                      {availableStayExclusions.map((ex) => {
                        const activeEx = excludedTraits.includes(ex.id);
                        return (
                          <button
                            key={ex.id}
                            type="button"
                            onClick={() => handleToggleExcludedTrait(ex.id)}
                            style={{
                              minHeight: '34px',
                              padding: '5px 12px',
                              borderRadius: '999px',
                              fontSize: '12px',
                              fontWeight: 600,
                              background: activeEx ? '#FFF1F2' : '#FFFFFF',
                              border: activeEx ? '1px solid #FF385C' : '1px solid #DDDDDD',
                              color: activeEx ? '#C81E4D' : '#222222',
                              cursor: 'pointer'
                            }}
                          >
                            {ex.label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid #EBEBEB', color: '#6A6A6A', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                        <th style={{ padding: '10px 12px 10px 0' }}>Hotel</th>
                        <th style={{ padding: '10px 12px' }}>Match</th>
                        <th style={{ padding: '10px 12px' }}>Best For</th>
                        <th style={{ padding: '10px 12px' }}>Walkability</th>
                        <th style={{ padding: '10px 12px', textAlign: 'right' }}>From</th>
                        <th style={{ padding: '10px 0 10px 12px', textAlign: 'right' }}>Guide</th>
                      </tr>
                    </thead>
                    <tbody>
                      {displayedStays.map((stay) => {
                        const live = liveHotelsById[stay.id] || {};
                        const rate = live.liveRate || live.retailRate || stay.indicativeRate || stay.fallbackRetail || stay.nightlyRate || 245;
                        const stayUrl = `/destinations/london/${hood.slug}/stays/${stay.id}`;
                        const isStayMoodMatch = Boolean(activeMoodObj && Array.isArray(stay.moodTags) && stay.moodTags.includes(activeMoodObj.id));
                        const isStayFlagged = flaggedDirectoryStayIds.includes(stay.id);
                        return (
                          <tr key={stay.id} style={{ borderBottom: '1px solid #EBEBEB', color: '#484848' }}>
                            <td style={{ padding: '12px 12px 12px 0', fontWeight: 700, color: '#222222' }}>
                              <Link to={stayUrl} style={{ color: '#222222', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
                                {stay.name}
                              </Link>
                              {isStayMoodMatch && (
                                <span style={{ display: 'inline-block', marginLeft: '8px', fontSize: '10.5px', fontWeight: 600, color: '#222222', background: '#F7F7F7', borderRadius: '999px', padding: '2px 8px' }}>
                                  {activeMoodObj.label} Fit
                                </span>
                              )}
                              {isStayFlagged && (
                                <span style={{ display: 'inline-block', marginLeft: '8px', fontSize: '10.5px', fontWeight: 600, color: '#C81E4D', background: '#FFF1F2', borderRadius: '999px', padding: '2px 8px' }}>
                                  Dealbreaker match
                                </span>
                              )}
                            </td>
                            <td style={{ padding: '12px', color: '#222222', fontWeight: 700 }}>{stay.vibeMatchBase}%</td>
                            <td style={{ padding: '12px' }}>{stay.bestFor || stay.loveThisIf}</td>
                            <td style={{ padding: '12px', color: '#6A6A6A' }}>{stay.walkability}</td>
                            <td style={{ padding: '12px', textAlign: 'right', fontWeight: 700, color: '#222222', whiteSpace: 'nowrap' }}>£{rate}/nt</td>
                            <td style={{ padding: '12px 0 12px 12px', textAlign: 'right', whiteSpace: 'nowrap' }}>
                              <Link to={stayUrl} style={{ color: '#222222', fontWeight: 600, fontSize: '12.5px', textDecoration: 'underline' }}>
                                View →
                              </Link>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </details>
          )}

          {/* 2. UNIFIED DAY TIMING & FREE WALK PLANNER (AIRY HEADER + COLLAPSED DETAILS) */}
          <VibeChecklistCard
            neighbourhoodId={hood.id}
            neighbourhoodName={hood.cityName}
            hubSlug={hood.slug}
            bestTimeOfDay={hood.destinationVibeSignature?.bestTimeOfDay || null}
            timeOfDayShift={hood.destinationVibeSignature?.timeOfDayShift || null}
            tone="light"
            collapsibleDetails
          />

          {/* 3. COLLAPSIBLE SENSORY FIELD NOTES (100% IN DOM FOR GEO, CLOSED BY DEFAULT) */}
          {hood.destinationVibeSignature && (
            <details id="destination-vibe-signature" className="abnb-disclosure" style={{ padding: '20px 0 4px 0' }}>
              <summary>
                <div>
                  <h2 className="abnb-h2">
                    How {hood.cityName} Actually Feels · Sound, Light &amp; Host Vibe
                  </h2>
                  <div style={{ fontSize: '13px', fontWeight: 500, color: '#6A6A6A', marginTop: '3px' }}>
                    Sensory field notes ({hood.postcode}) · Sleep &amp; Sound, Design &amp; Light, Host Vibe
                  </div>
                </div>
                <ChevronDown size={18} className="abnb-disclosure-chevron" />
              </summary>

              <div className="abnb-disclosure-body">
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '18px',
                    marginBottom: '16px'
                  }}
                >
                  <div style={{ paddingLeft: '14px', borderLeft: '2.5px solid #10B981' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#059669', marginBottom: '5px' }}>
                      <Volume2 size={13} /> Sleep &amp; Sound
                    </div>
                    <div style={{ fontSize: '14px', fontWeight: 700, color: '#222222', marginBottom: '4px' }}>
                      {hood.destinationVibeSignature.sleepAndSound?.headline}
                    </div>
                    <p style={{ margin: 0, fontSize: '13px', color: '#484848', lineHeight: 1.55 }}>
                      {hood.destinationVibeSignature.sleepAndSound?.summary}
                    </p>
                  </div>

                  <div style={{ paddingLeft: '14px', borderLeft: '2.5px solid #D97706' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#D97706', marginBottom: '5px' }}>
                      <Sun size={13} /> Design &amp; Light
                    </div>
                    <div style={{ fontSize: '14px', fontWeight: 700, color: '#222222', marginBottom: '4px' }}>
                      {hood.destinationVibeSignature.designAndLight?.headline}
                    </div>
                    <p style={{ margin: 0, fontSize: '13px', color: '#484848', lineHeight: 1.55 }}>
                      {hood.destinationVibeSignature.designAndLight?.summary}
                    </p>
                  </div>

                  <div style={{ paddingLeft: '14px', borderLeft: '2.5px solid #FF385C' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#FF385C', marginBottom: '5px' }}>
                      <Users size={13} /> Host Vibe
                    </div>
                    <div style={{ fontSize: '14px', fontWeight: 700, color: '#222222', marginBottom: '4px' }}>
                      {hood.destinationVibeSignature.hostVibe?.headline}
                    </div>
                    <p style={{ margin: 0, fontSize: '13px', color: '#484848', lineHeight: 1.55 }}>
                      {hood.destinationVibeSignature.hostVibe?.summary}
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '10px', paddingTop: '6px' }}>
                  {nonTouristyZoneProfile?.zones?.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '11.5px', fontWeight: 700, color: '#222222', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <MapPin size={12} /> Non-Touristy Zones:
                      </span>
                      {nonTouristyZoneProfile.zones.map((zone) => (
                        <Link
                          key={zone.id}
                          to={`/destinations/london/${hood.slug}/places/${zone.placeSlug}`}
                          style={{
                            fontSize: '12px',
                            fontWeight: 600,
                            color: '#222222',
                            background: '#F7F7F7',
                            border: '1px solid #EBEBEB',
                            borderRadius: '999px',
                            padding: '4px 11px',
                            textDecoration: 'none'
                          }}
                        >
                          {zone.name} · {zone.walkFromPeak} →
                        </Link>
                      ))}
                      <Link
                        to={`/destinations/london/${hood.slug}/non-touristy-zones`}
                        style={{ fontSize: '12px', fontWeight: 700, color: '#222222', textDecoration: 'underline', textUnderlineOffset: '2px', marginLeft: '4px' }}
                      >
                        Full Non-Touristy Zones Guide →
                      </Link>
                    </div>
                  )}

                  <a
                    href={`https://atmosvibe.io/signatures/london/${hood.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontSize: '12px', color: '#222222', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '2px', whiteSpace: 'nowrap' }}
                  >
                    Verified with Atmosvibe ↗
                  </a>
                </div>
              </div>
            </details>
          )}

          {/* 4. NEIGHBOURHOOD FAQ (AIRBNB HAIRLINE ROWS, MATCHING JSON-LD 1:1) */}
          {faqsList.length > 0 && (
            <section style={{ borderTop: '1px solid #EBEBEB', paddingTop: '24px' }}>
              <h2 className="abnb-h2" style={{ marginBottom: '12px' }}>
                Frequently asked questions about {hood.cityName}
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {faqsList.map((item, idx) => (
                  <details
                    key={idx}
                    className="abnb-disclosure"
                    style={{
                      borderTop: idx === 0 ? '1px solid #EBEBEB' : 'none',
                      borderBottom: '1px solid #EBEBEB',
                      padding: '14px 0'
                    }}
                  >
                    <summary style={{ fontSize: '14.5px', fontWeight: 600 }}>
                      <span>{item.q}</span>
                      <ChevronDown size={16} className="abnb-disclosure-chevron" />
                    </summary>
                    <p style={{ margin: '10px 0 0 0', fontSize: '13.5px', color: '#484848', lineHeight: 1.6 }}>
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* 5. PURE-WHITE HAIRLINE FIELD VERIFICATION PANEL */}
          <FieldVerificationPanel
            hood={hood}
            address={`${hood.cityName}, London`}
            postcode={hood.postcode}
            tone="light"
            vibeMatchHref={vibeMatchHref}
          />
        </div>
      </div>
      <Footer />
    </Layout>
  );
}
