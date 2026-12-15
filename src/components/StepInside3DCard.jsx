import React, { useEffect, useState } from 'react';
import { Backpack, Box, Check, Eye, ShieldCheck, Sparkles } from 'lucide-react';
import { useTripBackpack } from '../context/TripBackpackContext';
import { trackStepInside3DEvent } from '../services/vibeIntentTelemetry';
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
        border: '1px solid rgba(17, 19, 24, 0.08)',
        borderRadius: '20px',
        padding: '22px 24px',
        boxShadow: '0 12px 34px rgba(17, 19, 24, 0.06)',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px'
      }}
    >
      {/* Top Header + Scene Switcher Tabs */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '12px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '5px' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                fontSize: '10.5px',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: '#4F46E5',
                background: '#EEF2FF',
                border: '1px solid #C7D2FE',
                borderRadius: '999px',
                padding: '3px 10px'
              }}
            >
              <Box size={11} /> Atmospheric 3D Edition · Zero Bedrooms
            </span>
            <span style={{ fontSize: '11.5px', fontWeight: 600, color: '#059669' }}>
              Verified On-Foot · {activeScene.scoutHandle || '@AlexCulture'}
            </span>
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '22px', fontWeight: 600, margin: 0, color: '#111318' }}>
            {scout3D.heading}
          </h2>
          {scout3D.subheading && (
            <p style={{ margin: '4px 0 0 0', fontSize: '13px', color: '#4B5563', lineHeight: 1.5 }}>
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
                    minHeight: '36px',
                    padding: '6px 12px',
                    borderRadius: '999px',
                    fontSize: '12px',
                    fontWeight: 700,
                    background: isSelected ? '#111318' : '#F3F4F6',
                    border: isSelected ? '1px solid #111318' : '1px solid #E5E7EB',
                    color: isSelected ? '#FFFFFF' : '#374151',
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

      {/* Preview Stage + 3 Outside-the-Splat Field-Note Chips */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', alignItems: 'stretch' }}>
        {/* Left: Instant 2D Preview Launcher */}
        <div
          style={{
            position: 'relative',
            borderRadius: '16px',
            overflow: 'hidden',
            minHeight: '240px',
            background: '#111318',
            border: '1px solid rgba(17, 19, 24, 0.1)',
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
              background: 'linear-gradient(180deg, rgba(17,19,24,0.18) 0%, rgba(17,19,24,0.38) 52%, rgba(17,19,24,0.88) 100%)'
            }}
          />

          <div
            style={{
              position: 'relative',
              zIndex: 2,
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              color: '#FFFFFF'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
              <span
                style={{
                  fontSize: '10px',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.09em',
                  background: 'rgba(255, 255, 255, 0.94)',
                  color: '#111318',
                  borderRadius: '999px',
                  padding: '3px 9px'
                }}
              >
                {activeScene.venueName}
              </span>
              <span style={{ fontSize: '11px', color: '#A5B4FC', fontWeight: 700 }}>
                Loads 3D only on tap
              </span>
            </div>

            <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '21px', fontWeight: 600, lineHeight: 1.2 }}>
              {activeScene.name}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px', marginTop: '2px' }}>
              <button
                type="button"
                onClick={() => open3D(null, 'preview_card')}
                style={{
                  minHeight: '42px',
                  padding: '9px 18px',
                  borderRadius: '999px',
                  border: 'none',
                  background: 'linear-gradient(135deg, #FF5733 0%, #E11D74 52%, #4F46E5 100%)',
                  color: '#FFFFFF',
                  fontSize: '13px',
                  fontWeight: 800,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                  cursor: 'pointer',
                  boxShadow: '0 8px 22px rgba(225, 29, 116, 0.35)'
                }}
              >
                <Sparkles size={14} />
                <span>Step Inside 3D ({activeScene.name}) →</span>
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px', color: 'rgba(255, 255, 255, 0.8)' }}>
              <ShieldCheck size={12} color="#6EE7B7" />
              <span>Atmospheric 3D Edition · Rooms &amp; pricing always visible above</span>
            </div>
          </div>
        </div>

        {/* Right: 3 Clickable Outside-the-Splat Tactical Field-Note Chips */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', justifyContent: 'space-between' }}>
          {(activeScene.pins || []).map((pin) => {
            const packId = pin.backpackId || `pin:${activeScene.id}:${pin.id}`;
            const packed = backpack?.isPacked(packId);
            return (
              <article
                key={pin.id}
                style={{
                  background: '#FAF9F6',
                  border: packed ? '1px solid #6EE7B7' : '1px solid rgba(17, 19, 24, 0.08)',
                  borderRadius: '14px',
                  padding: '13px 15px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '7px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <span
                    style={{
                      fontSize: '10px',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: '#4F46E5',
                      background: '#EEF2FF',
                      border: '1px solid #C7D2FE',
                      borderRadius: '999px',
                      padding: '2px 8px'
                    }}
                  >
                    {pin.emoji} {pin.category}
                  </span>
                  <span style={{ fontSize: '11px', fontWeight: 600, color: '#6B7280' }}>
                    {activeScene.scoutHandle || '@AlexCulture'}
                  </span>
                </div>

                <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 700, color: '#111318' }}>
                  {pin.title}
                </h3>

                <p style={{ margin: 0, fontSize: '12.5px', color: '#374151', lineHeight: 1.5 }}>
                  {pin.summary}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '2px' }}>
                  <button
                    type="button"
                    onClick={() => open3D(pin.id, 'scout_chip')}
                    style={{
                      minHeight: '34px',
                      padding: '5px 12px',
                      borderRadius: '999px',
                      background: '#111318',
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
                      background: packed ? '#ECFDF5' : '#FFFFFF',
                      border: packed ? '1px solid #6EE7B7' : '1px solid #D1D5DB',
                      color: packed ? '#065F46' : '#111318',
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
