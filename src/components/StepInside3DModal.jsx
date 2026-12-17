import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Backpack,
  Camera,
  Check,
  ExternalLink,
  Home,
  Info,
  Loader2,
  SkipForward,
  Sparkles,
  X
} from 'lucide-react';
import { extractCoordsFromEvent, useTripBackpack } from '../context/TripBackpackContext';
import {
  ALL_EXPLORE_SCENES,
  getExploreScenesForContext,
  getNextExploreScene
} from '../data/southBankScoutPins';
import { trackStepInside3DEvent } from '../services/vibeIntentTelemetry';
import { preloadSplatAsset } from '../utils/splatPreloader';
import { playUiSound } from '../utils/uiSoundSynth';
import VibeWalkJoystick from './VibeWalkJoystick';
import VibeWalkTermsModal from './VibeWalkTermsModal';

const VibeWalk3DCanvas = React.lazy(() => import('./VibeWalk3DCanvas'));
const DRAG_COACHMARK_KEY = 'tv_vibewalk_drag_seen';

export function hasHardwareWebGL() {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

export default function StepInside3DModal({
  isOpen = false,
  scene = null,
  context = 'hub',
  initialPinId = null,
  hoodSlug = 'south-bank',
  hoodName = 'South Bank',
  onClose
}) {
  const backpack = useTripBackpack();
  const navigate = useNavigate();
  const location = useLocation();
  const onCloseRef = useRef(onClose);
  const backpackRef = useRef(backpack);
  const readyTelemetryKeyRef = useRef('');

  const hasWebGL = useMemo(() => (typeof window !== 'undefined' ? hasHardwareWebGL() : false), []);

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [activeSceneId, setActiveSceneId] = useState(scene?.id || null);
  const [selectedPinId, setSelectedPinId] = useState(null);
  const [visitedPinIds, setVisitedPinIds] = useState([]);
  const [showRealityPhoto, setShowRealityPhoto] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [isSplatLoaded, setIsSplatLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const [webglFailed, setWebglFailed] = useState(false);
  const [resetNonce, setResetNonce] = useState(0);
  const [isOrbiting, setIsOrbiting] = useState(false);
  const [hasDraggedScene, setHasDraggedScene] = useState(() => {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      return Boolean(window.sessionStorage.getItem(DRAG_COACHMARK_KEY));
    }
    return false;
  });

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    backpackRef.current = backpack;
  }, [backpack]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const activeScene = useMemo(() => {
    if (activeSceneId && ALL_EXPLORE_SCENES[activeSceneId]) {
      return ALL_EXPLORE_SCENES[activeSceneId];
    }
    if (scene?.id && ALL_EXPLORE_SCENES[scene.id]) {
      return ALL_EXPLORE_SCENES[scene.id];
    }
    return scene;
  }, [activeSceneId, scene]);

  const contextScenes = useMemo(() => {
    const base = getExploreScenesForContext(context, hoodSlug);
    if (activeScene && !base.some((s) => s.id === activeScene.id)) {
      return [activeScene, ...base];
    }
    return base;
  }, [context, hoodSlug, activeScene]);

  const nextScene = useMemo(() => {
    if (!activeScene?.id) return null;
    if (contextScenes.length > 1) {
      const idx = contextScenes.findIndex((s) => s.id === activeScene.id);
      if (idx >= 0) {
        return contextScenes[(idx + 1) % contextScenes.length];
      }
    }
    return getNextExploreScene(activeScene.id, hoodSlug);
  }, [activeScene?.id, contextScenes, hoodSlug]);

  const canRender3D = Boolean(isOpen && activeScene?.splatUrl && hasWebGL && !webglFailed);

  // Sync modal open state, initial scene/pin, and body scroll lock
  useEffect(() => {
    if (!isOpen || !scene) {
      setShowTermsModal(false);
      setShowRealityPhoto(false);
      setIsSplatLoaded(false);
      setLoadProgress(0);
      setIsOrbiting(false);
      setVisitedPinIds([]);
      readyTelemetryKeyRef.current = '';
      return undefined;
    }

    const nextSceneTarget = (scene.id && ALL_EXPLORE_SCENES[scene.id]) || scene;
    const matchedPin =
      initialPinId && (nextSceneTarget.pins || []).some((p) => p.id === initialPinId)
        ? initialPinId
        : null;
    setActiveSceneId(nextSceneTarget.id || null);
    setSelectedPinId(matchedPin);
    setVisitedPinIds(matchedPin ? [matchedPin] : []);
    setShowRealityPhoto(false);
    setShowTermsModal(false);
    setIsSplatLoaded(false);
    setLoadProgress(0);
    setWebglFailed(false);
    setResetNonce(0);
    setIsOrbiting(false);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, scene?.id, initialPinId]);

  // Listen for 3D orbit auto-dimming & action-gated desktop coachmark dismissal
  useEffect(() => {
    if (!isOpen) return undefined;

    const dismissCoachmark = () => {
      setHasDraggedScene(true);
      try {
        window.sessionStorage?.setItem(DRAG_COACHMARK_KEY, '1');
      } catch {}
    };

    const onOrbitActive = (e) => setIsOrbiting(Boolean(e?.detail?.isOrbiting));

    window.addEventListener('scene-orbit-active', onOrbitActive);
    window.addEventListener('scene-orbit-start', dismissCoachmark);
    window.addEventListener('player-moved', dismissCoachmark);
    window.addEventListener('joystick-activated', dismissCoachmark);

    return () => {
      window.removeEventListener('scene-orbit-active', onOrbitActive);
      window.removeEventListener('scene-orbit-start', dismissCoachmark);
      window.removeEventListener('player-moved', dismissCoachmark);
      window.removeEventListener('joystick-activated', dismissCoachmark);
    };
  }, [isOpen]);

  // Escape handler respecting Backpack drawer -> Disclosure modal -> 3D Modal stack
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      if (backpackRef.current?.isDrawerOpen) return;
      if (showTermsModal) {
        setShowTermsModal(false);
        return;
      }
      trackStepInside3DEvent('step_inside_close', {
        hoodSlug,
        sceneId: activeScene?.id,
        expId: activeScene?.expId,
        method: 'escape'
      });
      onCloseRef.current?.();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, showTermsModal, hoodSlug, activeScene?.id, activeScene?.expId]);

  // Fire vibe_walk_ready immediately for Tier-C 2D fallback
  useEffect(() => {
    if (!isOpen || !activeScene) return;
    if (hasWebGL && !webglFailed) return;
    const key = `${activeScene.id}:2d`;
    if (readyTelemetryKeyRef.current === key) return;
    readyTelemetryKeyRef.current = key;
    trackStepInside3DEvent('vibe_walk_ready', {
      hoodSlug,
      sceneId: activeScene.id,
      expId: activeScene.expId,
      mode: 'tier_c_2d'
    });
  }, [isOpen, activeScene, hasWebGL, webglFailed, hoodSlug]);

  // Idle background preload for Next Walk once current splat finishes streaming
  useEffect(() => {
    if (!isOpen || !isSplatLoaded || !nextScene?.splatUrl) return undefined;
    const timer = window.setTimeout(() => {
      preloadSplatAsset(nextScene.splatUrl);
    }, 2200);
    return () => window.clearTimeout(timer);
  }, [isOpen, isSplatLoaded, nextScene?.splatUrl]);

  const selectedPin = useMemo(
    () => (activeScene?.pins || []).find((p) => p.id === selectedPinId) || null,
    [activeScene, selectedPinId]
  );

  if (!isOpen || !activeScene) return null;

  const pins = activeScene.pins || [];
  const scoutedCount = pins.filter((p) => {
    const packId = p.backpackId || `pin:${activeScene.id}:${p.id}`;
    return visitedPinIds.includes(p.id) || backpack?.isPacked(packId);
  }).length;
  const hasScoutedAny = scoutedCount > 0;

  const isSelectedPacked = Boolean(
    selectedPin &&
      backpack?.isPacked(selectedPin.backpackId || `pin:${activeScene.id}:${selectedPin.id}`)
  );

  const handleClose = (targetPage = null, method = 'home_button') => {
    trackStepInside3DEvent('step_inside_close', {
      hoodSlug,
      sceneId: activeScene.id,
      expId: activeScene.expId,
      method,
      targetPage: targetPage || null
    });
    onCloseRef.current?.();
    if (targetPage && targetPage !== location.pathname) {
      navigate(targetPage);
    }
  };

  const handleSwitchScene = (targetScene) => {
    if (!targetScene || targetScene.id === activeScene.id) return;
    try {
      playUiSound('tick');
    } catch {}
    setActiveSceneId(targetScene.id);
    setSelectedPinId(null);
    setVisitedPinIds([]);
    setShowRealityPhoto(false);
    setIsSplatLoaded(false);
    setLoadProgress(0);
    setResetNonce(0);
    readyTelemetryKeyRef.current = '';
    trackStepInside3DEvent('step_inside_open', {
      hoodSlug,
      sceneId: targetScene.id,
      sceneName: targetScene.name,
      context,
      source: 'next_walk_button'
    });
  };

  const handleSelectPin = (pin) => {
    try {
      playUiSound('tick');
    } catch {}

    setHasDraggedScene(true);
    try {
      window.sessionStorage?.setItem(DRAG_COACHMARK_KEY, '1');
    } catch {}

    if (selectedPinId === pin.id) {
      setSelectedPinId(null);
      return;
    }

    setSelectedPinId(pin.id);
    setVisitedPinIds((prev) => (prev.includes(pin.id) ? prev : [...prev, pin.id]));
    setShowRealityPhoto(false);

    trackStepInside3DEvent('scout_pin_click', {
      hoodSlug,
      sceneId: activeScene.id,
      expId: activeScene.expId,
      pinId: pin.id,
      pinTitle: pin.spotName || pin.title
    });
  };

  const handleNextSpot = () => {
    if (!pins.length) return;
    const curIdx = pins.findIndex((p) => p.id === selectedPinId);
    const nextPin = pins[(curIdx + 1) % pins.length];
    if (nextPin) {
      if (selectedPinId === nextPin.id) return;
      handleSelectPin(nextPin);
    }
  };

  const handlePackPin = (pin, e) => {
    if (e) e.stopPropagation();
    const packId = pin.backpackId || `pin:${activeScene.id}:${pin.id}`;
    if (backpackRef.current?.isPacked(packId)) {
      backpackRef.current?.openDrawer();
      return;
    }

    backpackRef.current?.packItem(
      {
        id: packId,
        type: 'scout_pin',
        shortLabel: pin.spotName || pin.shortLabel || pin.title,
        title: pin.title,
        subtitle: pin.summary,
        badge: `${activeScene.venueName} · ${pin.spotLabel || pin.category}`,
        hoodSlug,
        hoodName,
        href: activeScene.targetPage || `/destinations/london/${hoodSlug}`,
        emoji: pin.spotEmoji || pin.emoji || '📍'
      },
      extractCoordsFromEvent(e)
    );

    trackStepInside3DEvent('backpack_pack', {
      hoodSlug,
      source: '3d_pin',
      sceneId: activeScene.id,
      pinId: pin.id,
      pinTitle: pin.spotName || pin.title
    });
  };

  const spotColor = selectedPin?.color || '#00e5ff';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${activeScene.venueName} ${activeScene.name} Vibe Walk · Stylized 3D`}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100020,
        background: '#060c18',
        overflow: 'hidden',
        fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif"
      }}
    >
      <style>{`
        @keyframes tvScoutBeaconPulse {
          0%, 100% {
            box-shadow: 0 0 18px rgba(0, 229, 255, 0.45), 0 10px 30px rgba(0, 0, 0, 0.78);
            border-color: rgba(0, 229, 255, 0.85);
          }
          50% {
            box-shadow: 0 0 30px rgba(0, 229, 255, 0.85), 0 12px 34px rgba(0, 0, 0, 0.88);
            border-color: #ffffff;
          }
        }
        @keyframes tvDragHandSlide {
          0% { transform: translateX(-26px) rotate(-10deg); }
          50% { transform: translateX(26px) rotate(10deg); }
          100% { transform: translateX(-26px) rotate(-10deg); }
        }
        @keyframes tvCardSlideUp {
          from { opacity: 0; transform: translate(-50%, 18px) scale(0.96); }
          to { opacity: 1; transform: translate(-50%, 0) scale(1); }
        }
        @keyframes tvBackpackPing {
          0% { transform: scale(1); opacity: 0.75; }
          75%, 100% { transform: scale(1.22); opacity: 0; }
        }
        .tv-scout-beacon-pulse {
          animation: tvScoutBeaconPulse 2.1s infinite ease-in-out;
        }
        .tv-drag-hand-slide {
          animation: tvDragHandSlide 2.1s ease-in-out infinite;
        }
        .tv-pin-card-in {
          animation: tvCardSlideUp 0.24s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .tv-backpack-ping-ring {
          animation: tvBackpackPing 2.6s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
      `}</style>

      {/* LAYER 1: Lazy-Loaded Three.js + SparkJS Canvas */}
      {canRender3D && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
          <Suspense fallback={null}>
            <VibeWalk3DCanvas
              sceneConfig={activeScene}
              activePin={selectedPin}
              resetNonce={resetNonce}
              disabled={showTermsModal || Boolean(backpack?.isDrawerOpen)}
              onProgress={(pct) => setLoadProgress(pct)}
              onLoaded={() => {
                setIsSplatLoaded(true);
                const key = `${activeScene.id}:webgl`;
                if (readyTelemetryKeyRef.current !== key) {
                  readyTelemetryKeyRef.current = key;
                  trackStepInside3DEvent('vibe_walk_ready', {
                    hoodSlug,
                    sceneId: activeScene.id,
                    expId: activeScene.expId,
                    mode: 'webgl_splat'
                  });
                }
              }}
              onError={() => {
                setWebglFailed(true);
                setIsSplatLoaded(false);
              }}
            />
          </Suspense>
        </div>
      )}

      {/* LAYER 2: Instant 2D Preview / Streaming Loader Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 2,
          opacity: canRender3D && isSplatLoaded ? 0 : 1,
          transition: 'opacity 0.55s ease',
          pointerEvents: 'none',
          background: '#080e1a'
        }}
      >
        {activeScene.previewImage && (
          <img
            src={activeScene.previewImage}
            alt={`${activeScene.venueName} — ${activeScene.name}`}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.84)'
            }}
          />
        )}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(6, 12, 24, 0.65) 0%, rgba(6, 12, 24, 0.14) 48%, rgba(6, 12, 24, 0.78) 100%)'
          }}
        />
        {canRender3D && !isSplatLoaded && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              pointerEvents: 'none',
              padding: '20px'
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '9px 16px',
                borderRadius: '999px',
                background: 'rgba(9, 15, 28, 0.86)',
                border: '1px solid rgba(103, 232, 249, 0.45)',
                color: '#f8fafc',
                fontSize: '13px',
                fontWeight: 700,
                boxShadow: '0 10px 26px rgba(0, 0, 0, 0.45)'
              }}
            >
              <Loader2 size={15} className="tv-spin-slow" />
              <span>
                Streaming Stylized 3D{loadProgress > 0 && loadProgress < 100 ? ` · ${loadProgress}%` : '…'}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* LAYER 3A: FLOATING TED LASSO TOP HUD (Home to Guide + Next Walk + Backpack) */}
      <header
        className="no-camera-drag"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 30,
          pointerEvents: 'none',
          padding: isMobile ? '10px' : '14px 18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
          opacity: isOrbiting ? 0.28 : 1,
          transition: 'opacity 0.25s ease'
        }}
      >
        {/* Top-Left: Circular Home Icon (Return to Guide) + Compact Scene Title Pill */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            minWidth: 0,
            pointerEvents: 'auto'
          }}
        >
          <button
            type="button"
            data-testid="vibe-walk-home-btn"
            onClick={() => handleClose(null, 'home_button')}
            aria-label="Back to Guide"
            title="Return to Guide"
            style={{
              width: isMobile ? '38px' : '42px',
              height: isMobile ? '38px' : '42px',
              minWidth: isMobile ? '38px' : '42px',
              minHeight: 0,
              padding: 0,
              borderRadius: '50%',
              background: 'rgba(8, 20, 44, 0.82)',
              backdropFilter: 'blur(14px)',
              WebkitBackdropFilter: 'blur(14px)',
              border: '1px solid rgba(255, 255, 255, 0.22)',
              color: '#ffffff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.45)'
            }}
          >
            <Home size={isMobile ? 16 : 18} strokeWidth={2.4} />
          </button>

          <div
            style={{
              minWidth: 0,
              maxWidth: isMobile ? 'calc(100vw - 210px)' : '380px',
              display: 'flex',
              alignItems: 'center',
              gap: '7px',
              padding: isMobile ? '5px 9px 5px 11px' : '6px 10px 6px 14px',
              borderRadius: '999px',
              background: 'rgba(8, 20, 44, 0.82)',
              backdropFilter: 'blur(14px)',
              WebkitBackdropFilter: 'blur(14px)',
              border: '1px solid rgba(255, 255, 255, 0.18)',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.42)'
            }}
          >
            <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
              <span
                style={{
                  fontSize: isMobile ? '11.5px' : '12.5px',
                  fontWeight: 800,
                  color: '#ffffff',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}
              >
                {isMobile ? activeScene.tabLabel || activeScene.name : activeScene.name}
              </span>
              {!isMobile && (
                <span
                  style={{
                    fontSize: '10px',
                    fontWeight: 600,
                    color: 'rgba(203, 213, 225, 0.78)',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                  }}
                >
                  {activeScene.venueName} · Stylized 3D
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowTermsModal(true)}
              aria-label="Stylized 3D Disclosure"
              title="Vibe Walk · Stylized 3D Notice"
              style={{
                width: '22px',
                height: '22px',
                minWidth: '22px',
                minHeight: 0,
                padding: 0,
                borderRadius: '50%',
                background: 'rgba(0, 229, 255, 0.14)',
                border: '1px solid rgba(0, 229, 255, 0.4)',
                color: '#67e8f9',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                flexShrink: 0
              }}
            >
              <Info size={12} />
            </button>
          </div>
        </div>

        {/* Top-Right: Next Walk Link + Backpack Button */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: isMobile ? '6px' : '8px',
            flexShrink: 0,
            pointerEvents: 'auto'
          }}
        >
          {nextScene && (
            <button
              type="button"
              data-testid="vibe-walk-next-btn"
              onClick={() => handleSwitchScene(nextScene)}
              title={`Open Next Walk: ${nextScene.name}`}
              style={{
                height: isMobile ? '36px' : '42px',
                minHeight: 0,
                padding: isMobile ? '0 11px' : '0 14px',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, rgba(8, 25, 48, 0.88) 0%, rgba(4, 16, 32, 0.92) 100%)',
                backdropFilter: 'blur(14px)',
                WebkitBackdropFilter: 'blur(14px)',
                border: '1.4px solid rgba(255, 255, 255, 0.24)',
                color: '#ffffff',
                fontSize: isMobile ? '11px' : '11.5px',
                fontWeight: 800,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.45)'
              }}
            >
              <span>{isMobile ? 'Next Walk' : `Next Walk: ${nextScene.tabLabel || nextScene.name}`}</span>
              <ArrowRight size={isMobile ? 13 : 14} color="#00e5ff" />
            </button>
          )}

          <button
            id="vibe-walk-backpack-btn"
            data-testid="vibe-walk-backpack-btn"
            type="button"
            onClick={() => backpack?.openDrawer()}
            aria-label="Open My Backpack"
            title="Open My Backpack"
            style={{
              height: isMobile ? '36px' : '42px',
              minWidth: isMobile ? '42px' : '42px',
              minHeight: 0,
              padding: isMobile ? '0 10px' : '0 12px',
              borderRadius: '14px',
              border: backpack?.landedPulse
                ? '2px solid #ffffff'
                : '1.5px solid rgba(0, 229, 255, 0.75)',
              background: backpack?.landedPulse
                ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.95) 0%, rgba(6, 78, 59, 0.9) 100%)'
                : 'linear-gradient(135deg, rgba(8, 25, 48, 0.88) 0%, rgba(4, 16, 32, 0.94) 100%)',
              backdropFilter: 'blur(14px)',
              WebkitBackdropFilter: 'blur(14px)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              cursor: 'pointer',
              boxShadow: backpack?.landedPulse
                ? '0 0 28px rgba(16, 185, 129, 0.9)'
                : '0 0 18px rgba(0, 229, 255, 0.25), inset 0 1px 1px rgba(255, 255, 255, 0.25)',
              position: 'relative',
              transform: backpack?.landedPulse ? 'scale(1.08)' : 'scale(1)',
              transition: 'transform 0.2s ease, border-color 0.25s, box-shadow 0.25s'
            }}
          >
            <span style={{ fontSize: isMobile ? '16px' : '17px', lineHeight: 1 }}>🎒</span>
            {!isMobile && (
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 900,
                  color: '#00e5ff',
                  letterSpacing: '0.7px',
                  textTransform: 'uppercase'
                }}
              >
                BACKPACK
              </span>
            )}
            {(backpack?.count || 0) > 0 && (
              <span
                style={{
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  color: '#ffffff',
                  fontSize: '10px',
                  fontWeight: 900,
                  padding: '2px 6px',
                  borderRadius: '8px',
                  border: '1px solid rgba(255, 255, 255, 0.45)',
                  lineHeight: 1
                }}
              >
                {backpack.count}
              </span>
            )}
            {(backpack?.count || 0) > 0 && (
              <span
                className="tv-backpack-ping-ring"
                style={{
                  position: 'absolute',
                  inset: '-3px',
                  borderRadius: '16px',
                  border: '1px solid rgba(0, 229, 255, 0.5)',
                  pointerEvents: 'none'
                }}
              />
            )}
          </button>
        </div>
      </header>

      {/* LAYER 3B: DESKTOP ANIMATED 360° CLICK & DRAG COACHMARK */}
      {!isMobile &&
        canRender3D &&
        isSplatLoaded &&
        !hasDraggedScene &&
        !selectedPin &&
        !showTermsModal &&
        !backpack?.isDrawerOpen && (
          <div
            data-testid="vibe-walk-coachmark"
            style={{
              position: 'fixed',
              top: '22%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              zIndex: 20,
              pointerEvents: 'none',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '9px',
              background: 'linear-gradient(145deg, rgba(6, 14, 28, 0.88) 0%, rgba(4, 9, 20, 0.94) 100%)',
              backdropFilter: 'blur(20px) saturate(180%)',
              WebkitBackdropFilter: 'blur(20px) saturate(180%)',
              border: '1.5px solid rgba(0, 229, 255, 0.55)',
              borderRadius: '22px',
              padding: '15px 24px',
              boxShadow: '0 18px 44px rgba(0, 0, 0, 0.72), 0 0 24px rgba(0, 229, 255, 0.22)',
              textAlign: 'center'
            }}
          >
            <div
              style={{
                position: 'relative',
                width: '120px',
                height: '34px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  width: '100%',
                  height: '2px',
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(0, 229, 255, 0.7) 50%, transparent 100%)'
                }}
              />
              <span style={{ position: 'absolute', left: 0, fontSize: '12px', color: '#00e5ff', fontWeight: 900 }}>
                ◄
              </span>
              <span style={{ position: 'absolute', right: 0, fontSize: '12px', color: '#00e5ff', fontWeight: 900 }}>
                ►
              </span>
              <div
                className="tv-drag-hand-slide"
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  background: 'rgba(0, 229, 255, 0.18)',
                  border: '1.5px solid #00e5ff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '17px',
                  boxShadow: '0 0 16px rgba(0, 229, 255, 0.55)'
                }}
              >
                🤚
              </div>
            </div>

            <div
              style={{
                fontSize: '13.5px',
                fontWeight: 900,
                letterSpacing: '1px',
                color: '#ffffff',
                textTransform: 'uppercase'
              }}
            >
              Click &amp; Drag Scene to Look Around 360°
            </div>

            <div
              style={{
                fontSize: '11px',
                fontWeight: 600,
                color: 'rgba(255, 255, 255, 0.78)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <span>🖱️ Hold Left-Click + Drag</span>
              <span style={{ opacity: 0.4 }}>•</span>
              <span>⌨️ WASD / Arrows or Joystick to Move</span>
            </div>
          </div>
        )}

      {/* LAYER 3C: TED LASSO 3-CONTAINER SCOUT HOTSPOT DECK (HERITAGE / PHOTOS / SANCTUARY) */}
      <div
        data-testid="vibe-walk-scout-deck"
        className={`no-camera-drag${!hasScoutedAny && !selectedPin ? ' tv-scout-beacon-pulse' : ''}`}
        style={{
          position: 'fixed',
          ...(isMobile && selectedPin
            ? {
                top: '56px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: 'calc(100vw - 20px)',
                maxWidth: '370px'
              }
            : {
                right: isMobile ? '10px' : '18px',
                top: isMobile ? '48%' : '50%',
                transform: 'translateY(-50%)',
                width: isMobile ? 'min(294px, calc(100vw - 20px))' : '332px'
              }),
          zIndex: 28,
          pointerEvents: 'auto',
          opacity: isOrbiting ? 0.28 : 1,
          background: 'linear-gradient(135deg, rgba(8, 20, 44, 0.94) 0%, rgba(4, 12, 28, 0.97) 100%)',
          backdropFilter: 'blur(20px) saturate(190%)',
          WebkitBackdropFilter: 'blur(20px) saturate(190%)',
          border:
            !hasScoutedAny && !selectedPin
              ? '1.8px solid #00e5ff'
              : '1.5px solid rgba(255, 255, 255, 0.18)',
          boxShadow:
            !hasScoutedAny && !selectedPin
              ? '0 0 20px rgba(0, 229, 255, 0.55), 0 8px 30px rgba(0, 0, 0, 0.8)'
              : '0 8px 30px rgba(0, 0, 0, 0.8), 0 0 15px rgba(0, 229, 255, 0.15)',
          borderRadius: '18px',
          padding: isMobile ? '7px 8px' : '9px 10px',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
          boxSizing: 'border-box',
          transition: 'opacity 0.22s ease, top 0.22s ease'
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 2px',
            gap: '6px'
          }}
        >
          <span
            style={{
              fontSize: isMobile ? '8.5px' : '9px',
              fontWeight: 900,
              color: 'rgba(255, 255, 255, 0.84)',
              letterSpacing: '0.5px',
              textTransform: 'uppercase'
            }}
          >
            🎯 Take me to the spot best for:
          </span>

          {hasScoutedAny && (
            <span
              style={{
                fontSize: '8.5px',
                color: '#10b981',
                fontWeight: 900,
                letterSpacing: '0.3px',
                background: 'rgba(16, 185, 129, 0.15)',
                border: '1px solid rgba(16, 185, 129, 0.38)',
                borderRadius: '6px',
                padding: '2px 5px',
                whiteSpace: 'nowrap'
              }}
            >
              ✓ {scoutedCount}/3 SCOUTED
            </span>
          )}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${pins.length || 3}, minmax(0, 1fr))`,
            gap: isMobile ? '5px' : '6px',
            width: '100%'
          }}
        >
          {pins.map((pin) => {
            const tileColor = pin.color || '#00e5ff';
            const tileEmoji = pin.spotEmoji || pin.emoji;
            const tileLabel = pin.spotLabel || pin.shortLabel;
            const isSelected = selectedPinId === pin.id;
            const packId = pin.backpackId || `pin:${activeScene.id}:${pin.id}`;
            const isVisited = visitedPinIds.includes(pin.id) || backpack?.isPacked(packId);

            return (
              <button
                key={pin.id}
                type="button"
                data-testid={`scout-container-${String(tileLabel || pin.id).toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => handleSelectPin(pin)}
                title={`Take me to spot best for ${tileLabel}`}
                style={{
                  width: '100%',
                  minHeight: isMobile ? (selectedPin ? '46px' : '52px') : '56px',
                  height: 'auto',
                  boxSizing: 'border-box',
                  overflow: 'hidden',
                  background: isSelected
                    ? `linear-gradient(135deg, ${tileColor}dd 0%, ${tileColor}99 100%)`
                    : 'rgba(255, 255, 255, 0.06)',
                  border: isSelected ? '1.8px solid #ffffff' : `1.2px solid ${tileColor}55`,
                  boxShadow: isSelected ? `0 0 16px ${tileColor}aa` : 'none',
                  borderRadius: '12px',
                  padding: isMobile ? '6px 4px' : '7px 6px',
                  color: isSelected ? '#041122' : '#ffffff',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '3px',
                  transition: 'all 0.16s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '3px' }}>
                  <span style={{ fontSize: isMobile ? '12px' : '13px', lineHeight: 1 }}>{tileEmoji}</span>
                  {isVisited && (
                    <span
                      style={{
                        fontSize: '8.5px',
                        fontWeight: 900,
                        color: isSelected ? '#041122' : tileColor,
                        lineHeight: 1
                      }}
                    >
                      ✓
                    </span>
                  )}
                </div>
                <span
                  style={{
                    fontSize: isMobile ? '8px' : '8.5px',
                    fontWeight: 900,
                    letterSpacing: isMobile ? '0.15px' : '0.2px',
                    textTransform: 'uppercase',
                    color: isSelected ? '#041122' : '#ffffff',
                    lineHeight: 1.15,
                    textAlign: 'center',
                    whiteSpace: 'normal',
                    maxWidth: '100%',
                    wordBreak: 'keep-all'
                  }}
                >
                  {tileLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* LAYER 3D: BOTTOM-CENTER TED LASSO SPATIAL APPRAISAL INFO CARD */}
      {selectedPin && (
        <div
          key={selectedPin.id}
          data-testid="vibe-walk-pin-card"
          className="no-camera-drag tv-pin-card-in"
          onClick={(e) => e.stopPropagation()}
          style={{
            position: 'fixed',
            bottom: isMobile ? '12px' : '24px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 29,
            width: isMobile ? 'calc(100vw - 20px)' : '430px',
            maxWidth: '460px',
            maxHeight: isMobile ? '46dvh' : '64dvh',
            overflowY: 'auto',
            pointerEvents: 'auto',
            opacity: isOrbiting ? 0.24 : 1,
            background: 'linear-gradient(135deg, rgba(8, 20, 42, 0.94) 0%, rgba(4, 12, 28, 0.97) 100%)',
            backdropFilter: 'blur(20px) saturate(180%)',
            WebkitBackdropFilter: 'blur(20px) saturate(180%)',
            border: `1.6px solid ${spotColor}`,
            boxShadow: `0 0 28px ${spotColor}44, 0 16px 40px rgba(0, 0, 0, 0.72)`,
            borderRadius: isMobile ? '18px' : '22px',
            padding: isMobile ? '11px 13px' : '14px 16px',
            color: '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            gap: '9px',
            boxSizing: 'border-box',
            transition: 'opacity 0.22s ease'
          }}
        >
          {/* Top Bar: Spot Badge + Close */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                background: `${spotColor}22`,
                border: `1.2px solid ${spotColor}88`,
                borderRadius: '16px',
                padding: '3px 9px',
                fontSize: '9.5px',
                fontWeight: 900,
                color: spotColor,
                letterSpacing: '0.6px',
                textTransform: 'uppercase'
              }}
            >
              <Sparkles size={11} color={spotColor} />
              <span>{selectedPin.badge || selectedPin.category}</span>
            </div>

            <button
              type="button"
              onClick={() => setSelectedPinId(null)}
              aria-label="Collapse Scout Pin"
              title="Close"
              style={{
                width: '28px',
                height: '28px',
                minWidth: '28px',
                minHeight: 0,
                padding: 0,
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.22)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <X size={14} />
            </button>
          </div>

          {/* Spot Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: isMobile ? '36px' : '40px',
                height: isMobile ? '36px' : '40px',
                borderRadius: '50%',
                background: `${spotColor}28`,
                border: `2px solid ${spotColor}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                boxShadow: `0 0 16px ${spotColor}66`,
                fontSize: isMobile ? '16px' : '18px'
              }}
            >
              {selectedPin.spotEmoji || selectedPin.emoji}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: 0 }}>
              <span
                style={{
                  fontSize: isMobile ? '14px' : '15px',
                  fontWeight: 900,
                  color: '#ffffff',
                  lineHeight: 1.2
                }}
              >
                {selectedPin.spotName || selectedPin.title}
              </span>
              <span
                style={{
                  fontSize: isMobile ? '11px' : '12px',
                  color: 'rgba(255, 255, 255, 0.7)',
                  fontWeight: 600
                }}
              >
                {selectedPin.subtitle || selectedPin.category}
              </span>
            </div>
          </div>

          {/* Ted Lasso Hero Appraisal Callout */}
          <div
            style={{
              background: `linear-gradient(135deg, ${spotColor}18 0%, rgba(2, 6, 20, 0.68) 100%)`,
              border: `1.5px solid ${spotColor}66`,
              boxShadow: `0 0 18px ${spotColor}22, inset 0 1px 0 rgba(255, 255, 255, 0.14)`,
              borderRadius: '14px',
              padding: isMobile ? '9px 11px' : '11px 13px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px'
            }}
          >
            <span
              style={{
                color: spotColor,
                fontWeight: 900,
                textTransform: 'uppercase',
                fontSize: isMobile ? '9.5px' : '10px',
                letterSpacing: '0.6px',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              <span>
                {selectedPin.spotType === 'real_vibe'
                  ? '✨ REAL VIBE ON THE GROUND:'
                  : selectedPin.spotType === 'honest_catch'
                    ? '⚖️ HONEST CATCH (NO FILTER):'
                    : selectedPin.spotType === 'local_gem'
                      ? '☕ LOCAL GEM PAIRING:'
                      : `${selectedPin.spotEmoji || '✨'} ${selectedPin.bestForTitle || selectedPin.category}:`}
              </span>
            </span>

            <p
              style={{
                color: 'rgba(255, 255, 255, 0.96)',
                fontWeight: 500,
                fontStyle: 'italic',
                fontSize: isMobile ? '12px' : '12.5px',
                lineHeight: 1.4,
                margin: 0
              }}
            >
              "{selectedPin.bestForReason || selectedPin.summary}"
            </p>

            {selectedPin.summary && selectedPin.summary !== selectedPin.bestForReason && (
              <p
                style={{
                  color: 'rgba(226, 232, 240, 0.82)',
                  fontSize: '11.5px',
                  lineHeight: 1.4,
                  margin: 0,
                  paddingTop: '4px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.1)'
                }}
              >
                <strong style={{ color: '#6ee7b7' }}>On-foot note:</strong> {selectedPin.summary}
              </p>
            )}
          </div>

          {/* Optional 2D Reality Snapshot */}
          {showRealityPhoto && activeScene.previewImage && (
            <div
              style={{
                position: 'relative',
                borderRadius: '12px',
                overflow: 'hidden',
                aspectRatio: '16 / 9',
                maxHeight: '150px',
                width: '100%',
                border: '1px solid rgba(255, 255, 255, 0.22)'
              }}
            >
              <img
                src={activeScene.previewImage}
                alt={`${activeScene.name} verified 2D snapshot`}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: selectedPin.focalPosition || 'center'
                }}
              />
              <span
                style={{
                  position: 'absolute',
                  bottom: '8px',
                  left: '8px',
                  background: 'rgba(9, 15, 28, 0.88)',
                  color: '#6ee7b7',
                  fontSize: '10px',
                  fontWeight: 800,
                  padding: '3px 9px',
                  borderRadius: '999px',
                  border: '1px solid rgba(110, 231, 183, 0.45)'
                }}
              >
                Verified 2D Reality Snapshot
              </span>
            </div>
          )}

          {/* Action Row: Add to Backpack · 2D Photo · Next Spot */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
            <button
              type="button"
              data-testid="vibe-walk-add-backpack-btn"
              onClick={(e) => handlePackPin(selectedPin, e)}
              style={{
                flex: '1 1 155px',
                minHeight: '36px',
                padding: '6px 12px',
                borderRadius: '10px',
                background: isSelectedPacked
                  ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.28) 0%, rgba(5, 150, 105, 0.22) 100%)'
                  : 'linear-gradient(135deg, #FF5733 0%, #E11D74 52%, #4F46E5 100%)',
                border: isSelectedPacked
                  ? '1.5px solid #34d399'
                  : '1.2px solid rgba(255, 255, 255, 0.3)',
                color: isSelectedPacked ? '#6ee7b7' : '#ffffff',
                fontSize: '11px',
                fontWeight: 900,
                letterSpacing: '0.3px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '5px',
                cursor: 'pointer'
              }}
            >
              {isSelectedPacked ? <Check size={13} /> : <Backpack size={13} />}
              <span>{isSelectedPacked ? 'IN MY BACKPACK' : 'ADD TO BACKPACK'}</span>
            </button>

            <button
              type="button"
              data-testid="vibe-walk-2d-photo-btn"
              onClick={() => setShowRealityPhoto((v) => !v)}
              style={{
                minHeight: '36px',
                padding: '6px 11px',
                borderRadius: '10px',
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.22)',
                color: '#ffffff',
                fontSize: '11px',
                fontWeight: 800,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                cursor: 'pointer'
              }}
            >
              <Camera size={13} />
              <span>{showRealityPhoto ? 'Hide 2D' : '2D Photo'}</span>
            </button>

            <button
              type="button"
              data-testid="vibe-walk-next-spot-btn"
              onClick={handleNextSpot}
              aria-label="Next Hotspot"
              style={{
                minHeight: '36px',
                padding: '6px 11px',
                borderRadius: '10px',
                background: 'rgba(0, 229, 255, 0.14)',
                border: '1px solid rgba(0, 229, 255, 0.45)',
                color: '#67e8f9',
                fontSize: '11px',
                fontWeight: 900,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                cursor: 'pointer'
              }}
            >
              <span>NEXT SPOT</span>
              <SkipForward size={12} />
            </button>
          </div>

          {/* Container #3 Paired Local Gem Cross-Link */}
          {selectedPin.linkedPlaceHref && (
            <button
              type="button"
              data-testid="vibe-walk-local-gem-link"
              onClick={() => handleClose(selectedPin.linkedPlaceHref, 'local_gem_link')}
              style={{
                width: '100%',
                minHeight: '34px',
                padding: '6px 11px',
                borderRadius: '10px',
                background: 'rgba(168, 85, 247, 0.2)',
                border: '1px solid rgba(168, 85, 247, 0.55)',
                color: '#f3e8ff',
                fontSize: '11.5px',
                fontWeight: 800,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer'
              }}
            >
              <span>☕ {selectedPin.linkedPlaceLabel || 'Open Paired Local Gem Guide'}</span>
              <ArrowRight size={12} color="#d8b4fe" />
            </button>
          )}

          {/* Guide / Rate Return Footer Link */}
          <button
            type="button"
            onClick={() => handleClose(activeScene.targetPage, 'pin_cta')}
            style={{
              width: '100%',
              minHeight: '32px',
              padding: '5px 10px',
              borderRadius: '10px',
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              color: '#e2e8f0',
              fontSize: '11px',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer'
            }}
          >
            <span>{activeScene.ctaLabel}</span>
            <ExternalLink size={12} color="#67e8f9" />
          </button>
        </div>
      )}

      {/* LAYER 3E: BOTTOM-LEFT JOYSTICK (Mobile Touch + Desktop Visual Feedback + RE-CENTRE) */}
      {canRender3D && (
        <VibeWalkJoystick
          size={isMobile ? 96 : 114}
          color="#00e5ff"
          isMobile={isMobile}
          hidden={(isMobile && Boolean(selectedPin)) || showTermsModal || Boolean(backpack?.isDrawerOpen)}
          onRecentre={() => {
            setSelectedPinId(null);
            setResetNonce((n) => n + 1);
          }}
        />
      )}

      <VibeWalkTermsModal
        isOpen={showTermsModal}
        onClose={() => setShowTermsModal(false)}
        propertyName={activeScene.venueName}
      />
    </div>
  );
}
