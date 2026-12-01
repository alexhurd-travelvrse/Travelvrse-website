// src/components/PersistentSpotifyDock.jsx
import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Music, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import { useSpotifyPlayer } from '../context/SpotifyPlayerContext';
import { triggerVibeHaptic } from '../services/vibeSoundtrackService';

/**
 * Single persistent Spotify dock mounted at the root of App.jsx (outside <Routes>).
 * Because it never unmounts across Beat 1 -> Beat 4 -> Confirmation / Guide navigation,
 * Spotify audio plays continuously without stopping or reloading.
 */
export default function PersistentSpotifyDock() {
  const player = useSpotifyPlayer();
  const { pathname } = useLocation();

  // Keep dock visible on Vibe Match, Pull, and London Guide routes (or if user explicitly opened it)
  const isVibeRoute =
    pathname.startsWith('/vibe-match') ||
    pathname.startsWith('/pull') ||
    pathname.startsWith('/destinations/london');

  useEffect(() => {
    if (!player) return;
    if (!isVibeRoute && !player.isDockOpen) {
      player.hideDock();
    }
  }, [isVibeRoute, player]);

  if (!player || !player.isDockVisible || !player.soundtrack) return null;

  const { soundtrack, isDockOpen, openDock, collapseDock } = player;

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      style={{
        position: 'fixed',
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 920,
        background: 'rgba(7, 14, 26, 0.96)',
        backdropFilter: 'blur(14px)',
        borderTop: '1px solid rgba(30, 215, 96, 0.38)',
        boxShadow: '0 -10px 30px rgba(0, 0, 0, 0.55)',
        fontFamily: 'Inter, system-ui, sans-serif'
      }}
    >
      <div style={{ maxWidth: '820px', margin: '0 auto', padding: isDockOpen ? '8px 14px 10px 14px' : '0 14px' }}>
        {/* Header / Collapsed Slim Bar */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          minHeight: isDockOpen ? '30px' : '40px'
        }}>
          <button
            type="button"
            onClick={() => {
              triggerVibeHaptic('tap');
              if (isDockOpen) collapseDock();
              else openDock();
            }}
            style={{
              background: 'transparent',
              border: 'none',
              padding: 0,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              minWidth: 0,
              flex: 1,
              textAlign: 'left',
              cursor: 'pointer'
            }}
          >
            <span style={{
              width: '22px',
              height: '22px',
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
            <div style={{ minWidth: 0 }}>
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
                  : `Play ${soundtrack.neighbourhoodName} (${soundtrack.postcode}) Soundtrack on Spotify`}
              </div>
              {isDockOpen && (
                <div style={{
                  fontSize: '10px',
                  color: '#94a3b8',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap'
                }}>
                  {soundtrack.subtitle}
                </div>
              )}
            </div>
          </button>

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
            <button
              type="button"
              onClick={() => {
                triggerVibeHaptic('tap');
                if (isDockOpen) collapseDock();
                else openDock();
              }}
              aria-label={isDockOpen ? 'Collapse Spotify player' : 'Expand Spotify player'}
              style={{
                height: '24px',
                padding: '0 8px',
                borderRadius: '999px',
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.14)',
                color: '#cbd5e1',
                fontSize: '10.5px',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '3px',
                cursor: 'pointer'
              }}
            >
              <span>{isDockOpen ? 'Hide' : 'Play'}</span>
              {isDockOpen ? <ChevronDown size={12} /> : <ChevronUp size={12} />}
            </button>
          </div>
        </div>

        {/* Keep iframe mounted once opened (collapse via CSS height/display) so hiding never kills music! */}
        <div style={{
          marginTop: isDockOpen ? '6px' : 0,
          height: isDockOpen ? '80px' : '0px',
          overflow: 'hidden',
          transition: 'height 0.22s ease'
        }}>
          <iframe
            key={soundtrack.embedUrl}
            title={`${soundtrack.neighbourhoodName} Spotify Soundtrack`}
            src={soundtrack.embedUrl}
            width="100%"
            height="80"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            style={{ borderRadius: '10px', display: 'block' }}
          />
        </div>
      </div>
    </div>
  );
}
