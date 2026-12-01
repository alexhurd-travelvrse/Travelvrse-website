// src/context/SpotifyPlayerContext.jsx
import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { resolveVibeSoundtrack } from '../services/vibeSoundtrackService';

const SpotifyPlayerContext = createContext(null);

export function SpotifyPlayerProvider({ children }) {
  const [activeCityKey, setActiveCityKey] = useState(null);
  const [activeMood, setActiveMood] = useState('buzz');
  const [isDockVisible, setIsDockVisible] = useState(false);
  const [isDockOpen, setIsDockOpen] = useState(false);

  // Called when entering a Vibe Match or Neighbourhood Guide.
  // Never changes the track if the same neighbourhood is already active, so playback NEVER interrupts!
  const activateNeighbourhood = useCallback((cityKey, { autoOpenDesktop = false } = {}) => {
    const normalized = String(cityKey || 'southbank').toLowerCase().replace(/^london-/, '');
    setIsDockVisible(true);
    setActiveCityKey((prev) => {
      if (prev === normalized) return prev;
      setActiveMood('buzz');
      return normalized;
    });
    if (autoOpenDesktop && typeof window !== 'undefined' && window.innerWidth > 768) {
      setIsDockOpen(true);
    }
  }, []);

  const switchSoundtrack = useCallback((cityKey, mood = 'buzz') => {
    const normalized = String(cityKey || 'southbank').toLowerCase().replace(/^london-/, '');
    setActiveCityKey(normalized);
    setActiveMood(mood === 'calm' ? 'calm' : 'buzz');
    setIsDockVisible(true);
    setIsDockOpen(true);
  }, []);

  const openDock = useCallback(() => {
    setIsDockVisible(true);
    setIsDockOpen(true);
  }, []);

  const collapseDock = useCallback(() => {
    setIsDockOpen(false);
  }, []);

  const hideDock = useCallback(() => {
    setIsDockVisible(false);
    setIsDockOpen(false);
  }, []);

  const soundtrack = useMemo(() => {
    if (!activeCityKey) return null;
    // Pass synthetic picks array matching the locked activeMood so iframe src NEVER mutates during swipes
    const syntheticPicks = activeMood === 'calm' ? [{ side: 'left' }] : [{ side: 'right' }, { side: 'right' }];
    return resolveVibeSoundtrack(activeCityKey, syntheticPicks);
  }, [activeCityKey, activeMood]);

  const value = useMemo(() => ({
    activeCityKey,
    activeMood,
    isDockVisible,
    isDockOpen,
    soundtrack,
    activateNeighbourhood,
    switchSoundtrack,
    openDock,
    collapseDock,
    hideDock
  }), [
    activeCityKey,
    activeMood,
    isDockVisible,
    isDockOpen,
    soundtrack,
    activateNeighbourhood,
    switchSoundtrack,
    openDock,
    collapseDock,
    hideDock
  ]);

  return (
    <SpotifyPlayerContext.Provider value={value}>
      {children}
    </SpotifyPlayerContext.Provider>
  );
}

export function useSpotifyPlayer() {
  return useContext(SpotifyPlayerContext);
}
