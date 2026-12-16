import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Backpack,
  Camera,
  Check,
  ExternalLink,
  Info,
  Loader2,
  RotateCcw,
  Sparkles,
  X
} from 'lucide-react';
import { extractCoordsFromEvent, useTripBackpack } from '../context/TripBackpackContext';
import {
  SOUTH_BANK_EXPLORE_SCENES,
  getExploreScenesForContext
} from '../data/southBankScoutPins';
import { trackStepInside3DEvent } from '../services/vibeIntentTelemetry';
import { playUiSound } from '../utils/uiSoundSynth';
import VibeWalkTermsModal from './VibeWalkTermsModal';

const VibeWalk3DCanvas = React.lazy(() => import('./VibeWalk3DCanvas'));

export function hasHardwareWebGL() {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const opts = { failIfMajorPerformanceCaveat: true };
    const gl =
      canvas.getContext('webgl2', opts) ||
      canvas.getContext('webgl', opts) ||
      canvas.getContext('experimental-webgl', opts);
    if (!gl) return false;
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    if (debugInfo) {
      const renderer = String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || '');
      if (/swiftshader|llvmpipe|software|microsoft basic render/i.test(renderer)) {
        return false;
      }
    }
    return true;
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

  const [activeSceneId, setActiveSceneId] = useState(scene?.id || null);
  const [selectedPinId, setSelectedPinId] = useState(null);
  const [showRealityPhoto, setShowRealityPhoto] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [isSplatLoaded, setIsSplatLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const [webglFailed, setWebglFailed] = useState(false);
  const [resetNonce, setResetNonce] = useState(0);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    backpackRef.current = backpack;
  }, [backpack]);

  const activeScene = useMemo(() => {
    if (activeSceneId && SOUTH_BANK_EXPLORE_SCENES[activeSceneId]) {
      return SOUTH_BANK_EXPLORE_SCENES[activeSceneId];
    }
    if (scene?.id && SOUTH_BANK_EXPLORE_SCENES[scene.id]) {
      return SOUTH_BANK_EXPLORE_SCENES[scene.id];
    }
    return scene;
  }, [activeSceneId, scene]);

  const switcherScenes = useMemo(() => {
    const base = getExploreScenesForContext(context);
    if (activeScene && !base.some((s) => s.id === activeScene.id)) {
      return [activeScene, ...base];
    }
    return base;
  }, [context, activeScene]);

  const canRender3D = Boolean(isOpen && activeScene?.splatUrl && hasWebGL && !webglFailed);

  // Sync modal open state, initial scene/pin, body scroll lock, and Escape handler
  useEffect(() => {
    if (!isOpen || !scene) {
      setShowTermsModal(false);
      setShowRealityPhoto(false);
      setIsSplatLoaded(false);
      setLoadProgress(0);
      readyTelemetryKeyRef.current = '';
      return undefined;
    }

    const nextScene = (scene.id && SOUTH_BANK_EXPLORE_SCENES[scene.id]) || scene;
    setActiveSceneId(nextScene.id || null);
    setSelectedPinId(
      initialPinId && (nextScene.pins || []).some((p) => p.id === initialPinId)
        ? initialPinId
        : null
    );
    setShowRealityPhoto(false);
    setShowTermsModal(false);
    setIsSplatLoaded(false);
    setLoadProgress(0);
    setWebglFailed(false);
    setResetNonce(0);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, scene?.id, initialPinId]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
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
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, showTermsModal, hoodSlug, activeScene?.id, activeScene?.expId]);

  // Fire vibe_walk_ready immediately for Tier-C 2D fallback (and once splat loads for WebGL)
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

  const selectedPin = useMemo(
    () => (activeScene?.pins || []).find((p) => p.id === selectedPinId) || null,
    [activeScene, selectedPinId]
  );

  if (!isOpen || !activeScene) return null;

  const isSelectedPacked = Boolean(
    selectedPin &&
      backpack?.isPacked(selectedPin.backpackId || `pin:${activeScene.id}:${selectedPin.id}`)
  );

  const handleClose = (targetPage = null, method = 'back_to_guide') => {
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

  const handleSwitchScene = (nextScene) => {
    if (!nextScene || nextScene.id === activeScene.id) return;
    try {
      playUiSound('tick');
    } catch {}
    setActiveSceneId(nextScene.id);
    setSelectedPinId(null);
    setShowRealityPhoto(false);
    setIsSplatLoaded(false);
    setLoadProgress(0);
    setResetNonce(0);
    readyTelemetryKeyRef.current = '';
  };

  const handleSelectPin = (pin) => {
    try {
      playUiSound('tick');
    } catch {}

    if (selectedPinId === pin.id) {
      setSelectedPinId(null);
      return;
    }

    setSelectedPinId(pin.id);
    setShowRealityPhoto(false);

    trackStepInside3DEvent('scout_pin_click', {
      hoodSlug,
      sceneId: activeScene.id,
      expId: activeScene.expId,
      pinId: pin.id,
      pinTitle: pin.title
    });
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
        shortLabel: pin.shortLabel || pin.title,
        title: pin.title,
        subtitle: pin.summary,
        badge: `${activeScene.venueName} · ${pin.category}`,
        hoodSlug,
        hoodName,
        href: activeScene.targetPage || `/destinations/london/${hoodSlug}`,
        emoji: pin.emoji || '📍'
      },
      extractCoordsFromEvent(e)
    );

    trackStepInside3DEvent('backpack_pack', {
      hoodSlug,
      source: '3d_pin',
      sceneId: activeScene.id,
      pinId: pin.id,
      pinTitle: pin.title
    });
  };

  const statusText = !canRender3D
    ? 'Verified 2D Preview · Tap any Scout Pin below'
    : !isSplatLoaded
      ? `Loading 3D space${loadProgress > 0 && loadProgress < 100 ? ` (${loadProgress}%)` : ''}… · Scout tips ready below`
      : 'Drag to look around · Tap any Scout Pin to glide';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${activeScene.venueName} ${activeScene.name} Vibe Walk · Stylized 3D`}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100020,
        background: '#080e1a',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif"
      }}
    >
      {/* LAYER 1: Lazy-Loaded Native Three.js + SparkJS Canvas (Hardware WebGL Only) */}
      {canRender3D && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
          <Suspense fallback={null}>
            <VibeWalk3DCanvas
              sceneConfig={activeScene}
              activePin={selectedPin}
              resetNonce={resetNonce}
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

      {/* LAYER 2: Instant <1s Verified 2D Preview / Tier-C Software Fallback */}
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
              'linear-gradient(180deg, rgba(6, 12, 24, 0.72) 0%, rgba(6, 12, 24, 0.16) 44%, rgba(6, 12, 24, 0.84) 100%)'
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
                background: 'rgba(9, 15, 28, 0.84)',
                border: '1px solid rgba(103, 232, 249, 0.42)',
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

      {/* LAYER 3: Clean Native Explore HUD (Zero Joystick / Timers / Coins / Diurnal Dial / Auto Music) */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          flex: 1,
          pointerEvents: 'none',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '12px',
          boxSizing: 'border-box',
          gap: '10px'
        }}
      >
        {/* TOP SLIM BAR */}
        <div
          className="no-camera-drag"
          style={{
            pointerEvents: 'auto',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            background: 'rgba(9, 15, 28, 0.88)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            borderRadius: '18px',
            padding: '8px 10px 8px 14px',
            boxShadow: '0 10px 28px rgba(0, 0, 0, 0.45)'
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '13px', fontWeight: 800, color: '#ffffff' }}>
                {activeScene.venueName} · {activeScene.name}
              </span>
              <button
                type="button"
                onClick={() => setShowTermsModal(true)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  minHeight: '24px',
                  fontSize: '10.5px',
                  fontWeight: 700,
                  color: '#67e8f9',
                  background: 'rgba(0, 229, 255, 0.12)',
                  border: '1px solid rgba(0, 229, 255, 0.35)',
                  borderRadius: '999px',
                  padding: '2px 9px',
                  cursor: 'pointer'
                }}
              >
                <Info size={11} />
                <span>Vibe Walk · Stylized 3D</span>
              </button>
            </div>
            <span style={{ fontSize: '11px', color: 'rgba(226, 232, 240, 0.82)', fontWeight: 600 }}>
              {statusText}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
            {switcherScenes.length > 1 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexWrap: 'wrap' }}>
                {switcherScenes.map((item) => {
                  const isActive = item.id === activeScene.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSwitchScene(item)}
                      style={{
                        minHeight: '32px',
                        padding: '4px 10px',
                        borderRadius: '999px',
                        fontSize: '11px',
                        fontWeight: 700,
                        background: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.08)',
                        color: isActive ? '#090f1c' : '#e2e8f0',
                        border: isActive ? '1px solid #ffffff' : '1px solid rgba(255, 255, 255, 0.18)',
                        cursor: 'pointer'
                      }}
                    >
                      {item.tabLabel || item.name}
                    </button>
                  );
                })}
              </div>
            )}

            {canRender3D && isSplatLoaded && (
              <button
                type="button"
                onClick={() => {
                  try {
                    playUiSound('tick');
                  } catch {}
                  setSelectedPinId(null);
                  setResetNonce((n) => n + 1);
                }}
                aria-label="Reset 3D View"
                style={{
                  minHeight: '32px',
                  padding: '5px 10px',
                  borderRadius: '999px',
                  background: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  color: '#e2e8f0',
                  fontSize: '11px',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  cursor: 'pointer'
                }}
              >
                <RotateCcw size={12} />
                <span>Reset View</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => backpack?.openDrawer()}
              aria-label="Open My Backpack"
              style={{
                minHeight: '34px',
                padding: '6px 11px',
                borderRadius: '999px',
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.24)',
                color: '#ffffff',
                fontSize: '11.5px',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                cursor: 'pointer'
              }}
            >
              <Backpack size={13} />
              <span>My Backpack ({backpack?.count || 0})</span>
            </button>

            <button
              type="button"
              onClick={() => handleClose(null, 'back_to_guide')}
              aria-label="Back to Guide"
              style={{
                minHeight: '34px',
                padding: '6px 12px',
                borderRadius: '999px',
                background: '#ffffff',
                border: '1px solid #ffffff',
                color: '#090f1c',
                fontSize: '11.5px',
                fontWeight: 800,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                cursor: 'pointer'
              }}
            >
              <X size={13} />
              <span>Back to Guide</span>
            </button>
          </div>
        </div>

        {/* BOTTOM SCOUT PIN SHEET & 3-PILL TELEPORT DOCK */}
        <div
          className="no-camera-drag"
          style={{
            pointerEvents: 'auto',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
            width: '100%',
            maxWidth: '580px',
            margin: '0 auto'
          }}
        >
          {selectedPin && (
            <div
              style={{
                width: '100%',
                maxHeight: '52dvh',
                overflowY: 'auto',
                background: 'rgba(9, 15, 28, 0.94)',
                border: `1.5px solid ${selectedPin.color || '#00e5ff'}`,
                borderRadius: '20px',
                padding: '14px 16px',
                color: '#ffffff',
                boxShadow: '0 20px 44px rgba(0, 0, 0, 0.62)',
                boxSizing: 'border-box'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <span
                    style={{
                      fontSize: '10px',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: selectedPin.color || '#67e8f9',
                      background: `${selectedPin.color || '#00e5ff'}22`,
                      border: `1px solid ${selectedPin.color || '#00e5ff'}55`,
                      borderRadius: '999px',
                      padding: '2px 8px'
                    }}
                  >
                    {selectedPin.category}
                  </span>
                  <span style={{ fontSize: '11px', color: 'rgba(203, 213, 225, 0.85)', fontWeight: 600 }}>
                    {activeScene.scoutHandle || '@AlexCulture'} · Verified On-Foot
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedPinId(null)}
                  aria-label="Collapse Scout Pin"
                  style={{
                    width: '28px',
                    height: '28px',
                    minHeight: 0,
                    minWidth: 0,
                    padding: 0,
                    borderRadius: '999px',
                    border: '1px solid rgba(255, 255, 255, 0.22)',
                    background: 'rgba(255, 255, 255, 0.08)',
                    color: '#ffffff',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                  }}
                >
                  <X size={13} />
                </button>
              </div>

              <h3 style={{ margin: '0 0 6px 0', fontSize: '16px', fontWeight: 800, color: '#ffffff' }}>
                {selectedPin.emoji} {selectedPin.title}
              </h3>

              <p style={{ margin: '0 0 10px 0', fontSize: '13px', color: 'rgba(241, 245, 249, 0.92)', lineHeight: 1.5 }}>
                {selectedPin.summary}
              </p>

              {showRealityPhoto && activeScene.previewImage && (
                <div
                  style={{
                    position: 'relative',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    aspectRatio: '16 / 9',
                    maxHeight: '165px',
                    width: '100%',
                    marginBottom: '10px',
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

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                <button
                  type="button"
                  onClick={() => setShowRealityPhoto((v) => !v)}
                  style={{
                    minHeight: '36px',
                    padding: '6px 12px',
                    borderRadius: '999px',
                    background: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.22)',
                    color: '#ffffff',
                    fontSize: '11.5px',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    cursor: 'pointer'
                  }}
                >
                  <Camera size={13} />
                  <span>{showRealityPhoto ? 'Hide 2D Photo' : '2D Reality Photo'}</span>
                </button>

                <button
                  type="button"
                  onClick={(e) => handlePackPin(selectedPin, e)}
                  style={{
                    minHeight: '36px',
                    padding: '6px 13px',
                    borderRadius: '999px',
                    background: isSelectedPacked
                      ? 'rgba(16, 185, 129, 0.2)'
                      : 'linear-gradient(135deg, #FF5733 0%, #E11D74 52%, #4F46E5 100%)',
                    border: isSelectedPacked ? '1px solid rgba(110, 231, 183, 0.5)' : 'none',
                    color: isSelectedPacked ? '#6ee7b7' : '#ffffff',
                    fontSize: '11.5px',
                    fontWeight: 800,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    cursor: 'pointer'
                  }}
                >
                  {isSelectedPacked ? <Check size={13} /> : <Backpack size={13} />}
                  <span>{isSelectedPacked ? 'In My Backpack' : 'Add to My Backpack'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleClose(activeScene.targetPage, 'pin_cta')}
                  style={{
                    minHeight: '36px',
                    padding: '6px 12px',
                    borderRadius: '999px',
                    background: '#ffffff',
                    border: 'none',
                    color: '#090f1c',
                    fontSize: '11.5px',
                    fontWeight: 800,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    cursor: 'pointer',
                    marginLeft: 'auto'
                  }}
                >
                  <span>{activeScene.ctaLabel}</span>
                  <ExternalLink size={12} />
                </button>
              </div>
            </div>
          )}

          {/* 3-PILL SCOUT TELEPORT DOCK */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${(activeScene.pins || []).length || 3}, minmax(0, 1fr))`,
              gap: '8px',
              width: '100%'
            }}
          >
            {(activeScene.pins || []).map((pin) => {
              const active = selectedPinId === pin.id;
              return (
                <button
                  key={pin.id}
                  type="button"
                  onClick={() => handleSelectPin(pin)}
                  style={{
                    minHeight: '48px',
                    padding: '7px 10px',
                    borderRadius: '14px',
                    background: active ? 'rgba(255, 255, 255, 0.96)' : 'rgba(9, 15, 28, 0.9)',
                    border: active
                      ? `2px solid ${pin.color || '#00e5ff'}`
                      : '1px solid rgba(255, 255, 255, 0.22)',
                    color: active ? '#090f1c' : '#ffffff',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    justifyContent: 'center',
                    gap: '2px',
                    cursor: 'pointer',
                    textAlign: 'left',
                    boxShadow: '0 8px 22px rgba(0, 0, 0, 0.45)'
                  }}
                >
                  <span
                    style={{
                      fontSize: '9.5px',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      letterSpacing: '0.07em',
                      color: active ? '#4F46E5' : pin.color || '#67e8f9'
                    }}
                  >
                    {pin.emoji} {pin.category}
                  </span>
                  <span
                    style={{
                      fontSize: '11.5px',
                      fontWeight: 800,
                      lineHeight: 1.2,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      width: '100%'
                    }}
                  >
                    {pin.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <VibeWalkTermsModal
        isOpen={showTermsModal}
        onClose={() => setShowTermsModal(false)}
        propertyName={activeScene.venueName}
      />
    </div>
  );
}
