// src/components/VibeSoundtrackCard.jsx
import React, { useState } from 'react';
import { Music, ExternalLink, ChevronDown, ChevronUp, X } from 'lucide-react';
import { resolveVibeSoundtrack, triggerVibeHaptic } from '../services/vibeSoundtrackService';

/**
 * Compact Spotify soundtrack player for Vibe Match & Neighbourhood Guides.
 * - mode="drawer": Sleek docked 80px Spotify strip mounted inside the 4-tap Vibe Match screen.
 * - mode="unlocked": Unlocked mood-matched soundtrack card inside the Guide / Match result.
 */
export default function VibeSoundtrackCard({
  cityKey = 'southbank',
  cityName = 'London',
  picks = [],
  mode = 'unlocked',
  defaultExpanded = true,
  onClose = null
}) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const soundtrack = resolveVibeSoundtrack(cityKey, picks);

  if (mode === 'drawer') {
    return (
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          flexShrink: 0,
          background: '#070e1a',
          borderTop: '1px solid rgba(30, 215, 96, 0.35)',
          padding: '8px 12px 10px 12px',
          zIndex: 42
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '6px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '7px', minWidth: 0 }}>
            <span style={{
              width: '18px',
              height: '18px',
              borderRadius: '50%',
              background: 'rgba(30, 215, 96, 0.18)',
              color: '#1ed760',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              <Music size={10} />
            </span>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: '11px', fontWeight: 800, color: '#f8fafc', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {soundtrack.title}
              </div>
              <div style={{ fontSize: '10px', color: '#94a3b8', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {soundtrack.subtitle}
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
            <a
              href={soundtrack.playlistUrl || soundtrack.openUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontSize: '10.5px',
                fontWeight: 700,
                color: '#4ade80',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '3px'
              }}
            >
              <span>Listen on Spotify</span>
              <ExternalLink size={10} />
            </a>
            {typeof onClose === 'function' && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  triggerVibeHaptic('tap');
                  onClose();
                }}
                aria-label="Hide Spotify player"
                style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  color: '#cbd5e1',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <X size={12} />
              </button>
            )}
          </div>
        </div>
        <iframe
          title={`${cityName} Spotify Soundtrack`}
          src={soundtrack.embedUrl}
          width="100%"
          height="80"
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          style={{ borderRadius: '10px', display: 'block' }}
        />
      </div>
    );
  }

  // mode === 'unlocked'
  return (
    <div style={{
      marginTop: '14px',
      background: 'linear-gradient(135deg, rgba(16, 28, 44, 0.92) 0%, rgba(10, 22, 34, 0.96) 100%)',
      border: '1px solid rgba(29, 185, 84, 0.3)',
      borderRadius: '14px',
      padding: '12px 14px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '9px', minWidth: 0 }}>
          <div style={{
            width: '30px',
            height: '30px',
            borderRadius: '9px',
            background: 'rgba(29, 185, 84, 0.16)',
            border: '1px solid rgba(29, 185, 84, 0.35)',
            color: '#4ade80',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}>
            <Music size={15} />
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.8px', textTransform: 'uppercase', color: '#4ade80' }}>
                {soundtrack.neighbourhoodName} ({soundtrack.postcode}) Soundtrack
              </span>
              <span style={{ fontSize: '10px', fontWeight: 700, color: soundtrack.accentColor }}>
                · {soundtrack.moodLabel}
              </span>
            </div>
            <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#ffffff', lineHeight: 1.25 }}>
              {soundtrack.title}
            </div>
            {soundtrack.matchedPicksLine && (
              <div style={{ fontSize: '11px', fontWeight: 600, color: '#7dd3fc', marginTop: '2px' }}>
                {soundtrack.matchedPicksLine}
              </div>
            )}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <a
            href={soundtrack.playlistUrl || soundtrack.openUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: '11px',
              fontWeight: 700,
              color: '#86efac',
              textDecoration: 'none',
              background: 'rgba(29, 185, 84, 0.12)',
              border: '1px solid rgba(29, 185, 84, 0.3)',
              padding: '5px 9px',
              borderRadius: '8px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            <span>Listen on Spotify</span>
            <ExternalLink size={11} />
          </a>
          <button
            type="button"
            onClick={() => {
              triggerVibeHaptic('tap');
              setExpanded((prev) => !prev);
            }}
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.14)',
              color: '#cbd5e1',
              borderRadius: '8px',
              padding: '5px 8px',
              fontSize: '11px',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '3px'
            }}
          >
            <span>{expanded ? 'Hide' : 'Play'}</span>
            {expanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          </button>
        </div>
      </div>

      {expanded && (
        <div style={{ marginTop: '10px' }}>
          <div style={{ fontSize: '11.5px', color: '#94a3b8', marginBottom: '8px' }}>
            {soundtrack.subtitle}
          </div>
          <iframe
            title={`${cityName} Unlocked Spotify Soundtrack`}
            src={soundtrack.embedUrl}
            width="100%"
            height="80"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            style={{ borderRadius: '12px', display: 'block' }}
          />
        </div>
      )}
    </div>
  );
}
