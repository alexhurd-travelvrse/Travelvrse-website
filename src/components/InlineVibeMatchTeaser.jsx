import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, Footprints, Music, Pause, Play, RefreshCw, Sparkles, X } from 'lucide-react';
import { savePortableVibeProfile } from '../services/vibeProfileStore';
import { trackCoreFunnelEvent } from '../services/vibeIntentTelemetry';
import { writeAtmosvibeIntent } from '../services/atmosvibeIntentService';
import { triggerVibeHaptic } from '../services/vibeSoundtrackService';
import { getCanonicalTagById } from '../data/atmosvibeTrendTaxonomy';
import {
  deriveVibeMatchProfile,
  getSurfacedMoodsForNeighbourhood,
  INTENT_EVENTS,
  SCENE_PREFERENCES,
  STAY_AESTHETICS
} from '../data/atmosvibeMoodTaxonomy';
import { useSpotifyPlayer } from '../context/SpotifyPlayerContext';

/**
 * Compact Vibe Match Launcher + 4-Beat Orthogonal Modal (V7) + Scroll-Triggered Sticky Pill
 *
 * Designed for cold SEO / GEO visitors landing on a prerendered destination page:
 *  - Compact single-row launcher ("20-Second Vibe Match · 4 Visual Choices") preserves above-the-fold scannability
 *  - Opens the 4 orthogonal beats in a focused modal:
 *      01 · Scene (Iconic vs Insider)
 *      02 · Energy (Still & Spacious vs Lively & Stimulating)
 *      03 · Experience (Explore vs Join In)
 *      04 · Stay Aesthetic (Minimal & Refined vs Characterful & Layered)
 *  - Outputs an honest Provisional Vibe Match (top mode + clickable close seconds) with zero fake percentages
 */
export default function InlineVibeMatchTeaser({
  hood,
  trendSignal,
  savedProfile,
  tripContext,
  surfacedMoods = null,
  provisionalProfile = null,
  activeMood = null,
  moodSource = null,
  onConfirmMood = null,
  onMatchComplete
}) {
  const teaserRef = useRef(null);
  const spotifyPlayer = useSpotifyPlayer();
  const [modalOpen, setModalOpen] = useState(false);
  const [activeBeatIdx, setActiveBeatIdx] = useState(0);
  const [draftPicks, setDraftPicks] = useState([]);
  const [showStickyPill, setShowStickyPill] = useState(false);

  const resolvedSurfacedMoods = useMemo(
    () =>
      Array.isArray(surfacedMoods) && surfacedMoods.length > 0
        ? surfacedMoods
        : getSurfacedMoodsForNeighbourhood(hood, trendSignal),
    [surfacedMoods, hood, trendSignal]
  );

  // Keep Spotify soundtrack synced whenever the 4-beat Vibe Match modal opens
  useEffect(() => {
    if (modalOpen && hood?.id && spotifyPlayer?.activateNeighbourhood) {
      spotifyPlayer.activateNeighbourhood(hood.id, { autoOpenDesktop: false });
    }
  }, [modalOpen, hood?.id, spotifyPlayer?.activateNeighbourhood]);

  const isSpotifyPlaying = Boolean(spotifyPlayer?.isPlaying && spotifyPlayer?.activeCityKey === hood?.id);
  const handleToggleSpotify = () => {
    triggerVibeHaptic('tap');
    if (!spotifyPlayer) return;
    if (spotifyPlayer.activeCityKey === hood?.id && spotifyPlayer.hasStartedPlayback) {
      spotifyPlayer.togglePlay();
    } else {
      spotifyPlayer.activateNeighbourhood(hood.id, { mood: 'buzz', autoOpenDesktop: true });
      spotifyPlayer.openDock({ manual: true });
    }
  };

  const beats = useMemo(() => {
    if (!hood?.storyBeats) return [];
    const { culture, time, wander, sleep } = hood.storyBeats;
    const finalBeat = sleep;
    return [
      { stepId: 'culture', ...culture },
      { stepId: 'time', ...time },
      { stepId: 'wander', ...wander },
      { stepId: 'sleep', ...finalBeat }
    ].filter((b) => b && b.left && b.right);
  }, [hood]);

  const hasMatched = Boolean(savedProfile?.picks?.length >= 4);
  const beat01 = beats[0];
  const currentBeat = beats[activeBeatIdx] || beat01;

  // Observe when compact launcher scrolls out of view
  useEffect(() => {
    if (typeof window === 'undefined' || !teaserRef.current || hasMatched) {
      setShowStickyPill(false);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowStickyPill(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0.1 }
    );
    observer.observe(teaserRef.current);
    return () => observer.disconnect();
  }, [hasMatched, hood?.slug]);

  const effectiveProfile = useMemo(() => {
    if (provisionalProfile?.provisionalMode) return provisionalProfile;
    if (savedProfile?.v7Profile?.provisionalMode) return savedProfile.v7Profile;
    if (savedProfile?.picks?.length >= 4) {
      return deriveVibeMatchProfile(savedProfile.picks, resolvedSurfacedMoods);
    }
    return null;
  }, [provisionalProfile, savedProfile, resolvedSurfacedMoods]);

  if (!beat01) return null;

  const deriveMatchedTrendTag = (finalPicks) => {
    const map = trendSignal?.beatChoiceToTrendTag || {};
    const tally = {};
    finalPicks.forEach((p, idx) => {
      const tagId = p.trendTagId || map[p.choiceId];
      if (!tagId) return;
      tally[tagId] = (tally[tagId] || 0) + (idx === 3 ? 1.35 : 1);
    });
    const ranked = Object.entries(tally).sort((a, b) => b[1] - a[1]);
    return ranked[0]?.[0] || trendSignal?.topTrendingTags?.[0]?.tagId || null;
  };

  const handleSelectChoice = (beat, side) => {
    triggerVibeHaptic('tap');
    const chosen = side === 'left' ? beat.left : beat.right;
    const pickEntry = {
      stepId: beat.stepId,
      side,
      choiceId: chosen.id,
      label: chosen.label,
      subLabel: chosen.subLabel,
      trendTagId: chosen.trendTagId || trendSignal?.beatChoiceToTrendTag?.[chosen.id] || null,
      sceneLean: chosen.sceneLean || null,
      arousalPref: chosen.arousalPref || null,
      experienceStyle: chosen.experienceStyle || null,
      stayAesthetic: chosen.stayAesthetic || null
    };

    trackCoreFunnelEvent('inline_vibe_match_pick', {
      neighbourhood: hood.slug,
      step_id: beat.stepId,
      choice_id: chosen.id,
      trend_tag: pickEntry.trendTagId,
      entry_surface: 'modal'
    });

    try {
      writeAtmosvibeIntent({
        eventType: INTENT_EVENTS.VIBE_MATCH_BEAT_SELECTED,
        cityKey: hood.id,
        neighbourhoodSlug: hood.slug,
        slot: beat.stepId,
        entityId: chosen.id,
        entityName: chosen.label,
        beatKey: beat.stepId,
        sceneLean: pickEntry.sceneLean,
        arousalPref: pickEntry.arousalPref,
        experienceStyle: pickEntry.experienceStyle,
        stayAesthetic: pickEntry.stayAesthetic
      });
    } catch {
      /* ignore telemetry storage errors */
    }

    const nextPicks = [...draftPicks.slice(0, activeBeatIdx), pickEntry];
    setDraftPicks(nextPicks);

    if (activeBeatIdx < beats.length - 1) {
      setActiveBeatIdx(activeBeatIdx + 1);
    } else {
      const matchedTrendTag = deriveMatchedTrendTag(nextPicks);
      const v7Profile = deriveVibeMatchProfile(nextPicks, resolvedSurfacedMoods);
      const saved = savePortableVibeProfile({
        city: hood.id,
        picks: nextPicks,
        alignmentPct: null,
        strongestPick: v7Profile?.provisionalMode?.label || pickEntry.label,
        v7Profile,
        tripContext
      });
      trackCoreFunnelEvent('inline_vibe_match_complete', {
        neighbourhood: hood.slug,
        matched_trend_tag: matchedTrendTag,
        provisional_mode: v7Profile?.provisionalMode?.id || null,
        picks: nextPicks.map((p) => p.choiceId)
      });
      try {
        writeAtmosvibeIntent({
          eventType: INTENT_EVENTS.MODE_INFERRED,
          cityKey: hood.id,
          neighbourhoodSlug: hood.slug,
          activeTrendTag: matchedTrendTag,
          matchedTrendTag,
          activeMood: v7Profile?.provisionalMode?.id || null,
          moodSource: 'vibe_match',
          sceneLean: v7Profile?.sceneLean || null,
          stayAesthetic: v7Profile?.stayAesthetic || null,
          picks: nextPicks
        });
      } catch {
      /* ignore telemetry storage errors */
    }
      setModalOpen(false);
      setActiveBeatIdx(0);
      if (onMatchComplete) {
        onMatchComplete({ savedProfile: saved, picks: nextPicks, matchedTrendTag, v7Profile });
      }
    }
  };

  const openFromStickyOrRetake = () => {
    triggerVibeHaptic('tap');
    setDraftPicks([]);
    setActiveBeatIdx(0);
    setModalOpen(true);
    try {
      writeAtmosvibeIntent({
        eventType: INTENT_EVENTS.VIBE_MATCH_STARTED,
        cityKey: hood.id,
        neighbourhoodSlug: hood.slug,
        slot: 'vibe_match'
      });
    } catch {
      /* ignore telemetry storage errors */
    }
  };

  const matchedTagId = savedProfile?.picks ? deriveMatchedTrendTag(savedProfile.picks) : null;
  const matchedTag = matchedTagId ? getCanonicalTagById(matchedTagId) : null;
  const provisionalMode = effectiveProfile?.provisionalMode || null;
  const secondaryModes = effectiveProfile?.secondaryModes || [];
  const sceneLeanObj =
    effectiveProfile?.sceneLean && SCENE_PREFERENCES[effectiveProfile.sceneLean]
      ? SCENE_PREFERENCES[effectiveProfile.sceneLean]
      : null;
  const stayAestheticObj =
    effectiveProfile?.stayAesthetic && STAY_AESTHETICS[effectiveProfile.stayAesthetic]
      ? STAY_AESTHETICS[effectiveProfile.stayAesthetic]
      : null;
  const isConfirmedMatch = Boolean(moodSource === 'user' && activeMood && provisionalMode?.id === activeMood);

  return (
    <>
      <section ref={teaserRef} className="vcb-inline-match" aria-label={`Match your ${hood.cityName} vibe`}>
        {hasMatched ? (
          <div className="vcb-inline-match-done vcb-provisional-card">
            <div className="vcb-provisional-main">
              <span className="vcb-inline-match-check" aria-hidden="true">
                <Check size={13} />
              </span>
              <div>
                <div className="vcb-provisional-eyebrow">
                  {isConfirmedMatch ? 'Confirmed mood' : 'Provisional match'}
                  {matchedTag ? ` · ${matchedTag.label}` : ''}
                </div>
                <div className="vcb-provisional-title">
                  {provisionalMode ? (
                    <>
                      <span>{provisionalMode.label}</span>
                      {sceneLeanObj && sceneLeanObj.id !== 'balanced' && (
                        <span className="vcb-provisional-badge">Scene lean: {sceneLeanObj.label}</span>
                      )}
                      {stayAestheticObj && (
                        <span className="vcb-provisional-badge">Stay: {stayAestheticObj.shortLabel}</span>
                      )}
                    </>
                  ) : (
                    <span>{hood.cityName} vibe preferences saved</span>
                  )}
                </div>
                {secondaryModes.length > 0 && (
                  <div className="vcb-provisional-secondary">
                    <span>Also close:</span>
                    {secondaryModes.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        className={`vcb-provisional-sec-chip ${activeMood === m.id ? 'is-selected' : ''}`}
                        onClick={() => onConfirmMood && onConfirmMood(m.id)}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="vcb-provisional-actions">
              {provisionalMode && !isConfirmedMatch && onConfirmMood && (
                <button
                  type="button"
                  className="vcb-provisional-confirm-btn"
                  onClick={() => onConfirmMood(provisionalMode.id)}
                >
                  Confirm {provisionalMode.label}
                </button>
              )}
              <button type="button" className="vcb-inline-retake-btn" onClick={openFromStickyOrRetake}>
                <RefreshCw size={12} />
                <span>Retake 4-Tap Match</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="vcb-inline-launcher">
            <div className="vcb-inline-launcher-copy">
              <div className="vcb-inline-eyebrow">
                <Sparkles size={12} style={{ color: '#e6c587' }} />
                <span>20-Second Vibe Match · 4 Visual Choices</span>
              </div>
              <h2 className="vcb-inline-launcher-title">
                Not sure which {hood.cityName} vibe fits best?
              </h2>
              <p className="vcb-inline-launcher-sub">
                Four clean choices — Scene, Energy, Experience &amp; Room Aesthetic — rank stays and local spots honestly around what you actually want.
              </p>
            </div>

            <div className="vcb-inline-launcher-actions">
              <div className="vcb-mode-tabs" role="tablist" aria-label="Interactive modes">
                <span className="vcb-mode-tab is-active" role="tab" aria-selected="true">
                  Vibe Match
                </span>
                <span
                  className="vcb-mode-tab is-phase2"
                  role="tab"
                  aria-disabled="true"
                  title="Phase 2: Interactive street-by-street Vibe Walk preview coming soon"
                >
                  <Footprints size={11} />
                  <span>Vibe Walk · Phase 2</span>
                </span>
              </div>

              <button
                type="button"
                className="vcb-inline-start-btn"
                onClick={openFromStickyOrRetake}
              >
                <Sparkles size={13} />
                <span>Find My Vibe</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Scroll-triggered sticky bottom CTA pill */}
      {showStickyPill && !hasMatched && !modalOpen && (
        <div className="vcb-sticky-match-dock" role="region" aria-label="Quick Vibe Match shortcut">
          <span className="vcb-sticky-match-copy">Not sure which {hood.cityName} stay fits?</span>
          <button type="button" className="vcb-sticky-match-btn" onClick={openFromStickyOrRetake}>
            <Sparkles size={13} />
            <span>Find My Vibe (20s)</span>
            <ArrowRight size={13} />
          </button>
        </div>
      )}

      {/* SEAMLESS 4-BEAT VIBE MATCH MODAL */}
      {modalOpen && currentBeat && (
        <div
          className="vcb-match-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${hood.cityName} Vibe Match`}
          onClick={() => setModalOpen(false)}
        >
          <div className="vcb-match-modal" onClick={(e) => e.stopPropagation()}>
            <div className="vcb-match-modal-header">
              <div>
                <div className="vcb-inline-eyebrow" style={{ marginBottom: '4px' }}>
                  <span>{currentBeat.beatLabel}</span>
                  <span>·</span>
                  <span>{hood.cityName}</span>
                </div>
                <h2 className="vcb-inline-title" style={{ margin: 0 }}>
                  {currentBeat.storyWhisper}
                </h2>
              </div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                <button
                  type="button"
                  onClick={handleToggleSpotify}
                  style={{
                    minHeight: '34px',
                    padding: '6px 12px',
                    borderRadius: '999px',
                    background: isSpotifyPlaying ? 'rgba(30, 215, 96, 0.16)' : 'rgba(255, 255, 255, 0.06)',
                    border: isSpotifyPlaying ? '1px solid rgba(30, 215, 96, 0.5)' : '1px solid rgba(255, 255, 255, 0.14)',
                    color: isSpotifyPlaying ? '#1ed760' : '#f8f7f4',
                    fontSize: '11.5px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  {isSpotifyPlaying ? <Pause size={12} /> : <Play size={12} />}
                  <Music size={12} />
                  <span>{isSpotifyPlaying ? 'Pause Vibe' : 'Soundtrack'}</span>
                </button>
                <button
                  type="button"
                  className="vcb-match-close-btn"
                  aria-label="Close Vibe Match"
                  onClick={() => setModalOpen(false)}
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="vcb-match-progress" aria-hidden="true">
              {beats.map((b, i) => (
                <span
                  key={b.stepId}
                  className={`vcb-match-progress-seg ${i <= activeBeatIdx ? 'is-filled' : ''}`}
                />
              ))}
            </div>

            <div className="vcb-inline-choices is-modal">
              {['left', 'right'].map((side) => {
                const opt = currentBeat[side];
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className="vcb-inline-choice-btn"
                    onClick={() => handleSelectChoice(currentBeat, side)}
                  >
                    <img src={opt.photo} alt={`${opt.label} — ${opt.subLabel}`} />
                    <div className="vcb-inline-choice-scrim" />
                    <div className="vcb-inline-choice-body">
                      <div className="vcb-inline-choice-sub">{opt.subLabel}</div>
                      <div className="vcb-inline-choice-label">{opt.label}</div>
                      <p className="vcb-inline-choice-whisper">{opt.whisper}</p>
                      <span className="vcb-inline-choice-cta">
                        <span>{activeBeatIdx === beats.length - 1 ? 'See my Provisional Match' : 'Choose this vibe'}</span>
                        <ArrowRight size={13} />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
