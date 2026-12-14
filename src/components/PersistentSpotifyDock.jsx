// src/components/PersistentSpotifyDock.jsx
import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Music, ExternalLink, ChevronDown, ChevronUp, Pause, Play, X } from 'lucide-react';
import { useSpotifyPlayer } from '../context/SpotifyPlayerContext';
import { triggerVibeHaptic } from '../services/vibeSoundtrackService';

/**
 * Single persistent Spotify dock mounted at the root of App.jsx (outside <Routes>).
 * - Never unmounts across Beat 1 -> Beat 4 -> Confirmation / Guide / Booking Confirm navigation.
 * - Uses Spotify's official Embed iFrame API to detect when the user clicks Play, automatically
 *   collapsing the 80px iframe into a slim 42px "Now Playing" mini-player ~0.65s after audio starts.
 * - Automatically advances/loops into the full neighbourhood playlist if a 30s preview or single
 *   track reaches its end so music never dies on the Confirmation page.
 * - Snaps strictly inside the 1px border of the 440px VibeMatch card on desktop via `cardAnchorRect`.
 */
export default function PersistentSpotifyDock() {
  const player = useSpotifyPlayer();
  const { pathname } = useLocation();
  const embedMountRef = useRef(null);
  const logicalTargetUriRef = useRef(null);
  const loadedUriRef = useRef(null);
  const switchedToPlaylistRef = useRef(false);
  const pendingAutoPlayRef = useRef(false);
  const isSwitchingUriRef = useRef(false);
  const maxPositionMsRef = useRef(0);
  const autoCollapseTimerRef = useRef(null);
  const autoPlayFallbackTimerRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(() => (typeof window !== 'undefined' ? window.innerWidth > 768 : false));
  const [viewportHeight, setViewportHeight] = useState(() => (typeof window !== 'undefined' ? window.innerHeight : 900));

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 768);
      setViewportHeight(window.innerHeight);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isVibeOrConfirmRoute =
    pathname.startsWith('/vibe-match') ||
    pathname.startsWith('/pull') ||
    pathname.startsWith('/destinations/') ||
    pathname.startsWith('/demo') ||
    pathname.startsWith('/booking/confirm') ||
    pathname.startsWith('/compare');

  const hideDockFn = player?.hideDock;
  const isDockOpenVal = Boolean(player?.isDockOpen);
  const isPlayingVal = Boolean(player?.isPlaying);
  const hasStartedVal = Boolean(player?.hasStartedPlayback);

  useEffect(() => {
    if (!hideDockFn) return;
    if (!isVibeOrConfirmRoute && !isDockOpenVal && !isPlayingVal && !hasStartedVal) {
      hideDockFn();
    }
  }, [isVibeOrConfirmRoute, isDockOpenVal, isPlayingVal, hasStartedVal, hideDockFn]);

  const soundtrack = player?.soundtrack || null;
  const targetUri = soundtrack?.spotifyUri || null;
  const shouldMount = Boolean(player && soundtrack && (player.isDockVisible || player.isPlaying || player.hasStartedPlayback));

  const latestRef = useRef({ player, soundtrack, shouldMount });
  latestRef.current = { player, soundtrack, shouldMount };

  // Mount & drive Spotify Embed iFrame Controller API once the dock becomes active
  useEffect(() => {
    if (!shouldMount || !targetUri) {
      if (autoCollapseTimerRef.current) {
        clearTimeout(autoCollapseTimerRef.current);
        autoCollapseTimerRef.current = null;
      }
      if (autoPlayFallbackTimerRef.current) {
        clearTimeout(autoPlayFallbackTimerRef.current);
        autoPlayFallbackTimerRef.current = null;
      }
      const existingCtrl = latestRef.current.player?.controllerRef?.current;
      if (existingCtrl) {
        try {
          if (typeof existingCtrl.destroy === 'function') existingCtrl.destroy();
        } catch (_) {}
        latestRef.current.player.controllerRef.current = null;
      }
      logicalTargetUriRef.current = null;
      loadedUriRef.current = null;
      switchedToPlaylistRef.current = false;
      pendingAutoPlayRef.current = false;
      isSwitchingUriRef.current = false;
      maxPositionMsRef.current = 0;
      return;
    }

    if (!embedMountRef.current || typeof window === 'undefined') return;

    const triggerLoadUri = (controller, uri, autoPlay) => {
      if (!controller || !uri) return;
      if (autoPlayFallbackTimerRef.current) {
        clearTimeout(autoPlayFallbackTimerRef.current);
        autoPlayFallbackTimerRef.current = null;
      }
      loadedUriRef.current = uri;
      pendingAutoPlayRef.current = Boolean(autoPlay);
      isSwitchingUriRef.current = Boolean(autoPlay);
      try {
        controller.loadUri(uri);
        if (autoPlay) {
          autoPlayFallbackTimerRef.current = setTimeout(() => {
            autoPlayFallbackTimerRef.current = null;
            if (pendingAutoPlayRef.current && !latestRef.current.player?.userPausedRef?.current) {
              pendingAutoPlayRef.current = false;
              try {
                controller.play();
              } catch (_) {}
              // Safety clear in case browser autoplay policy blocks play() silently
              setTimeout(() => {
                if (isSwitchingUriRef.current) {
                  isSwitchingUriRef.current = false;
                }
              }, 1200);
            }
          }, 900);
        }
      } catch (_) {
        pendingAutoPlayRef.current = false;
        isSwitchingUriRef.current = false;
      }
    };

    const attachController = (IFrameAPI) => {
      if (!embedMountRef.current || !latestRef.current.shouldMount) return;
      const ctrlRef = latestRef.current.player?.controllerRef;

      if (ctrlRef?.current) {
        if (logicalTargetUriRef.current !== targetUri) {
          logicalTargetUriRef.current = targetUri;
          switchedToPlaylistRef.current = false;
          maxPositionMsRef.current = 0;
          const shouldAutoPlay = Boolean(
            latestRef.current.player?.hasStartedPlayback && !latestRef.current.player?.userPausedRef?.current
          );
          triggerLoadUri(ctrlRef.current, targetUri, shouldAutoPlay);
        }
        return;
      }

      embedMountRef.current.innerHTML = '';
      const hostDiv = document.createElement('div');
      embedMountRef.current.appendChild(hostDiv);

      IFrameAPI.createController(
        hostDiv,
        { uri: targetUri, width: '100%', height: 80, theme: 'dark' },
        (controller) => {
          if (!latestRef.current.shouldMount) {
            try {
              if (typeof controller.destroy === 'function') controller.destroy();
            } catch (_) {}
            return;
          }
          if (latestRef.current.player?.controllerRef) {
            latestRef.current.player.controllerRef.current = controller;
          }
          logicalTargetUriRef.current = targetUri;
          loadedUriRef.current = targetUri;
          switchedToPlaylistRef.current = false;
          pendingAutoPlayRef.current = false;
          isSwitchingUriRef.current = false;
          maxPositionMsRef.current = 0;

          controller.addListener('ready', () => {
            if (pendingAutoPlayRef.current && !latestRef.current.player?.userPausedRef?.current) {
              if (autoPlayFallbackTimerRef.current) {
                clearTimeout(autoPlayFallbackTimerRef.current);
                autoPlayFallbackTimerRef.current = null;
              }
              pendingAutoPlayRef.current = false;
              try {
                controller.play();
              } catch (_) {}
            }
          });

          controller.addListener('playback_started', () => {
            if (autoPlayFallbackTimerRef.current) {
              clearTimeout(autoPlayFallbackTimerRef.current);
              autoPlayFallbackTimerRef.current = null;
            }
            pendingAutoPlayRef.current = false;
            isSwitchingUriRef.current = false;
            const curPlayer = latestRef.current.player;
            if (!curPlayer) return;
            curPlayer.userPausedRef.current = false;
            curPlayer.setIsPlaying(true);
            curPlayer.setHasStartedPlayback(true);
          });

          controller.addListener('playback_update', (event) => {
            const data = event?.data || {};
            const curPlayer = latestRef.current.player;
            const curSoundtrack = latestRef.current.soundtrack;
            if (!curPlayer) return;

            const pos = Number(data.position) || 0;
            const dur = Number(data.duration) || 0;
            if (pos > maxPositionMsRef.current) {
              maxPositionMsRef.current = pos;
            }

            // Spotify single-track embeds emit isPaused: false with position === duration (~29.7s preview)
            // at track end and never emit isPaused: true. Detect end BEFORE branching on isPaused!
            const reachedSingleTrackEnd =
              !switchedToPlaylistRef.current &&
              !isSwitchingUriRef.current &&
              dur >= 5000 &&
              (pos >= dur - 700 || (data.isPaused === true && maxPositionMsRef.current >= dur - 2400 && pos <= 600));

            if (
              reachedSingleTrackEnd &&
              !curPlayer.userPausedRef.current &&
              curSoundtrack?.playlistUri
            ) {
              switchedToPlaylistRef.current = true;
              maxPositionMsRef.current = 0;
              triggerLoadUri(controller, curSoundtrack.playlistUri, true);
              return;
            }

            if (data.isPaused === false) {
              if (pos > 200) {
                isSwitchingUriRef.current = false;
              }
              curPlayer.userPausedRef.current = false;
              curPlayer.setIsPlaying(true);
              curPlayer.setHasStartedPlayback(true);

              // Auto-close the 80px Spotify embed ~0.65s after user starts playback
              if (
                pos > 450 &&
                curPlayer.isDockOpen &&
                !curPlayer.manualExpandWhilePlayingRef.current &&
                !autoCollapseTimerRef.current
              ) {
                autoCollapseTimerRef.current = setTimeout(() => {
                  autoCollapseTimerRef.current = null;
                  if (!latestRef.current.player?.manualExpandWhilePlayingRef?.current) {
                    latestRef.current.player?.collapseDock();
                  }
                }, 650);
              }
            } else if (data.isPaused === true) {
              if (autoCollapseTimerRef.current) {
                clearTimeout(autoCollapseTimerRef.current);
                autoCollapseTimerRef.current = null;
              }

              // Avoid flashing Paused state mid-URI swap while waiting for ready -> play()
              if (isSwitchingUriRef.current || pendingAutoPlayRef.current) {
                return;
              }

              curPlayer.setIsPlaying(false);
            }
          });
        }
      );
    };

    if (window.SpotifyIframeApi) {
      attachController(window.SpotifyIframeApi);
    } else {
      if (!document.getElementById('spotify-iframe-api-script')) {
        const script = document.createElement('script');
        script.id = 'spotify-iframe-api-script';
        script.src = 'https://open.spotify.com/embed/iframe-api/v1';
        script.async = true;
        document.body.appendChild(script);
      }
      const prevCallback = window.onSpotifyIframeApiReady;
      window.onSpotifyIframeApiReady = (IFrameAPI) => {
        window.SpotifyIframeApi = IFrameAPI;
        if (typeof prevCallback === 'function') prevCallback(IFrameAPI);
        attachController(IFrameAPI);
      };
    }
  }, [targetUri, shouldMount]);

  if (!shouldMount) return null;

  const {
    isDockOpen,
    isPlaying,
    hasStartedPlayback,
    cardAnchorRect,
    isMusicCardActive,
    openDock,
    collapseDock,
    hideDock,
    togglePlay
  } = player;

  // Tuck the bottom dock visually when Mobile Card 4 (Music) is snapped into view (without unmounting iframe!)
  const isTuckedForMusicCard = Boolean(!isDesktop && isMusicCardActive && !isDockOpen);

  // Inset strictly by 1px inside the 440px VibeMatch card border so buttons & background never overlap the card outline
  const isAnchoredToCard = Boolean(isDesktop && cardAnchorRect && cardAnchorRect.width > 0);
  const isDestinationRoute = pathname.startsWith('/destinations/');

  let outerStyle;
  if (isAnchoredToCard) {
    // Float cleanly as a separate rounded capsule BELOW the 440px Vibe Match card (zero overlap with 2nd panel!)
    const dockHeightEst = isDockOpen ? 132 : 46;
    const idealTop = Math.round(cardAnchorRect.bottom) + 12;
    const clampedTop = Math.min(idealTop, Math.max(12, viewportHeight - dockHeightEst - 12));
    outerStyle = {
      position: 'fixed',
      left: `${Math.round(cardAnchorRect.left)}px`,
      width: `${Math.max(260, Math.round(cardAnchorRect.width))}px`,
      top: `${clampedTop}px`,
      borderRadius: isDockOpen ? '18px' : '999px',
      boxSizing: 'border-box',
      zIndex: 100020,
      background: 'rgba(10, 17, 30, 0.94)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      border: '1px solid rgba(30, 215, 96, 0.34)',
      boxShadow: '0 14px 36px rgba(0, 0, 0, 0.55)',
      overflow: 'hidden',
      fontFamily: 'Inter, system-ui, sans-serif',
      transition: 'top 0.22s ease, border-radius 0.22s ease'
    };
  } else if (isDesktop && isDestinationRoute) {
    // Position cleanly above the fixed .vcb-sticky-bar on destination pages (bottom: 84px, right-aligned)
    outerStyle = {
      position: 'fixed',
      right: '20px',
      width: '360px',
      maxWidth: 'calc(100vw - 40px)',
      bottom: '84px',
      borderRadius: isDockOpen ? '18px' : '999px',
      boxSizing: 'border-box',
      zIndex: 100020,
      background: 'rgba(7, 14, 26, 0.96)',
      backdropFilter: 'blur(14px)',
      WebkitBackdropFilter: 'blur(14px)',
      border: '1px solid rgba(30, 215, 96, 0.42)',
      boxShadow: '0 14px 36px rgba(0, 0, 0, 0.45)',
      overflow: 'hidden',
      fontFamily: 'Inter, system-ui, sans-serif'
    };
  } else if (isDesktop) {
    outerStyle = {
      position: 'fixed',
      left: '50%',
      transform: 'translateX(-50%)',
      width: '440px',
      maxWidth: '92vw',
      bottom: '16px',
      borderRadius: '999px',
      ...(isDockOpen ? { borderRadius: '18px' } : {}),
      boxSizing: 'border-box',
      zIndex: 100020,
      background: 'rgba(7, 14, 26, 0.96)',
      backdropFilter: 'blur(14px)',
      border: '1px solid rgba(30, 215, 96, 0.42)',
      boxShadow: '0 14px 36px rgba(0, 0, 0, 0.65)',
      overflow: 'hidden',
      fontFamily: 'Inter, system-ui, sans-serif'
    };
  } else {
    outerStyle = {
      position: 'fixed',
      left: 0,
      right: 0,
      bottom: 0,
      boxSizing: 'border-box',
      zIndex: 100020,
      background: 'rgba(7, 14, 26, 0.96)',
      backdropFilter: 'blur(14px)',
      borderTop: '1px solid rgba(30, 215, 96, 0.38)',
      boxShadow: '0 -10px 30px rgba(0, 0, 0, 0.55)',
      fontFamily: 'Inter, system-ui, sans-serif',
      transform: isTuckedForMusicCard ? 'translateY(115%)' : 'translateY(0)',
      opacity: isTuckedForMusicCard ? 0 : 1,
      pointerEvents: isTuckedForMusicCard ? 'none' : 'auto',
      transition: 'transform 0.24s ease, opacity 0.2s ease'
    };
  }

  return (
    <div onClick={(e) => e.stopPropagation()} style={outerStyle}>
      <style>{`
        @keyframes tvSpotifyEq1 { 0%, 100% { height: 4px; } 50% { height: 11px; } }
        @keyframes tvSpotifyEq2 { 0%, 100% { height: 10px; } 50% { height: 4px; } }
        @keyframes tvSpotifyEq3 { 0%, 100% { height: 5px; } 50% { height: 12px; } }
      `}</style>
      <div style={{
        padding: isDockOpen ? '8px 16px 10px 16px' : '0 16px',
        boxSizing: 'border-box',
        width: '100%'
      }}>
        {/* Slim Header / Collapsed Mini-Player */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          minHeight: isDockOpen ? '28px' : '42px',
          width: '100%',
          boxSizing: 'border-box'
        }}>
          {/* LEFT: Circular Play/Pause Button (when collapsed) or Music Badge (when expanded) */}
          {!isDockOpen && hasStartedPlayback ? (
            <button
              type="button"
              onClick={() => {
                triggerVibeHaptic('tap');
                togglePlay();
              }}
              aria-label={isPlaying ? 'Pause soundtrack' : 'Play soundtrack'}
              title={isPlaying ? 'Pause' : 'Resume'}
              style={{
                width: '28px',
                height: '28px',
                minHeight: 0,
                minWidth: 0,
                borderRadius: '50%',
                background: '#1ed760',
                border: 'none',
                color: '#04101d',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                cursor: 'pointer',
                padding: 0,
                boxShadow: '0 2px 8px rgba(30, 215, 96, 0.35)'
              }}
            >
              {isPlaying ? <Pause size={12} strokeWidth={2.8} /> : <Play size={12} strokeWidth={2.8} style={{ marginLeft: '1px' }} />}
            </button>
          ) : (
            <span style={{
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              background: 'rgba(30, 215, 96, 0.18)',
              color: '#1ed760',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              <Music size={12} />
            </span>
          )}

          {/* MIDDLE: Track Title + Equaliser Bars */}
          <button
            type="button"
            onClick={() => {
              triggerVibeHaptic('tap');
              if (isDockOpen) collapseDock();
              else openDock({ manual: true });
            }}
            style={{
              background: 'transparent',
              border: 'none',
              padding: 0,
              minHeight: 0,
              display: 'flex',
              alignItems: 'center',
              gap: '7px',
              minWidth: 0,
              flex: 1,
              textAlign: 'left',
              cursor: 'pointer'
            }}
          >
            {isPlaying && (
              <span style={{ display: 'inline-flex', alignItems: 'flex-end', gap: '2px', height: '12px', flexShrink: 0 }}>
                <span style={{ width: '2px', height: '7px', background: '#1ed760', borderRadius: '1px', animation: 'tvSpotifyEq1 0.7s ease-in-out infinite' }} />
                <span style={{ width: '2px', height: '10px', background: '#1ed760', borderRadius: '1px', animation: 'tvSpotifyEq2 0.6s ease-in-out infinite' }} />
                <span style={{ width: '2px', height: '5px', background: '#1ed760', borderRadius: '1px', animation: 'tvSpotifyEq3 0.8s ease-in-out infinite' }} />
              </span>
            )}
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{
                fontSize: '11.5px',
                fontWeight: 800,
                color: '#f8fafc',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap'
              }}>
                {isDockOpen
                  ? soundtrack.title
                  : hasStartedPlayback
                    ? soundtrack.title
                    : `Play ${soundtrack.neighbourhoodName} (${soundtrack.postcode}) Soundtrack`}
              </div>
              {isDockOpen && (
                <div style={{
                  fontSize: '10px',
                  color: '#94a3b8',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap'
                }}>
                  {isPlaying
                    ? (player.manualExpandWhilePlayingRef?.current
                        ? 'Playing · tap chevron to minimise'
                        : 'Playing — minimising to bar…')
                    : 'Tap Play on Spotify card below'}
                </div>
              )}
            </div>
          </button>

          {/* RIGHT: Clean Compact Icon Actions (Zero Overlap with Container Corners) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
            <a
              href={soundtrack.playlistUrl || soundtrack.openUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Open full playlist in Spotify"
              aria-label="Open full playlist in Spotify"
              style={{
                width: '28px',
                height: '28px',
                minHeight: 0,
                minWidth: 0,
                borderRadius: '50%',
                background: 'rgba(30, 215, 96, 0.14)',
                border: '1px solid rgba(30, 215, 96, 0.32)',
                color: '#4ade80',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
            >
              <ExternalLink size={11} />
            </a>

            <button
              type="button"
              onClick={() => {
                triggerVibeHaptic('tap');
                if (isDockOpen) collapseDock();
                else openDock({ manual: true });
              }}
              aria-label={isDockOpen ? 'Minimise Spotify player' : 'Expand Spotify player'}
              title={isDockOpen ? 'Minimise player' : 'Expand player'}
              style={{
                height: '26px',
                minHeight: 0,
                minWidth: 0,
                padding: (!isDockOpen && !hasStartedPlayback) ? '0 9px' : '0',
                width: (!isDockOpen && !hasStartedPlayback) ? 'auto' : '26px',
                borderRadius: '999px',
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                color: '#cbd5e1',
                fontSize: '10.5px',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '3px',
                cursor: 'pointer',
                flexShrink: 0
              }}
            >
              {!isDockOpen && !hasStartedPlayback && <span>Play</span>}
              {isDockOpen ? <ChevronDown size={13} /> : <ChevronUp size={13} />}
            </button>

            {hasStartedPlayback && !isAnchoredToCard && !isDockOpen && (
              <button
                type="button"
                onClick={() => {
                  triggerVibeHaptic('tap');
                  hideDock({ forceStop: true });
                }}
                aria-label="Stop and close soundtrack player"
                title="Close player"
                style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.06)',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  color: '#94a3b8',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  padding: 0,
                  flexShrink: 0
                }}
              >
                <X size={11} />
              </button>
            )}
          </div>
        </div>

        {/* Keep Spotify controller mount permanently in DOM with non-zero paint box for WebKit/Safari audio continuity */}
        <div style={{
          marginTop: isDockOpen ? '6px' : '-1px',
          height: isDockOpen ? '80px' : '1px',
          opacity: isDockOpen ? 1 : 0.001,
          pointerEvents: isDockOpen ? 'auto' : 'none',
          overflow: 'hidden',
          borderRadius: '10px',
          transition: 'height 0.24s ease, opacity 0.2s ease'
        }}>
          <div ref={embedMountRef} style={{ width: '100%', height: '80px' }} />
        </div>
      </div>
    </div>
  );
}
