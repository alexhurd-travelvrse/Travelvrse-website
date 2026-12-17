import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { SITE_ORIGIN } from '../data/southBankCanonicalData';
import { isSoundMuted, playUiSound, setSoundMuted } from '../utils/uiSoundSynth';

const BACKPACK_STORAGE_KEY = 'travelvrse_vibe_backpack_v1';

const TripBackpackContext = createContext(null);

function loadStoredBackpack() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(BACKPACK_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function extractCoordsFromEvent(event) {
  if (!event) return null;
  if (typeof event.clientX === 'number' && typeof event.clientY === 'number' && (event.clientX > 0 || event.clientY > 0)) {
    return { x: event.clientX, y: event.clientY };
  }
  const rect = event.currentTarget?.getBoundingClientRect?.();
  if (rect) {
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  }
  return null;
}

export function TripBackpackProvider({ children }) {
  const [items, setItems] = useState(loadStoredBackpack);
  const [flyingItems, setFlyingItems] = useState([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [landedPulse, setLandedPulse] = useState(false);
  const [isMuted, setIsMutedState] = useState(isSoundMuted);
  const pulseTimerRef = useRef(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(BACKPACK_STORAGE_KEY, JSON.stringify(items));
    } catch {}
  }, [items]);

  useEffect(() => {
    return () => {
      if (pulseTimerRef.current) clearTimeout(pulseTimerRef.current);
    };
  }, []);

  const launchFlightAnimation = useCallback((item, coords) => {
    if (typeof window === 'undefined') return;
    const btnRect = (
      document.getElementById('vibe-walk-backpack-btn') ||
      document.getElementById('travelvrse-backpack-btn')
    )?.getBoundingClientRect();
    const startX = typeof coords?.x === 'number' ? coords.x : window.innerWidth * 0.5;
    const startY = typeof coords?.y === 'number' ? coords.y : window.innerHeight * 0.65;
    const endX = btnRect ? btnRect.left + btnRect.width / 2 : Math.max(window.innerWidth - 72, 40);
    const endY = btnRect ? btnRect.top + btnRect.height / 2 : 34;

    const flightId = `fly_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    const newFlight = {
      id: flightId,
      emoji: item.emoji || '✨',
      label: item.shortLabel || item.title || 'Saved',
      startX,
      startY,
      endX,
      endY
    };

    try {
      if (typeof navigator !== 'undefined' && navigator.vibrate) {
        navigator.vibrate(10);
      }
    } catch {}
    playUiSound('pop');

    setFlyingItems((prev) => [...prev.slice(-4), newFlight]);

    setTimeout(() => {
      try {
        if (typeof navigator !== 'undefined' && navigator.vibrate) {
          navigator.vibrate(15);
        }
      } catch {}
      playUiSound('backpack');
      setLandedPulse(true);
      if (pulseTimerRef.current) clearTimeout(pulseTimerRef.current);
      pulseTimerRef.current = setTimeout(() => setLandedPulse(false), 680);
      setFlyingItems((prev) => prev.filter((f) => f.id !== flightId));
    }, 680);
  }, []);

  const packItem = useCallback(
    (item, coords = null) => {
      if (!item?.id) return false;
      let didAdd = false;
      setItems((prev) => {
        if (prev.some((existing) => existing.id === item.id)) {
          return prev;
        }
        didAdd = true;
        return [
          {
            id: item.id,
            type: item.type || 'tip',
            title: item.title || 'Saved Item',
            subtitle: item.subtitle || '',
            hoodSlug: item.hoodSlug || 'south-bank',
            hoodName: item.hoodName || 'London',
            href: item.href || '',
            badge: item.badge || '',
            rate: item.rate || null,
            emoji: item.emoji || '✨',
            addedAt: new Date().toISOString()
          },
          ...prev
        ];
      });
      launchFlightAnimation(item, coords);
      return didAdd;
    },
    [launchFlightAnimation]
  );

  const unpackItem = useCallback((id) => {
    if (!id) return;
    playUiSound('tick');
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const isPacked = useCallback(
    (id) => Boolean(id && items.some((item) => item.id === id)),
    [items]
  );

  const togglePackItem = useCallback(
    (item, event = null) => {
      if (!item?.id) return false;
      const exists = items.some((existing) => existing.id === item.id);
      if (exists) {
        unpackItem(item.id);
        return false;
      }
      const coords = extractCoordsFromEvent(event);
      packItem(item, coords);
      return true;
    },
    [items, packItem, unpackItem]
  );

  const clearBackpack = useCallback(() => {
    playUiSound('tick');
    setItems([]);
  }, []);

  const toggleMute = useCallback(() => {
    setIsMutedState((prev) => {
      const next = !prev;
      setSoundMuted(next);
      if (!next) playUiSound('ding');
      return next;
    });
  }, []);

  const buildWhatsAppExportText = useCallback(() => {
    if (items.length === 0) {
      return `My Travelvrse London Trip Backpack — ${SITE_ORIGIN}/destinations/london/south-bank`;
    }
    const stays = items.filter((i) => i.type === 'stay');
    const scoutTips = items.filter((i) => i.type === 'scout_pin');
    const gemsAndMoves = items.filter((i) => i.type !== 'stay' && i.type !== 'scout_pin');

    const lines = ['My Travelvrse Trip Backpack (London · Powered by Atmosvibe)', ''];
    if (stays.length > 0) {
      lines.push('SAVED HOTELS:');
      stays.forEach((s, idx) => {
        const rateTxt = s.rate ? ` (from £${s.rate}/nt)` : '';
        const urlTxt = s.href ? ` — ${SITE_ORIGIN}${s.href}` : '';
        lines.push(`${idx + 1}. ${s.title}${rateTxt}${urlTxt}`);
      });
      lines.push('');
    }
    if (scoutTips.length > 0) {
      lines.push('VERIFIED 3D SCOUT TIPS:');
      scoutTips.forEach((t, idx) => {
        lines.push(`${idx + 1}. ${t.title} (${t.badge || 'Scout Note'}): ${t.subtitle}`);
      });
      lines.push('');
    }
    if (gemsAndMoves.length > 0) {
      lines.push('LOCAL GEMS & DAY MOVES:');
      gemsAndMoves.forEach((g, idx) => {
        const urlTxt = g.href ? ` — ${SITE_ORIGIN}${g.href}` : '';
        lines.push(`${idx + 1}. ${g.title}${g.subtitle ? ` (${g.subtitle})` : ''}${urlTxt}`);
      });
      lines.push('');
    }
    lines.push(`Explore more: ${SITE_ORIGIN}/destinations/london/south-bank`);
    return lines.join('\n');
  }, [items]);

  const value = useMemo(
    () => ({
      items,
      count: items.length,
      flyingItems,
      isDrawerOpen,
      openDrawer: () => {
        playUiSound('tick');
        setIsDrawerOpen(true);
      },
      closeDrawer: () => setIsDrawerOpen(false),
      landedPulse,
      isMuted,
      toggleMute,
      isPacked,
      packItem,
      unpackItem,
      togglePackItem,
      clearBackpack,
      buildWhatsAppExportText
    }),
    [
      items,
      flyingItems,
      isDrawerOpen,
      landedPulse,
      isMuted,
      toggleMute,
      isPacked,
      packItem,
      unpackItem,
      togglePackItem,
      clearBackpack,
      buildWhatsAppExportText
    ]
  );

  return <TripBackpackContext.Provider value={value}>{children}</TripBackpackContext.Provider>;
}

export function useTripBackpack() {
  return useContext(TripBackpackContext);
}
