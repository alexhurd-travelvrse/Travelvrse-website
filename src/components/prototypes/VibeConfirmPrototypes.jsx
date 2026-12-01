// src/components/prototypes/VibeConfirmPrototypes.jsx
// 3 Mobile-First Vibe Confirmation Prototypes:
//   1. StoryboardConfirmationView  -> /destinations/london/richmond   (24-Hour Chronological Storyboard)
//   2. MoodboardConfirmationView   -> /destinations/london/soho       (Mixed Bookable + Free Live Moodboard)
//   3. KeepSwapConfirmationView    -> /destinations/london/shoreditch (3-Layer "Keep or Swap" Trip Builder)

import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  RefreshCw,
  Share2,
  Check,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Sparkles,
  MapPin,
  Clock,
  HelpCircle,
  Bookmark,
  ArrowRight
} from 'lucide-react';
import VibeSoundtrackCard from '../VibeSoundtrackCard';
import { ATMOSVIBE_CHECKLIST_POOLS } from '../../data/atmosvibeChecklists';
import { triggerVibeHaptic } from '../../services/vibeSoundtrackService';
import { trackCoreFunnelEvent } from '../../services/vibeIntentTelemetry';

function getStorageKey(slug) {
  return `travelvrse_trip_bag_v1_${slug}`;
}

function useTripBag(slug, initialIds = []) {
  const [savedIds, setSavedIds] = useState(() => {
    try {
      const raw = localStorage.getItem(getStorageKey(slug));
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {}
    return initialIds;
  });

  useEffect(() => {
    try {
      localStorage.setItem(getStorageKey(slug), JSON.stringify(savedIds));
    } catch (_) {}
  }, [slug, savedIds]);

  const toggleSave = (itemId, meta = {}) => {
    triggerVibeHaptic('tap');
    setSavedIds((prev) => {
      const exists = prev.includes(itemId);
      trackCoreFunnelEvent(exists ? 'confirm_item_unsaved' : 'confirm_item_saved', {
        neighbourhood: slug,
        itemId,
        itemType: meta.kind || 'moment',
        prototype: meta.prototype || 'unknown'
      });
      return exists ? prev.filter((id) => id !== itemId) : [...prev, itemId];
    });
  };

  const keepItem = (itemId, meta = {}) => {
    triggerVibeHaptic('tap');
    setSavedIds((prev) => {
      if (prev.includes(itemId)) return prev;
      trackCoreFunnelEvent('confirm_item_saved', {
        neighbourhood: slug,
        itemId,
        itemType: meta.kind || 'moment',
        prototype: meta.prototype || 'unknown'
      });
      return [...prev, itemId];
    });
  };

  return { savedIds, toggleSave, keepItem };
}

function getStayLiveMeta(stay, liveHotelsById) {
  const live = liveHotelsById?.[stay.id] || {};
  const photos = Array.isArray(live.photos) && live.photos.length > 0
    ? live.photos
    : [{ url: stay.image, caption: stay.name }];
  const liveRate = live.liveRate || live.retailRate || stay.indicativeRate;
  const isLive = Boolean(live.isLiveRate || live.liveRate || live.retailRate);
  return { photos, liveRate, isLive, roomName: live.roomName || null };
}

/**
 * Compact inline "Check live dates & rate" drawer inside any stay card.
 * Keeps the top of the page 100% free of OTA date-picker clutter.
 */
function InlineStayRateDrawer({
  stay,
  liveMeta,
  tripContext,
  loadingRates,
  onUpdateTrip
}) {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ marginTop: '10px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
        <div>
          <span style={{ fontSize: '18px', fontWeight: 900, color: '#ffffff' }}>£{liveMeta.liveRate}</span>
          <span style={{ fontSize: '11px', color: '#94a3b8' }}> / night</span>
          {liveMeta.isLive && (
            <span style={{
              marginLeft: '6px',
              fontSize: '9.5px',
              fontWeight: 800,
              color: '#34d399',
              background: 'rgba(16, 185, 129, 0.14)',
              border: '1px solid rgba(52, 211, 153, 0.35)',
              padding: '2px 6px',
              borderRadius: '999px'
            }}>
              LIVE
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            triggerVibeHaptic('tap');
            setOpen((prev) => !prev);
            if (!open) {
              trackCoreFunnelEvent('stay_rate_drawer_opened', { stayId: stay.id });
            }
          }}
          style={{
            background: open ? 'rgba(56, 189, 248, 0.18)' : 'rgba(255, 255, 255, 0.08)',
            border: open ? '1px solid rgba(56, 189, 248, 0.5)' : '1px solid rgba(255, 255, 255, 0.16)',
            color: '#e2e8f0',
            borderRadius: '10px',
            padding: '7px 11px',
            fontSize: '11.5px',
            fontWeight: 800,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px'
          }}
        >
          <Calendar size={12} color="#7dd3fc" />
          <span>{open ? 'Hide dates' : 'Check dates & rate'}</span>
        </button>
      </div>

      {open && (
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            marginTop: '10px',
            background: 'rgba(5, 11, 20, 0.85)',
            border: '1px solid rgba(56, 189, 248, 0.28)',
            borderRadius: '12px',
            padding: '10px 12px'
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', gap: '8px', alignItems: 'center', marginBottom: '8px' }}>
            <input
              type="date"
              value={tripContext.checkin}
              onChange={(e) => onUpdateTrip({ checkin: e.target.value })}
              aria-label="Check-in date"
              style={{
                background: 'rgba(15,23,42,0.9)',
                border: '1px solid rgba(255,255,255,0.16)',
                borderRadius: '8px',
                color: '#f8fafc',
                padding: '6px 8px',
                fontSize: '12px',
                fontWeight: 700,
                width: '100%',
                boxSizing: 'border-box'
              }}
            />
            <select
              value={tripContext.nights}
              onChange={(e) => onUpdateTrip({ nights: Number(e.target.value) })}
              aria-label="Nights"
              style={{
                background: 'rgba(15,23,42,0.9)',
                border: '1px solid rgba(255,255,255,0.16)',
                borderRadius: '8px',
                color: '#f8fafc',
                padding: '6px 8px',
                fontSize: '12px',
                fontWeight: 700
              }}
            >
              {[1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>{n} nt{n > 1 ? 's' : ''}</option>
              ))}
            </select>
            <select
              value={tripContext.guests}
              onChange={(e) => onUpdateTrip({ guests: Number(e.target.value) })}
              aria-label="Guests"
              style={{
                background: 'rgba(15,23,42,0.9)',
                border: '1px solid rgba(255,255,255,0.16)',
                borderRadius: '8px',
                color: '#f8fafc',
                padding: '6px 8px',
                fontSize: '12px',
                fontWeight: 700
              }}
            >
              {[1, 2, 3, 4].map((g) => (
                <option key={g} value={g}>{g}p</option>
              ))}
            </select>
          </div>
          <div style={{ fontSize: '11.5px', color: '#94a3b8', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span>
              {loadingRates
                ? 'Refreshing live Nuitée rate…'
                : `${liveMeta.roomName || stay.bestFor} · Total ~£${liveMeta.liveRate * (tripContext.nights || 2)}`}
            </span>
            <span style={{ color: '#34d399', fontWeight: 700 }}>
              {stay.walkability.split('•')[0]}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Whisper-quiet collapsed Insider Q&A footer (keeps 100% SEO/GEO FAQ content without directory clutter).
 */
function QuietInsiderFaqFooter({ hood }) {
  const [openIdx, setOpenIdx] = useState(-1);
  if (!hood.faqs?.length) return null;

  return (
    <div style={{
      marginTop: '34px',
      borderTop: '1px solid rgba(255, 255, 255, 0.08)',
      paddingTop: '20px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '10px', color: '#94a3b8', fontSize: '11px', fontWeight: 800, letterSpacing: '0.8px', textTransform: 'uppercase' }}>
        <HelpCircle size={13} color="#7dd3fc" />
        <span>Local Insider Q&amp;A · {hood.cityName} ({hood.postcode})</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {hood.faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={idx} style={{ background: 'rgba(15, 23, 42, 0.55)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '12px', overflow: 'hidden' }}>
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                style={{
                  width: '100%',
                  background: 'transparent',
                  border: 'none',
                  color: '#cbd5e1',
                  padding: '11px 14px',
                  textAlign: 'left',
                  fontSize: '12.5px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '10px'
                }}
              >
                <span>{faq.q}</span>
                <span style={{ color: '#7dd3fc', flexShrink: 0 }}>{isOpen ? '−' : '+'}</span>
              </button>
              {isOpen && (
                <div style={{ padding: '0 14px 12px 14px', fontSize: '12.5px', color: '#94a3b8', lineHeight: 1.55 }}>
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Shared mobile-first Layer 1 Hero Reveal (Filmstrip + Story + Soundtrack + Prototype Badge)
 */
function PrototypeHeroReveal({ hood, savedProfile, personalStory, prototypeLabel }) {
  const hasMatched = Boolean(savedProfile && savedProfile.picks?.length > 0);
  const picks = savedProfile?.picks || [];

  return (
    <div style={{
      background: 'linear-gradient(155deg, rgba(15, 23, 42, 0.96) 0%, rgba(7, 17, 32, 0.98) 100%)',
      border: '1px solid rgba(56, 189, 248, 0.25)',
      borderRadius: '22px',
      padding: '18px 18px 16px 18px',
      marginBottom: '18px',
      boxShadow: '0 18px 40px rgba(0, 0, 0, 0.45)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '7px', flexWrap: 'wrap' }}>
          <span style={{
            fontSize: '10px',
            fontWeight: 900,
            letterSpacing: '0.8px',
            textTransform: 'uppercase',
            color: '#7dd3fc',
            background: 'rgba(56, 189, 248, 0.14)',
            border: '1px solid rgba(56, 189, 248, 0.35)',
            padding: '3px 9px',
            borderRadius: '999px'
          }}>
            {prototypeLabel}
          </span>
          <span style={{ fontSize: '11px', fontWeight: 700, color: '#94a3b8' }}>
            {hood.cityName} ({hood.postcode})
          </span>
        </div>

        <Link
          to={`/vibe-match/${hood.slug}?autostart=1`}
          style={{
            fontSize: '11px',
            fontWeight: 800,
            color: '#e2e8f0',
            textDecoration: 'none',
            background: 'rgba(255,255,255,0.07)',
            border: '1px solid rgba(255,255,255,0.14)',
            padding: '5px 10px',
            borderRadius: '999px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px'
          }}
        >
          <Sparkles size={11} color="#38bdf8" />
          <span>{hasMatched ? 'Replay Match' : '20s Vibe Match'}</span>
        </Link>
      </div>

      {/* 4-Scene Polaroid / Filmstrip Strip */}
      {picks.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px', marginBottom: '12px' }}>
          {picks.slice(0, 4).map((p, idx) => (
            <div key={idx} style={{ position: 'relative', height: '56px', borderRadius: '10px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.16)' }}>
              <img src={p.photo} alt={p.label} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 30%, rgba(5,8,17,0.85) 100%)' }} />
              <span style={{ position: 'absolute', left: '5px', right: '5px', bottom: '4px', fontSize: '8.5px', fontWeight: 800, color: '#ffffff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {p.label}
              </span>
            </div>
          ))}
        </div>
      )}

      <h1 style={{ margin: '0 0 6px 0', fontSize: 'clamp(20px, 5vw, 26px)', fontWeight: 900, color: '#ffffff', letterSpacing: '-0.02em', lineHeight: 1.18 }}>
        {hasMatched ? `Your ${hood.cityName} Vibe` : `Feel ${hood.cityName} Before You Book`}
      </h1>
      <p style={{ margin: 0, fontSize: '13.5px', color: '#cbd5e1', lineHeight: 1.5 }}>
        {personalStory || hood.tagline}
      </p>

      <VibeSoundtrackCard
        cityKey={hood.id}
        cityName={hood.cityName}
        picks={picks}
      />
    </div>
  );
}

/* ============================================================================
   CONCEPT 1: "YOUR 24-HOUR STORYBOARD" (Richmond — /destinations/london/richmond)
   Chronological day mixing Free Moments + Detours + Evening + Where You Sleep
   ============================================================================ */
export function StoryboardConfirmationView({
  hood,
  savedProfile,
  personalStory,
  liveHotelsById,
  tripContext,
  loadingRates,
  onUpdateTrip
}) {
  const { savedIds, toggleSave } = useTripBag(hood.slug);
  const [swapIdxBySlot, setSwapIdxBySlot] = useState({ morning: 0, detour: 0, dusk: 0, stay: 0 });
  const [stayPhotoIdx, setStayPhotoIdx] = useState(0);
  const [copiedShare, setCopiedShare] = useState(false);

  const checklistPool = ATMOSVIBE_CHECKLIST_POOLS[hood.id] || [];
  const gems = hood.gems || [];
  const tours = hood.tours || [];
  const stays = hood.stays || [];

  const chapters = useMemo(() => {
    const morningPool = [
      ...(checklistPool[0] ? [{ id: checklistPool[0].id, kind: 'free', tag: 'Free · Quiet Window', title: checklistPool[0].title, subtitle: checklistPool[0].why, walk: checklistPool[0].walkFromAnchor, photo: hood.storyBeats?.time?.left?.photo || hood.heroPhoto }] : []),
      ...(gems[0] ? [{ id: gems[0].id, kind: 'free', tag: `Free · ${gems[0].badge}`, title: gems[0].name, subtitle: gems[0].desc, walk: gems[0].walkTime, photo: gems[0].image }] : [])
    ];
    const detourPool = gems.slice(1).concat(gems.slice(0, 1)).map((g) => ({
      id: g.id,
      kind: 'free',
      tag: `Free · ${g.badge}`,
      title: g.name,
      subtitle: g.desc,
      walk: g.walkTime,
      photo: g.image
    }));
    const duskPool = [
      ...(tours[0] ? [{ id: tours[0].id, kind: 'bookable', tag: `Walk · £${tours[0].price}`, title: tours[0].name, subtitle: tours[0].whyShort, walk: tours[0].duration, photo: tours[0].image }] : []),
      ...(checklistPool[2] ? [{ id: checklistPool[2].id, kind: 'free', tag: 'Free · Dusk Ritual', title: checklistPool[2].title, subtitle: checklistPool[2].why, walk: checklistPool[2].walkFromAnchor, photo: hood.storyBeats?.time?.right?.photo || hood.heroPhoto }] : [])
    ];
    return [
      { key: 'morning', time: '08:30', label: 'Morning Calm', pool: morningPool },
      { key: 'detour', time: '13:00', label: 'Hidden Detour', pool: detourPool },
      { key: 'dusk', time: '17:30', label: 'Golden Hour', pool: duskPool }
    ];
  }, [checklistPool, gems, tours, hood]);

  const activeStay = stays[(swapIdxBySlot.stay || 0) % Math.max(1, stays.length)];
  const stayMeta = activeStay ? getStayLiveMeta(activeStay, liveHotelsById) : null;

  const handleShareDay = () => {
    triggerVibeHaptic('complete');
    const lines = chapters.map((ch) => {
      const item = ch.pool[(swapIdxBySlot[ch.key] || 0) % Math.max(1, ch.pool.length)];
      return `${ch.time} ${item?.title || ''}`;
    });
    if (activeStay) lines.push(`21:30 Stay: ${activeStay.name}`);
    const text = `My ${hood.cityName} 24-Hour Vibe Plan:\n${lines.join('\n')}\n→ https://www.travelvrse.com/destinations/london/${hood.slug}`;
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).catch(() => {});
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2200);
    trackCoreFunnelEvent('storyboard_shared', { neighbourhood: hood.slug, savedCount: savedIds.length });
  };

  return (
    <div style={{ maxWidth: '640px', margin: '0 auto', paddingBottom: '140px' }}>
      <PrototypeHeroReveal
        hood={hood}
        savedProfile={savedProfile}
        personalStory={personalStory}
        prototypeLabel="Concept 1 · 24-Hour Storyboard"
      />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', padding: '0 2px' }}>
        <div style={{ fontSize: '12px', fontWeight: 900, letterSpacing: '0.8px', textTransform: 'uppercase', color: '#7dd3fc' }}>
          Your Day in {hood.cityName}
        </div>
        <button
          type="button"
          onClick={handleShareDay}
          style={{
            background: 'rgba(16, 185, 129, 0.14)',
            border: '1px solid rgba(52, 211, 153, 0.4)',
            color: '#6ee7b7',
            borderRadius: '999px',
            padding: '5px 11px',
            fontSize: '11px',
            fontWeight: 800,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px'
          }}
        >
          {copiedShare ? <Check size={12} /> : <Share2 size={12} />}
          <span>{copiedShare ? 'Copied Plan!' : 'Share My Day'}</span>
        </button>
      </div>

      {/* TIMELINE CHAPTERS (MIXING FREE MOMENTS + EXPERIENCES) */}
      <div style={{ position: 'relative', paddingLeft: '18px', borderLeft: '2px solid rgba(56, 189, 248, 0.25)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {chapters.map((ch) => {
          const item = ch.pool[(swapIdxBySlot[ch.key] || 0) % Math.max(1, ch.pool.length)];
          if (!item) return null;
          const isSaved = savedIds.includes(item.id);

          return (
            <div key={ch.key} style={{ position: 'relative' }}>
              <span style={{
                position: 'absolute',
                left: '-25px',
                top: '14px',
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                background: isSaved ? '#10b981' : '#38bdf8',
                border: '2px solid #050b14',
                boxShadow: '0 0 10px rgba(56,189,248,0.6)'
              }} />

              <div style={{
                background: 'rgba(15, 23, 42, 0.92)',
                border: isSaved ? '1px solid rgba(52, 211, 153, 0.48)' : '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '18px',
                overflow: 'hidden'
              }}>
                <div style={{ position: 'relative', height: '165px' }}>
                  <img src={item.photo} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,11,20,0.35) 0%, rgba(5,11,20,0.08) 45%, rgba(5,11,20,0.92) 100%)' }} />
                  <div style={{ position: 'absolute', top: '10px', left: '12px', right: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                    <span style={{
                      fontSize: '10.5px',
                      fontWeight: 900,
                      color: '#ffffff',
                      background: 'rgba(5, 11, 20, 0.82)',
                      backdropFilter: 'blur(8px)',
                      padding: '4px 9px',
                      borderRadius: '999px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px'
                    }}>
                      <Clock size={11} color="#7dd3fc" /> {ch.time} · {ch.label}
                    </span>
                    <span style={{
                      fontSize: '10px',
                      fontWeight: 800,
                      color: item.kind === 'free' ? '#34d399' : '#fbbf24',
                      background: 'rgba(5, 11, 20, 0.82)',
                      padding: '4px 9px',
                      borderRadius: '999px'
                    }}>
                      {item.tag}
                    </span>
                  </div>
                  <div style={{ position: 'absolute', left: '14px', right: '14px', bottom: '10px' }}>
                    <div style={{ fontSize: '16px', fontWeight: 900, color: '#ffffff', lineHeight: 1.2 }}>{item.title}</div>
                  </div>
                </div>

                <div style={{ padding: '12px 14px' }}>
                  <p style={{ margin: '0 0 10px 0', fontSize: '12.5px', color: '#cbd5e1', lineHeight: 1.48 }}>
                    {item.subtitle}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                    <span style={{ fontSize: '11px', color: '#94a3b8', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <MapPin size={11} color="#7dd3fc" /> {item.walk}
                    </span>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      {ch.pool.length > 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            triggerVibeHaptic('tap');
                            setSwapIdxBySlot((prev) => ({ ...prev, [ch.key]: (prev[ch.key] || 0) + 1 }));
                            trackCoreFunnelEvent('storyboard_swapped', { neighbourhood: hood.slug, slot: ch.key });
                          }}
                          style={{
                            background: 'rgba(255,255,255,0.06)',
                            border: '1px solid rgba(255,255,255,0.14)',
                            color: '#cbd5e1',
                            borderRadius: '999px',
                            padding: '6px 10px',
                            fontSize: '11px',
                            fontWeight: 700,
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px'
                          }}
                        >
                          <RefreshCw size={11} /> Swap
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => toggleSave(item.id, { kind: item.kind, prototype: 'storyboard' })}
                        style={{
                          background: isSaved ? 'rgba(16, 185, 129, 0.2)' : 'rgba(56, 189, 248, 0.14)',
                          border: isSaved ? '1px solid rgba(52, 211, 153, 0.55)' : '1px solid rgba(56, 189, 248, 0.4)',
                          color: isSaved ? '#6ee7b7' : '#7dd3fc',
                          borderRadius: '999px',
                          padding: '6px 11px',
                          fontSize: '11px',
                          fontWeight: 800,
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px'
                        }}
                      >
                        <Heart size={12} fill={isSaved ? '#34d399' : 'none'} />
                        <span>{isSaved ? 'Saved' : 'Love this'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* CHAPTER 4: 21:30 WHERE YOU SLEEP (BOOKABLE STAY BLENDED NATURALLY AS THE CLIMAX) */}
        {activeStay && stayMeta && (
          <div style={{ position: 'relative' }}>
            <span style={{
              position: 'absolute',
              left: '-25px',
              top: '14px',
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              background: '#fbbf24',
              border: '2px solid #050b14',
              boxShadow: '0 0 10px rgba(251,191,36,0.7)'
            }} />

            <div style={{
              background: 'linear-gradient(155deg, rgba(18, 28, 48, 0.96) 0%, rgba(10, 18, 34, 0.98) 100%)',
              border: '1px solid rgba(251, 191, 36, 0.35)',
              borderRadius: '18px',
              overflow: 'hidden'
            }}>
              <div style={{ position: 'relative', height: '195px' }}>
                <img
                  src={stayMeta.photos[stayPhotoIdx % stayMeta.photos.length]?.url}
                  alt={activeStay.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,11,20,0.35) 0%, rgba(5,11,20,0.05) 45%, rgba(5,11,20,0.92) 100%)' }} />
                <div style={{ position: 'absolute', top: '10px', left: '12px', right: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '10.5px', fontWeight: 900, color: '#fde68a', background: 'rgba(5,11,20,0.84)', padding: '4px 9px', borderRadius: '999px' }}>
                    21:30 · Where You Sleep
                  </span>
                  {stayMeta.photos.length > 1 && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <button type="button" onClick={() => setStayPhotoIdx((p) => (p - 1 + stayMeta.photos.length) % stayMeta.photos.length)} style={{ width: '26px', height: '26px', borderRadius: '50%', background: 'rgba(5,11,20,0.78)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><ChevronLeft size={14} /></button>
                      <button type="button" onClick={() => setStayPhotoIdx((p) => (p + 1) % stayMeta.photos.length)} style={{ width: '26px', height: '26px', borderRadius: '50%', background: 'rgba(5,11,20,0.78)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><ChevronRight size={14} /></button>
                    </div>
                  )}
                </div>
                <div style={{ position: 'absolute', left: '14px', right: '14px', bottom: '10px' }}>
                  <div style={{ fontSize: '18px', fontWeight: 900, color: '#ffffff' }}>{activeStay.name}</div>
                  <div style={{ fontSize: '11.5px', color: '#fde68a', fontWeight: 700 }}>{activeStay.walkability}</div>
                </div>
              </div>

              <div style={{ padding: '12px 14px 14px 14px' }}>
                <p style={{ margin: '0 0 10px 0', fontSize: '12.5px', color: '#e2e8f0', lineHeight: 1.48 }}>
                  {activeStay.loveThisIf}
                </p>

                <div style={{ display: 'flex', gap: '6px', marginBottom: '6px' }}>
                  {stays.length > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        triggerVibeHaptic('tap');
                        setStayPhotoIdx(0);
                        setSwapIdxBySlot((prev) => ({ ...prev, stay: (prev.stay || 0) + 1 }));
                      }}
                      style={{
                        background: 'rgba(255,255,255,0.06)',
                        border: '1px solid rgba(255,255,255,0.14)',
                        color: '#cbd5e1',
                        borderRadius: '999px',
                        padding: '6px 10px',
                        fontSize: '11px',
                        fontWeight: 700,
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      <RefreshCw size={11} /> Try another stay ({((swapIdxBySlot.stay || 0) % stays.length) + 1}/{stays.length})
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => toggleSave(activeStay.id, { kind: 'stay', prototype: 'storyboard' })}
                    style={{
                      background: savedIds.includes(activeStay.id) ? 'rgba(16, 185, 129, 0.2)' : 'rgba(251, 191, 36, 0.14)',
                      border: savedIds.includes(activeStay.id) ? '1px solid rgba(52, 211, 153, 0.55)' : '1px solid rgba(251, 191, 36, 0.45)',
                      color: savedIds.includes(activeStay.id) ? '#6ee7b7' : '#fde68a',
                      borderRadius: '999px',
                      padding: '6px 11px',
                      fontSize: '11px',
                      fontWeight: 800,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px'
                    }}
                  >
                    <Heart size={12} fill={savedIds.includes(activeStay.id) ? '#34d399' : 'none'} />
                    <span>{savedIds.includes(activeStay.id) ? 'Saved Stay' : 'Save Stay'}</span>
                  </button>
                </div>

                <InlineStayRateDrawer
                  stay={activeStay}
                  liveMeta={stayMeta}
                  tripContext={tripContext}
                  loadingRates={loadingRates}
                  onUpdateTrip={onUpdateTrip}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      <QuietInsiderFaqFooter hood={hood} />
    </div>
  );
}

/* ============================================================================
   CONCEPT 2: "THE LIVE MOODBOARD" (Soho — /destinations/london/soho)
   Visual magazine grid mixing Free Gems + Experiences + Stays with Heart & Swap
   ============================================================================ */
export function MoodboardConfirmationView({
  hood,
  savedProfile,
  personalStory,
  liveHotelsById,
  tripContext,
  loadingRates,
  onUpdateTrip
}) {
  const { savedIds, toggleSave } = useTripBag(hood.slug);
  const [stayPhotoIdxById, setStayPhotoIdxById] = useState({});
  const [showBagSheet, setShowBagSheet] = useState(false);
  const [copiedBag, setCopiedBag] = useState(false);

  const cards = useMemo(() => {
    const items = [];
    const gems = hood.gems || [];
    const stays = hood.stays || [];
    const tours = hood.tours || [];

    // Deliberately interleave Free Gem -> Stay -> Free Gem -> Experience -> Stay -> Free Gem
    if (gems[0]) items.push({ id: gems[0].id, kind: 'free', badge: 'Free Gem', title: gems[0].name, desc: gems[0].desc, meta: gems[0].walkTime, photo: gems[0].image });
    if (stays[0]) items.push({ id: stays[0].id, kind: 'stay', badge: 'Boutique Stay', stay: stays[0] });
    if (gems[1]) items.push({ id: gems[1].id, kind: 'free', badge: 'Zero-Chain', title: gems[1].name, desc: gems[1].desc, meta: gems[1].walkTime, photo: gems[1].image });
    if (tours[0]) items.push({ id: tours[0].id, kind: 'tour', badge: `Walk · £${tours[0].price}`, title: tours[0].name, desc: tours[0].whyShort, meta: tours[0].duration, photo: tours[0].image });
    if (stays[1]) items.push({ id: stays[1].id, kind: 'stay', badge: 'Stay Match', stay: stays[1] });
    if (gems[2]) items.push({ id: gems[2].id, kind: 'free', badge: 'Local Secret', title: gems[2].name, desc: gems[2].desc, meta: gems[2].walkTime, photo: gems[2].image });
    return items;
  }, [hood]);

  const savedCards = cards.filter((c) => savedIds.includes(c.id));

  const handleCopyBag = () => {
    triggerVibeHaptic('complete');
    const list = savedCards.map((c) => `• ${c.kind === 'stay' ? c.stay.name : c.title} (${c.badge})`).join('\n');
    const txt = `My ${hood.cityName} Moodboard Saves:\n${list}\n→ https://www.travelvrse.com/destinations/london/${hood.slug}`;
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(txt).catch(() => {});
    setCopiedBag(true);
    setTimeout(() => setCopiedBag(false), 2000);
  };

  return (
    <div style={{ maxWidth: '880px', margin: '0 auto', paddingBottom: '155px' }}>
      <PrototypeHeroReveal
        hood={hood}
        savedProfile={savedProfile}
        personalStory={personalStory}
        prototypeLabel="Concept 2 · Live Moodboard"
      />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
        <div style={{ fontSize: '12px', fontWeight: 900, letterSpacing: '0.7px', textTransform: 'uppercase', color: '#c4b5fd' }}>
          Tap ♥ on what feels like your {hood.cityName}
        </div>
        <span style={{ fontSize: '11.5px', fontWeight: 700, color: '#94a3b8' }}>
          {savedCards.length} saved
        </span>
      </div>

      {/* MIXED VISUAL MOODBOARD GRID */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
        {cards.map((card) => {
          const isSaved = savedIds.includes(card.id);
          if (card.kind === 'stay') {
            const stayMeta = getStayLiveMeta(card.stay, liveHotelsById);
            const pIdx = stayPhotoIdxById[card.id] || 0;
            return (
              <div key={card.id} style={{
                background: 'rgba(15, 23, 42, 0.94)',
                border: isSaved ? '1px solid rgba(52, 211, 153, 0.55)' : '1px solid rgba(251, 191, 36, 0.28)',
                borderRadius: '18px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column'
              }}>
                <div style={{ position: 'relative', height: '190px' }}>
                  <img src={stayMeta.photos[pIdx % stayMeta.photos.length]?.url} alt={card.stay.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,11,20,0.3) 0%, transparent 45%, rgba(5,11,20,0.92) 100%)' }} />
                  <span style={{ position: 'absolute', top: '10px', left: '10px', fontSize: '10px', fontWeight: 900, color: '#fde68a', background: 'rgba(5,11,20,0.82)', padding: '4px 9px', borderRadius: '999px' }}>
                    {card.badge}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleSave(card.id, { kind: 'stay', prototype: 'moodboard' })}
                    aria-label="Save stay"
                    style={{
                      position: 'absolute',
                      top: '10px',
                      right: '10px',
                      width: '34px',
                      height: '34px',
                      borderRadius: '50%',
                      background: isSaved ? 'rgba(16, 185, 129, 0.92)' : 'rgba(5, 11, 20, 0.78)',
                      border: '1px solid rgba(255,255,255,0.25)',
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer'
                    }}
                  >
                    <Heart size={15} fill={isSaved ? '#ffffff' : 'none'} />
                  </button>
                  {stayMeta.photos.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setStayPhotoIdxById((prev) => ({ ...prev, [card.id]: (pIdx + 1) % stayMeta.photos.length }))}
                      style={{ position: 'absolute', right: '10px', bottom: '10px', background: 'rgba(5,11,20,0.8)', border: '1px solid rgba(255,255,255,0.22)', color: '#fff', borderRadius: '999px', padding: '3px 8px', fontSize: '10px', fontWeight: 700, cursor: 'pointer' }}
                    >
                      Photo {(pIdx % stayMeta.photos.length) + 1}/{stayMeta.photos.length} →
                    </button>
                  )}
                  <div style={{ position: 'absolute', left: '12px', right: '90px', bottom: '10px', fontSize: '16px', fontWeight: 900, color: '#ffffff' }}>
                    {card.stay.name}
                  </div>
                </div>
                <div style={{ padding: '12px 14px 14px 14px' }}>
                  <p style={{ margin: '0 0 6px 0', fontSize: '12.5px', color: '#cbd5e1', lineHeight: 1.45 }}>{card.stay.loveThisIf}</p>
                  <InlineStayRateDrawer
                    stay={card.stay}
                    liveMeta={stayMeta}
                    tripContext={tripContext}
                    loadingRates={loadingRates}
                    onUpdateTrip={onUpdateTrip}
                  />
                </div>
              </div>
            );
          }

          return (
            <div key={card.id} style={{
              background: 'rgba(15, 23, 42, 0.92)',
              border: isSaved ? '1px solid rgba(52, 211, 153, 0.55)' : '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '18px',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column'
            }}>
              <div style={{ position: 'relative', height: '190px' }}>
                <img src={card.photo} alt={card.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,11,20,0.3) 0%, transparent 45%, rgba(5,11,20,0.92) 100%)' }} />
                <span style={{
                  position: 'absolute',
                  top: '10px',
                  left: '10px',
                  fontSize: '10px',
                  fontWeight: 900,
                  color: card.kind === 'free' ? '#34d399' : '#7dd3fc',
                  background: 'rgba(5,11,20,0.82)',
                  padding: '4px 9px',
                  borderRadius: '999px'
                }}>
                  {card.badge}
                </span>
                <button
                  type="button"
                  onClick={() => toggleSave(card.id, { kind: card.kind, prototype: 'moodboard' })}
                  aria-label="Save item"
                  style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    width: '34px',
                    height: '34px',
                    borderRadius: '50%',
                    background: isSaved ? 'rgba(16, 185, 129, 0.92)' : 'rgba(5, 11, 20, 0.78)',
                    border: '1px solid rgba(255,255,255,0.25)',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                  }}
                >
                  <Heart size={15} fill={isSaved ? '#ffffff' : 'none'} />
                </button>
                <div style={{ position: 'absolute', left: '12px', right: '12px', bottom: '10px', fontSize: '16px', fontWeight: 900, color: '#ffffff' }}>
                  {card.title}
                </div>
              </div>
              <div style={{ padding: '12px 14px 14px 14px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <p style={{ margin: '0 0 8px 0', fontSize: '12.5px', color: '#cbd5e1', lineHeight: 1.45 }}>{card.desc}</p>
                <div style={{ fontSize: '11px', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <MapPin size={11} color="#7dd3fc" /> {card.meta}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* FLOATING MY TRIP BAG PILL (CLEARS PERSISTENT SPOTIFY DOCK) */}
      {savedCards.length > 0 && (
        <div style={{
          position: 'fixed',
          left: '50%',
          transform: 'translateX(-50%)',
          bottom: '132px',
          zIndex: 850,
          width: 'min(92vw, 420px)'
        }}>
          {showBagSheet && (
            <div style={{
              marginBottom: '8px',
              background: 'rgba(10, 18, 34, 0.98)',
              border: '1px solid rgba(52, 211, 153, 0.45)',
              borderRadius: '16px',
              padding: '12px 14px',
              boxShadow: '0 14px 36px rgba(0,0,0,0.65)'
            }}>
              <div style={{ fontSize: '11px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.7px', color: '#34d399', marginBottom: '8px' }}>
                Your Saved {hood.cityName} Picks
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '10px' }}>
                {savedCards.map((c) => (
                  <div key={c.id} style={{ fontSize: '12.5px', color: '#f8fafc', fontWeight: 700, display: 'flex', justifyContent: 'space-between' }}>
                    <span>{c.kind === 'stay' ? c.stay.name : c.title}</span>
                    <span style={{ fontSize: '10.5px', color: '#94a3b8' }}>{c.badge}</span>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={handleCopyBag}
                style={{
                  width: '100%',
                  background: 'linear-gradient(135deg, #10b981, #0ea5e9)',
                  border: 'none',
                  borderRadius: '10px',
                  padding: '9px',
                  color: '#04101d',
                  fontSize: '12px',
                  fontWeight: 900,
                  cursor: 'pointer'
                }}
              >
                {copiedBag ? '✓ Copied to share with your travel partner!' : 'Copy & Share My Trip List'}
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              triggerVibeHaptic('tap');
              setShowBagSheet((p) => !p);
            }}
            style={{
              width: '100%',
              background: 'linear-gradient(135deg, #10b981 0%, #0284c7 100%)',
              border: '1px solid rgba(255,255,255,0.25)',
              borderRadius: '999px',
              padding: '11px 16px',
              color: '#ffffff',
              fontSize: '12.5px',
              fontWeight: 900,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              boxShadow: '0 10px 28px rgba(16, 185, 129, 0.4)'
            }}
          >
            <Bookmark size={14} />
            <span>My {hood.cityName} Trip · {savedCards.length} saved</span>
            <ArrowRight size={14} />
          </button>
        </div>
      )}

      <QuietInsiderFaqFooter hood={hood} />
    </div>
  );
}

/* ============================================================================
   CONCEPT 3: "KEEP OR SWAP" LAYERED TRIP BUILDER (Shoreditch — /destinations/london/shoreditch)
   3 crisp mobile layers: Reveal -> 5-Card Keep-or-Swap Stack -> Your Kept Trip
   ============================================================================ */
export function KeepSwapConfirmationView({
  hood,
  savedProfile,
  personalStory,
  liveHotelsById,
  tripContext,
  loadingRates,
  onUpdateTrip
}) {
  const { savedIds, keepItem, toggleSave } = useTripBag(hood.slug);
  const [cardIdx, setCardIdx] = useState(0);
  const [altOffset, setAltOffset] = useState({});
  const [stayPhotoIdx, setStayPhotoIdx] = useState(0);
  const [copiedTrip, setCopiedTrip] = useState(false);

  const deckSlots = useMemo(() => {
    const gems = hood.gems || [];
    const stays = hood.stays || [];
    const tours = hood.tours || [];
    return [
      {
        slotKey: 'morning',
        kicker: 'Card 1 of 4 · Free Morning Spot',
        pool: gems.map((g) => ({ id: g.id, kind: 'free', badge: `Free · ${g.badge}`, title: g.name, desc: g.desc, meta: g.walkTime, photo: g.image }))
      },
      {
        slotKey: 'stay',
        kicker: 'Card 2 of 4 · Your Matched Stay',
        pool: stays.map((s) => ({ id: s.id, kind: 'stay', badge: 'Boutique Stay', stay: s }))
      },
      {
        slotKey: 'experience',
        kicker: 'Card 3 of 4 · Local Experience',
        pool: [
          ...tours.map((t) => ({ id: t.id, kind: 'tour', badge: `Walk · £${t.price}`, title: t.name, desc: t.whyShort, meta: t.duration, photo: t.image })),
          ...gems.slice(1).map((g) => ({ id: g.id, kind: 'free', badge: `Free · ${g.badge}`, title: g.name, desc: g.desc, meta: g.walkTime, photo: g.image }))
        ]
      },
      {
        slotKey: 'afterdark',
        kicker: 'Card 4 of 4 · Hidden Gem',
        pool: [...gems.slice().reverse()].map((g) => ({ id: g.id, kind: 'free', badge: `Free · ${g.badge}`, title: g.name, desc: g.desc, meta: g.walkTime, photo: g.image }))
      }
    ].filter((s) => s.pool.length > 0);
  }, [hood]);

  const currentSlot = deckSlots[cardIdx % deckSlots.length];
  const currentCard = currentSlot?.pool[(altOffset[currentSlot.slotKey] || 0) % currentSlot.pool.length];
  const isFinishedDeck = cardIdx >= deckSlots.length;

  const allItemsById = useMemo(() => {
    const map = {};
    deckSlots.forEach((s) => s.pool.forEach((item) => { map[item.id] = item; }));
    return map;
  }, [deckSlots]);

  const keptItems = savedIds.map((id) => allItemsById[id]).filter(Boolean);

  const handleKeepCurrent = () => {
    if (!currentCard) return;
    keepItem(currentCard.id, { kind: currentCard.kind, prototype: 'keep_swap' });
    setStayPhotoIdx(0);
    setCardIdx((i) => i + 1);
  };

  const handleSwapCurrent = () => {
    if (!currentSlot) return;
    triggerVibeHaptic('tap');
    setStayPhotoIdx(0);
    setAltOffset((prev) => ({ ...prev, [currentSlot.slotKey]: (prev[currentSlot.slotKey] || 0) + 1 }));
    trackCoreFunnelEvent('keep_swap_alternative', { neighbourhood: hood.slug, slot: currentSlot.slotKey });
  };

  const handleShareKept = () => {
    triggerVibeHaptic('complete');
    const lines = keptItems.map((c) => `✓ ${c.kind === 'stay' ? c.stay.name : c.title}`);
    const text = `My Kept ${hood.cityName} Trip:\n${lines.join('\n')}\n→ https://www.travelvrse.com/destinations/london/${hood.slug}`;
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).catch(() => {});
    setCopiedTrip(true);
    setTimeout(() => setCopiedTrip(false), 2000);
  };

  return (
    <div style={{ maxWidth: '580px', margin: '0 auto', paddingBottom: '140px' }}>
      {/* LAYER 1: REVEAL */}
      <PrototypeHeroReveal
        hood={hood}
        savedProfile={savedProfile}
        personalStory={personalStory}
        prototypeLabel="Concept 3 · Keep or Swap Builder"
      />

      {/* LAYER 2: KEEP OR SWAP CARD STACK */}
      <div style={{ marginBottom: '22px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
          <span style={{ fontSize: '11.5px', fontWeight: 900, letterSpacing: '0.8px', textTransform: 'uppercase', color: '#34d399' }}>
            {isFinishedDeck ? 'Trip Mixtape Complete' : currentSlot.kicker}
          </span>
          <div style={{ display: 'flex', gap: '5px' }}>
            {deckSlots.map((s, idx) => (
              <button
                key={s.slotKey}
                type="button"
                onClick={() => setCardIdx(idx)}
                aria-label={`Jump to card ${idx + 1}`}
                style={{
                  width: idx === cardIdx ? '22px' : '8px',
                  height: '8px',
                  borderRadius: '999px',
                  border: 'none',
                  background: idx < cardIdx ? '#10b981' : idx === cardIdx ? '#ffffff' : 'rgba(255,255,255,0.2)',
                  cursor: 'pointer',
                  transition: 'width 0.2s ease'
                }}
              />
            ))}
          </div>
        </div>

        {!isFinishedDeck && currentCard ? (
          <div style={{
            background: 'rgba(15, 23, 42, 0.96)',
            border: '1px solid rgba(56, 189, 248, 0.3)',
            borderRadius: '22px',
            overflow: 'hidden',
            boxShadow: '0 22px 45px rgba(0,0,0,0.55)'
          }}>
            {currentCard.kind === 'stay' ? (() => {
              const stayMeta = getStayLiveMeta(currentCard.stay, liveHotelsById);
              return (
                <>
                  <div style={{ position: 'relative', height: '240px' }}>
                    <img src={stayMeta.photos[stayPhotoIdx % stayMeta.photos.length]?.url} alt={currentCard.stay.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,11,20,0.3) 0%, transparent 45%, rgba(5,11,20,0.95) 100%)' }} />
                    <span style={{ position: 'absolute', top: '12px', left: '12px', fontSize: '10.5px', fontWeight: 900, color: '#fde68a', background: 'rgba(5,11,20,0.82)', padding: '4px 10px', borderRadius: '999px' }}>
                      {currentCard.badge}
                    </span>
                    {stayMeta.photos.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setStayPhotoIdx((p) => (p + 1) % stayMeta.photos.length)}
                        style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(5,11,20,0.82)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', borderRadius: '999px', padding: '4px 10px', fontSize: '10.5px', fontWeight: 700, cursor: 'pointer' }}
                      >
                        Next photo ({(stayPhotoIdx % stayMeta.photos.length) + 1}/{stayMeta.photos.length}) →
                      </button>
                    )}
                    <div style={{ position: 'absolute', left: '16px', right: '16px', bottom: '12px' }}>
                      <div style={{ fontSize: '21px', fontWeight: 900, color: '#ffffff' }}>{currentCard.stay.name}</div>
                      <div style={{ fontSize: '12px', color: '#fde68a', fontWeight: 700 }}>{currentCard.stay.walkability}</div>
                    </div>
                  </div>
                  <div style={{ padding: '14px 16px 16px 16px' }}>
                    <p style={{ margin: '0 0 8px 0', fontSize: '13px', color: '#e2e8f0', lineHeight: 1.5 }}>{currentCard.stay.loveThisIf}</p>
                    <InlineStayRateDrawer
                      stay={currentCard.stay}
                      liveMeta={stayMeta}
                      tripContext={tripContext}
                      loadingRates={loadingRates}
                      onUpdateTrip={onUpdateTrip}
                    />
                  </div>
                </>
              );
            })() : (
              <>
                <div style={{ position: 'relative', height: '240px' }}>
                  <img src={currentCard.photo} alt={currentCard.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,11,20,0.3) 0%, transparent 45%, rgba(5,11,20,0.95) 100%)' }} />
                  <span style={{ position: 'absolute', top: '12px', left: '12px', fontSize: '10.5px', fontWeight: 900, color: '#34d399', background: 'rgba(5,11,20,0.82)', padding: '4px 10px', borderRadius: '999px' }}>
                    {currentCard.badge}
                  </span>
                  <div style={{ position: 'absolute', left: '16px', right: '16px', bottom: '12px' }}>
                    <div style={{ fontSize: '21px', fontWeight: 900, color: '#ffffff' }}>{currentCard.title}</div>
                    <div style={{ fontSize: '12px', color: '#7dd3fc', fontWeight: 700 }}>{currentCard.meta}</div>
                  </div>
                </div>
                <div style={{ padding: '14px 16px 6px 16px' }}>
                  <p style={{ margin: 0, fontSize: '13px', color: '#e2e8f0', lineHeight: 1.5 }}>{currentCard.desc}</p>
                </div>
              </>
            )}

            {/* BIG THUMB-FRIENDLY KEEP OR SWAP CONTROLS */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.25fr', gap: '10px', padding: '14px 16px 16px 16px' }}>
              <button
                type="button"
                onClick={handleSwapCurrent}
                style={{
                  height: '46px',
                  borderRadius: '13px',
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(255,255,255,0.18)',
                  color: '#e2e8f0',
                  fontSize: '13px',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px'
                }}
              >
                <RefreshCw size={14} />
                <span>Show another</span>
              </button>
              <button
                type="button"
                onClick={handleKeepCurrent}
                style={{
                  height: '46px',
                  borderRadius: '13px',
                  background: 'linear-gradient(135deg, #10b981 0%, #0ea5e9 100%)',
                  border: 'none',
                  color: '#04101d',
                  fontSize: '13.5px',
                  fontWeight: 900,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  boxShadow: '0 8px 22px rgba(16, 185, 129, 0.35)'
                }}
              >
                <Heart size={15} fill="#04101d" />
                <span>Keep for My Trip</span>
              </button>
            </div>
          </div>
        ) : (
          <div style={{
            background: 'rgba(16, 185, 129, 0.1)',
            border: '1px solid rgba(52, 211, 153, 0.4)',
            borderRadius: '18px',
            padding: '18px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '16px', fontWeight: 900, color: '#ffffff', marginBottom: '6px' }}>
              Your {hood.cityName} shortlist is ready!
            </div>
            <button
              type="button"
              onClick={() => setCardIdx(0)}
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.18)',
                color: '#e2e8f0',
                borderRadius: '999px',
                padding: '6px 14px',
                fontSize: '11.5px',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              Browse cards again
            </button>
          </div>
        )}
      </div>

      {/* LAYER 3: YOUR KEPT TRIP */}
      <div style={{
        background: 'rgba(15, 23, 42, 0.88)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '18px',
        padding: '16px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '12px' }}>
          <div style={{ fontSize: '12px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.7px', color: '#7dd3fc' }}>
            Your Kept {hood.cityName} Trip ({keptItems.length})
          </div>
          {keptItems.length > 0 && (
            <button
              type="button"
              onClick={handleShareKept}
              style={{
                background: 'rgba(16, 185, 129, 0.16)',
                border: '1px solid rgba(52, 211, 153, 0.45)',
                color: '#6ee7b7',
                borderRadius: '999px',
                padding: '5px 11px',
                fontSize: '11px',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px'
              }}
            >
              {copiedTrip ? <Check size={12} /> : <Share2 size={12} />}
              <span>{copiedTrip ? 'Copied!' : 'Share Trip'}</span>
            </button>
          )}
        </div>

        {keptItems.length === 0 ? (
          <p style={{ margin: 0, fontSize: '12.5px', color: '#94a3b8' }}>
            Tap <strong>Keep for My Trip</strong> on any card above to build your personal {hood.cityName} shortlist.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {keptItems.map((item) => (
              <div key={item.id} style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '10px',
                background: 'rgba(5, 11, 20, 0.65)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '12px',
                padding: '8px 10px'
              }}>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: '13px', fontWeight: 800, color: '#ffffff' }}>
                    {item.kind === 'stay' ? item.stay.name : item.title}
                  </div>
                  <div style={{ fontSize: '11px', color: '#94a3b8' }}>{item.badge}</div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleSave(item.id, { kind: item.kind, prototype: 'keep_swap' })}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#94a3b8',
                    fontSize: '11px',
                    cursor: 'pointer'
                  }}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <QuietInsiderFaqFooter hood={hood} />
    </div>
  );
}
