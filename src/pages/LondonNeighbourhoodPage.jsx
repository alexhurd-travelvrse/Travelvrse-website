import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, MapPin, Sun, Users, Volume2 } from 'lucide-react';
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
  const [activeTrendTag, setActiveTrendTag] = useState(null);
  const [activeMood, setActiveMood] = useState(null);
  const [moodSource, setMoodSource] = useState(null); // 'user' | 'vibe_match' | null
  const [scenePreference, setScenePreference] = useState('balanced');
  const [discoveryInterest, setDiscoveryInterest] = useState(null);
  const [stayAesthetic, setStayAesthetic] = useState(null);
  const [acousticPreference, setAcousticPreference] = useState(null);
  const [excludedTraits, setExcludedTraits] = useState([]);
  const [provisionalProfile, setProvisionalProfile] = useState(null);
  const [retakeMatchSignal, setRetakeMatchSignal] = useState(0);

  const activeMoodObj = useMemo(() => {
    const norm = normaliseMoodId(activeMood);
    if (!norm) return null;
    return surfacedMoods.find((m) => m.id === norm) || CANONICAL_MOODS[norm] || null;
  }, [surfacedMoods, activeMood]);

  const availableStayExclusions = useMemo(
    () => getAvailableStayExclusions(hood?.stays || []),
    [hood]
  );

  const displayedGems = useMemo(
    () =>
      rankItemsForLens(hood?.gems || [], {
        mood: activeMoodObj,
        scenePreference,
        interestTag: discoveryInterest,
        slotType: 'gem'
      }).items,
    [hood, activeMoodObj, scenePreference, discoveryInterest]
  );

  const rankedDirectoryStays = useMemo(
    () =>
      rankItemsForLens(hood?.stays || [], {
        mood: activeMoodObj,
        scenePreference,
        stayAesthetic,
        acousticPreference,
        excludedTraits,
        slotType: 'stay'
      }),
    [hood, activeMoodObj, scenePreference, stayAesthetic, acousticPreference, excludedTraits]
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
    const urlVibe = searchParams.get('vibe');
    if (urlVibe && trendSignal?.topTrendingTags?.some((t) => t.tagId === urlVibe)) {
      setActiveTrendTag(urlVibe);
    } else {
      setActiveTrendTag(null);
    }

    const rawUrlMood = searchParams.get('mood');
    const normUrlMood = normaliseMoodId(rawUrlMood);
    if (normUrlMood && CANONICAL_MOODS[normUrlMood]) {
      setActiveMood(normUrlMood);
      setMoodSource('user');
    } else if (hasLoadedPicks && loaded.picks.length >= 4 && derivedProfile?.provisionalMode?.id) {
      setActiveMood(derivedProfile.provisionalMode.id);
      setMoodSource('vibe_match');
    } else {
      setActiveMood(null);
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

  const handleSelectTrendTag = (tagId) => {
    setActiveTrendTag(tagId);
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (tagId) next.set('vibe', tagId);
        else next.delete('vibe');
        return next;
      },
      { replace: true }
    );
  };

  const handleSelectMood = (moodId, source = 'user') => {
    const norm = normaliseMoodId(moodId);
    setActiveMood(norm || null);
    setMoodSource(norm ? source : null);
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (norm) next.set('mood', norm);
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
    handleSelectMood(moodId, 'user');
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
      setActiveMood(nextMood);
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
    setActiveTrendTag(null);
    setActiveMood(null);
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
      setActiveTrendTag(matchedTrendTag);
    }

    let nextMood = activeMood;
    const derivedMood = computedProfile?.provisionalMode?.id || null;
    if (derivedMood) {
      nextMood = derivedMood;
      setActiveMood(derivedMood);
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
      adults: tripContext.guests || 2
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
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:image" content={`https://www.travelvrse.com${hood.heroPhoto}`} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <div style={{ background: '#FAF9F6', color: '#111318', minHeight: '100vh', fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif" }}>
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
          onSelectTrendTag={handleSelectTrendTag}
          surfacedMoods={surfacedMoods}
          activeMood={activeMood}
          moodSource={moodSource}
          onSelectMood={handleSelectMood}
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
                openSignal={retakeMatchSignal}
              />
            ) : null
          }
        />

        {/* BELOW-THE-FOLD SEO & GEO AUTHORITY SECTIONS (100% IN DOM FOR SEARCH & AI CRAWLERS) */}
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px 104px 20px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {/* 1. LAYERED NATIVE <details> HOTEL COMPARISON & 5-PILLAR STAY SIGNATURES */}
          {hood.stays?.length > 0 && (
            <details
              id="hotel-compare-table"
              open
              style={{
                background: '#FFFFFF',
                border: '1px solid rgba(17, 19, 24, 0.08)',
                borderRadius: '20px',
                padding: '20px 24px',
                boxShadow: '0 10px 30px rgba(17, 19, 24, 0.05)'
              }}
            >
              <summary
                style={{
                  cursor: 'pointer',
                  listStyle: 'none',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px'
                }}
              >
                <div>
                  <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#FF5733', fontWeight: 700, marginBottom: '3px' }}>
                    Quick Comparison · Verified Hotels
                  </div>
                  <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '21px', fontWeight: 600, margin: 0, color: '#111318' }}>
                    Compare {hood.slug === 'south-bank' ? 'South Bank (Southbank)' : hood.cityName} Hotels Side-by-Side
                  </h2>
                </div>
                <span style={{ fontSize: '12px', color: '#4B5563', fontWeight: 600 }}>
                  {hood.stays.length} verified hotels{activeMoodObj ? ` · Ranked for ${activeMoodObj.label}` : ''} ▾
                </span>
              </summary>

              {comparison && (
                <div
                  style={{
                    marginTop: '14px',
                    padding: '12px 14px',
                    borderRadius: '12px',
                    background: '#EEF2FF',
                    border: '1px solid #C7D2FE',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px'
                  }}
                >
                  <span style={{ fontSize: '13px', color: '#1E1B4B', fontWeight: 600 }}>
                    Head-to-Head Scout Breakdown: {comparison.headline}
                  </span>
                  <Link
                    to={`/compare/${comparison.slug}`}
                    style={{
                      fontSize: '12.5px',
                      fontWeight: 700,
                      color: '#4F46E5',
                      textDecoration: 'none',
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

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginTop: '14px' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontSize: '10.5px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#6B7280', marginRight: '2px' }}>
                    Style
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSelectStayAesthetic(null)}
                    style={{
                      padding: '5px 11px',
                      borderRadius: '999px',
                      fontSize: '11.5px',
                      fontWeight: 700,
                      background: !stayAesthetic ? '#111318' : '#F3F4F6',
                      border: !stayAesthetic ? '1px solid #111318' : '1px solid #E5E7EB',
                      color: !stayAesthetic ? '#FFFFFF' : '#374151',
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
                        padding: '5px 11px',
                        borderRadius: '999px',
                        fontSize: '11.5px',
                        fontWeight: 700,
                        background: stayAesthetic === aes.id ? '#111318' : '#F3F4F6',
                        border: stayAesthetic === aes.id ? '1px solid #111318' : '1px solid #E5E7EB',
                        color: stayAesthetic === aes.id ? '#FFFFFF' : '#374151',
                        cursor: 'pointer'
                      }}
                    >
                      {aes.shortLabel}
                    </button>
                  ))}
                </div>

                {availableStayExclusions.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px' }}>
                    <span style={{ fontSize: '10.5px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#6B7280', marginRight: '2px' }}>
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
                            padding: '5px 11px',
                            borderRadius: '999px',
                            fontSize: '11.5px',
                            fontWeight: 700,
                            background: activeEx ? '#FFE4E6' : '#F3F4F6',
                            border: activeEx ? '1px solid #FDA4AF' : '1px solid #E5E7EB',
                            color: activeEx ? '#BE123C' : '#374151',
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

              <div style={{ overflowX: 'auto', marginTop: '14px' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid rgba(17, 19, 24, 0.12)', color: '#6B7280', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      <th style={{ padding: '10px 12px 10px 0' }}>Hotel</th>
                      <th style={{ padding: '10px 12px' }}>Vibe Match</th>
                      <th style={{ padding: '10px 12px' }}>Best For</th>
                      <th style={{ padding: '10px 12px' }}>Walkability</th>
                      <th style={{ padding: '10px 12px', textAlign: 'right' }}>From</th>
                      <th style={{ padding: '10px 0 10px 12px', textAlign: 'right' }}>Hotel Guide</th>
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
                        <tr key={stay.id} style={{ borderBottom: '1px solid rgba(17, 19, 24, 0.06)', color: '#374151' }}>
                          <td style={{ padding: '12px 12px 12px 0', fontWeight: 700, color: '#111318' }}>
                            <Link to={stayUrl} style={{ color: '#111318', textDecoration: 'underline', textDecorationColor: 'rgba(79, 70, 229, 0.35)', textUnderlineOffset: '3px' }}>
                              {stay.name}
                            </Link>
                            {isStayMoodMatch && (
                              <span
                                style={{
                                  display: 'inline-block',
                                  marginLeft: '8px',
                                  fontSize: '10px',
                                  fontWeight: 700,
                                  letterSpacing: '0.06em',
                                  textTransform: 'uppercase',
                                  color: activeAccent.text,
                                  background: activeAccent.soft,
                                  border: `1px solid ${activeAccent.border}`,
                                  borderRadius: '999px',
                                  padding: '2px 8px',
                                  verticalAlign: 'middle'
                                }}
                              >
                                {activeMoodObj.label} Fit
                              </span>
                            )}
                            {isStayFlagged && (
                              <span
                                style={{
                                  display: 'inline-block',
                                  marginLeft: '8px',
                                  fontSize: '10px',
                                  fontWeight: 700,
                                  color: '#BE123C',
                                  background: '#FFE4E6',
                                  border: '1px solid #FDA4AF',
                                  borderRadius: '999px',
                                  padding: '2px 8px',
                                  verticalAlign: 'middle'
                                }}
                              >
                                Dealbreaker match
                              </span>
                            )}
                          </td>
                          <td style={{ padding: '12px', color: '#059669', fontWeight: 700 }}>{stay.vibeMatchBase}%</td>
                          <td style={{ padding: '12px' }}>{stay.bestFor || stay.loveThisIf}</td>
                          <td style={{ padding: '12px', color: '#6B7280' }}>{stay.walkability}</td>
                          <td style={{ padding: '12px', textAlign: 'right', fontWeight: 700, color: '#111318', whiteSpace: 'nowrap' }}>£{rate}/nt</td>
                          <td style={{ padding: '12px 0 12px 12px', textAlign: 'right', whiteSpace: 'nowrap' }}>
                            <Link to={stayUrl} style={{ color: '#4F46E5', fontWeight: 700, fontSize: '12px', textDecoration: 'none' }}>
                              Read Full Hotel Guide →
                            </Link>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </details>
          )}

          {scout3D && (
            <StepInside3DCard
              scout3D={scout3D}
              hoodSlug={hood.slug}
              hoodName={hood.cityName}
              openTrigger={open3DTrigger}
            />
          )}

          {/* 2. UNIFIED DAY TIMING & FREE WALK PLANNER */}
          <VibeChecklistCard
            neighbourhoodId={hood.id}
            neighbourhoodName={hood.cityName}
            hubSlug={hood.slug}
            bestTimeOfDay={hood.destinationVibeSignature?.bestTimeOfDay || null}
            timeOfDayShift={hood.destinationVibeSignature?.timeOfDayShift || null}
            tone="light"
          />

          {/* 3. LAYERED NATIVE <details> LOCAL GEMS DIRECTORY (100% IN DOM FOR SEO/GEO) */}
          {hood.gems?.length > 0 && (
            <details
              id="local-gems-directory"
              open
              style={{
                background: '#FFFFFF',
                border: '1px solid rgba(17, 19, 24, 0.08)',
                borderRadius: '20px',
                padding: '20px 24px',
                boxShadow: '0 10px 30px rgba(17, 19, 24, 0.05)'
              }}
            >
              <summary
                style={{
                  cursor: 'pointer',
                  listStyle: 'none',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px'
                }}
              >
                <div>
                  <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#059669', fontWeight: 700, marginBottom: '3px' }}>
                    Field-Checked Local Gems · Zero-Chain Picks
                  </div>
                  <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '21px', fontWeight: 600, margin: 0, color: '#111318' }}>
                    All {hood.gems.length} Independent {hood.cityName} Local Gems
                  </h2>
                </div>
                <span style={{ fontSize: '12px', color: '#4B5563', fontWeight: 600 }}>
                  {hood.gems.length} local spots{activeMoodObj ? ` · Ranked for ${activeMoodObj.label}` : ''} ▾
                </span>
              </summary>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '12px', marginTop: '16px' }}>
                {displayedGems.map((gem) => {
                  const gemUrl = `/destinations/london/${hood.slug}/places/${gem.id}`;
                  const isGemMoodMatch = Boolean(activeMoodObj && Array.isArray(gem.moodTags) && gem.moodTags.includes(activeMoodObj.id));
                  return (
                    <article
                      key={gem.id || gem.name}
                      style={{
                        background: isGemMoodMatch ? activeAccent.soft : '#FAF9F6',
                        border: isGemMoodMatch ? `1px solid ${activeAccent.border}` : '1px solid rgba(17, 19, 24, 0.07)',
                        borderRadius: '14px',
                        padding: '16px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: '10px'
                      }}
                    >
                      <div>
                        {isGemMoodMatch && (
                          <div style={{ marginBottom: '6px' }}>
                            <span
                              style={{
                                display: 'inline-block',
                                fontSize: '10px',
                                fontWeight: 700,
                                letterSpacing: '0.08em',
                                textTransform: 'uppercase',
                                color: activeAccent.text,
                                background: '#FFFFFF',
                                border: `1px solid ${activeAccent.border}`,
                                borderRadius: '999px',
                                padding: '2px 9px'
                              }}
                            >
                              {activeMoodObj.label} Fit
                            </span>
                          </div>
                        )}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px', marginBottom: '6px' }}>
                          <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '18px', fontWeight: 600, margin: 0, color: '#111318' }}>
                            <Link to={gemUrl} style={{ color: '#111318', textDecoration: 'none' }}>
                              {gem.name}
                            </Link>
                          </h3>
                          {(gem.walkTime || gem.badge) && (
                            <span style={{ fontSize: '11px', color: '#059669', fontWeight: 700, whiteSpace: 'nowrap' }}>
                              {gem.walkTime || gem.badge}
                            </span>
                          )}
                        </div>
                        <p style={{ margin: '0 0 8px 0', fontSize: '12.5px', color: '#374151', lineHeight: 1.55 }}>
                          {gem.desc || gem.why || gem.tagline}
                        </p>
                        {gem.bestWindow && (
                          <div style={{ fontSize: '12px', color: '#059669', fontWeight: 600 }}>
                            Best window: {gem.bestWindow}
                          </div>
                        )}
                      </div>
                      <Link
                        to={gemUrl}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          fontSize: '12px',
                          fontWeight: 700,
                          color: '#4F46E5',
                          textDecoration: 'none',
                          marginTop: '4px'
                        }}
                      >
                        <span>Read full {gem.name} guide</span>
                        <ArrowRight size={13} />
                      </Link>
                    </article>
                  );
                })}
              </div>
            </details>
          )}

          {/* 4. COLLAPSIBLE SENSORY FIELD NOTES (100% IN DOM FOR GEO, ZERO DASHBOARD BLOAT) */}
          {hood.destinationVibeSignature && (
            <details
              id="destination-vibe-signature"
              style={{
                background: '#FFFFFF',
                border: '1px solid rgba(17, 19, 24, 0.08)',
                borderRadius: '20px',
                padding: '20px 24px',
                boxShadow: '0 10px 30px rgba(17, 19, 24, 0.05)'
              }}
            >
              <summary
                style={{
                  cursor: 'pointer',
                  listStyle: 'none',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px'
                }}
              >
                <div>
                  <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#4F46E5', fontWeight: 700, marginBottom: '3px' }}>
                    Sensory Field Notes · {hood.postcode}
                  </div>
                  <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '21px', fontWeight: 600, margin: 0, color: '#111318' }}>
                    How {hood.cityName} Actually Feels · Sound, Light &amp; Host Vibe
                  </h2>
                </div>
                <span style={{ fontSize: '12px', color: '#4B5563', fontWeight: 600 }}>
                  Read Sensory Notes ▾
                </span>
              </summary>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                  gap: '12px',
                  marginTop: '16px',
                  marginBottom: '14px'
                }}
              >
                <div style={{ background: '#FAF9F6', border: '1px solid rgba(17, 19, 24, 0.07)', borderRadius: '14px', padding: '14px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#059669', marginBottom: '6px' }}>
                    <Volume2 size={13} /> Sleep &amp; Sound
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: '#111318', marginBottom: '5px' }}>
                    {hood.destinationVibeSignature.sleepAndSound?.headline}
                  </div>
                  <p style={{ margin: 0, fontSize: '12.5px', color: '#374151', lineHeight: 1.55 }}>
                    {hood.destinationVibeSignature.sleepAndSound?.summary}
                  </p>
                </div>

                <div style={{ background: '#FAF9F6', border: '1px solid rgba(17, 19, 24, 0.07)', borderRadius: '14px', padding: '14px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#D97706', marginBottom: '6px' }}>
                    <Sun size={13} /> Design &amp; Light
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: '#111318', marginBottom: '5px' }}>
                    {hood.destinationVibeSignature.designAndLight?.headline}
                  </div>
                  <p style={{ margin: 0, fontSize: '12.5px', color: '#374151', lineHeight: 1.55 }}>
                    {hood.destinationVibeSignature.designAndLight?.summary}
                  </p>
                </div>

                <div style={{ background: '#FAF9F6', border: '1px solid rgba(17, 19, 24, 0.07)', borderRadius: '14px', padding: '14px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#E11D74', marginBottom: '6px' }}>
                    <Users size={13} /> Host Vibe
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: '#111318', marginBottom: '5px' }}>
                    {hood.destinationVibeSignature.hostVibe?.headline}
                  </div>
                  <p style={{ margin: 0, fontSize: '12.5px', color: '#374151', lineHeight: 1.55 }}>
                    {hood.destinationVibeSignature.hostVibe?.summary}
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '10px', paddingTop: '6px' }}>
                {nonTouristyZoneProfile?.zones?.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#4F46E5', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <MapPin size={12} /> Non-Touristy Zones:
                    </span>
                    {nonTouristyZoneProfile.zones.map((zone) => (
                      <Link
                        key={zone.id}
                        to={`/destinations/london/${hood.slug}/places/${zone.placeSlug}`}
                        style={{
                          fontSize: '12px',
                          fontWeight: 600,
                          color: '#3730A3',
                          background: '#EEF2FF',
                          border: '1px solid #C7D2FE',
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
                      style={{ fontSize: '12px', fontWeight: 700, color: '#4F46E5', textDecoration: 'underline', textUnderlineOffset: '2px', marginLeft: '4px' }}
                    >
                      Full Non-Touristy Zones Guide →
                    </Link>
                  </div>
                )}

                <a
                  href={`https://atmosvibe.io/signatures/london/${hood.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: '12px', color: '#4F46E5', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '2px', whiteSpace: 'nowrap' }}
                >
                  Verified with Atmosvibe ↗
                </a>
              </div>
            </details>
          )}

          {/* 5. NEIGHBOURHOOD FAQ (MATCHES FAQPAGE JSON-LD SCHEMA 1:1) */}
          {faqsList.length > 0 && (
            <section
              style={{
                background: '#FFFFFF',
                border: '1px solid rgba(17, 19, 24, 0.08)',
                borderRadius: '20px',
                padding: '22px 24px',
                boxShadow: '0 10px 30px rgba(17, 19, 24, 0.05)'
              }}
            >
              <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#6B7280', fontWeight: 700, marginBottom: '4px' }}>
                {hood.cityName} ({hood.postcode}) · Insider FAQ
              </div>
              <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '21px', fontWeight: 600, margin: '0 0 14px 0', color: '#111318' }}>
                Frequently asked questions about {hood.cityName}
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {faqsList.map((item, idx) => (
                  <details
                    key={idx}
                    open={idx === 0}
                    style={{
                      background: '#FAF9F6',
                      border: '1px solid rgba(17, 19, 24, 0.07)',
                      borderRadius: '12px',
                      padding: '12px 14px'
                    }}
                  >
                    <summary style={{ cursor: 'pointer', listStyle: 'none', color: '#111318', fontSize: '13.5px', fontWeight: 700, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                      <span>{item.q}</span>
                      <span style={{ color: '#4F46E5', flexShrink: 0 }}>▾</span>
                    </summary>
                    <p style={{ margin: '8px 0 0 0', fontSize: '13px', color: '#374151', lineHeight: 1.6 }}>
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* 4. UNIFORM FIELD VERIFICATION & EDITORIAL INDEPENDENCE PANEL */}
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
