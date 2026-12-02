// src/components/VibeSoundtrackCard.jsx
import React from 'react';
import { Music, ExternalLink, Play, Pause, Volume2 } from 'lucide-react';
import { resolveVibeSoundtrack, triggerVibeHaptic } from '../services/vibeSoundtrackService';
import { useSpotifyPlayer } from '../context/SpotifyPlayerContext';

/**
 * Unlocked Neighbourhood Soundtrack card rendered on Confirmation / Neighbourhood Guide pages.
 * Connects directly to the single app-level PersistentSpotifyDock so playback from Vibe Match
 * continues uninterrupted and there are never two competing Spotify players on screen.
 */
export default function VibeSoundtrackCard({
  cityKey = 'southbank',
  picks = []
}) {
  const player = useSpotifyPlayer();
  const matchedSoundtrack = resolveVibeSoundtrack(cityKey, picks);
  const normalizedKey = String(cityKey || 'southbank').toLowerCase().replace(/^london-/, '');

  const isThisHoodLoaded = player?.activeCityKey === normalizedKey;
  const isActivelyPlayingHere = Boolean(isThisHoodLoaded && player?.isPlaying);
  const isPausedHere = Boolean(isThisHoodLoaded && player?.hasStartedPlayback && !player?.isPlaying);

  // If the neighbourhood soundtrack is already playing from Vibe Match, show the live active track metadata
  // so the user sees complete continuity rather than resetting or stopping their music.
  const displaySoundtrack = (isThisHoodLoaded && player?.soundtrack) ? player.soundtrack : matchedSoundtrack;

  const handlePrimaryAction = () => {
    triggerVibeHaptic('tap');
    if (!player) return;

    if (isActivelyPlayingHere || isPausedHere) {
      player.togglePlay();
      return;
    }

    if (isThisHoodLoaded && player.isDockVisible) {
      player.openDock({ manual: true });
    } else {
      player.switchSoundtrack(normalizedKey, matchedSoundtrack.mood);
      player.openDock({ manual: true });
    }
  };

  return (
    <div style={{
      marginTop: '14px',
      background: 'linear-gradient(135deg, rgba(16, 28, 44, 0.92) 0%, rgba(10, 22, 34, 0.96) 100%)',
      border: isActivelyPlayingHere
        ? '1px solid rgba(30, 215, 96, 0.55)'
        : '1px solid rgba(30, 215, 96, 0.32)',
      borderRadius: '14px',
      padding: '12px 14px',
      boxShadow: isActivelyPlayingHere ? '0 8px 24px rgba(30, 215, 96, 0.12)' : 'none'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '10px',
            background: isActivelyPlayingHere ? 'rgba(30, 215, 96, 0.24)' : 'rgba(30, 215, 96, 0.16)',
            border: '1px solid rgba(30, 215, 96, 0.35)',
            color: '#1ed760',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}>
            {isActivelyPlayingHere ? <Volume2 size={16} /> : <Music size={16} />}
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.8px', textTransform: 'uppercase', color: '#4ade80' }}>
                {isActivelyPlayingHere
                  ? `Now Playing · ${displaySoundtrack.neighbourhoodName} (${displaySoundtrack.postcode})`
                  : `${displaySoundtrack.neighbourhoodName} (${displaySoundtrack.postcode}) Soundtrack`}
              </span>
              <span style={{ fontSize: '10px', fontWeight: 700, color: displaySoundtrack.accentColor }}>
                · {displaySoundtrack.moodLabel}
              </span>
            </div>
            <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#ffffff', lineHeight: 1.25 }}>
              {displaySoundtrack.title}
            </div>
            {matchedSoundtrack.matchedPicksLine && (
              <div style={{ fontSize: '11px', fontWeight: 600, color: '#7dd3fc', marginTop: '2px' }}>
                {matchedSoundtrack.matchedPicksLine}
              </div>
            )}
            <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '2px' }}>
              {displaySoundtrack.subtitle}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={handlePrimaryAction}
            style={{
              background: isActivelyPlayingHere
                ? 'rgba(30, 215, 96, 0.2)'
                : 'linear-gradient(135deg, #1ed760, #10b981)',
              border: isActivelyPlayingHere
                ? '1px solid rgba(30, 215, 96, 0.55)'
                : 'none',
              color: isActivelyPlayingHere ? '#86efac' : '#04101d',
              borderRadius: '9px',
              padding: '7px 12px',
              fontSize: '11.5px',
              fontWeight: 800,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px'
            }}
          >
            {isActivelyPlayingHere ? (
              <>
                <Pause size={12} />
                <span>Playing · Pause</span>
              </>
            ) : isPausedHere ? (
              <>
                <Play size={12} />
                <span>Resume Soundtrack</span>
              </>
            ) : (
              <>
                <Play size={12} />
                <span>Play Soundtrack</span>
              </>
            )}
          </button>

          <a
            href={displaySoundtrack.playlistUrl || displaySoundtrack.openUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: '11px',
              fontWeight: 700,
              color: '#86efac',
              textDecoration: 'none',
              background: 'rgba(29, 185, 84, 0.12)',
              border: '1px solid rgba(29, 185, 84, 0.3)',
              padding: '6px 10px',
              borderRadius: '9px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            <span>Listen on Spotify</span>
            <ExternalLink size={11} />
          </a>
        </div>
      </div>
    </div>
  );
}
