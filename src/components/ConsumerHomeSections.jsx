import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Box,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Eye,
  Flame,
  Heart,
  Leaf,
  MapPin,
  Palette,
  RotateCcw,
  Sparkles,
  Users,
  Utensils,
  X
} from 'lucide-react';
import '../pages/AirbnbEditorial.css';
import { SOUTH_BANK_EXPLORE_SCENES } from '../data/southBankScoutPins';
import {
  ALL_CANONICAL_MOODS,
  SCENE_PREFERENCES,
  scoreAllMoodsForNeighbourhood,
  scoreNeighbourhoodForDiscovery
} from '../data/atmosvibeMoodTaxonomy';
import { getLondonNeighbourhoodBySlug } from '../data/buildDestinationJsonLd';
import { getNonTouristyZonesBySlug } from '../data/londonNonTouristyZones';
import { getDestinationTrendSignal } from '../data/atmosvibeTrendSignals';
import { buildNeighbourhoodDiningAndBars } from '../data/londonExperiencesBookingRegistry';
import StepInside3DModal from './StepInside3DModal';
import { trackCoreFunnelEvent, trackStepInside3DEvent } from '../services/vibeIntentTelemetry';

const LONDON_DROPS = [
  {
    id: 'south-bank',
    name: 'South Bank',
    postcode: 'London SE1',
    badge: 'LIVE · WINTER 2026',
    isLive: true,
    photo: '/media/southbank/southbank-hero-sunlit.jpg?v=3',
    moods: ['Riverside', 'Culture & Art'],
    tagline: 'Misty Tate mornings, Gabriel’s Wharf makers & golden-hour Thames views.',
    scout: 'Atmosvibe Verified',
    stats: '4 Curated Stays · Vibe Walk',
    matchUrl: '/vibe-match/south-bank?autostart=1&ref=home_card',
    guideUrl: '/destinations/london/south-bank',
    previewBeats: [
      'BIG ART vs HIDDEN WALLS',
      'MISTY 8:30 vs WINTER LIGHT 6PM',
      'HIDDEN LANES vs WINTER MARKET',
      'QUIET & FILM vs FIRESIDE & BAR'
    ]
  },
  {
    id: 'richmond',
    name: 'Richmond',
    postcode: 'London TW9',
    badge: 'LIVE · RIVERSIDE VILLAGE',
    isLive: true,
    photo: '/media/london/richmond.jpg?v=2',
    moods: ['Riverside', 'Village & Green'],
    tagline: 'Deer-park dawn walks, towpath pubs, Georgian lanes & slow Sunday terraces.',
    scout: 'Atmosvibe Verified',
    stats: '6 Curated Stays · 20s Match',
    matchUrl: '/vibe-match/richmond?autostart=1&ref=home_card',
    guideUrl: '/destinations/london/richmond',
    previewBeats: [
      'DEER PARK vs GEORGIAN GREEN',
      'TOWPATH 8:30 vs HILLTOP DUSK',
      'HIDDEN ALLEY vs RIVER TERRACES',
      'GARDEN & CALM vs FIRESIDE PUB'
    ]
  },
  {
    id: 'fulham-putney',
    name: 'Fulham Pier & Putney',
    postcode: 'London SW6 · SW15',
    badge: 'LIVE · THAMES LIFESTYLE',
    isLive: true,
    photo: '/media/london/fulham-putney.jpg?v=2',
    moods: ['Riverside', 'Food & Markets'],
    tagline: 'Rowing-club mornings, riverside dining piers, bridge sunsets & local wine bars.',
    scout: 'Atmosvibe Verified',
    stats: '6 Curated Stays · 20s Match',
    matchUrl: '/vibe-match/fulham-putney?autostart=1&ref=home_card',
    guideUrl: '/destinations/london/fulham-putney',
    previewBeats: [
      'ROWING CLUBS vs WALLED GARDENS',
      'PIER ESPRESSO vs BRIDGE SUNSET',
      'PALACE COURTYARD vs RIVERSIDE PIER',
      'RIVER CALM vs BOATHOUSE BAR'
    ]
  },
  {
    id: 'borough-bermondsey',
    name: 'Borough & Bermondsey',
    postcode: 'London SE1',
    badge: 'LIVE · MAKERS & MARKETS',
    isLive: true,
    photo: '/media/london/borough-bermondsey.jpg?v=2',
    moods: ['Food & Markets', 'Culture & Art'],
    tagline: 'Railway-arch roasters, Borough Market buzz, Bermondsey Street galleries & craft beer mile.',
    scout: 'Atmosvibe Verified',
    stats: '8 Curated Stays · 20s Match',
    matchUrl: '/vibe-match/borough-bermondsey?autostart=1&ref=home_card',
    guideUrl: '/destinations/london/borough-bermondsey',
    previewBeats: [
      'MARKET BUZZ vs GALLERY STREET',
      'ROASTERY 8:30 vs SKYLINE DUSK',
      'RAILWAY ARCHES vs CLASSIC STALLS',
      'LOFT & QUIET vs TAPROOM & WINE'
    ]
  },
  {
    id: 'soho',
    name: 'Soho',
    postcode: 'London W1',
    badge: 'LIVE · NEON & SOUND',
    isLive: true,
    photo: '/media/london/soho.jpg?v=2',
    moods: ['Late Night', 'Culture & Art'],
    tagline: 'Vinyl basements, late-night jazz bars, tucked-away courtyards & West End theatre energy.',
    scout: 'Atmosvibe Verified',
    stats: '9 Curated Stays · 20s Match',
    matchUrl: '/vibe-match/soho?autostart=1&ref=home_card',
    guideUrl: '/destinations/london/soho',
    previewBeats: [
      'VINYL & INDIE vs STAGE & LIGHTS',
      'QUIET SQUARE vs NEON DUSK',
      'COURTYARD DINING vs LANTERN LANES',
      'BASEMENT JAZZ vs NEON NIGHTCAP'
    ]
  },
  {
    id: 'shoreditch',
    name: 'Shoreditch',
    postcode: 'London E1 · E2',
    badge: 'LIVE · STREET & STUDIO',
    isLive: true,
    photo: '/media/london/shoreditch.jpg?v=2',
    moods: ['Culture & Art', 'Late Night', 'Food & Markets'],
    tagline: 'Street-art alleys, indie concept stores, rooftop decks & Brick Lane spice nights.',
    scout: 'Atmosvibe Verified',
    stats: '11 Curated Stays · 20s Match',
    matchUrl: '/vibe-match/shoreditch?autostart=1&ref=home_card',
    guideUrl: '/destinations/london/shoreditch',
    previewBeats: [
      'STREET MURALS vs DESIGN STUDIOS',
      'FLOWER MORNING vs EAST END DUSK',
      'INDIE MAKERS vs BRICK LANE BUZZ',
      'QUIET CIRCUS vs LISTENING BAR'
    ]
  }
];

function getHomeMoodIcon(moodId) {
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

export default function ConsumerHomeSections() {
  const [selectedVibeMoods, setSelectedVibeMoods] = useState([]);
  const [homeScenePreference, setHomeScenePreference] = useState('balanced');
  const [homeLocalEats, setHomeLocalEats] = useState(false);
  const [savedIds, setSavedIds] = useState(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = window.localStorage.getItem('travelvrse_saved_london_drops_v1');
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [previewDrop, setPreviewDrop] = useState(null);
  const [home3DModal, setHome3DModal] = useState({ isOpen: false, scene: null });
  const trendRailRef = useRef(null);

  const scrollTrendRail = (direction) => {
    if (!trendRailRef.current) return;
    trendRailRef.current.scrollBy({ left: direction * 304, behavior: 'smooth' });
  };

  const openHome3DScene = (sceneKey, source) => {
    const scene = SOUTH_BANK_EXPLORE_SCENES[sceneKey];
    if (!scene) return;
    trackStepInside3DEvent('step_inside_open', {
      hoodSlug: 'south-bank',
      sceneId: scene.id,
      context: 'hub',
      source
    });
    setHome3DModal({ isOpen: true, scene });
  };

  const moodScoresBySlug = useMemo(() => {
    const map = {};
    LONDON_DROPS.forEach((drop) => {
      const hood = getLondonNeighbourhoodBySlug(drop.id);
      const trend = getDestinationTrendSignal(drop.id);
      const scored = scoreAllMoodsForNeighbourhood(hood, trend);
      map[drop.id] = {};
      scored.forEach((m) => {
        map[drop.id][m.id] = {
          score: m.moodFitScore,
          supported: Boolean(m.hasDestinationSupport),
          label: m.label
        };
      });
    });
    return map;
  }, []);

  const discoveryMetaBySlug = useMemo(() => {
    const map = {};
    LONDON_DROPS.forEach((drop) => {
      const hood = getLondonNeighbourhoodBySlug(drop.id);
      const ntz = getNonTouristyZonesBySlug(drop.id);
      const slugSet = new Set((ntz?.zones || []).map((z) => z.placeSlug).filter(Boolean));
      map[drop.id] = scoreNeighbourhoodForDiscovery(hood, {
        scenePreference: homeScenePreference,
        localEatsOnly: homeLocalEats,
        nonTouristySlugs: slugSet
      });
    });
    return map;
  }, [homeScenePreference, homeLocalEats]);

  const homeTrendMetaBySlug = useMemo(() => {
    const map = {};
    LONDON_DROPS.forEach((drop) => {
      const hood = getLondonNeighbourhoodBySlug(drop.id);
      const signal = getDestinationTrendSignal(drop.id);
      const staysCount = (hood?.stays || []).length;
      const diningCount = buildNeighbourhoodDiningAndBars({
        slug: drop.id,
        stays: hood?.stays || [],
        gems: hood?.gems || [],
        heroPhoto: drop.photo
      }).length;
      const topLivePulses = (signal?.topTrendingTags || []).slice(0, 2);
      const leadTrend = topLivePulses[0] || null;
      const periodLabel = signal?.periodLabel || 'LIVE';
      const shortPostcode = drop.postcode.replace(/^London\s+/i, '').split('·')[0].trim();
      map[drop.id] = {
        staysCount,
        diningCount,
        topLivePulses,
        leadTrend,
        periodLabel,
        shortPostcode
      };
    });
    return map;
  }, []);

  const londonLivePulseCards = useMemo(() => {
    return LONDON_DROPS.map((drop, idx) => ({
      drop,
      idx,
      ...(homeTrendMetaBySlug[drop.id] || {})
    }))
      .filter((entry) => Boolean(entry.leadTrend))
      .sort((a, b) => (b.leadTrend.casScore || 0) - (a.leadTrend.casScore || 0) || a.idx - b.idx);
  }, [homeTrendMetaBySlug]);

  const homePeriodLabel = londonLivePulseCards[0]?.periodLabel || 'LIVE';

  const hasMoodSelections = selectedVibeMoods.length > 0;
  const hasDiscoveryFilter = homeScenePreference !== 'balanced' || homeLocalEats;
  const hasSelections = hasMoodSelections || hasDiscoveryFilter;

  const toggleVibeMood = (moodId) => {
    setSelectedVibeMoods((prev) =>
      prev.includes(moodId) ? prev.filter((id) => id !== moodId) : [...prev, moodId]
    );
  };

  const resetDirectorySelections = () => {
    setSelectedVibeMoods([]);
    setHomeScenePreference('balanced');
    setHomeLocalEats(false);
  };

  const rankedDrops = useMemo(() => {
    if (!hasSelections) {
      return LONDON_DROPS.map((drop, idx) => ({
        drop,
        idx,
        rankScore: 0,
        matchedMoodLabels: [],
        discoveryChipLabel: null
      }));
    }

    return LONDON_DROPS.map((drop, idx) => {
      const dropScores = moodScoresBySlug[drop.id] || {};
      const matchedMoodEntries = [];
      let moodScore = 0;
      if (hasMoodSelections) {
        const moodSum = selectedVibeMoods.reduce((acc, mId) => {
          const entry = dropScores[mId];
          const val = entry ? entry.score + (entry.supported ? 0.08 : 0) : 0;
          if (entry && (entry.supported || entry.score >= 0.6)) {
            matchedMoodEntries.push({ id: mId, label: entry.label, val });
          }
          return acc + val;
        }, 0);
        moodScore = moodSum / selectedVibeMoods.length;
        matchedMoodEntries.sort((a, b) => b.val - a.val);
      }

      const disc = discoveryMetaBySlug[drop.id] || {
        score: 0.5,
        nonTouristyCount: 0,
        localEatsCount: 0,
        nonTouristyLocalEatsCount: 0
      };

      let rankScore = moodScore;
      if (hasMoodSelections && hasDiscoveryFilter) {
        rankScore = moodScore * 0.55 + disc.score * 0.45;
      } else if (hasDiscoveryFilter) {
        rankScore = disc.score;
      }

      let discoveryChipLabel = null;
      if (homeLocalEats && homeScenePreference === 'insider') {
        discoveryChipLabel = `${disc.nonTouristyLocalEatsCount} non-touristy local eats`;
      } else if (homeLocalEats) {
        discoveryChipLabel = `${disc.localEatsCount} local eats`;
      } else if (homeScenePreference === 'insider') {
        discoveryChipLabel = `${disc.nonTouristyCount} non-touristy spots`;
      } else if (homeScenePreference === 'iconic') {
        discoveryChipLabel = 'Landmark highlights';
      }

      return {
        drop,
        idx,
        rankScore,
        matchedMoodLabels: matchedMoodEntries.map((m) => m.label).slice(0, 3),
        discoveryChipLabel
      };
    }).sort((a, b) => b.rankScore - a.rankScore || a.idx - b.idx);
  }, [hasSelections, hasMoodSelections, hasDiscoveryFilter, moodScoresBySlug, discoveryMetaBySlug, selectedVibeMoods, homeScenePreference, homeLocalEats]);

  const activeSummaryParts = useMemo(() => {
    const parts = ALL_CANONICAL_MOODS
      .filter((m) => selectedVibeMoods.includes(m.id))
      .map((m) => m.label);
    if (homeScenePreference !== 'balanced' && SCENE_PREFERENCES[homeScenePreference]?.label) {
      parts.push(SCENE_PREFERENCES[homeScenePreference].label);
    }
    if (homeLocalEats) {
      parts.push('Where Locals Eat');
    }
    return parts;
  }, [selectedVibeMoods, homeScenePreference, homeLocalEats]);

  const toggleSave = (id) => {
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try { window.localStorage.setItem('travelvrse_saved_london_drops_v1', JSON.stringify(next)); } catch {}
      return next;
    });
  };

  const baseCarryParams = useMemo(() => {
    const params = new URLSearchParams();
    if (selectedVibeMoods.length > 0) params.set('mood', selectedVibeMoods.join(','));
    if (homeScenePreference !== 'balanced') params.set('scene', homeScenePreference);
    if (homeLocalEats) params.set('interest', 'food_drink');
    return params;
  }, [selectedVibeMoods, homeScenePreference, homeLocalEats]);

  return (
    <div style={{ background: '#FAF9F6', color: '#111318', fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif" }}>
      {/* SECTION 1: EDITORIAL LONDON NEIGHBOURHOOD DROPS (ALL 6 LONDON CARDS) */}
      <section
        id="london-vibe-drops"
        style={{ padding: '48px 20px 40px 20px', maxWidth: '1160px', margin: '0 auto' }}
      >
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '16px',
          marginBottom: '22px'
        }}>
          <div>
            <span style={{
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: '#4F46E5'
            }}>
              London Neighbourhoods
            </span>
            <h2 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(28px, 3.6vw, 42px)',
              fontWeight: 700,
              margin: '8px 0 0 0',
              letterSpacing: '-0.025em',
              lineHeight: 1.1,
              color: '#111318',
              textWrap: 'balance'
            }}>
              Pick a neighbourhood. <em style={{ fontStyle: 'italic', fontWeight: 600, color: '#E11D74' }}>Feel it in 20 seconds</em>
            </h2>
          </div>

          <Link
            to="/marketplace"
            style={{
              fontSize: '13px',
              fontWeight: 700,
              color: '#4F46E5',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <span>Browse full directory</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* MULTI-SELECT VIBE MOOD ICON RAIL (REORDERS ALL 6 DESTINATIONS LIVE) */}
        <div className="abnb-home-mood-wrap">
          <div className="abnb-home-mood-head">
            <span className="abnb-icon-eyebrow">
              Vibe Moods · Choose one or more to reorder
            </span>
            {hasSelections && (
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '12px', fontWeight: 600, color: '#222222' }}>
                  Ranked for {activeSummaryParts.join(' + ')}
                </span>
                <button
                  type="button"
                  className="abnb-inline-action"
                  onClick={resetDirectorySelections}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '2px 4px' }}
                >
                  <RotateCcw size={12} />
                  <span>Reset</span>
                </button>
              </div>
            )}
          </div>

          <div
            className="abnb-home-mood-bar"
            role="group"
            aria-label="Choose one or more vibe moods to reorder London neighbourhoods"
          >
            <button
              type="button"
              aria-pressed={!hasSelections}
              className={`abnb-icon-tab ${!hasSelections ? 'is-active' : ''}`}
              onClick={resetDirectorySelections}
            >
              <span className="abnb-icon-tab-glyph">
                <Sparkles size={20} strokeWidth={!hasSelections ? 2.2 : 1.75} />
              </span>
              <span className="abnb-icon-tab-label">All</span>
            </button>

            <span className="abnb-icon-sep" aria-hidden="true" />

            {ALL_CANONICAL_MOODS.map((mood) => {
              const isSelected = selectedVibeMoods.includes(mood.id);
              const MoodGlyph = getHomeMoodIcon(mood.id);
              return (
                <button
                  key={mood.id}
                  type="button"
                  aria-pressed={isSelected}
                  data-home-mood={mood.id}
                  className={`abnb-icon-tab ${isSelected ? 'is-active' : ''}`}
                  onClick={() => toggleVibeMood(mood.id)}
                >
                  <span className="abnb-icon-tab-glyph">
                    <MoodGlyph size={20} strokeWidth={isSelected ? 2.2 : 1.75} />
                    {isSelected && <span className="abnb-icon-match-dot" aria-hidden="true" />}
                  </span>
                  <span className="abnb-icon-tab-label">{mood.label}</span>
                </button>
              );
            })}
          </div>

          {/* HOME DIRECTORY CROWD + WHERE LOCALS EAT QUICK FILTER STRIP */}
          <div className="abnb-discovery-strip" role="region" aria-label="Filter neighbourhoods by crowd level and local eats">
            <div className="abnb-crowd-segment" role="group" aria-label="Touristy or non-touristy filter">
              {Object.values(SCENE_PREFERENCES).map((sc) => {
                const isActive = homeScenePreference === sc.id;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    data-home-crowd={sc.id}
                    aria-pressed={isActive}
                    className={`abnb-crowd-seg-btn ${isActive ? 'is-active' : ''}`}
                    onClick={() => setHomeScenePreference(sc.id)}
                  >
                    {sc.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              data-home-eats="food_drink"
              aria-pressed={homeLocalEats}
              className={`abnb-eats-toggle ${homeLocalEats ? 'is-active' : ''}`}
              onClick={() => setHomeLocalEats((prev) => !prev)}
            >
              <Utensils size={14} strokeWidth={2.1} />
              <span>Where Locals Eat</span>
            </button>
          </div>
        </div>

        {/* 6 SLEEK EDITORIAL NEIGHBOURHOOD CARDS (UNOBSTRUCTED PHOTO + CLEAN LIGHT BODY) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))',
            gap: '22px'
          }}
        >
          {rankedDrops.map((entry, displayIdx) => {
            const { drop, matchedMoodLabels, discoveryChipLabel } = entry;
            const isSaved = savedIds.includes(drop.id);
            const trendMeta = homeTrendMetaBySlug[drop.id];
            const carryParams = new URLSearchParams(baseCarryParams);
            const carryQs = carryParams.toString();
            const guideHref = carryQs ? `${drop.guideUrl}?${carryQs}` : drop.guideUrl;
            const rankBadgeLabel = displayIdx === 0
              ? '#1 Best Match'
              : displayIdx === 1
                ? '#2 Strong Match'
                : `#${displayIdx + 1} Match`;
            return (
              <article
                key={drop.id}
                data-hood-id={drop.id}
                className="london-drop-card"
                style={{
                  position: 'relative',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  background: '#FFFFFF',
                  border: hasSelections && displayIdx === 0
                    ? '1.5px solid rgba(255, 56, 92, 0.45)'
                    : '1px solid rgba(17, 19, 24, 0.08)',
                  display: 'flex',
                  flexDirection: 'column',
                  boxShadow: hasSelections && displayIdx === 0
                    ? '0 14px 34px rgba(225, 29, 116, 0.12)'
                    : '0 10px 30px rgba(17, 19, 24, 0.05)',
                  transition: 'transform 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease'
                }}
              >
                {/* Unobstructed Top Editorial Photograph */}
                <Link
                  to={drop.matchUrl}
                  style={{
                    position: 'relative',
                    display: 'block',
                    height: '236px',
                    overflow: 'hidden',
                    background: '#E5E7EB',
                    textDecoration: 'none'
                  }}
                >
                  <img
                    src={drop.photo}
                    alt={`${drop.name}, ${drop.postcode}`}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                      transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)'
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, rgba(17,19,24,0.06) 0%, rgba(17,19,24,0) 52%, rgba(17,19,24,0.34) 100%)',
                    pointerEvents: 'none'
                  }} />

                  {/* Crisp Sunlit Top-Left Postcode Pill */}
                  <span style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    fontSize: '10.5px',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    background: 'rgba(255, 255, 255, 0.92)',
                    border: '1px solid rgba(17, 19, 24, 0.1)',
                    color: '#111318',
                    padding: '4px 10px',
                    borderRadius: '999px',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    display: 'inline-flex',
                    alignItems: 'center'
                  }}>
                    {drop.postcode}
                  </span>

                  {hasSelections && (
                    <span className={`abnb-home-rank-badge ${displayIdx === 0 ? 'is-top' : ''}`}>
                      {rankBadgeLabel}
                    </span>
                  )}
                </Link>

                {/* Crisp White Frosted Heart Save */}
                <button
                  type="button"
                  onClick={() => toggleSave(drop.id)}
                  aria-label={isSaved ? `Remove ${drop.name} from saved` : `Save ${drop.name}`}
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    width: '34px',
                    height: '34px',
                    minHeight: 0,
                    minWidth: 0,
                    padding: 0,
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.92)',
                    border: isSaved ? '1px solid #FDA4AF' : '1px solid rgba(17, 19, 24, 0.1)',
                    color: isSaved ? '#E11D74' : '#111318',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    zIndex: 5
                  }}
                >
                  <Heart size={14} fill={isSaved ? '#E11D74' : 'none'} />
                </button>

                {/* Sleek Editorial Body Below Photo */}
                <div style={{
                  padding: '18px 20px 18px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  flex: 1,
                  justifyContent: 'space-between'
                }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', flexWrap: 'wrap', gap: '4px 8px', marginBottom: '6px' }}>
                      <h3 style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                        fontSize: '22px',
                        fontWeight: 600,
                        margin: 0,
                        letterSpacing: '-0.015em',
                        color: '#111318'
                      }}>
                        {drop.name}
                      </h3>
                      <span style={{ fontSize: '11px', fontWeight: 700, color: '#059669', whiteSpace: 'nowrap' }}>
                        {trendMeta ? `${trendMeta.staysCount} Stays · ${trendMeta.diningCount} Bars & Dining` : drop.stats.split('·')[0].trim()}
                      </span>
                    </div>

                    {hasSelections && (matchedMoodLabels.length > 0 || discoveryChipLabel) && (
                      <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        gap: '6px 10px',
                        fontSize: '11.5px',
                        fontWeight: 700,
                        color: displayIdx === 0 ? '#E11D74' : '#4F46E5',
                        marginBottom: '6px'
                      }}>
                        {matchedMoodLabels.length > 0 && (
                          <span>Matches: {matchedMoodLabels.join(' · ')}</span>
                        )}
                        {discoveryChipLabel && (
                          <span style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            padding: '2px 8px',
                            borderRadius: '999px',
                            background: homeLocalEats ? '#FFF1F3' : '#F3F4F6',
                            color: homeLocalEats ? '#D70466' : '#111318',
                            fontSize: '11px',
                            fontWeight: 700
                          }}>
                            {discoveryChipLabel}
                          </span>
                        )}
                      </div>
                    )}

                    <p style={{
                      fontSize: '13.5px',
                      color: '#4B5563',
                      lineHeight: 1.55,
                      margin: '0 0 12px 0'
                    }}>
                      {drop.tagline}
                    </p>

                    {trendMeta?.topLivePulses?.length > 0 && (
                      <div className="abnb-home-card-trends" aria-label={`Trending in ${drop.name}`}>
                        <span className="abnb-home-card-trends-label">
                          <span className="abnb-home-pulse-dot" aria-hidden="true" />
                          <span>Trending</span>
                        </span>
                        {trendMeta.topLivePulses.map((t) => {
                          const chipParams = new URLSearchParams(carryParams);
                          chipParams.set('vibe', t.tagId);
                          return (
                            <Link
                              key={t.tagId}
                              to={`${drop.guideUrl}?${chipParams.toString()}`}
                              className="abnb-home-card-trend-chip"
                              onClick={() =>
                                trackCoreFunnelEvent('home_trending_chip_click', {
                                  neighbourhood: drop.id,
                                  trend_tag: t.tagId,
                                  trend_entity_id: t.trendEntityId,
                                  local_label: t.displayLabel,
                                  source: 'home_neighbourhood_card'
                                })
                              }
                            >
                              {t.displayLabel}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Clean Single Action Bar */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                    paddingTop: '14px',
                    borderTop: '1px solid rgba(17, 19, 24, 0.08)'
                  }}>
                    <Link
                      to={drop.matchUrl}
                      style={{
                        background: 'linear-gradient(135deg, #FF5733 0%, #E11D74 52%, #4F46E5 100%)',
                        color: '#FFFFFF',
                        padding: '9px 16px',
                        borderRadius: '999px',
                        fontSize: '12.5px',
                        fontWeight: 700,
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        boxShadow: '0 6px 16px rgba(225, 29, 116, 0.2)',
                        transition: 'opacity 0.2s ease'
                      }}
                    >
                      <span>Vibe Match</span>
                      <ArrowRight size={13} />
                    </Link>

                    <Link
                      to={guideHref}
                      style={{
                        color: '#4F46E5',
                        fontSize: '12.5px',
                        fontWeight: 700,
                        textDecoration: 'none',
                        padding: '6px 4px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      <span>Explore guide</span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* OPTION 2: DEDICATED TRENDING ACROSS LONDON RIGHT NOW VISUAL RAIL */}
      {londonLivePulseCards.length > 0 && (
        <section
          id="london-live-trends"
          aria-label="Trending Across London Right Now"
          className="abnb-home-pulse-section"
        >
          <div className="abnb-home-pulse-header">
            <div>
              <div className="abnb-home-pulse-eyebrow">
                <span className="abnb-home-pulse-dot" aria-hidden="true" />
                <span>Live London Pulse · {homePeriodLabel} · Powered by Atmosvibe</span>
              </div>
              <h2 className="abnb-home-pulse-heading">Trending across London right now</h2>
              <p className="abnb-home-pulse-subtitle">
                Real-time search, AI &amp; local demand signals — tap any moment to jump straight into matching stays, bars &amp; tours.
              </p>
            </div>

            <div className="abnb-home-pulse-arrows" aria-label="Scroll trending moments">
              <button
                type="button"
                className="abnb-home-pulse-arrow-btn"
                aria-label="Previous trending moments"
                onClick={() => scrollTrendRail(-1)}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                className="abnb-home-pulse-arrow-btn"
                aria-label="Next trending moments"
                onClick={() => scrollTrendRail(1)}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <div ref={trendRailRef} className="abnb-home-trend-rail">
            {londonLivePulseCards.map((card) => {
              const cardParams = new URLSearchParams(baseCarryParams);
              cardParams.set('vibe', card.leadTrend.tagId);
              const badgeLabel = card.leadTrend.velocity === 'rising' ? 'RISING' : 'LIVE';
              return (
                <Link
                  key={card.drop.id}
                  to={`${card.drop.guideUrl}?${cardParams.toString()}`}
                  className="abnb-home-trend-card"
                  data-home-trend-hub={card.drop.id}
                  data-home-trend-tag={card.leadTrend.tagId}
                  onClick={() =>
                    trackCoreFunnelEvent('home_trending_card_click', {
                      neighbourhood: card.drop.id,
                      trend_tag: card.leadTrend.tagId,
                      trend_entity_id: card.leadTrend.trendEntityId,
                      local_label: card.leadTrend.displayLabel,
                      source: 'home_trending_rail'
                    })
                  }
                >
                  <div className="abnb-home-trend-card-media">
                    <img
                      src={card.leadTrend.tilePhoto || card.drop.photo}
                      alt={`${card.leadTrend.displayLabel} — ${card.drop.name}`}
                      loading="lazy"
                    />
                    <div className="abnb-home-trend-media-scrim" />
                    <span className="abnb-home-trend-badge-left">
                      <span className="abnb-home-pulse-dot" aria-hidden="true" />
                      <span>{badgeLabel} · {card.shortPostcode}</span>
                    </span>
                    <span className="abnb-home-trend-badge-right">{card.drop.name}</span>
                  </div>

                  <div className="abnb-home-trend-card-body">
                    <div>
                      <h3 className="abnb-home-trend-card-title">{card.leadTrend.displayLabel}</h3>
                      <p className="abnb-home-trend-card-anchor">{card.leadTrend.displayAnchor}</p>
                    </div>

                    <div className="abnb-home-trend-card-footer">
                      <span className="abnb-home-trend-card-meta">
                        {card.staysCount} stays · {card.diningCount} bars
                      </span>
                      <span className="abnb-home-trend-card-cta">
                        <span>Explore vibe</span>
                        <ArrowRight size={12} />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* SECTION 2: VIBE WALK SPOTLIGHT (BRIGHT EDITORIAL SHELL + CRISP PHOTO CARDS) */}
      <section aria-label="South Bank Vibe Walk Stylized 3D Spotlight" style={{ padding: '12px 20px 68px 20px', maxWidth: '1160px', margin: '0 auto' }}>
        <div
          style={{
            borderRadius: '24px',
            background: 'linear-gradient(145deg, #FFFFFF 0%, #FFF9F7 56%, #F5F3FF 100%)',
            border: '1px solid rgba(17, 19, 24, 0.10)',
            padding: 'clamp(22px, 3.8vw, 38px)',
            boxShadow: '0 12px 32px rgba(17, 19, 24, 0.05)'
          }}
        >
          {/* Top Split Editorial Header + Sunlit South Bank Frame */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '24px',
              alignItems: 'center',
              marginBottom: '24px'
            }}
          >
            <div>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '10.5px',
                  fontWeight: 800,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#4F46E5',
                  background: '#EEF2FF',
                  border: '1px solid #C7D2FE',
                  borderRadius: '999px',
                  padding: '4px 12px',
                  marginBottom: '12px'
                }}
              >
                South Bank Vibe Walk · Stylized 3D
              </span>

              <h2
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: 'clamp(26px, 3.3vw, 38px)',
                  fontWeight: 700,
                  lineHeight: 1.12,
                  margin: '0 0 12px 0',
                  letterSpacing: '-0.025em',
                  color: '#111318',
                  textWrap: 'balance'
                }}
              >
                Don’t just scroll photos. <em style={{ fontStyle: 'italic', fontWeight: 600, color: '#E11D74' }}>Walk the hotel &amp; street</em>
              </h2>

              <p style={{ fontSize: '14.5px', color: '#4B5563', lineHeight: 1.6, margin: '0 0 20px 0', maxWidth: '560px' }}>
                Step inside the <strong style={{ color: '#111318', fontWeight: 700 }}>South Bank neighbourhood</strong> and actually see what’s trending — explore <strong style={{ color: '#111318', fontWeight: 700 }}>Sea Containers London’s public spaces</strong> and 4 real stops along the river before you book.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => openHome3DScene('sea-containers-lobby', 'home_primary_cta')}
                  style={{
                    background: 'linear-gradient(135deg, #FF5733 0%, #E11D74 52%, #4F46E5 100%)',
                    color: '#FFFFFF',
                    padding: '11px 22px',
                    borderRadius: '999px',
                    fontSize: '13.5px',
                    fontWeight: 700,
                    border: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    boxShadow: '0 8px 20px rgba(225, 29, 116, 0.24)',
                    cursor: 'pointer',
                    fontFamily: 'inherit'
                  }}
                >
                  <span>Step Inside South Bank 3D</span>
                  <ArrowRight size={15} />
                </button>
                <Link
                  to="/destinations/london/south-bank"
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid rgba(17, 19, 24, 0.14)',
                    color: '#111318',
                    padding: '11px 20px',
                    borderRadius: '999px',
                    fontSize: '13.5px',
                    fontWeight: 700,
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center'
                  }}
                >
                  See All 4 South Bank Stays
                </Link>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openHome3DScene('sea-containers-lobby', 'home_hero_frame')}
              aria-label="Open interactive 3D South Bank Vibe Walk"
              style={{
                position: 'relative',
                width: '100%',
                borderRadius: '18px',
                overflow: 'hidden',
                border: '1px solid rgba(17, 19, 24, 0.12)',
                aspectRatio: '16 / 10',
                background: '#E5E7EB',
                boxShadow: '0 8px 24px rgba(17, 19, 24, 0.08)',
                padding: 0,
                display: 'block',
                textAlign: 'left',
                cursor: 'pointer',
                fontFamily: 'inherit'
              }}
            >
              <img
                src="/media/southbank/southbank-hero-sunlit.jpg?v=3"
                alt="Sunlit South Bank riverfront terrace and green Queen's Walk promenade in London"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block'
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, transparent 52%, rgba(5, 11, 20, 0.54) 100%)',
                  pointerEvents: 'none'
                }}
              />
              <span
                style={{
                  position: 'absolute',
                  top: '12px',
                  left: '12px',
                  background: 'rgba(255, 255, 255, 0.94)',
                  color: '#111318',
                  border: '1px solid rgba(17, 19, 24, 0.10)',
                  borderRadius: '999px',
                  padding: '4px 11px',
                  fontSize: '11px',
                  fontWeight: 700,
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                  boxShadow: '0 4px 12px rgba(17, 19, 24, 0.12)'
                }}
              >
                Live SE1 · 4 Public 3D Stops
              </span>

              <span
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '4px 10px',
                  borderRadius: '999px',
                  background: 'rgba(5, 11, 20, 0.78)',
                  border: '1px solid rgba(245, 158, 11, 0.68)',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                  color: '#FFFFFF',
                  fontSize: '10px',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase'
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: '#f59e0b',
                    boxShadow: '0 0 8px rgba(245, 158, 11, 0.9)'
                  }}
                />
                <span>Real Vibe · 360°</span>
              </span>

              {/* Overlaid Travelvrse 3D Movement Joystick + Interactive Walk HUD Cue */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '14px',
                  left: '14px',
                  zIndex: 3,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  pointerEvents: 'none'
                }}
              >
                <div
                  aria-hidden="true"
                  style={{
                    width: '58px',
                    height: '58px',
                    borderRadius: '50%',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'rgba(5, 11, 20, 0.78)',
                    border: '1.5px solid rgba(0, 229, 255, 0.92)',
                    boxShadow: '0 8px 22px rgba(0, 0, 0, 0.42), inset 0 0 12px rgba(0, 229, 255, 0.24)',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                    flexShrink: 0
                  }}
                >
                  <span style={{ position: 'absolute', top: '4px', left: '50%', transform: 'translateX(-50%)', fontSize: '7px', lineHeight: 1, color: '#00e5ff' }}>▲</span>
                  <span style={{ position: 'absolute', bottom: '4px', left: '50%', transform: 'translateX(-50%)', fontSize: '7px', lineHeight: 1, color: '#00e5ff' }}>▼</span>
                  <span style={{ position: 'absolute', left: '5px', top: '50%', transform: 'translateY(-50%)', fontSize: '7px', lineHeight: 1, color: '#00e5ff' }}>◄</span>
                  <span style={{ position: 'absolute', right: '5px', top: '50%', transform: 'translateY(-50%)', fontSize: '7px', lineHeight: 1, color: '#00e5ff' }}>►</span>
                  <div
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      background: 'radial-gradient(circle at 35% 35%, #ffffff 0%, #00e5ff 74%)',
                      boxShadow: '0 0 12px rgba(0, 229, 255, 0.85), 0 2px 6px rgba(0, 0, 0, 0.4)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#050b14" strokeWidth="2.6">
                      <circle cx="12" cy="12" r="3" />
                      <path d="M12 2v4M12 18v4M2 12h4M18 12h4" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 11px',
                    borderRadius: '999px',
                    background: 'rgba(5, 11, 20, 0.78)',
                    border: '1px solid rgba(0, 229, 255, 0.45)',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                    color: '#FFFFFF',
                    fontSize: '10.5px',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    whiteSpace: 'nowrap',
                    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.32)'
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      background: '#00e5ff',
                      boxShadow: '0 0 8px rgba(0, 229, 255, 0.9)',
                      flexShrink: 0
                    }}
                  />
                  <span>Walk in 3D · Drag or Move</span>
                </span>
              </div>
            </button>
          </div>

          {/* 4 CRISP WHITE EDITORIAL 3D STOP CARDS (NO HOTEL BEDROOMS, NO FUZZY BORDERS) */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(145px, 1fr))',
              gap: '14px'
            }}
          >
            {[
              { num: '01', name: 'Nautical Lobby', note: 'Tom Dixon hull & bar', sceneKey: 'sea-containers-lobby', img: '/media/southbank/teleport/sea-containers_experience_2_preview.jpg?v=2' },
              { num: '02', name: 'Agua Spa', note: 'Subterranean calm sanctuary', sceneKey: 'sea-containers-agua-spa', img: '/media/southbank/teleport/sea-containers_experience_4_preview.jpg?v=2' },
              { num: '03', name: 'Tate Modern', note: 'Turbine Hall & river', sceneKey: 'tate-modern', img: '/media/southbank/teleport/sea-containers_experience_3_preview.jpg?v=2' },
              { num: '04', name: 'Leake Street Arches', note: 'Legal street-art tunnel', sceneKey: 'leake-street', img: '/media/southbank/teleport/sea-containers_experience_5_preview.jpg?v=2' }
            ].map((stop) => (
              <button
                key={stop.num}
                type="button"
                onClick={() => openHome3DScene(stop.sceneKey, 'home_stop_card')}
                className="vibe-stop-card"
                style={{
                  position: 'relative',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  border: '1px solid rgba(17, 19, 24, 0.10)',
                  background: '#FFFFFF',
                  padding: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  textDecoration: 'none',
                  textAlign: 'left',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  boxShadow: '0 4px 14px rgba(17, 19, 24, 0.05)'
                }}
              >
                <div style={{ position: 'relative', width: '100%', height: '132px', overflow: 'hidden', background: '#F3F4F6' }}>
                  <img
                    src={stop.img}
                    alt={`${stop.name} preview`}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block'
                    }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      top: '10px',
                      left: '10px',
                      fontSize: '10px',
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      color: '#111318',
                      background: '#FFFFFF',
                      border: '1px solid rgba(17, 19, 24, 0.10)',
                      padding: '2px 8px',
                      borderRadius: '999px'
                    }}
                  >
                    {stop.num}
                  </span>
                  <span
                    style={{
                      position: 'absolute',
                      top: '10px',
                      right: '10px',
                      fontSize: '9.5px',
                      fontWeight: 800,
                      letterSpacing: '0.06em',
                      color: '#4F46E5',
                      background: '#EEF2FF',
                      border: '1px solid #C7D2FE',
                      padding: '2px 7px',
                      borderRadius: '999px'
                    }}
                  >
                    3D
                  </span>
                </div>

                <div style={{ padding: '12px 14px 14px 14px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between', gap: '6px' }}>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: 700, color: '#111318', lineHeight: 1.25 }}>
                      {stop.name}
                    </div>
                    <div style={{ fontSize: '12px', color: '#4B5563', marginTop: '3px', lineHeight: 1.4 }}>
                      {stop.note}
                    </div>
                  </div>
                  <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#4F46E5', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <span>Step Inside</span>
                    <ArrowRight size={12} />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: COMPACT CREATOR & PARTNER STRIP */}
      <section style={{ padding: '0 20px 80px 20px', maxWidth: '1160px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          <div style={{
            background: '#FFFFFF',
            border: '1px solid rgba(17, 19, 24, 0.08)',
            borderRadius: '20px',
            padding: '28px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '18px',
            boxShadow: '0 10px 30px rgba(17, 19, 24, 0.05)'
          }}>
            <div>
              <span style={{ fontSize: '11px', fontWeight: 700, color: '#E11D74', letterSpacing: '0.14em', textTransform: 'uppercase', display: 'inline-block' }}>
                For Local Scouts &amp; Creators
              </span>
              <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '24px', fontWeight: 700, margin: '10px 0 8px 0', color: '#111318', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
                Turn your neighbourhood taste into a live Vibe Match
              </h3>
              <p style={{ fontSize: '13.5px', color: '#374151', lineHeight: 1.6, margin: 0 }}>
                Curate local trade-offs, attach your handle to real stays and gems, and earn when travellers match and book through your drop.
              </p>
            </div>
            <Link to="/creator" style={{ fontSize: '13px', fontWeight: 700, color: '#E11D74', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <span>Explore Creator Program</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div style={{
            background: '#FFFFFF',
            border: '1px solid rgba(17, 19, 24, 0.08)',
            borderRadius: '20px',
            padding: '28px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '18px',
            boxShadow: '0 10px 30px rgba(17, 19, 24, 0.05)'
          }}>
            <div>
              <span style={{ fontSize: '11px', fontWeight: 700, color: '#4F46E5', letterSpacing: '0.14em', textTransform: 'uppercase', display: 'inline-block' }}>
                For Travel Brands &amp; DMOs
              </span>
              <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '24px', fontWeight: 700, margin: '10px 0 8px 0', color: '#111318', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
                Turn local sensory discovery into direct bookings
              </h3>
              <p style={{ fontSize: '13.5px', color: '#374151', lineHeight: 1.6, margin: 0 }}>
                Showcase your property with a Vibe Walk, capture verified demand signals, and guide high-intent guests straight to your direct booking flow.
              </p>
            </div>
            <Link to="/partner" style={{ fontSize: '13px', fontWeight: 700, color: '#4F46E5', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <span>Partner With Travelvrse</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* INLINE PREVIEW MODAL FOR UPCOMING LONDON NEIGHBOURHOODS (NO BACKEND REQUIRED) */}
      {previewDrop && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${previewDrop.name} Vibe Match Preview`}
          onClick={() => setPreviewDrop(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'rgba(17, 19, 24, 0.65)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '440px',
              borderRadius: '24px',
              overflow: 'hidden',
              background: '#FFFFFF',
              border: '1px solid rgba(17, 19, 24, 0.1)',
              boxShadow: '0 24px 64px rgba(17, 19, 24, 0.28)'
            }}
          >
            <div style={{
              position: 'relative',
              height: '180px',
              backgroundImage: `linear-gradient(180deg, rgba(17,19,24,0.08) 0%, rgba(17,19,24,0.88) 100%), url(${previewDrop.photo})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{
                  fontSize: '10.5px',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  color: '#111318',
                  background: 'rgba(255, 255, 255, 0.92)',
                  padding: '4px 10px',
                  borderRadius: '999px'
                }}>
                  {previewDrop.postcode} · {previewDrop.badge}
                </span>
                <button
                  type="button"
                  onClick={() => setPreviewDrop(null)}
                  aria-label="Close preview"
                  style={{
                    width: '32px',
                    height: '32px',
                    minHeight: 0,
                    minWidth: 0,
                    padding: 0,
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.92)',
                    border: '1px solid rgba(17,19,24,0.1)',
                    color: '#111318',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                  }}
                >
                  <X size={16} />
                </button>
              </div>
              <div>
                <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", margin: 0, fontSize: '26px', fontWeight: 600, color: '#ffffff' }}>
                  {previewDrop.name}
                </h3>
                <p style={{ margin: '4px 0 0 0', fontSize: '12.5px', color: 'rgba(255, 255, 255, 0.85)' }}>
                  {previewDrop.tagline}
                </p>
              </div>
            </div>

            <div style={{ padding: '18px 20px 22px 20px' }}>
              <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#4F46E5', marginBottom: '10px' }}>
                4 Planned Vibe Match Beats
              </div>
              <div style={{ display: 'grid', gap: '8px', marginBottom: '18px' }}>
                {previewDrop.previewBeats.map((beat, idx) => (
                  <div
                    key={beat}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      background: '#FAF9F6',
                      border: '1px solid rgba(17, 19, 24, 0.08)',
                      borderRadius: '12px',
                      padding: '10px 12px',
                      fontSize: '12.5px',
                      fontWeight: 700,
                      color: '#111318'
                    }}
                  >
                    <span style={{ color: '#4F46E5', fontSize: '11px' }}>0{idx + 1}</span>
                    <span>{beat}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => toggleSave(previewDrop.id)}
                  style={{
                    flex: 1,
                    background: savedIds.includes(previewDrop.id) ? '#FDF2F8' : '#FFFFFF',
                    border: savedIds.includes(previewDrop.id) ? '1px solid #F9A8D4' : '1px solid #D1D5DB',
                    color: savedIds.includes(previewDrop.id) ? '#9D174D' : '#111318',
                    padding: '11px 14px',
                    borderRadius: '999px',
                    fontSize: '12.5px',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  {savedIds.includes(previewDrop.id) ? '♥ Saved to My Drops' : '♡ Save This Drop'}
                </button>
                <Link
                  to="/vibe-match/south-bank"
                  onClick={() => setPreviewDrop(null)}
                  style={{
                    flex: 1,
                    background: 'linear-gradient(135deg, #FF5733 0%, #E11D74 52%, #4F46E5 100%)',
                    color: '#FFFFFF',
                    padding: '11px 14px',
                    borderRadius: '999px',
                    fontSize: '12.5px',
                    fontWeight: 700,
                    textDecoration: 'none',
                    textAlign: 'center',
                    boxShadow: '0 6px 16px rgba(225, 29, 116, 0.22)'
                  }}
                >
                  Try South Bank Live →
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      <StepInside3DModal
        isOpen={home3DModal.isOpen}
        scene={home3DModal.scene}
        context="hub"
        hoodSlug="south-bank"
        hoodName="South Bank"
        onClose={() => setHome3DModal({ isOpen: false, scene: null })}
      />
    </div>
  );
}
