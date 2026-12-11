import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, Footprints, Music, Pause, Play, RefreshCw, Sparkles, X } from 'lucide-react';
import { savePortableVibeProfile } from '../services/vibeProfileStore';
import { trackCoreFunnelEvent } from '../services/vibeIntentTelemetry';
import { writeAtmosvibeIntent } from '../services/atmosvibeIntentService';
import { triggerVibeHaptic } from '../services/vibeSoundtrackService';
import { getCanonicalTagById } from '../data/atmosvibeTrendTaxonomy';
import { useSpotifyPlayer } from '../context/SpotifyPlayerContext';

/**
 * Inline Beat 01 Visual Teaser (Option A) + Seamless 4-Beat Modal + Scroll-Triggered Sticky Pill (Option C)
 *
 * Designed specifically for cold SEO / GEO visitors landing on a prerendered destination page:
 *  - Shows Beat 01 live as a 2-photo visual choice ("Which side of Richmond draws you in?")
 *  - Tapping either photo immediately locks Beat 01 and opens Beats 02 -> 04 (with Live Dec 2026 Beat 04!)
 *  - On completion, derives the canonical Vibe Trend Tag and auto-ranks the 6-Slot Confirmation Board below
 *  - Includes a clean Phase 2 slot indicator for Vibe Walk
 *  - Glides in a lightweight bottom sticky CTA pill if the user scrolls past without matching yet
 */
export default function InlineVibeMatchTeaser({
  hood,
  trendSignal,
  savedProfile,
  tripContext,
  onMatchComplete
}) {
  const teaserRef = useRef(null);
  const spotifyPlayer = useSpotifyPlayer();
  const [modalOpen, setModalOpen] = useState(false);
  const [activeBeatIdx, setActiveBeatIdx] = useState(0);
  const [draftPicks, setDraftPicks] = useState([]);
  const [showStickyPill, setShowStickyPill] = useState(false);

  // Keep Spotify soundtrack synced for ALL 6 neighbourhoods whenever the 4-beat Vibe Match modal opens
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
    const finalBeat = trendSignal?.liveBeat04 || sleep;
    return [
      { stepId: 'culture', ...culture },
      { stepId: 'time', ...time },
      { stepId: 'wander', ...wander },
      { stepId: 'sleep', ...finalBeat }
    ].filter((b) => b && b.left && b.right);
  }, [hood, trendSignal]);

  const hasMatched = Boolean(savedProfile?.picks?.length >= 4);
  const beat01 = beats[0];
  const currentBeat = beats[activeBeatIdx] || beat01;

  // Option C: Observe when the inline Beat 01 teaser scrolls out of view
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

  if (!beat01) return null;

  const deriveMatchedTrendTag = (finalPicks) => {
    const map = trendSignal?.beatChoiceToTrendTag || {};
    const tally = {};
    finalPicks.forEach((p, idx) => {
      const tagId = p.trendTagId || map[p.choiceId];
      if (!tagId) return;
      // Give Beat 04 (live seasonal showdown) slightly stronger tie-break weight
      tally[tagId] = (tally[tagId] || 0) + (idx === 3 ? 1.5 : 1);
    });
    const ranked = Object.entries(tally).sort((a, b) => b[1] - a[1]);
    return ranked[0]?.[0] || trendSignal?.topTrendingTags?.[0]?.tagId || null;
  };

  const handleSelectChoice = (beat, side, fromInline = false) => {
    triggerVibeHaptic('tap');
    const chosen = side === 'left' ? beat.left : beat.right;
    const pickEntry = {
      stepId: beat.stepId,
      side,
      choiceId: chosen.id,
      label: chosen.label,
      subLabel: chosen.subLabel,
      trendTagId: chosen.trendTagId || trendSignal?.beatChoiceToTrendTag?.[chosen.id] || null
    };

    trackCoreFunnelEvent('inline_vibe_match_pick', {
      neighbourhood: hood.slug,
      step_id: beat.stepId,
      choice_id: chosen.id,
      trend_tag: pickEntry.trendTagId,
      entry_surface: fromInline ? 'inline_beat01_teaser' : 'modal'
    });

    if (fromInline) {
      setDraftPicks([pickEntry]);
      setActiveBeatIdx(1);
      setModalOpen(true);
      return;
    }

    const nextPicks = [...draftPicks.slice(0, activeBeatIdx), pickEntry];
    setDraftPicks(nextPicks);

    if (activeBeatIdx < beats.length - 1) {
      setActiveBeatIdx(activeBeatIdx + 1);
    } else {
      // Complete! Derive canonical Vibe Trend Tag, persist & hand off to 6-Slot Board
      const matchedTrendTag = deriveMatchedTrendTag(nextPicks);
      const saved = savePortableVibeProfile({
        city: hood.id,
        picks: nextPicks,
        alignmentPct: 94,
        strongestPick: pickEntry.label,
        tripContext
      });
      trackCoreFunnelEvent('inline_vibe_match_complete', {
        neighbourhood: hood.slug,
        matched_trend_tag: matchedTrendTag,
        picks: nextPicks.map((p) => p.choiceId)
      });
      try {
        writeAtmosvibeIntent({
          eventType: 'inline_vibe_match_complete',
          cityKey: hood.id,
          neighbourhoodSlug: hood.slug,
          activeTrendTag: matchedTrendTag,
          matchedTrendTag,
          picks: nextPicks
        });
      } catch {}
      setModalOpen(false);
      setActiveBeatIdx(0);
      if (onMatchComplete) {
        onMatchComplete({ savedProfile: saved, picks: nextPicks, matchedTrendTag });
      }
    }
  };

  const openFromStickyOrRetake = () => {
    triggerVibeHaptic('tap');
    setDraftPicks([]);
    setActiveBeatIdx(0);
    setModalOpen(true);
  };

  const matchedTagId = savedProfile?.picks ? deriveMatchedTrendTag(savedProfile.picks) : null;
  const matchedTag = matchedTagId ? getCanonicalTagById(matchedTagId) : null;

  return (
    <>
      <section ref={teaserRef} className="vcb-inline-match" aria-label={`Match your ${hood.cityName} vibe`}>
        {hasMatched ? (
          <div className="vcb-inline-match-done">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <span className="vcb-inline-match-check">
                <Check size={13} />
              </span>
              <div style={{ fontSize: '13px', color: '#f8f7f4', fontWeight: 500 }}>
                <strong style={{ color: '#e6c587' }}>Matched to your {hood.cityName} vibe</strong>
                {matchedTag ? ` · ${matchedTag.label}` : ''} — your 6 picks below are ranked to fit.
              </div>
            </div>
            <button type="button" className="vcb-inline-retake-btn" onClick={openFromStickyOrRetake}>
              <RefreshCw size={12} />
              <span>Retake 30s Match</span>
            </button>
          </div>
        ) : (
          <div className="vcb-inline-match-card">
            <div className="vcb-inline-match-top">
              <div>
                <div className="vcb-inline-eyebrow">
                  <Sparkles size={12} style={{ color: '#e6c587' }} />
                  <span>30-Second Vibe Match · 4 Visual Taps</span>
                </div>
                <h2 className="vcb-inline-title">
                  {beat01.storyWhisper || `Which side of ${hood.cityName} draws you in?`}
                </h2>
              </div>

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
            </div>

            <div className="vcb-inline-choices">
              {['left', 'right'].map((side) => {
                const opt = beat01[side];
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className="vcb-inline-choice-btn"
                    onClick={() => handleSelectChoice(beat01, side, true)}
                  >
                    <img src={opt.photo} alt={`${opt.label} — ${opt.subLabel}`} />
                    <div className="vcb-inline-choice-scrim" />
                    <div className="vcb-inline-choice-body">
                      <div className="vcb-inline-choice-sub">{opt.subLabel}</div>
                      <div className="vcb-inline-choice-label">{opt.label}</div>
                      <p className="vcb-inline-choice-whisper">{opt.whisper}</p>
                      <span className="vcb-inline-choice-cta">
                        <span>Choose &amp; continue</span>
                        <ArrowRight size={13} />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* OPTION C: Scroll-triggered sticky bottom CTA pill */}
      {showStickyPill && !hasMatched && !modalOpen && (
        <div className="vcb-sticky-match-dock" role="region" aria-label="Quick Vibe Match shortcut">
          <span className="vcb-sticky-match-copy">Not sure which {hood.cityName} stay fits?</span>
          <button type="button" className="vcb-sticky-match-btn" onClick={openFromStickyOrRetake}>
            <Sparkles size={13} />
            <span>Match Your Vibe (30s)</span>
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
                    onClick={() => handleSelectChoice(currentBeat, side, false)}
                  >
                    <img src={opt.photo} alt={`${opt.label} — ${opt.subLabel}`} />
                    <div className="vcb-inline-choice-scrim" />
                    <div className="vcb-inline-choice-body">
                      <div className="vcb-inline-choice-sub">{opt.subLabel}</div>
                      <div className="vcb-inline-choice-label">{opt.label}</div>
                      <p className="vcb-inline-choice-whisper">{opt.whisper}</p>
                      <span className="vcb-inline-choice-cta">
                        <span>{activeBeatIdx === beats.length - 1 ? 'Rank my 6 picks' : 'Choose this vibe'}</span>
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
