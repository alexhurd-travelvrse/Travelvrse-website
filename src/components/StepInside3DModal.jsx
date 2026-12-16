import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Backpack, Loader2, Sparkles, X } from 'lucide-react';
import { useTripBackpack } from '../context/TripBackpackContext';
import { trackStepInside3DEvent } from '../services/vibeIntentTelemetry';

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
  const iframeRef = useRef(null);
  const onCloseRef = useRef(onClose);
  const backpackRef = useRef(backpack);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    backpackRef.current = backpack;
  }, [backpack]);

  const iframeSrc = useMemo(() => {
    if (!isOpen || !scene?.embedPath) return '';
    const origin = (import.meta.env.VITE_3D_EMBED_ORIGIN || '').replace(/\/$/, '');
    const sep = scene.embedPath.includes('?') ? '&' : '?';
    const pinPart = initialPinId ? `&pin=${encodeURIComponent(initialPinId)}` : '';
    return `${origin}${scene.embedPath}${sep}context=${encodeURIComponent(context)}${pinPart}`;
  }, [isOpen, scene, context, initialPinId]);

  useEffect(() => {
    if (!isOpen) {
      setIsReady(false);
      return undefined;
    }
    setIsReady(false);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        trackStepInside3DEvent('step_inside_close', { hoodSlug, sceneId: scene?.id, method: 'escape' });
        onCloseRef.current?.();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, hoodSlug, scene?.id]);

  // Sync Backpack IDs to iframe whenever it changes
  useEffect(() => {
    if (!isOpen || !iframeRef.current?.contentWindow) return;
    const packedIds = (backpack?.items || []).map((i) => i.id);
    iframeRef.current.contentWindow.postMessage({ type: 'travelvrse:3d:packed-sync', packedIds }, '*');
  }, [isOpen, backpack?.items]);

  // Bridge iframe postMessage events
  useEffect(() => {
    if (!isOpen) return undefined;
    const onMessage = (e) => {
      const data = e.data;
      if (!data || typeof data.type !== 'string' || !data.type.startsWith('travelvrse:3d:')) return;

      if (data.type === 'travelvrse:3d:ready') {
        setIsReady(true);
        trackStepInside3DEvent('vibe_walk_ready', {
          hoodSlug,
          sceneId: scene?.id,
          expId: data.expId
        });
        const packedIds = (backpackRef.current?.items || []).map((i) => i.id);
        iframeRef.current?.contentWindow?.postMessage({ type: 'travelvrse:3d:packed-sync', packedIds }, '*');
      } else if (data.type === 'travelvrse:3d:pin-click') {
        trackStepInside3DEvent('scout_pin_click', {
          hoodSlug,
          sceneId: scene?.id,
          expId: data.expId,
          pinId: data.pinId,
          pinTitle: data.pinTitle
        });
      } else if (data.type === 'travelvrse:3d:pack-pin' && data.pin) {
        const pin = data.pin;
        backpackRef.current?.packItem({
          id: pin.backpackId || `pin:${scene?.id || data.expId}:${pin.id}`,
          type: 'scout_pin',
          shortLabel: pin.shortLabel || pin.title,
          title: pin.title,
          subtitle: pin.summary,
          badge: `${data.venueName || scene?.venueName || hoodName} · ${pin.category}`,
          hoodSlug,
          hoodName,
          href: data.targetPage || scene?.targetPage || `/destinations/london/${hoodSlug}`,
          emoji: pin.emoji || '📍'
        });
        trackStepInside3DEvent('backpack_pack', {
          hoodSlug,
          source: '3d_pin',
          pinId: pin.id,
          pinTitle: pin.title
        });
      } else if (data.type === 'travelvrse:3d:close') {
        trackStepInside3DEvent('step_inside_close', {
          hoodSlug,
          sceneId: scene?.id,
          expId: data.expId,
          targetPage: data.targetPage || null
        });
        onCloseRef.current?.();
        if (data.targetPage && data.targetPage !== location.pathname) {
          navigate(data.targetPage);
        }
      }
    };

    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [isOpen, hoodSlug, hoodName, scene, navigate, location.pathname]);

  if (!isOpen || !scene) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${scene.venueName} ${scene.name} Vibe Walk · Stylized 3D`}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100020,
        background: '#080e1a',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif"
      }}
    >
      {/* Instant Preview Fallback Layer while iframe initializes */}
      {!isReady && scene.previewImage && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }}>
          <img
            src={scene.previewImage}
            alt={`${scene.venueName} — ${scene.name}`}
            style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.55)' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(8,14,26,0.72) 0%, rgba(8,14,26,0.28) 50%, rgba(8,14,26,0.8) 100%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              padding: '20px',
              textAlign: 'center',
              color: '#ffffff'
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                padding: '7px 14px',
                borderRadius: '999px',
                background: 'rgba(9, 15, 28, 0.88)',
                border: '1px solid rgba(103, 232, 249, 0.45)',
                fontSize: '12px',
                fontWeight: 700,
                color: '#67e8f9'
              }}
            >
              <Sparkles size={13} />
              <span>{scene.editionLabel || 'Vibe Walk · Stylized 3D'} · {scene.name}</span>
            </div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 700, color: '#e2e8f0' }}>
              <Loader2 size={16} />
              <span>Opening interactive 3D street &amp; space view…</span>
            </div>
          </div>
        </div>
      )}

      {/* Fallback Always-Available Close + Backpack Bar during pre-iframe mount */}
      {!isReady && (
        <div
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            zIndex: 5,
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <button
            type="button"
            onClick={() => backpack?.openDrawer()}
            style={{
              minHeight: '36px',
              padding: '6px 12px',
              borderRadius: '999px',
              background: 'rgba(9, 15, 28, 0.88)',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              color: '#ffffff',
              fontSize: '12px',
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
            onClick={() => {
              trackStepInside3DEvent('step_inside_close', { hoodSlug, sceneId: scene?.id, method: 'fallback_close' });
              onClose?.();
            }}
            aria-label="Back to Guide"
            style={{
              minHeight: '36px',
              padding: '6px 14px',
              borderRadius: '999px',
              background: '#ffffff',
              border: 'none',
              color: '#090f1c',
              fontSize: '12px',
              fontWeight: 800,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              cursor: 'pointer'
            }}
          >
            <X size={14} />
            <span>Back to Guide</span>
          </button>
        </div>
      )}

      {/* Live Embedded 3D Explorer Iframe (mounted strictly on user tap) */}
      <iframe
        ref={iframeRef}
        src={iframeSrc}
        title={`${scene.venueName} — ${scene.name} (${scene.editionLabel})`}
        allow="accelerometer; gyroscope; autoplay; encrypted-media"
        style={{
          position: 'relative',
          zIndex: 3,
          width: '100%',
          height: '100%',
          border: 'none',
          background: 'transparent'
        }}
      />
    </div>
  );
}
