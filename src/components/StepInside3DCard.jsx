import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Backpack, Box, Check, Eye, ShieldCheck, Sparkles } from 'lucide-react';
import { useTripBackpack } from '../context/TripBackpackContext';
import { trackStepInside3DEvent } from '../services/vibeIntentTelemetry';
import { preloadSplatAsset } from '../utils/splatPreloader';
import StepInside3DModal from './StepInside3DModal';

export default function StepInside3DCard({
  scout3D,
  hoodSlug = 'south-bank',
  hoodName = 'South Bank',
  openTrigger = null
}) {
  const backpack = useTripBackpack();
  const [selectedSceneIdx, setSelectedSceneIdx] = useState(0);
  const [modalState, setModalState] = useState({ isOpen: false, pinId: null });

  const scenes = scout3D?.scenes || [];
  const activeScene = scenes[selectedSceneIdx] || scenes[0] || null;

  useEffect(() => {
    setSelectedSceneIdx(0);
    setModalState({ isOpen: false, pinId: null });
  }, [hoodSlug, scout3D?.heading]);

  useEffect(() => {
    if (typeof window === 'undefined' || window.location.hash !== '#step-inside-3d') return undefined;
    const timer = window.setTimeout(() => {
      document.getElementById('step-inside-3d')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [hoodSlug]);

  // Allow page Hero button ("Step Inside 3D") to open this modal on-demand
  useEffect(() => {
    if (!openTrigger || !activeScene) return;
    if (openTrigger.sceneId) {
      const idx = scenes.findIndex((s) => s.id === openTrigger.sceneId);
      if (idx >= 0) setSelectedSceneIdx(idx);
    }
    const targetScene =
      (openTrigger.sceneId && scenes.find((s) => s.id === openTrigger.sceneId)) || activeScene;
    trackStepInside3DEvent('step_inside_open', {
      hoodSlug,
      sceneId: targetScene.id,
      context: scout3D?.context || 'stay',
      pinId: openTrigger.pinId || null,
      source: 'hero_cta'
    });
    setModalState({ isOpen: true, pinId: openTrigger.pinId || null });
  }, [openTrigger]);

  if (!scout3D || !activeScene) return null;

  const open3D = (pinId = null, source = 'card_cta') => {
    trackStepInside3DEvent('step_inside_open', {
      hoodSlug,
      sceneId: activeScene.id,
      sceneName: activeScene.name,
      context: scout3D.context || 'hub',
      pinId,
      source
    });
    setModalState({ isOpen: true, pinId });
  };

  return (
    <section
      id="step-inside-3d"
      aria-label={scout3D.heading}
      style={{
        background: '#FFFFFF',
        borderTop: '1px solid #EBEBEB',
        padding: '26px 0 4px 0',
        display: 'flex',
        flexDirection: 'column',
        gap: '18px'
      }}
    >
      {/* Top Header + Scene Switcher Tabs */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '12px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '4px' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: '#FF385C'
              }}
            >
              <Box size={12} /> Vibe Walk · Stylized 3D
            </span>
            <span style={{ fontSize: '12px', fontWeight: 500, color: '#6A6A6A' }}>
              · Verified On-Foot · {activeScene.scoutHandle || '@AlexCulture'}
            </span>
          </div>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif", fontSize: '20px', fontWeight: 700, letterSpacing: '-0.02em', margin: 0, color: '#222222' }}>
            {scout3D.heading}
          </h2>
          {scout3D.subheading && (
            <p style={{ margin: '4px 0 0 0', fontSize: '13.5px', color: '#6A6A6A', lineHeight: 1.5 }}>
              {scout3D.subheading}
            </p>
          )}
        </div>

        {scenes.length > 1 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }} role="tablist" aria-label="Choose 3D social space">
            {scenes.map((sc, idx) => {
              const isSelected = idx === selectedSceneIdx;
              return (
                <button
                  key={sc.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedSceneIdx(idx)}
                  style={{
                    minHeight: '34px',
                    padding: '5px 13px',
                    borderRadius: '999px',
                    fontSize: '12px',
                    fontWeight: 600,
                    background: isSelected ? '#222222' : '#FFFFFF',
                    border: isSelected ? '1px solid #222222' : '1px solid #DDDDDD',
                    color: isSelected ? '#FFFFFF' : '#222222',
                    cursor: 'pointer'
                  }}
                >
                  {sc.tabLabel || sc.name}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Preview Stage + 3 Outside-the-Splat Open Hairline Field-Note Rows */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '20px', alignItems: 'stretch' }}>
        {/* Left: Instant 2D Preview Launcher */}
        <div
          style={{
            position: 'relative',
            borderRadius: '16px',
            overflow: 'hidden',
            minHeight: '260px',
            background: '#F3F4F6',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end'
          }}
        >
          <img
            src={activeScene.previewImage}
            alt={`${activeScene.venueName} — ${activeScene.name}`}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(17,19,24,0.08) 0%, rgba(17,19,24,0.28) 54%, rgba(17,19,24,0.84) 100%)'
            }}
          />

          <div
            style={{
              position: 'relative',
              zIndex: 2,
              padding: '18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              color: '#FFFFFF'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
              <span
                style={{
                  fontSize: '10.5px',
                  fontWeight: 700,
                  letterSpacing: '0.03em',
                  background: 'rgba(255, 255, 255, 0.94)',
                  color: '#222222',
                  borderRadius: '999px',
                  padding: '3px 10px'
                }}
              >
                {activeScene.venueName}
              </span>
            </div>

            <div style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif", fontSize: '20px', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.2 }}>
              {activeScene.name}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px', marginTop: '2px' }}>
              <button
                type="button"
                onClick={() => open3D(null, 'preview_card')}
                onMouseEnter={() => preloadSplatAsset(activeScene.splatUrl)}
                onFocus={() => preloadSplatAsset(activeScene.splatUrl)}
                className="abnb-3d-pill"
                style={{ minHeight: '42px', padding: '9px 18px', fontSize: '13px' }}
              >
                <Sparkles size={14} />
                <span>Step Inside 3D ({activeScene.name}) →</span>
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px', color: 'rgba(255, 255, 255, 0.86)' }}>
              <ShieldCheck size={12} color="#6EE7B7" />
              <span>Stylized 3D feel preview · Real 2D photos &amp; pricing always visible above</span>
            </div>
          </div>
        </div>

        {/* Right: 3 Clean Open Hairline Scout Field-Note Items */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          {(activeScene.pins || []).map((pin, pIdx) => {
            const packId = pin.backpackId || `pin:${activeScene.id}:${pin.id}`;
            const packed = backpack?.isPacked(packId);
            return (
              <article
                key={pin.id}
                style={{
                  background: '#FFFFFF',
                  borderTop: pIdx === 0 ? '1px solid #EBEBEB' : 'none',
                  borderBottom: '1px solid #EBEBEB',
                  padding: '13px 2px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '11px',
                      fontWeight: 800,
                      letterSpacing: '0.04em',
                      textTransform: 'uppercase',
                      color: '#222222'
                    }}
                  >
                    <span
                      style={{
                        width: '7px',
                        height: '7px',
                        borderRadius: '50%',
                        background: pin.color || '#222222',
                        display: 'inline-block',
                        flexShrink: 0
                      }}
                    />
                    <span>{pin.emoji} {pin.spotLabel || pin.category}</span>
                  </span>
                  <span style={{ fontSize: '11px', fontWeight: 500, color: '#6A6A6A' }}>
                    {activeScene.scoutHandle || '@AlexCulture'}
                  </span>
                </div>

                <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 700, color: '#222222' }}>
                  {pin.title}
                </h3>

                <p style={{ margin: 0, fontSize: '13px', color: '#484848', lineHeight: 1.5 }}>
                  {pin.summary}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '2px' }}>
                  <button
                    type="button"
                    onClick={() => open3D(pin.id, 'scout_chip')}
                    onMouseEnter={() => preloadSplatAsset(activeScene.splatUrl)}
                    onFocus={() => preloadSplatAsset(activeScene.splatUrl)}
                    style={{
                      minHeight: '34px',
                      padding: '5px 12px',
                      borderRadius: '999px',
                      background: '#222222',
                      border: 'none',
                      color: '#FFFFFF',
                      fontSize: '11.5px',
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      cursor: 'pointer'
                    }}
                  >
                    <Eye size={12} />
                    <span>See in 3D →</span>
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      const added = backpack?.togglePackItem(
                        {
                          id: packId,
                          type: 'scout_pin',
                          shortLabel: pin.shortLabel || pin.title,
                          title: pin.title,
                          subtitle: pin.summary,
                          badge: `${activeScene.venueName} · ${pin.category}`,
                          hoodSlug,
                          hoodName,
                          href: activeScene.targetPage,
                          emoji: pin.emoji || '📍'
                        },
                        e
                      );
                      if (added) {
                        trackStepInside3DEvent('backpack_pack', {
                          hoodSlug,
                          source: 'page_chip',
                          pinId: pin.id,
                          pinTitle: pin.title
                        });
                      }
                    }}
                    style={{
                      minHeight: '34px',
                      padding: '5px 12px',
                      borderRadius: '999px',
                      background: packed ? '#222222' : '#FFFFFF',
                      border: packed ? '1px solid #222222' : '1px solid #DDDDDD',
                      color: packed ? '#FFFFFF' : '#222222',
                      fontSize: '11.5px',
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      cursor: 'pointer'
                    }}
                  >
                    {packed ? <Check size={12} /> : <Backpack size={12} />}
                    <span>{packed ? 'In My Backpack' : '+ Backpack'}</span>
                  </button>

                  {pin.linkedPlaceHref && (
                    <Link
                      to={pin.linkedPlaceHref}
                      style={{
                        minHeight: '34px',
                        padding: '5px 12px',
                        borderRadius: '999px',
                        background: '#FAF5FF',
                        border: '1px solid #E9D5FF',
                        color: '#6B21A8',
                        fontSize: '11.5px',
                        fontWeight: 700,
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      <span>{pin.linkedPlaceLabel || 'Explore Local Gem'}</span>
                      <ArrowRight size={11} />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <StepInside3DModal
        isOpen={modalState.isOpen}
        scene={activeScene}
        context={scout3D.context || 'hub'}
        initialPinId={modalState.pinId}
        hoodSlug={hoodSlug}
        hoodName={hoodName}
        onClose={() => setModalState({ isOpen: false, pinId: null })}
      />
    </section>
  );
}
