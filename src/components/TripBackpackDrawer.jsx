import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Backpack, Check, Copy, Trash2, Volume2, VolumeX, X } from 'lucide-react';
import { useTripBackpack } from '../context/TripBackpackContext';
import './TripBackpack.css';

export default function TripBackpackDrawer() {
  const backpack = useTripBackpack();
  const [copied, setCopied] = useState(false);

  const isOpen = Boolean(backpack?.isDrawerOpen);
  const closeDrawer = backpack?.closeDrawer;

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') closeDrawer?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, closeDrawer]);

  if (!backpack || !isOpen) return null;

  const { items, count, isMuted, toggleMute, unpackItem, clearBackpack, buildWhatsAppExportText } = backpack;

  const stays = items.filter((i) => i.type === 'stay');
  const scoutTips = items.filter((i) => i.type === 'scout_pin');
  const gemsAndMoves = items.filter((i) => i.type !== 'stay' && i.type !== 'scout_pin');

  const groups = [
    { key: 'stays', label: 'Stays & Hotels', accent: '#C2410C', list: stays },
    { key: 'scoutTips', label: '3D Scout Tips', accent: '#4F46E5', list: scoutTips },
    { key: 'gems', label: 'Local Gems & Day Moves', accent: '#059669', list: gemsAndMoves }
  ].filter((g) => g.list.length > 0);

  const handleCopyPack = () => {
    const text = buildWhatsAppExportText();
    try {
      navigator.clipboard?.writeText(text);
    } catch {}
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="tv-backpack-backdrop" role="dialog" aria-modal="true" aria-label="My Backpack" onClick={closeDrawer}>
      <div className="tv-backpack-drawer" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div
          style={{
            padding: '18px 20px 14px 20px',
            background: '#FFFFFF',
            borderBottom: '1px solid rgba(17, 19, 24, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #FF5733 0%, #E11D74 52%, #4F46E5 100%)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Backpack size={18} />
            </div>
            <div>
              <h2 style={{ margin: 0, fontFamily: "'Playfair Display', Georgia, serif", fontSize: '20px', fontWeight: 600, color: '#111318' }}>
                My Backpack ({count})
              </h2>
              <div style={{ fontSize: '12px', color: '#6B7280', fontWeight: 500 }}>
                Saved hotels, 3D scout tips &amp; free local moves
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute UI sound effects' : 'Mute UI sound effects'}
              style={{
                minHeight: '34px',
                padding: '6px 10px',
                borderRadius: '999px',
                background: '#F3F4F6',
                border: '1px solid #E5E7EB',
                color: '#111318',
                fontSize: '11.5px',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                cursor: 'pointer'
              }}
            >
              {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
              <span>{isMuted ? 'Muted' : 'Sound On'}</span>
            </button>

            <button
              type="button"
              onClick={closeDrawer}
              aria-label="Close My Backpack"
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '999px',
                background: '#FFFFFF',
                border: '1px solid #D1D5DB',
                color: '#111318',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {count === 0 ? (
            <div
              style={{
                background: '#FFFFFF',
                border: '1px solid rgba(17, 19, 24, 0.08)',
                borderRadius: '16px',
                padding: '22px 18px',
                textAlign: 'center'
              }}
            >
              <div style={{ fontSize: '28px', marginBottom: '8px' }}>🎒</div>
              <div style={{ fontSize: '15px', fontWeight: 700, color: '#111318', marginBottom: '6px' }}>
                Your Trip Backpack is empty
              </div>
              <p style={{ margin: '0 0 14px 0', fontSize: '13px', color: '#4B5563', lineHeight: 1.55 }}>
                Heart any hotel, tick a local Day Plan move, or tap <strong>+ Backpack</strong> on a South Bank Scout Tip — everything flies right here so you can export it to WhatsApp or Notes.
              </p>
              <Link
                to="/destinations/london/south-bank"
                onClick={closeDrawer}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '9px 16px',
                  borderRadius: '999px',
                  background: '#111318',
                  color: '#FFFFFF',
                  fontSize: '12.5px',
                  fontWeight: 700,
                  textDecoration: 'none'
                }}
              >
                <span>Explore South Bank (SE1)</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          ) : (
            groups.map((grp) => (
              <section key={grp.key} aria-label={grp.label}>
                <div
                  style={{
                    fontSize: '11px',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: grp.accent,
                    marginBottom: '8px'
                  }}
                >
                  {grp.label} ({grp.list.length})
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {grp.list.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        background: '#FFFFFF',
                        border: '1px solid rgba(17, 19, 24, 0.08)',
                        borderRadius: '14px',
                        padding: '11px 13px',
                        display: 'flex',
                        alignItems: 'flex-start',
                        justifyContent: 'space-between',
                        gap: '10px',
                        boxShadow: '0 4px 12px rgba(17, 19, 24, 0.04)'
                      }}
                    >
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#111318', marginBottom: '2px' }}>
                          {item.emoji} {item.title}
                        </div>
                        {item.subtitle && (
                          <p style={{ margin: '0 0 6px 0', fontSize: '12px', color: '#4B5563', lineHeight: 1.45 }}>
                            {item.subtitle}
                          </p>
                        )}
                        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                          {item.rate && (
                            <span style={{ fontSize: '11px', fontWeight: 700, color: '#059669' }}>
                              From £{item.rate}/nt
                            </span>
                          )}
                          {item.href && (
                            <Link
                              to={item.href}
                              onClick={closeDrawer}
                              style={{
                                fontSize: '11.5px',
                                fontWeight: 700,
                                color: '#4F46E5',
                                textDecoration: 'none',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '3px'
                              }}
                            >
                              <span>Open guide</span>
                              <ArrowRight size={11} />
                            </Link>
                          )}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => unpackItem(item.id)}
                        aria-label={`Remove ${item.title} from My Backpack`}
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '999px',
                          border: '1px solid #E5E7EB',
                          background: '#FAF9F6',
                          color: '#6B7280',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          flexShrink: 0
                        }}
                      >
                        <X size={13} />
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            ))
          )}
        </div>

        {/* Footer */}
        {count > 0 && (
          <div
            style={{
              padding: '14px 20px',
              background: '#FFFFFF',
              borderTop: '1px solid rgba(17, 19, 24, 0.08)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <button
              type="button"
              onClick={handleCopyPack}
              style={{
                flex: 1,
                minHeight: '42px',
                borderRadius: '999px',
                border: copied ? '1px solid #6EE7B7' : 'none',
                background: copied ? '#ECFDF5' : 'linear-gradient(135deg, #059669 0%, #4F46E5 100%)',
                color: copied ? '#065F46' : '#FFFFFF',
                fontSize: '12.5px',
                fontWeight: 800,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                cursor: 'pointer'
              }}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? 'Backpack Copied ✓' : 'Copy Backpack to WhatsApp / Notes'}</span>
            </button>

            <button
              type="button"
              onClick={clearBackpack}
              aria-label="Clear My Backpack"
              style={{
                minHeight: '42px',
                padding: '0 12px',
                borderRadius: '999px',
                background: '#FAF9F6',
                border: '1px solid #E5E7EB',
                color: '#4B5563',
                fontSize: '12px',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                cursor: 'pointer'
              }}
            >
              <Trash2 size={13} />
              <span>Clear</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
