// src/services/vibeSoundtrackService.js
// Curated mood-matched Spotify soundtracks & tactile mobile haptics for Vibe Match.
// Uses verified Spotify URIs (consistent with Vibe Walk's spotifyPlaylistResolver).

const SOUNDTRACK_CATALOG = {
  southbank: {
    postcode: 'SE1',
    neighbourhoodName: 'South Bank',
    calm: {
      title: 'South Bank (SE1) · Morning Riverfront',
      subtitle: 'Curated for an 8:30am walk past Tate Modern & Gabriel’s Wharf makers',
      moodLabel: 'SE1 Morning Calm',
      spotifyType: 'track',
      spotifyId: '6EXi6ZqTITKGtVBKqbphjL', // Porcelain — Moby (verified)
      playlistUrl: 'https://open.spotify.com/playlist/37i9dQZF1DX4E3UdUs7fUx',
      accentColor: '#34d399'
    },
    buzz: {
      title: 'South Bank (SE1) · Golden Hour & Arches',
      subtitle: 'Curated for dusk along the Thames, Winter Light & Leake Street Arches',
      moodLabel: 'SE1 After-Dark',
      spotifyType: 'track',
      spotifyId: '24ntSW3QVJzR79lHAAOTaY', // Texas Sun — Khruangbin & Leon Bridges (verified)
      playlistUrl: 'https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M',
      accentColor: '#fbbf24'
    }
  },
  richmond: {
    postcode: 'TW9',
    neighbourhoodName: 'Richmond',
    calm: {
      title: 'Richmond (TW9) · Towpath & Meadows',
      subtitle: 'Curated for Richmond Park dawn mist, Petersham Nurseries & river benches',
      moodLabel: 'TW9 Sanctuary',
      spotifyType: 'track',
      spotifyId: '3O090PYVo1do7s3PMCoVoz', // Misread — Kings of Convenience (verified)
      playlistUrl: 'https://open.spotify.com/playlist/37i9dQZF1DX4E3UdUs7fUx',
      accentColor: '#34d399'
    },
    buzz: {
      title: 'Richmond (TW9) · Village Green & Snug',
      subtitle: 'Curated for Richmond Green pub terraces, riverside pints & golden hour',
      moodLabel: 'TW9 Pub & Terrace',
      spotifyType: 'track',
      spotifyId: '57iDDD9N9tTWe75x6qhStw', // Bitter Sweet Symphony — The Verve (verified)
      playlistUrl: 'https://open.spotify.com/playlist/37i9dQZF1DWXRqgorJj26U',
      accentColor: '#fbbf24'
    }
  },
  'fulham-putney': {
    postcode: 'SW6',
    neighbourhoodName: 'Fulham Pier & Putney',
    calm: {
      title: 'Fulham & Putney (SW6) · Dawn Rowers',
      subtitle: 'Curated for Putney Embankment boathouses, flat whites & quiet towpath air',
      moodLabel: 'SW6 Towpath Dawn',
      spotifyType: 'track',
      spotifyId: '5MhMXTuVODDF234VDvSxQx', // Awake — Tycho (verified)
      playlistUrl: 'https://open.spotify.com/playlist/37i9dQZF1DX4E3UdUs7fUx',
      accentColor: '#38bdf8'
    },
    buzz: {
      title: 'Fulham & Putney (SW6) · Pier Sunset',
      subtitle: 'Curated for Fulham Pier riverside terraces, Thames sunsets & weekend buzz',
      moodLabel: 'SW6 Pier Sunset',
      spotifyType: 'track',
      spotifyId: '66tkDkPsznE5zIHNt4QkXB', // Tieduprightnow — Parcels (verified)
      playlistUrl: 'https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M',
      accentColor: '#fbbf24'
    }
  },
  'borough-bermondsey': {
    postcode: 'SE1',
    neighbourhoodName: 'Borough & Bermondsey',
    calm: {
      title: 'Borough & Bermondsey (SE1) · Railway Arches',
      subtitle: 'Curated for Maltby Street morning roasteries, White Cube & quiet craft',
      moodLabel: 'SE1 Roastery Calm',
      spotifyType: 'track',
      spotifyId: '6EOJjwcPgGWe98IDyCsBmY', // In The Waiting Line — Zero 7 (verified)
      playlistUrl: 'https://open.spotify.com/playlist/37i9dQZF1DX4E3UdUs7fUx',
      accentColor: '#34d399'
    },
    buzz: {
      title: 'Borough & Bermondsey (SE1) · Wine Bar Dusk',
      subtitle: 'Curated for Bermondsey Street bistros, natural wine bars & evening pulse',
      moodLabel: 'SE1 Evening Pulse',
      spotifyType: 'track',
      spotifyId: '19kHhX6f6EfLU7rcO3RqjO', // Back On 74 — Jungle (verified)
      playlistUrl: 'https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M',
      accentColor: '#fbbf24'
    }
  },
  soho: {
    postcode: 'W1',
    neighbourhoodName: 'Soho',
    calm: {
      title: 'Soho (W1) · Berwick Street Vinyl',
      subtitle: 'Curated for independent record shops, Kingly Court espresso & side lanes',
      moodLabel: 'W1 Morning Vinyl',
      spotifyType: 'track',
      spotifyId: '3ZzhV6JIDKWvWR7wiKWD0C', // La Femme d'Argent — Air (verified)
      playlistUrl: 'https://open.spotify.com/playlist/37i9dQZF1DX4E3UdUs7fUx',
      accentColor: '#a78bfa'
    },
    buzz: {
      title: 'Soho (W1) · Neon & Late-Night Basement',
      subtitle: 'Curated for Old Compton Street neon, subterranean jazz & midnight cocktails',
      moodLabel: 'W1 After-Dark',
      spotifyType: 'track',
      spotifyId: '69kOkLUCkxIZYexIgSG8rq', // Get Lucky — Daft Punk (verified)
      playlistUrl: 'https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M',
      accentColor: '#fbbf24'
    }
  },
  shoreditch: {
    postcode: 'E2',
    neighbourhoodName: 'Shoreditch',
    calm: {
      title: 'Shoreditch (E2) · Redchurch Studios',
      subtitle: 'Curated for Redchurch Street design studios, warehouse light & pour-over coffee',
      moodLabel: 'E2 Studio Calm',
      spotifyType: 'track',
      spotifyId: '5DAjrJqXqYtgr67pVhmUeR', // Kerala — Bonobo (verified)
      playlistUrl: 'https://open.spotify.com/playlist/37i9dQZF1DX4E3UdUs7fUx',
      accentColor: '#34d399'
    },
    buzz: {
      title: 'Shoreditch (E2) · Brick Lane & Rooftops',
      subtitle: 'Curated for East London listening bars, rooftop decks & late-night vinyl',
      moodLabel: 'E2 Late-Night Vinyl',
      spotifyType: 'track',
      spotifyId: '68hYdj3GepWm2R202KhJT7', // 1901 — Phoenix (verified)
      playlistUrl: 'https://open.spotify.com/playlist/37i9dQZF1DWXRqgorJj26U',
      accentColor: '#fbbf24'
    }
  },
  copenhagen: {
    postcode: 'KBH',
    neighbourhoodName: 'Copenhagen Indre By',
    calm: {
      title: 'Indre By (KBH) · Morning Harbour',
      subtitle: 'Curated for cardamom buns, quiet canal light & Nordic morning calm',
      moodLabel: 'KBH Morning Calm',
      spotifyType: 'track',
      spotifyId: '35KiiILklye1JRRctaLUb4', // Holocene — Bon Iver (verified)
      playlistUrl: 'https://open.spotify.com/playlist/37i9dQZF1DX4E3UdUs7fUx',
      accentColor: '#38bdf8'
    },
    buzz: {
      title: 'Indre By (KBH) · Nyhavn Dusk',
      subtitle: 'Curated for natural wine bars, warm harbour reflections & golden dusk',
      moodLabel: 'KBH Harbour Dusk',
      spotifyType: 'track',
      spotifyId: '6VNooTY5w9A9wg1YUsEbKB', // Midas — Maribou State (verified)
      playlistUrl: 'https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M',
      accentColor: '#fbbf24'
    }
  }
};

export function normalizeSoundtrackCityKey(cityKey = 'southbank') {
  return String(cityKey || 'southbank')
    .toLowerCase()
    .trim()
    .replace(/^london-/, '')
    .replace(/^south-bank$/, 'southbank');
}

/**
 * Resolves a mood-matched Spotify soundtrack for a given neighbourhood & optional 4 Vibe Match picks.
 * Right-side picks across the 4 beats correlate with higher evening/buzz energy; left-side with calm/insider sanctuary.
 */
export function resolveVibeSoundtrack(cityKey = 'southbank', picks = []) {
  const normalizedKey = normalizeSoundtrackCityKey(cityKey);
  const entry = SOUNDTRACK_CATALOG[normalizedKey] || SOUNDTRACK_CATALOG.southbank;

  let mood = 'buzz';
  if (picks === 'calm' || picks === 'buzz') {
    mood = picks;
  } else if (Array.isArray(picks) && picks.length > 0) {
    const rightCount = picks.filter((p) => p?.side === 'right').length;
    mood = rightCount >= 2 ? 'buzz' : 'calm';
  }

  const chosen = entry[mood] || entry.buzz;
  const pickLabels = Array.isArray(picks)
    ? picks.map((p) => p?.label).filter(Boolean).slice(0, 2)
    : [];
  const matchedPicksLine = pickLabels.length > 0
    ? `Matched to your picks: ${pickLabels.join(' & ')}`
    : null;

  const playlistMatch = String(chosen.playlistUrl || '').match(/playlist\/([A-Za-z0-9]+)/);
  const playlistId = playlistMatch ? playlistMatch[1] : '37i9dQZF1DXcBWIGoYBM5M';

  return {
    ...chosen,
    postcode: entry.postcode || 'LDN',
    neighbourhoodName: entry.neighbourhoodName || 'London',
    matchedPicksLine,
    mood,
    spotifyUri: `spotify:${chosen.spotifyType}:${chosen.spotifyId}`,
    playlistUri: `spotify:playlist:${playlistId}`,
    embedUrl: `https://open.spotify.com/embed/${chosen.spotifyType}/${chosen.spotifyId}?utm_source=generator&theme=0`,
    openUrl: `https://open.spotify.com/${chosen.spotifyType}/${chosen.spotifyId}`
  };
}

/**
 * Subtle tactile haptic pulse for supported mobile browsers (Android Chrome / PWA).
 * Silently no-ops on desktop or browsers without Vibration API.
 */
export function triggerVibeHaptic(pattern = 'tap') {
  try {
    if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') return;
    if (pattern === 'complete') {
      navigator.vibrate([14, 42, 22]);
    } else if (pattern === 'back') {
      navigator.vibrate(8);
    } else {
      navigator.vibrate(12);
    }
  } catch (_) {}
}

/**
 * Computes a clean editorial crowd-split badge for the post-tap insider whisper.
 */
export function getInsiderSplitBadge(chosenPct = 50) {
  const pct = Math.max(5, Math.min(95, Math.round(Number(chosenPct) || 50)));
  if (pct <= 44) {
    return {
      pct,
      tag: 'Local Secret',
      color: '#34d399',
      bg: 'rgba(16, 185, 129, 0.16)',
      border: 'rgba(52, 211, 153, 0.45)'
    };
  }
  if (pct >= 56) {
    return {
      pct,
      tag: 'Classic Pick',
      color: '#fbbf24',
      bg: 'rgba(251, 191, 36, 0.15)',
      border: 'rgba(251, 191, 36, 0.42)'
    };
  }
  return {
    pct,
    tag: 'Even Split',
    color: '#7dd3fc',
    bg: 'rgba(56, 189, 248, 0.16)',
    border: 'rgba(56, 189, 248, 0.42)'
  };
}
