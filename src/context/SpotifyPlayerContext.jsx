// src/context/SpotifyPlayerContext.jsx
import React, { createContext, useContext, useState, useCallback, useMemo, useRef } from 'react';
import { resolveVibeSoundtrack } from '../services/vibeSoundtrackService';

const SpotifyPlayerContext = createContext(null);

export function SpotifyPlayerProvider({ children }) {
  const [activeCityKey, setActiveCityKey] = useState(null);
  const [activeMood, setActiveMood] = useState('buzz');
  const [isDockVisible, setIsDockVisible] = useState(false);
  const [isDockOpen, setIsDockOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStartedPlayback, setHasStartedPlayback] = useState(false);
  const [cardAnchorRect, setCardAnchorRectState] = useState(null);
  const [isMusicCardActive, setIsMusicCardActive] = useState(false);

  const setCardAnchorRect = useCallback((next) => {
    setCardAnchorRectState((prev) => {
      if (!next && !prev) return prev;
      if (!next || !prev) return next;
      if (
        Math.abs(prev.left - next.left) < 1 &&
        Math.abs(prev.width - next.width) < 1 &&
        Math.abs(prev.bottom - next.bottom) < 1
      ) {
        return prev;
      }
      return next;
    });
  }, []);

  // Ref to the live SpotifyIframeApi controller instance mounted inside PersistentSpotifyDock
  const controllerRef = useRef(null);
  // Tracks whether the user manually expanded the dock while already playing (so we don't auto-shut on them)
  const manualExpandWhilePlayingRef = useRef(false);
  // Tracks whether the user explicitly clicked Pause (so track-end auto-continuation respects manual pause)
  const userPausedRef = useRef(false);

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
    // Only auto-open the 80px Spotify drawer if music isn't already playing!
    if (autoOpenDesktop && typeof window !== 'undefined' && window.innerWidth > 768) {
      setIsDockOpen((prevOpen) => {
        if (isPlaying) return prevOpen;
        manualExpandWhilePlayingRef.current = false;
        return true;
      });
    }
  }, [isPlaying]);

  const switchSoundtrack = useCallback((cityKey, mood = 'buzz') => {
    const normalized = String(cityKey || 'southbank').toLowerCase().replace(/^london-/, '');
    userPausedRef.current = false;
    manualExpandWhilePlayingRef.current = false;
    setActiveCityKey(normalized);
    setActiveMood(mood === 'calm' ? 'calm' : 'buzz');
    setIsDockVisible(true);
    if (!hasStartedPlayback) {
      setIsDockOpen(true);
    }
  }, [hasStartedPlayback]);

  const openDock = useCallback(({ manual = false } = {}) => {
    if (manual) {
      manualExpandWhilePlayingRef.current = true;
    }
    setIsDockVisible(true);
    setIsDockOpen(true);
  }, []);

  const collapseDock = useCallback(() => {
    manualExpandWhilePlayingRef.current = false;
    setIsDockOpen(false);
  }, []);

  const hideDock = useCallback(({ forceStop = false } = {}) => {
    if (forceStop && controllerRef.current) {
      userPausedRef.current = true;
      try {
        if (typeof controllerRef.current.pause === 'function') {
          controllerRef.current.pause();
        }
      } catch (_) {}
      setIsPlaying(false);
      setHasStartedPlayback(false);
    }
    setIsDockVisible(false);
    setIsDockOpen(false);
  }, []);

  const togglePlay = useCallback(() => {
    const ctrl = controllerRef.current;
    if (!ctrl) {
      setIsDockVisible(true);
      setIsDockOpen(true);
      return;
    }
    try {
      if (isPlaying) {
        userPausedRef.current = true;
        if (typeof ctrl.pause === 'function') ctrl.pause();
        else if (typeof ctrl.togglePlay === 'function') ctrl.togglePlay();
      } else {
        userPausedRef.current = false;
        if (typeof ctrl.play === 'function') ctrl.play();
        else if (typeof ctrl.resume === 'function') ctrl.resume();
        else if (typeof ctrl.togglePlay === 'function') ctrl.togglePlay();
      }
    } catch (_) {
      setIsDockOpen(true);
    }
  }, [isPlaying]);

  const soundtrack = useMemo(() => {
    if (!activeCityKey) return null;
    const syntheticPicks = activeMood === 'calm' ? [{ side: 'left' }] : [{ side: 'right' }, { side: 'right' }];
    return resolveVibeSoundtrack(activeCityKey, syntheticPicks);
  }, [activeCityKey, activeMood]);

  const value = useMemo(() => ({
    activeCityKey,
    activeMood,
    isDockVisible,
    isDockOpen,
    isPlaying,
    hasStartedPlayback,
    cardAnchorRect,
    isMusicCardActive,
    soundtrack,
    controllerRef,
    manualExpandWhilePlayingRef,
    userPausedRef,
    setIsPlaying,
    setHasStartedPlayback,
    setCardAnchorRect,
    setIsMusicCardActive,
    activateNeighbourhood,
    switchSoundtrack,
    openDock,
    collapseDock,
    hideDock,
    togglePlay
  }), [
    activeCityKey,
    activeMood,
    isDockVisible,
    isDockOpen,
    isPlaying,
    hasStartedPlayback,
    cardAnchorRect,
    isMusicCardActive,
    soundtrack,
    activateNeighbourhood,
    switchSoundtrack,
    openDock,
    collapseDock,
    hideDock,
    togglePlay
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
