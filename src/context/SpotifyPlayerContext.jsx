// src/context/SpotifyPlayerContext.jsx
import React, { createContext, useContext, useState, useCallback, useMemo, useRef } from 'react';
import { resolveVibeSoundtrack, normalizeSoundtrackCityKey } from '../services/vibeSoundtrackService';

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
  // Synchronous refs so callbacks stay referentially stable across playback toggles
  const activeCityKeyRef = useRef(activeCityKey);
  activeCityKeyRef.current = activeCityKey;
  const isPlayingRef = useRef(isPlaying);
  isPlayingRef.current = isPlaying;
  const hasStartedPlaybackRef = useRef(hasStartedPlayback);
  hasStartedPlaybackRef.current = hasStartedPlayback;

  // Called when entering a Vibe Match or Neighbourhood Guide.
  // Never changes the track if the same neighbourhood is already active, so playback NEVER interrupts!
  const activateNeighbourhood = useCallback((cityKey, { autoOpenDesktop = false, mood = null } = {}) => {
    const normalized = normalizeSoundtrackCityKey(cityKey);
    setIsDockVisible(true);

    if (activeCityKeyRef.current === normalized) {
      // Same neighbourhood already active: preserve current track & mood
    } else if (activeCityKeyRef.current && isPlayingRef.current) {
      // Another neighbourhood is actively playing: don't hijack on passive navigation
      return;
    } else {
      activeCityKeyRef.current = normalized;
      setActiveCityKey(normalized);
      setActiveMood(mood === 'calm' ? 'calm' : 'buzz');
    }

    // Only auto-open the 80px Spotify drawer if playback has not started yet
    if (
      autoOpenDesktop &&
      typeof window !== 'undefined' &&
      window.innerWidth > 768 &&
      !isPlayingRef.current &&
      !hasStartedPlaybackRef.current
    ) {
      manualExpandWhilePlayingRef.current = false;
      setIsDockOpen(true);
    }
  }, []);

  const switchSoundtrack = useCallback((cityKey, mood = 'buzz') => {
    const normalized = normalizeSoundtrackCityKey(cityKey);
    userPausedRef.current = false;
    manualExpandWhilePlayingRef.current = false;
    activeCityKeyRef.current = normalized;
    setActiveCityKey(normalized);
    setActiveMood(mood === 'calm' ? 'calm' : 'buzz');
    setIsDockVisible(true);
    if (!hasStartedPlaybackRef.current) {
      setIsDockOpen(true);
    }
  }, []);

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
    if (forceStop) {
      userPausedRef.current = true;
      if (controllerRef.current) {
        try {
          if (typeof controllerRef.current.pause === 'function') {
            controllerRef.current.pause();
          }
        } catch (_) {}
      }
      isPlayingRef.current = false;
      hasStartedPlaybackRef.current = false;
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
      if (isPlayingRef.current) {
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
  }, []);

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
