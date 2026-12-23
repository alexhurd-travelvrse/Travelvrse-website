// src/components/MobileVibeConfirmDeck.jsx
// Unified Mobile-First Confirmation Deck (4 Horizontal 86vw Snap Cards):
//   1. Vibe (Persona + Non-Bookable Gem)
//   2. Stay (Vibe-Ordered Nuitée Photo Carousel + Live Rates)
//   3. Tour (Matched Local Walk / Experience)
//   4. Music (Dedicated Neighbourhood Spotify Soundtrack)
// Built to spec: 86vw peek-card layout, 220px Stories photo stage, WCAG AA+ type scale,
// universal 42x42 Heart + double-tap-to-like, and structured Atmosvibe intent telemetry.

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  RefreshCw,
  Calendar,
  Play,
  Pause,
  ExternalLink,
  Share2,
  Check,
  X,
  HelpCircle,
  Box,
  Sparkles,
  Bookmark
} from 'lucide-react';
import { useSpotifyPlayer } from '../context/SpotifyPlayerContext';
import { normalizeSoundtrackCityKey, resolveVibeSoundtrack, triggerVibeHaptic } from '../services/vibeSoundtrackService';
import { buildNuiteeStorefrontUrl, rankPhotosByVibe } from '../services/nuiteeLiveFeedService';
import { trackCoreFunnelEvent } from '../services/vibeIntentTelemetry';
import { writeAtmosvibeIntent } from '../services/atmosvibeIntentService';
import { enrichToursWithBookingAndTrends } from '../data/londonExperiencesBookingRegistry';
import { buildTourBookingUrl, trackTourBookingClick } from '../services/experienceBookingService';

const DECK_TABS = [
  { idx: 0, label: '1. Vibe' },
  { idx: 1, label: '2. Stay' },
  { idx: 2, label: '3. Tour' },
  { idx: 3, label: '4. Music' }
];

const CLAMP_2 = {
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden'
};

const CLAMP_3 = {
  display: '-webkit-box',
  WebkitLineClamp: 3,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden'
};

function getBagKey(slug) {
  return `travelvrse_trip_bag_v1_${slug}`;
}

/**
 * Reusable 220px Stories-style photo stage with:
 * - Left / Right tap zones to browse multi-photo carousels
 * - Top progress segments + 1/N counter pill
 * - Top-left 11px uppercase Category + Match pill
 * - Top-right 42x42px Heart button + Double-tap-to-like with burst animation
 */
function StoriesPhotoStage({
  photos = [],
  photoIdx = 0,
  onChangePhoto,
  categoryPill,
  pillAccent = '#34d399',
  isLiked,
  onToggleLike,
  onDoubleTapLike,
  altText
}) {
  const lastTapRef = useRef(0);
  const [showBurst, setShowBurst] = useState(false);

  const safePhotos = photos.length > 0 ? photos : [{ url: '/media/southbank/pull-rooftop-buzz.jpg?v=2' }];
  const activeIdx = photoIdx % safePhotos.length;
  const activeUrl = safePhotos[activeIdx]?.url || safePhotos[0]?.url;

  const handleStageTap = (e) => {
    const now = Date.now();
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / Math.max(1, rect.width);

    if (now - lastTapRef.current < 280) {
      lastTapRef.current = 0;
      setShowBurst(true);
      setTimeout(() => setShowBurst(false), 520);
      if (typeof onDoubleTapLike === 'function') onDoubleTapLike();
      return;
    }
    lastTapRef.current = now;

    if (safePhotos.length > 1) {
      if (relX < 0.36) {
        triggerVibeHaptic('tap');
        onChangePhoto((activeIdx - 1 + safePhotos.length) % safePhotos.length);
      } else if (relX > 0.64) {
        triggerVibeHaptic('tap');
        onChangePhoto((activeIdx + 1) % safePhotos.length);
      }
    }
  };

  return (
    <div
      onClick={handleStageTap}
      style={{
        position: 'relative',
        height: '220px',
        width: '100%',
        overflow: 'hidden',
        background: '#070e1a',
        flexShrink: 0,
        userSelect: 'none',
        WebkitUserSelect: 'none',
        cursor: safePhotos.length > 1 ? 'pointer' : 'default'
      }}
    >
      <img
        src={activeUrl}
        alt={altText}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block'
        }}
      />
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(180deg, rgba(5,11,20,0.48) 0%, rgba(5,11,20,0.05) 40%, rgba(11,19,34,0.88) 100%)',
        pointerEvents: 'none'
      }} />

      {/* Instagram Stories-style top progress segments */}
      {safePhotos.length > 1 && (
        <div style={{
          position: 'absolute',
          top: '8px',
          left: '12px',
          right: '12px',
          display: 'flex',
          gap: '4px',
          zIndex: 6,
          pointerEvents: 'none'
        }}>
          {safePhotos.slice(0, 6).map((_, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: '2.5px',
                borderRadius: '999px',
                background: i === (activeIdx % Math.min(6, safePhotos.length)) ? '#ffffff' : 'rgba(255,255,255,0.3)'
              }}
            />
          ))}
        </div>
      )}

      {/* Top-Left Category + Match Pill (11px · 800 uppercase) */}
      <span style={{
        position: 'absolute',
        top: safePhotos.length > 1 ? '18px' : '12px',
        left: '12px',
        zIndex: 7,
        fontSize: '11px',
        fontWeight: 800,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        color: pillAccent,
        background: 'rgba(5, 11, 20, 0.78)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        border: '1px solid rgba(255, 255, 255, 0.16)',
        padding: '4px 9px',
        borderRadius: '999px',
        maxWidth: 'calc(100% - 76px)',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
        pointerEvents: 'none'
      }}>
        {categoryPill}
      </span>

      {/* Top-Right Universal 42x42px Heart Button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onToggleLike();
        }}
        aria-label={isLiked ? 'Remove from saved' : 'Save to My Trip'}
        style={{
          position: 'absolute',
          top: safePhotos.length > 1 ? '16px' : '10px',
          right: '10px',
          zIndex: 8,
          width: '42px',
          height: '42px',
          borderRadius: '50%',
          background: isLiked ? 'rgba(244, 63, 94, 0.92)' : 'rgba(5, 11, 20, 0.72)',
          border: isLiked ? '1px solid rgba(255, 255, 255, 0.45)' : '1px solid rgba(255, 255, 255, 0.22)',
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)'
        }}
      >
        <Heart size={18} fill={isLiked ? '#ffffff' : 'none'} />
      </button>

      {/* Bottom-Right Photo Counter Pill (1/5) */}
      {safePhotos.length > 1 && (
        <span style={{
          position: 'absolute',
          right: '12px',
          bottom: '10px',
          zIndex: 7,
          fontSize: '11px',
          fontWeight: 700,
          color: '#ffffff',
          background: 'rgba(5, 11, 20, 0.74)',
          border: '1px solid rgba(255, 255, 255, 0.16)',
          padding: '3px 8px',
          borderRadius: '999px',
          pointerEvents: 'none'
        }}>
          {activeIdx + 1}/{safePhotos.length}
        </span>
      )}

      {/* Double-Tap Heart Burst */}
      {showBurst && (
        <div style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 12,
          pointerEvents: 'none'
        }}>
          <div style={{
            width: '68px',
            height: '68px',
            borderRadius: '50%',
            background: 'rgba(244, 63, 94, 0.9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 32px rgba(244, 63, 94, 0.65)'
          }}>
            <Heart size={32} color="#ffffff" fill="#ffffff" />
          </div>
        </div>
      )}
    </div>
  );
}

export default function MobileVibeConfirmDeck({
  slug,
  cityKey,
  cityName,
  postcode,
  matchSlug,
  picks = [],
  gems = [],
  stays = [],
  tours = [],
  faqs = [],
  heroPhoto = '/media/southbank/pull-rooftop-buzz.jpg?v=2',
  liveHotelsById = {},
  tripContext,
  loadingRates = false,
  onUpdateTrip
}) {
  const spotifyPlayer = useSpotifyPlayer();
  const trackRef = useRef(null);
  const [activeCardIdx, setActiveCardIdx] = useState(0);

  // Swap & Photo indices per card
  const [gemIdx, setGemIdx] = useState(0);
  const [gemPhotoIdx, setGemPhotoIdx] = useState(0);
  const [stayIdx, setStayIdx] = useState(0);
  const [stayPhotoIdx, setStayPhotoIdx] = useState(0);
  const [tourIdx, setTourIdx] = useState(0);
  const [tourPhotoIdx, setTourPhotoIdx] = useState(0);
  const [musicMoodOverride, setMusicMoodOverride] = useState(null);

  // Compact modals / sheets (keep card heights strictly fixed)
  const [showRatesSheet, setShowRatesSheet] = useState(false);
  const [showTourSheet, setShowTourSheet] = useState(false);
  const [showSavedSheet, setShowSavedSheet] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState(-1);

  // Saved trip bag persisted in localStorage
  const [savedItems, setSavedItems] = useState(() => {
    try {
      const raw = localStorage.getItem(getBagKey(slug));
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {}
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(getBagKey(slug), JSON.stringify(savedItems));
    } catch (_) {}
  }, [slug, savedItems]);

  // Activate persistent neighbourhood soundtrack on mount (never restarts if already playing same hood)
  useEffect(() => {
    if (spotifyPlayer && cityKey) {
      spotifyPlayer.activateNeighbourhood(cityKey, { autoOpenDesktop: false });
    }
  }, [cityKey, spotifyPlayer]);

  // Auto-tuck bottom PersistentSpotifyDock whenever Card 4 (Music) is snapped into view
  useEffect(() => {
    if (!spotifyPlayer?.setIsMusicCardActive) return;
    spotifyPlayer.setIsMusicCardActive(activeCardIdx === 3);
    return () => {
      spotifyPlayer.setIsMusicCardActive(false);
    };
  }, [activeCardIdx, spotifyPlayer]);

  // Build concise human "Why Chosen" phrase from the user's 4 Vibe Match picks
  const pickLabels = useMemo(
    () => (Array.isArray(picks) ? picks.map((p) => p?.label).filter(Boolean) : []),
    [picks]
  );
  const pickPairPhrase = pickLabels.length >= 2
    ? `${pickLabels[0]} + ${pickLabels[1]}`
    : (pickLabels[0] || `${cityName} local rhythm`);
  const pickEveningPhrase = pickLabels.length >= 4
    ? `${pickLabels[2]} + ${pickLabels[3]}`
    : pickPairPhrase;

  // Card 1: Active Free Local Gem
  const safeGems = gems.length > 0 ? gems : [{
    id: `${slug}-gem-fallback`,
    name: `${cityName} Insider Walk`,
    badge: 'Local Secret',
    walkTime: '2 min off the main strip',
    desc: `Independent local character in ${cityName} (${postcode}).`,
    image: heroPhoto
  }];
  const activeGem = safeGems[gemIdx % safeGems.length];
  const gemPhotos = useMemo(() => {
    const arr = [];
    if (activeGem?.image) arr.push({ url: activeGem.image, caption: activeGem.name });
    picks.forEach((p) => {
      if (p?.photo && !arr.some((x) => x.url === p.photo)) {
        arr.push({ url: p.photo, caption: p.label });
      }
    });
    return arr.slice(0, 5);
  }, [activeGem, picks]);

  // Card 2: Active Boutique Stay (vibe-ordered Nuitée photos)
  const safeStays = stays.length > 0 ? stays : [];
  const activeStay = safeStays[stayIdx % Math.max(1, safeStays.length)] || null;
  const stayLive = activeStay ? (liveHotelsById?.[activeStay.id] || {}) : {};
  const stayPhotos = useMemo(() => {
    if (!activeStay) return [{ url: heroPhoto }];
    const rawPhotos = Array.isArray(stayLive.photos) && stayLive.photos.length > 0
      ? stayLive.photos
      : (Array.isArray(activeStay.photos) && activeStay.photos.length > 0
        ? activeStay.photos
        : [{ url: activeStay.image || heroPhoto, caption: activeStay.name }]);
    const ranked = rankPhotosByVibe(rawPhotos, picks);
    return (ranked.length > 0 ? ranked : rawPhotos).slice(0, 6);
  }, [activeStay, stayLive.photos, picks, heroPhoto]);
  const stayRate = stayLive.liveRate || stayLive.retailRate || activeStay?.indicativeRate || activeStay?.fallbackRetail || 225;
  const stayIsLive = Boolean(stayLive.isLiveRate || stayLive.liveRate || stayLive.retailRate);

  // Card 3: Active Tour / Experience
  const safeTours = tours.length > 0 ? tours : [{
    id: `${slug}-tour-fallback`,
    name: `${cityName} Self-Guided Audio Trail`,
    category: 'Local Walk',
    duration: '75 mins · Self-Guided',
    price: 16,
    whyShort: `Links the quietest side streets and architectural highlights of ${cityName}.`,
    image: heroPhoto
  }];
  const activeTour = safeTours[tourIdx % safeTours.length];
  const tourPhotos = useMemo(() => {
    const arr = [];
    if (activeTour?.image) arr.push({ url: activeTour.image, caption: activeTour.name });
    safeGems.forEach((g) => {
      if (g?.image && !arr.some((x) => x.url === g.image)) arr.push({ url: g.image, caption: g.name });
    });
    return arr.slice(0, 4);
  }, [activeTour, safeGems]);

  // Card 4: Dedicated Neighbourhood Spotify Soundtrack
  const baseSoundtrack = useMemo(() => resolveVibeSoundtrack(cityKey || slug, picks), [cityKey, slug, picks]);
  const activeMood = musicMoodOverride || spotifyPlayer?.activeMood || baseSoundtrack.mood || 'buzz';
  const activeSoundtrack = useMemo(() => {
    const synPicks = activeMood === 'calm' ? [{ side: 'left' }] : [{ side: 'right' }, { side: 'right' }];
    return resolveVibeSoundtrack(cityKey || slug, synPicks);
  }, [cityKey, slug, activeMood]);
  const musicItemId = `music_${cityKey || slug}_${activeMood}`;

  // Universal Like handler with Haptics + localStorage + Structured Atmosvibe Telemetry
  const handleToggleLike = (itemId, meta, forceKeep = false) => {
    triggerVibeHaptic('tap');
    setSavedItems((prev) => {
      const exists = prev.some((x) => (typeof x === 'string' ? x === itemId : x.id === itemId));
      if (exists && forceKeep) return prev;

      const nextAction = exists ? 'unliked' : 'liked';
      const payload = {
        neighbourhood: slug,
        cardType: meta.cardType,
        itemId,
        swapIndex: meta.swapIndex || 0,
        photoIndexViewed: meta.photoIndexViewed || 0
      };
      trackCoreFunnelEvent(exists ? 'confirm_card_unliked' : 'confirm_card_liked', payload);

      if (!exists) {
        try {
          writeAtmosvibeIntent({
            location: { neighbourhoodId: cityKey || slug, city: 'london', neighbourhood: slug, postcode },
            tier: 'tier1_solo',
            attribution: { source: 'mobile_confirm_deck', creatorHandle: null, partnerId: null },
            categorySignals: { [meta.cardType]: itemId, action: nextAction, swapIndex: meta.swapIndex || 0 },
            tripIntent: tripContext || null
          });
        } catch (_) {}
      }

      if (exists) {
        return prev.filter((x) => (typeof x === 'string' ? x !== itemId : x.id !== itemId));
      }
      return [...prev, { id: itemId, title: meta.title, cardType: meta.cardType, badge: meta.badge }];
    });
  };

  const isItemLiked = (itemId) => savedItems.some((x) => (typeof x === 'string' ? x === itemId : x.id === itemId));

  // Scroll sync between 4 horizontal snap cards & top sticky segmented pill bar
  const handleDeckScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const cardStep = Math.min(360, window.innerWidth * 0.86) + 12;
    const idx = Math.max(0, Math.min(3, Math.round(el.scrollLeft / Math.max(1, cardStep))));
    if (idx !== activeCardIdx) setActiveCardIdx(idx);
  };

  const jumpToCard = (idx) => {
    triggerVibeHaptic('tap');
    setActiveCardIdx(idx);
    const el = trackRef.current;
    if (!el) return;
    const cardStep = Math.min(360, window.innerWidth * 0.86) + 12;
    el.scrollTo({ left: idx * cardStep, behavior: 'smooth' });
  };

  const handleShareShortlist = () => {
    triggerVibeHaptic('complete');
    const lines = savedItems.length > 0
      ? savedItems.map((x) => `♥ ${typeof x === 'string' ? x : x.title}`)
      : [`♥ ${activeGem.name}`, ...(activeStay ? [`♥ ${activeStay.name}`] : []), `♥ ${activeTour.name}`];
    const text = `My ${cityName} (${postcode}) Vibe Shortlist:\n${lines.join('\n')}\n→ https://www.travelvrse.com/destinations/london/${slug}`;
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).catch(() => {});
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
    trackCoreFunnelEvent('confirm_deck_shared', { neighbourhood: slug, savedCount: savedItems.length });
  };

  const cardShellStyle = {
    flex: '0 0 86vw',
    maxWidth: '360px',
    height: '488px',
    scrollSnapAlign: 'start',
    background: '#0b1322',
    border: '1px solid rgba(255, 255, 255, 0.11)',
    borderRadius: '22px',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '0 18px 42px rgba(0, 0, 0, 0.5)',
    boxSizing: 'border-box'
  };

  const bodyWrapStyle = {
    flex: 1,
    padding: '13px 14px 14px 14px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    boxSizing: 'border-box',
    overflow: 'hidden'
  };

  const whyCalloutStyle = (accentColor) => ({
    fontSize: '13.5px',
    fontWeight: 600,
    lineHeight: 1.4,
    color: '#e2e8f0',
    borderLeft: `2px solid ${accentColor}`,
    paddingLeft: '9px',
    margin: '6px 0 8px 0',
    ...CLAMP_3
  });

  const swapBtnStyle = {
    minHeight: '44px',
    padding: '0 12px',
    borderRadius: '12px',
    background: 'rgba(255, 255, 255, 0.07)',
    border: '1px solid rgba(255, 255, 255, 0.16)',
    color: '#e2e8f0',
    fontSize: '13px',
    fontWeight: 800,
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    whiteSpace: 'nowrap'
  };

  const primaryBtnStyle = {
    minHeight: '44px',
    flex: 1,
    padding: '0 12px',
    borderRadius: '12px',
    background: '#ffffff',
    border: 'none',
    color: '#070d19',
    fontSize: '13.5px',
    fontWeight: 800,
    textDecoration: 'none',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    whiteSpace: 'nowrap'
  };

  return (
    <div style={{ width: '100%', paddingBottom: '76px', fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif" }}>
      <style>{`
        .tv-snap-deck::-webkit-scrollbar { display: none; }
      `}</style>

      {/* STICKY COMPACT TOP SEGMENTED PILL BAR (34px HEIGHT) */}
      <div style={{
        position: 'sticky',
        top: '56px',
        zIndex: 50,
        background: 'rgba(5, 11, 20, 0.92)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        padding: '8px 14px 10px 14px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.07)',
        marginBottom: '12px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', minWidth: 0 }}>
            <span style={{ fontSize: '13px', fontWeight: 800, color: '#ffffff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {cityName} ({postcode})
            </span>
            <Link
              to={`/vibe-match/${matchSlug || slug}?autostart=1`}
              style={{ fontSize: '11px', fontWeight: 700, color: '#7dd3fc', textDecoration: 'none', flexShrink: 0 }}
            >
              · Replay
            </Link>
          </div>

          <button
            type="button"
            onClick={() => {
              triggerVibeHaptic('tap');
              setShowSavedSheet(true);
            }}
            style={{
              height: '28px',
              padding: '0 10px',
              borderRadius: '999px',
              background: savedItems.length > 0 ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255, 255, 255, 0.07)',
              border: savedItems.length > 0 ? '1px solid rgba(52, 211, 153, 0.5)' : '1px solid rgba(255, 255, 255, 0.14)',
              color: savedItems.length > 0 ? '#6ee7b7' : '#cbd5e1',
              fontSize: '11.5px',
              fontWeight: 800,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              flexShrink: 0
            }}
          >
            <Bookmark size={11} />
            <span>Saved ({savedItems.length})</span>
          </button>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '4px',
          height: '34px',
          background: 'rgba(15, 23, 42, 0.9)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '999px',
          padding: '3px',
          boxSizing: 'border-box'
        }}>
          {DECK_TABS.map((t) => {
            const active = activeCardIdx === t.idx;
            return (
              <button
                key={t.idx}
                type="button"
                onClick={() => jumpToCard(t.idx)}
                style={{
                  border: 'none',
                  borderRadius: '999px',
                  background: active ? '#ffffff' : 'transparent',
                  color: active ? '#070d19' : '#94a3b8',
                  fontSize: '11.5px',
                  fontWeight: 800,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4 HORIZONTAL 86vw SNAP CARDS (~10% RIGHT PEEK) */}
      <div
        ref={trackRef}
        onScroll={handleDeckScroll}
        className="tv-snap-deck"
        style={{
          display: 'flex',
          gap: '12px',
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          scrollPaddingLeft: '16px',
          padding: '0 16px 8px 16px',
          WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none'
        }}
      >
        {/* CARD 1: YOUR VIBE (PERSONA + TOP NON-BOOKABLE LOCAL GEM) */}
        <article style={cardShellStyle}>
          <StoriesPhotoStage
            photos={gemPhotos}
            photoIdx={gemPhotoIdx}
            onChangePhoto={setGemPhotoIdx}
            categoryPill={`FREE LOCAL GEM · #${(gemIdx % safeGems.length) + 1} MATCH`}
            pillAccent="#34d399"
            isLiked={isItemLiked(activeGem.id)}
            onToggleLike={() => handleToggleLike(activeGem.id, {
              cardType: 'vibe_gem',
              swapIndex: gemIdx,
              photoIndexViewed: gemPhotoIdx,
              title: activeGem.name,
              badge: 'Free Gem'
            })}
            onDoubleTapLike={() => handleToggleLike(activeGem.id, {
              cardType: 'vibe_gem',
              swapIndex: gemIdx,
              photoIndexViewed: gemPhotoIdx,
              title: activeGem.name,
              badge: 'Free Gem'
            }, true)}
            altText={activeGem.name}
          />
          <div style={bodyWrapStyle}>
            <div>
              <h2 style={{ margin: 0, fontSize: '19px', fontWeight: 800, lineHeight: 1.2, color: '#ffffff', ...CLAMP_2 }}>
                {activeGem.name}
              </h2>
              <div style={whyCalloutStyle('#34d399')}>
                Chosen because you picked {pickPairPhrase}. {activeGem.desc}
              </div>
              <div style={{ fontSize: '12.5px', fontWeight: 600, color: '#94a3b8', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {activeGem.walkTime || `Free · ${cityName} (${postcode})`} · {gemIdx % safeGems.length + 1} of {safeGems.length}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
              {safeGems.length > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    triggerVibeHaptic('tap');
                    setGemPhotoIdx(0);
                    setGemIdx((i) => i + 1);
                    trackCoreFunnelEvent('confirm_card_swapped', { neighbourhood: slug, cardType: 'vibe_gem' });
                  }}
                  style={swapBtnStyle}
                >
                  <RefreshCw size={14} />
                  <span>Next spot</span>
                </button>
              )}
              <button
                type="button"
                onClick={handleShareShortlist}
                style={primaryBtnStyle}
              >
                {copiedShare ? <Check size={15} /> : <Share2 size={15} />}
                <span>{copiedShare ? 'Copied!' : 'Share Vibe'}</span>
              </button>
            </div>
          </div>
        </article>

        {/* CARD 2: STAY (VIBE-ORDERED NUITÉE GALLERY + LIVE RATES) */}
        {activeStay && (
          <article style={cardShellStyle}>
            <StoriesPhotoStage
              photos={stayPhotos}
              photoIdx={stayPhotoIdx}
              onChangePhoto={setStayPhotoIdx}
              categoryPill={`STAY · #${(stayIdx % safeStays.length) + 1} MATCH${stayIsLive ? ' · LIVE' : ''}`}
              pillAccent="#fbbf24"
              isLiked={isItemLiked(activeStay.id)}
              onToggleLike={() => handleToggleLike(activeStay.id, {
                cardType: 'stay',
                swapIndex: stayIdx,
                photoIndexViewed: stayPhotoIdx,
                title: activeStay.name,
                badge: `Stay · £${stayRate}/nt`
              })}
              onDoubleTapLike={() => handleToggleLike(activeStay.id, {
                cardType: 'stay',
                swapIndex: stayIdx,
                photoIndexViewed: stayPhotoIdx,
                title: activeStay.name,
                badge: `Stay · £${stayRate}/nt`
              }, true)}
              altText={activeStay.name}
            />
            <div style={bodyWrapStyle}>
              <div>
                <h2 style={{ margin: 0, fontSize: '19px', fontWeight: 800, lineHeight: 1.2, color: '#ffffff', ...CLAMP_2 }}>
                  {activeStay.name}
                </h2>
                <div style={whyCalloutStyle('#38bdf8')}>
                  Chosen for your {pickEveningPhrase}. {activeStay.loveThisIf}
                </div>
                <div style={{ fontSize: '12.5px', fontWeight: 600, color: '#94a3b8', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  <strong style={{ color: '#ffffff' }}>£{stayRate}/nt</strong> · {activeStay.walkability?.split('•')[0] || cityName}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                {safeStays.length > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      triggerVibeHaptic('tap');
                      setStayPhotoIdx(0);
                      setStayIdx((i) => i + 1);
                      trackCoreFunnelEvent('confirm_card_swapped', { neighbourhood: slug, cardType: 'stay' });
                    }}
                    style={swapBtnStyle}
                  >
                    <RefreshCw size={14} />
                    <span>Next stay</span>
                  </button>
                )}
                {activeStay.hasSpatial3D || activeStay.vibeWalk?.enabled ? (
                  <a
                    href={activeStay.spatialEmbedUrl || activeStay.vibeWalk?.url || 'https://ted-lasso-vibe-challenge.vercel.app/play/sea-containers'}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={primaryBtnStyle}
                  >
                    <Box size={15} />
                    <span>Vibe Walk</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      triggerVibeHaptic('tap');
                      setShowRatesSheet(true);
                      trackCoreFunnelEvent('stay_rate_sheet_opened', { neighbourhood: slug, stayId: activeStay.id });
                    }}
                    style={primaryBtnStyle}
                  >
                    <Calendar size={15} />
                    <span>View Rates</span>
                  </button>
                )}
              </div>
            </div>
          </article>
        )}

        {/* CARD 3: TOUR / LOCAL EXPERIENCE */}
        <article style={cardShellStyle}>
          <StoriesPhotoStage
            photos={tourPhotos}
            photoIdx={tourPhotoIdx}
            onChangePhoto={setTourPhotoIdx}
            categoryPill={`EXPERIENCE · £${activeTour.price || 16}`}
            pillAccent="#7dd3fc"
            isLiked={isItemLiked(activeTour.id)}
            onToggleLike={() => handleToggleLike(activeTour.id, {
              cardType: 'tour',
              swapIndex: tourIdx,
              photoIndexViewed: tourPhotoIdx,
              title: activeTour.name,
              badge: `Tour · £${activeTour.price || 16}`
            })}
            onDoubleTapLike={() => handleToggleLike(activeTour.id, {
              cardType: 'tour',
              swapIndex: tourIdx,
              photoIndexViewed: tourPhotoIdx,
              title: activeTour.name,
              badge: `Tour · £${activeTour.price || 16}`
            }, true)}
            altText={activeTour.name}
          />
          <div style={bodyWrapStyle}>
            <div>
              <h2 style={{ margin: 0, fontSize: '19px', fontWeight: 800, lineHeight: 1.2, color: '#ffffff', ...CLAMP_2 }}>
                {activeTour.name}
              </h2>
              <div style={whyCalloutStyle('#38bdf8')}>
                Matched to your {pickPairPhrase} picks. {activeTour.whyShort || activeTour.loveThisIf}
              </div>
              <div style={{ fontSize: '12.5px', fontWeight: 600, color: '#94a3b8', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {activeTour.duration || '90 mins'} · <strong style={{ color: '#ffffff' }}>£{activeTour.price || 16}</strong>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
              {safeTours.length > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    triggerVibeHaptic('tap');
                    setTourPhotoIdx(0);
                    setTourIdx((i) => i + 1);
                    trackCoreFunnelEvent('confirm_card_swapped', { neighbourhood: slug, cardType: 'tour' });
                  }}
                  style={swapBtnStyle}
                >
                  <RefreshCw size={14} />
                  <span>Next tour</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  triggerVibeHaptic('tap');
                  setShowTourSheet(true);
                }}
                style={primaryBtnStyle}
              >
                <Sparkles size={15} />
                <span>Tour Details</span>
              </button>
            </div>
          </div>
        </article>

        {/* CARD 4: MUSIC (DEDICATED SPOTIFY SOUNDTRACK CONTAINER) */}
        <article style={cardShellStyle}>
          <StoriesPhotoStage
            photos={[{ url: picks[1]?.photo || heroPhoto }]}
            photoIdx={0}
            onChangePhoto={() => {}}
            categoryPill={`${cityName} (${postcode}) · ${activeSoundtrack.moodLabel}`}
            pillAccent="#1ed760"
            isLiked={isItemLiked(musicItemId)}
            onToggleLike={() => handleToggleLike(musicItemId, {
              cardType: 'music',
              swapIndex: activeMood === 'calm' ? 1 : 0,
              photoIndexViewed: 0,
              title: activeSoundtrack.title,
              badge: 'Spotify Soundtrack'
            })}
            onDoubleTapLike={() => handleToggleLike(musicItemId, {
              cardType: 'music',
              swapIndex: activeMood === 'calm' ? 1 : 0,
              photoIndexViewed: 0,
              title: activeSoundtrack.title,
              badge: 'Spotify Soundtrack'
            }, true)}
            altText={activeSoundtrack.title}
          />
          <div style={bodyWrapStyle}>
            <div>
              <h2 style={{ margin: 0, fontSize: '19px', fontWeight: 800, lineHeight: 1.2, color: '#ffffff', ...CLAMP_2 }}>
                {activeSoundtrack.title}
              </h2>
              <div style={whyCalloutStyle('#1ed760')}>
                {activeSoundtrack.matchedPicksLine ? `${activeSoundtrack.matchedPicksLine}. ` : ''}
                {activeSoundtrack.subtitle}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                <span style={{ fontSize: '12.5px', fontWeight: 600, color: '#94a3b8' }}>
                  {spotifyPlayer?.isPlaying ? 'Now playing via Spotify' : 'Curated on Spotify'}
                </span>
                <a
                  href={activeSoundtrack.playlistUrl || activeSoundtrack.openUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: '12px', fontWeight: 700, color: '#4ade80', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                >
                  <span>Listen on Spotify</span>
                  <ExternalLink size={11} />
                </a>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
              <button
                type="button"
                onClick={() => {
                  triggerVibeHaptic('tap');
                  const nextMood = activeMood === 'calm' ? 'buzz' : 'calm';
                  setMusicMoodOverride(nextMood);
                  spotifyPlayer?.switchSoundtrack(cityKey || slug, nextMood);
                  trackCoreFunnelEvent('confirm_card_swapped', { neighbourhood: slug, cardType: 'music', nextMood });
                }}
                style={swapBtnStyle}
              >
                <RefreshCw size={14} />
                <span>{activeMood === 'calm' ? 'Buzz Mix' : 'Calm Mix'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  triggerVibeHaptic('tap');
                  if (!spotifyPlayer) return;
                  const normalizedDeckCityKey = normalizeSoundtrackCityKey(cityKey || slug);
                  if (spotifyPlayer.activeCityKey !== normalizedDeckCityKey || spotifyPlayer.activeMood !== activeMood) {
                    spotifyPlayer.switchSoundtrack(normalizedDeckCityKey, activeMood);
                    if (!spotifyPlayer.hasStartedPlayback) {
                      spotifyPlayer.openDock({ manual: true });
                    }
                  } else if (spotifyPlayer.hasStartedPlayback) {
                    spotifyPlayer.togglePlay();
                  } else {
                    spotifyPlayer.openDock({ manual: true });
                  }
                }}
                style={{
                  ...primaryBtnStyle,
                  background: '#1ed760',
                  color: '#04101d'
                }}
              >
                {spotifyPlayer?.isPlaying ? <Pause size={15} /> : <Play size={15} />}
                <span>{spotifyPlayer?.isPlaying ? 'Pause' : 'Play Soundtrack'}</span>
              </button>
            </div>
          </div>
        </article>
      </div>

      {/* QUIET COLLAPSED INSIDER Q&A (SEO/GEO INTACT, ZERO DIRECTORY CLUTTER) */}
      {faqs.length > 0 && (
        <div style={{ padding: '20px 16px 0 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px', fontSize: '11px', fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#94a3b8' }}>
            <HelpCircle size={13} color="#7dd3fc" />
            <span>Local Insider Q&amp;A · {cityName}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {faqs.map((faq, i) => {
              const open = openFaqIdx === i;
              return (
                <div key={i} style={{ background: 'rgba(15, 23, 42, 0.55)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px' }}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(open ? -1 : i)}
                    style={{
                      width: '100%',
                      background: 'transparent',
                      border: 'none',
                      color: '#cbd5e1',
                      padding: '11px 13px',
                      textAlign: 'left',
                      fontSize: '12.5px',
                      fontWeight: 700,
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '8px',
                      cursor: 'pointer'
                    }}
                  >
                    <span>{faq.q}</span>
                    <span style={{ color: '#7dd3fc' }}>{open ? '−' : '+'}</span>
                  </button>
                  {open && (
                    <div style={{ padding: '0 13px 12px 13px', fontSize: '12.5px', color: '#94a3b8', lineHeight: 1.5 }}>
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* COMPACT LIVE RATES & DATES SHEET (FOR CARD 2 STAY) */}
      {showRatesSheet && activeStay && tripContext && (
        <div
          onClick={() => setShowRatesSheet(false)}
          style={{ position: 'fixed', inset: 0, zIndex: 100050, background: 'rgba(5,8,17,0.78)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'flex-end' }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ width: '100%', background: '#0b1322', borderTop: '1px solid rgba(56,189,248,0.35)', borderRadius: '22px 22px 0 0', padding: '18px 18px 28px 18px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <div>
                <div style={{ fontSize: '11px', fontWeight: 800, color: '#fbbf24', textTransform: 'uppercase' }}>Live Nuitée Rate Check</div>
                <div style={{ fontSize: '17px', fontWeight: 800, color: '#ffffff' }}>{activeStay.name}</div>
              </div>
              <button type="button" onClick={() => setShowRatesSheet(false)} style={{ width: '34px', height: '34px', borderRadius: '50%', background: 'rgba(255,255,255,0.08)', border: 'none', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><X size={16} /></button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', gap: '8px', marginBottom: '12px' }}>
              <input
                type="date"
                value={tripContext.checkin}
                onChange={(e) => onUpdateTrip?.({ checkin: e.target.value })}
                style={{ background: '#0b0d10', border: '1px solid rgba(255,255,255,0.16)', borderRadius: '10px', color: '#f8f7f4', padding: '10px', fontSize: '13px', fontWeight: 600 }}
              />
              <select
                value={tripContext.nights}
                onChange={(e) => onUpdateTrip?.({ nights: Number(e.target.value) })}
                style={{ background: '#0b0d10', border: '1px solid rgba(255,255,255,0.16)', borderRadius: '10px', color: '#f8f7f4', padding: '10px', fontSize: '13px', fontWeight: 600 }}
              >
                {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n} nt{n > 1 ? 's' : ''}</option>)}
              </select>
              <select
                value={tripContext.guests}
                onChange={(e) => onUpdateTrip?.({ guests: Number(e.target.value) })}
                style={{ background: '#0b0d10', border: '1px solid rgba(255,255,255,0.16)', borderRadius: '10px', color: '#f8f7f4', padding: '10px', fontSize: '13px', fontWeight: 600 }}
              >
                {[1, 2, 3, 4].map((g) => <option key={g} value={g}>{g}p</option>)}
              </select>
            </div>
            <div style={{ fontSize: '13px', color: '#cbd5e1', marginBottom: '14px' }}>
              {loadingRates
                ? 'Refreshing live Nuitée GBP rate…'
                : `${stayLive.roomName || activeStay.bestFor || 'Boutique Room'} · £${stayRate}/night (~£${stayRate * (tripContext.nights || 2)} total)`}
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                type="button"
                onClick={() => setShowRatesSheet(false)}
                style={{
                  flex: 1,
                  minHeight: '44px',
                  borderRadius: '12px',
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.16)',
                  color: '#f8fafc',
                  fontSize: '13px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Close
              </button>
              <a
                href={buildNuiteeStorefrontUrl({
                  nuiteeHotelId: activeStay.nuiteeHotelId,
                  checkin: tripContext.checkin,
                  nights: tripContext.nights || 2,
                  adults: tripContext.guests || 2
                })}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackCoreFunnelEvent('hotel_booking_clicked', {
                    hotelId: activeStay.id,
                    hotelName: activeStay.name,
                    city: slug
                  })
                }
                style={{ ...primaryBtnStyle, flex: 1.5, textDecoration: 'none' }}
              >
                Continue to Book →
              </a>
            </div>
          </div>
        </div>
      )}

      {/* COMPACT TOUR DETAILS SHEET */}
      {showTourSheet && activeTour && (
        <div
          onClick={() => setShowTourSheet(false)}
          style={{ position: 'fixed', inset: 0, zIndex: 100050, background: 'rgba(5,8,17,0.78)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'flex-end' }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ width: '100%', background: '#0b1322', borderTop: '1px solid rgba(56,189,248,0.35)', borderRadius: '22px 22px 0 0', padding: '18px 18px 28px 18px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <div style={{ fontSize: '17px', fontWeight: 800, color: '#ffffff' }}>{activeTour.name}</div>
              <button type="button" onClick={() => setShowTourSheet(false)} style={{ width: '34px', height: '34px', borderRadius: '50%', background: 'rgba(255,255,255,0.08)', border: 'none', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><X size={16} /></button>
            </div>
            <p style={{ margin: '0 0 12px 0', fontSize: '13.5px', color: '#cbd5e1', lineHeight: 1.5 }}>
              {activeTour.whyShort || activeTour.loveThisIf}
            </p>
            <div style={{ fontSize: '12.5px', color: '#94a3b8', marginBottom: '14px' }}>
              {activeTour.duration} · £{activeTour.price || 16} per person
            </div>
            {(() => {
              const enriched = enrichToursWithBookingAndTrends([activeTour])[0];
              const tourUrl = buildTourBookingUrl(enriched, { hoodSlug: slug });
              if (!tourUrl) return null;
              return (
                <a
                  href={tourUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackTourBookingClick(enriched, { hoodSlug: slug })}
                  style={{
                    ...primaryBtnStyle,
                    width: '100%',
                    marginBottom: '10px',
                    textDecoration: 'none',
                    background: '#38BDF8',
                    color: '#08101e'
                  }}
                >
                  <span>{enriched?.booking?.ctaLabel || 'Check Availability & Book'}</span>
                  <ExternalLink size={14} />
                </a>
              );
            })()}
            <button
              type="button"
              onClick={() => {
                handleToggleLike(activeTour.id, { cardType: 'tour', swapIndex: tourIdx, photoIndexViewed: tourPhotoIdx, title: activeTour.name, badge: `Tour · £${activeTour.price || 16}` }, true);
                setShowTourSheet(false);
              }}
              style={{ ...primaryBtnStyle, width: '100%' }}
            >
              <Heart size={15} />
              <span>Save to My {cityName} Shortlist</span>
            </button>
          </div>
        </div>
      )}

      {/* SAVED TRIP SHORTLIST SHEET */}
      {showSavedSheet && (
        <div
          onClick={() => setShowSavedSheet(false)}
          style={{ position: 'fixed', inset: 0, zIndex: 100050, background: 'rgba(5,8,17,0.78)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'flex-end' }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ width: '100%', background: '#0b1322', borderTop: '1px solid rgba(52,211,153,0.45)', borderRadius: '22px 22px 0 0', padding: '18px 18px 28px 18px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <div style={{ fontSize: '16px', fontWeight: 800, color: '#ffffff' }}>Saved for {cityName} ({savedItems.length})</div>
              <button type="button" onClick={() => setShowSavedSheet(false)} style={{ width: '34px', height: '34px', borderRadius: '50%', background: 'rgba(255,255,255,0.08)', border: 'none', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><X size={16} /></button>
            </div>
            {savedItems.length === 0 ? (
              <p style={{ margin: '0 0 14px 0', fontSize: '13px', color: '#94a3b8' }}>
                Tap the ♥ or double-tap any photo on Cards 1–4 to build your personal {cityName} shortlist.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '14px', maxHeight: '40vh', overflowY: 'auto' }}>
                {savedItems.map((item) => {
                  const id = typeof item === 'string' ? item : item.id;
                  const title = typeof item === 'string' ? item : item.title;
                  const badge = typeof item === 'string' ? 'Saved' : item.badge;
                  return (
                    <div key={id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', padding: '10px 12px' }}>
                      <div>
                        <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#ffffff' }}>{title}</div>
                        <div style={{ fontSize: '11.5px', color: '#94a3b8' }}>{badge}</div>
                      </div>
                      <button type="button" onClick={() => setSavedItems((p) => p.filter((x) => (typeof x === 'string' ? x !== id : x.id !== id)))} style={{ background: 'transparent', border: 'none', color: '#94a3b8', fontSize: '12px', cursor: 'pointer' }}>Remove</button>
                    </div>
                  );
                })}
              </div>
            )}
            <button type="button" onClick={handleShareShortlist} style={{ ...primaryBtnStyle, width: '100%' }}>
              {copiedShare ? <Check size={15} /> : <Share2 size={15} />}
              <span>{copiedShare ? 'Copied Shortlist!' : 'Share My Shortlist'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
