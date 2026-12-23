import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Volume2, VolumeX, Share2, Copy, Check, Sparkles, ShieldCheck, RotateCcw, Sun, ChevronRight, ChevronLeft, Music } from 'lucide-react';
import { fetchLiveSouthBankNuiteeFeeds } from '../services/nuiteeLiveFeedService';
import { savePortableVibeProfile, savePortableTripContext, computeTripDates, getDefaultTripContext, trackPullFunnelEvent } from '../services/vibeProfileStore';
import { trackCoreFunnelEvent } from '../services/vibeIntentTelemetry';
import { ATMOSVIBE_NEIGHBOURHOODS, computeAtmosvibeVector } from '../data/atmosvibeNeighbourhoods';
import { getDestinationTrendSignal } from '../data/atmosvibeTrendSignals';
import { writeAtmosvibeIntent } from '../services/atmosvibeIntentService';
import mediaCredits from '../data/mediaCredits.json';
import { useSpotifyPlayer } from '../context/SpotifyPlayerContext';
import { triggerVibeHaptic, getInsiderSplitBadge } from '../services/vibeSoundtrackService';

/**
 * Travelvrse Mobile-First Vibe Challenge: "The Pull"
 * Built to spec for 390x844 / 375x812 (100dvh, zero scroll during play).
 * Supports South Bank (SE1) & Copenhagen (Indre By) re-skin via `destination` prop or ?city=copenhagen.
 */

const CHALLENGE_DESTINATIONS = {
  southbank: {
    id: 'southbank',
    cityName: 'South Bank',
    shortCode: 'SE1',
    shareUrl: 'travelvrse.com/sb',
    completionUrl: 'https://ted-lasso-vibe-challenge.vercel.app/play/sea-containers/completion',
    hookBg: '/media/southbank/pull-rooftop-buzz.jpg?v=2',
    hookHeadline: 'Are you a South Bank local at heart?',
    creatorHeadline: 'Do you vibe like Alex?',
    creator: {
      name: 'Alex Hurd',
      firstName: 'Alex',
      handle: '@AlexCulture',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
    },
    reelAvatars: [
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
    ],
    steps: [
      {
        id: 'culture',
        type: 'pull',
        left: {
          id: 'big_art',
          label: 'Iconic Highlight · Tate & Riverfront',
          subLabel: 'Iconic Culture',
          trendingTag: 'TRENDING · WINTER 2026',
          sensoryLine: 'Turbine Hall-scale exhibitions + glowing St Paul’s views across the water',
          whisper: 'Turbine Hall-scale art, with the Thames at the door.',
          photo: '/media/southbank/tate-modern.jpg',
          creatorPhoto: null,
          soundProfile: 'cavern',
          sceneLean: 'iconic',
          crowdPct: 62
        },
        right: {
          id: 'hidden_walls',
          label: 'Indie Discovery · Leake Street Arches',
          subLabel: 'Indie Discovery',
          trendingTag: 'CHANGES WEEKLY · 300M TUNNEL',
          sensoryLine: 'Live spray-paint murals & late-night vault bars tucked under Waterloo',
          whisper: 'Spray paint, late-night bars, a tunnel that keeps changing.',
          photo: '/media/southbank/pull-hidden-walls.jpg',
          creatorPhoto: null,
          soundProfile: 'spray',
          sceneLean: 'insider',
          crowdPct: 38
        },
        creatorSide: 'left',
        creatorIntensity: 0.86
      },
      {
        id: 'time',
        type: 'sun',
        left: {
          id: 'misty_830',
          label: 'Still & Spacious',
          subLabel: 'Quiet walks & room to breathe',
          trendingTag: 'CALM ENERGY · LOW AROUSAL',
          sensoryLine: 'Unhurried riverside benches, gallery calm and uncrowded spaces',
          whisper: 'Quiet light on the Thames with room to breathe.',
          photo: '/media/southbank/pull-misty-morning.jpg?v=3',
          creatorPhoto: null,
          soundProfile: 'mist',
          arousalPref: 'low',
          crowdPct: 34
        },
        right: {
          id: 'golden_6pm',
          label: 'Lively & Stimulating',
          subLabel: 'Skyline buzz & animated streets',
          trendingTag: 'ACTIVE ENERGY · HIGH AROUSAL',
          sensoryLine: 'Winter Light installations, rooftop terraces and South Bank buzz',
          whisper: 'Dusk on the river. London lights itself up.',
          photo: '/media/southbank/pull-rooftop-buzz.jpg?v=2',
          creatorPhoto: null,
          soundProfile: 'golden',
          arousalPref: 'high',
          crowdPct: 66
        },
        creatorSide: 'right',
        creatorIntensity: 0.91
      },
      {
        id: 'wander',
        type: 'pull',
        left: {
          id: 'hidden_lanes',
          label: "Explore at Your Pace · Gabriel's Wharf",
          subLabel: 'Independent Studios & Crafts',
          trendingTag: '2 MIN INLAND · ZERO-CHAIN',
          sensoryLine: 'Independent printmakers, jewellers & free BFI archive film booths',
          whisper: "A courtyard of makers, coffee and things you didn't plan to buy.",
          photo: '/media/southbank/pull-hidden-lanes.jpg?v=2',
          creatorPhoto: null,
          soundProfile: 'courtyard',
          experienceStyle: 'explore',
          crowdPct: 41
        },
        right: {
          id: 'river_buzz',
          label: 'Join In the Buzz · Lower Marsh & Markets',
          subLabel: 'Shared Tables & Street Food',
          trendingTag: 'LOCAL HANGOUTS · SE1',
          sensoryLine: 'Bustling independent street-food stalls, alpine chalets & communal warmth',
          whisper: 'Shared counters, independent stalls and the Thames glowing behind you.',
          photo: '/media/southbank/pull-river-buzz.jpg',
          creatorPhoto: null,
          soundProfile: 'crowd',
          experienceStyle: 'participate',
          crowdPct: 59
        },
        creatorSide: 'left',
        creatorIntensity: 0.88
      },
      {
        id: 'sleep',
        type: 'pull',
        left: {
          id: 'deep_quiet',
          label: 'Minimal & Refined',
          subLabel: 'Clean timber & quiet gallery poise',
          trendingTag: 'CALM DESIGN · ACOUSTIC SANCTUARY',
          sensoryLine: 'Light natural oak, architectural clarity & peaceful side-street bedrooms',
          whisper: 'Architectural calm, uncluttered lines, peaceful city sleep.',
          photo: 'https://static.cupid.travel/hotels/538272651.jpg',
          creatorPhoto: null,
          soundProfile: 'rain',
          stayAesthetic: 'minimal_refined',
          crowdPct: 54
        },
        right: {
          id: 'rooftop_buzz',
          label: 'Characterful & Layered',
          subLabel: 'Bold copper, leather & skyline bars',
          trendingTag: 'DISTINCTIVE DESIGN · TOM DIXON',
          sensoryLine: 'Sculptural copper hulls, deep bar lounges & playful boutique interiors',
          whisper: 'Rich textures, lively cocktail lounges, unmistakably South Bank.',
          photo: 'https://static.cupid.travel/hotels/577437431.jpg',
          creatorPhoto: null,
          soundProfile: 'lounge',
          stayAesthetic: 'characterful_layered',
          crowdPct: 46
        },
        creatorSide: 'left',
        creatorIntensity: 0.82
      }
    ],
    hotels: [
      {
        id: 'sea-containers',
        name: 'Sea Containers London',
        rating: 4.6,
        retail: 268,
        member: 247,
        quietPhoto: 'https://static.cupid.travel/hotels/209880755.jpg',
        rooftopPhoto: 'https://static.cupid.travel/hotels/570881905.jpg',
        quietChip: 'Quiet river suite · 2 min to Gabriel’s Wharf',
        rooftopChip: '12th Knot rooftop · 4 min to Tate Modern'
      },
      {
        id: 'bankside-hotel',
        name: 'Bankside Hotel, Autograph',
        rating: 4.7,
        retail: 317,
        member: 292,
        quietPhoto: 'https://static.cupid.travel/hotels/466062553.jpg',
        rooftopPhoto: 'https://static.cupid.travel/hotels/466063738.jpg',
        quietChip: 'Calm cultural mews · 3 min to Tate Modern',
        rooftopChip: 'Art Yard Bar & Makers Studio · SE1'
      }
    ]
  },
  copenhagen: {
    id: 'copenhagen',
    cityName: 'Indre By',
    shortCode: 'CPH',
    shareUrl: 'travelvrse.com/cph',
    completionUrl: 'https://ted-lasso-vibe-challenge.vercel.app/play/25-hours/completion',
    hookBg: '/media/copenhagen/nyhavn-dusk.jpg',
    hookHeadline: 'Are you a Copenhagen local at heart?',
    creatorHeadline: 'Do you vibe like Freja?',
    creator: {
      name: 'Freja Lind',
      firstName: 'Freja',
      handle: '@FrejaCph',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200'
    },
    reelAvatars: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200'
    ],
    steps: [
      {
        id: 'culture',
        type: 'pull',
        left: {
          id: 'royal_halls',
          label: 'ROYAL HALLS',
          photo: '/media/copenhagen/glyptotek.jpg',
          soundProfile: 'cavern',
          crowdPct: 58
        },
        right: {
          id: 'back_courtyards',
          label: 'BACK COURTYARDS',
          photo: '/media/copenhagen/courtyard.jpg',
          soundProfile: 'courtyard',
          crowdPct: 42
        },
        creatorSide: 'right',
        creatorIntensity: 0.85
      },
      {
        id: 'time',
        type: 'sun',
        left: {
          id: 'harbour_dawn',
          label: 'HARBOUR DAWN',
          photo: '/media/copenhagen/nyhavn-dawn.jpg',
          soundProfile: 'mist',
          crowdPct: 45
        },
        right: {
          id: 'golden_bridges',
          label: 'GOLDEN BRIDGES',
          photo: '/media/copenhagen/nyhavn-dusk.jpg',
          soundProfile: 'golden',
          crowdPct: 55
        },
        creatorSide: 'left',
        creatorIntensity: 0.88
      },
      {
        id: 'wander',
        type: 'pull',
        left: {
          id: 'quiet_lanes',
          label: 'QUIET LANES',
          photo: '/media/copenhagen/latin-quarter.jpg',
          soundProfile: 'courtyard',
          crowdPct: 44
        },
        right: {
          id: 'harbour_buzz',
          label: 'HARBOUR BUZZ',
          photo: '/media/copenhagen/torvehallerne.jpg',
          soundProfile: 'crowd',
          crowdPct: 56
        },
        creatorSide: 'left',
        creatorIntensity: 0.9
      },
      {
        id: 'sleep',
        type: 'pull',
        holdBackCreator: true,
        left: {
          id: 'hygge_room',
          label: 'HYGGE ROOM',
          photo: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=900',
          soundProfile: 'rain',
          crowdPct: 61
        },
        right: {
          id: 'rooftop_bar',
          label: 'ROOFTOP BAR',
          photo: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=900',
          soundProfile: 'lounge',
          crowdPct: 39
        },
        creatorSide: 'left',
        creatorIntensity: 0.84
      }
    ],
    hotels: [
      {
        id: '25hours-copenhagen',
        name: '25hours Hotel Indre By',
        rating: 4.7,
        retail: 285,
        member: 256,
        quietPhoto: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=900',
        rooftopPhoto: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=900',
        quietChip: 'Courtyard room · 1 min to Rundetaarn',
        rooftopChip: 'Vinyl Lounge & Assembly Bar · Indre By'
      }
    ]
  }
};

// 6 distinct archetypes mapped from the 4 pull directions
function getArchetype(picks) {
  const [c, t, w, s] = picks.map(p => p?.side || 'left');
  if (w === 'left' && s === 'left') {
    return { name: 'THE COUNTER-CURRENT', pct: 14, line: 'You slip two streets inland while everyone else queues on the promenade.' };
  }
  if (t === 'right' && s === 'right') {
    return { name: 'THE ROOFTOP ROMANTIC', pct: 18, line: 'Golden hour, skyline cocktails, and the city humming beneath you.' };
  }
  if (t === 'left' && c === 'left') {
    return { name: 'THE MIST WALKER', pct: 12, line: 'First at the riverfront, quiet galleries, and warm espresso before 9am.' };
  }
  if (t === 'right' && w === 'left') {
    return { name: 'THE GOLDEN-HOUR FLÂNEUR', pct: 16, line: 'Amber skyline light followed by zero-chain hidden courtyards.' };
  }
  if (c === 'right' && w === 'right') {
    return { name: 'THE STREET-LEVEL SCOUT', pct: 19, line: 'Subterranean art, skaters, and unfiltered urban energy.' };
  }
  return { name: 'THE CULTURAL DRIFTER', pct: 21, line: 'Equal parts iconic architecture, hidden side-lanes, and restorative sleep.' };
}

/**
 * Lightweight Web Audio API Synthesizer for crossfade ambience & tactile UI sounds
 * Works 100% reliably on iOS Safari & Chrome once unlocked on Screen 0 tap.
 */

// Dynamically sync any additional Atmosvibe neighbourhood into Vibe Match
Object.values(ATMOSVIBE_NEIGHBOURHOODS).forEach((hood) => {
  if (CHALLENGE_DESTINATIONS[hood.id] || !hood.storyBeats || !hood.stays) return;
  const trendSignal = getDestinationTrendSignal(hood.slug || hood.id);
  const beatKeys = ['culture', 'time', 'wander', 'sleep'];
  const steps = beatKeys.map((k) => {
    const b = hood.storyBeats[k];
    return {
      id: k,
      beatLabel: b.beatLabel,
      storyWhisper: b.storyWhisper,
      type: b.type || 'pull',
      holdBackCreator: Boolean(b.holdBackCreator),
      left: {
        id: b.left.id,
        label: b.left.label,
        subLabel: b.left.subLabel,
        whisper: b.left.whisper,
        photo: b.left.photo,
        creatorPhoto: null,
        soundProfile: b.left.soundProfile || 'courtyard',
        crowdPct: b.left.crowdPct || 50,
        ...(b.left.sceneLean ? { sceneLean: b.left.sceneLean } : {}),
        ...(b.left.arousalPref ? { arousalPref: b.left.arousalPref } : {}),
        ...(b.left.experienceStyle ? { experienceStyle: b.left.experienceStyle } : {}),
        ...(b.left.stayAesthetic ? { stayAesthetic: b.left.stayAesthetic } : {})
      },
      right: {
        id: b.right.id,
        label: b.right.label,
        subLabel: b.right.subLabel,
        whisper: b.right.whisper,
        photo: b.right.photo,
        creatorPhoto: null,
        soundProfile: b.right.soundProfile || 'crowd',
        crowdPct: b.right.crowdPct || 50,
        ...(b.right.sceneLean ? { sceneLean: b.right.sceneLean } : {}),
        ...(b.right.arousalPref ? { arousalPref: b.right.arousalPref } : {}),
        ...(b.right.experienceStyle ? { experienceStyle: b.right.experienceStyle } : {}),
        ...(b.right.stayAesthetic ? { stayAesthetic: b.right.stayAesthetic } : {})
      },
      creatorSide: b.creatorSide || 'left',
      creatorIntensity: b.creatorIntensity || 0.85
    };
  });
  CHALLENGE_DESTINATIONS[hood.id] = {
    id: hood.id,
    cityName: hood.cityName,
    shortCode: hood.shortCode || hood.postcode,
    shareUrl: `travelvrse.com/vibe-match/${hood.slug}`,
    completionUrl: `/destinations/london/${hood.slug}`,
    hookBg: hood.heroPhoto,
    hookHeadline: `Are you a ${hood.cityName} local at heart?`,
    creatorHeadline: `Do you vibe like ${hood.creator?.firstName || 'Alex'}?`,
    creator: hood.creator || CHALLENGE_DESTINATIONS.southbank.creator,
    reelAvatars: CHALLENGE_DESTINATIONS.southbank.reelAvatars,
    steps,
    hotels: hood.stays.map((s) => ({
      id: s.id,
      name: s.name,
      rating: 4.7,
      retail: s.indicativeRate,
      member: s.indicativeRate,
      photo: s.image,
      highlight: s.loveThisIf
    }))
  };
});

class PullAudioEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.leftGain = null;
    this.rightGain = null;
    this.leftOsc = null;
    this.rightOsc = null;
  }

  unlock() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      this.playTick(520, 0.08);
    } catch (_) {}
  }

  startAmbience(leftProfile, rightProfile) {
    this.stopAmbience();
    if (!this.ctx || this.muted) return;
    try {
      const now = this.ctx.currentTime;
      // Soft ambient harmonic pads representing Left vs Right atmospheres
      const freqMap = {
        cavern: 146.8,   // D3 warm resonant
        spray: 220.0,    // A3 brighter urban
        mist: 196.0,     // G3 cool morning
        golden: 261.6,   // C4 warm golden
        courtyard: 174.6,// F3 calm courtyard
        crowd: 246.9,    // B3 lively pulse
        rain: 130.8,     // C3 deep quiet
        lounge: 293.7    // D4 rooftop buzz
      };

      const filterL = this.ctx.createBiquadFilter();
      filterL.type = 'lowpass';
      filterL.frequency.value = 420;
      const gainL = this.ctx.createGain();
      gainL.gain.setValueAtTime(0.025, now);
      const oscL = this.ctx.createOscillator();
      oscL.type = 'sine';
      oscL.frequency.value = freqMap[leftProfile] || 160;
      oscL.connect(filterL).connect(gainL).connect(this.ctx.destination);
      oscL.start(now);

      const filterR = this.ctx.createBiquadFilter();
      filterR.type = 'lowpass';
      filterR.frequency.value = 520;
      const gainR = this.ctx.createGain();
      gainR.gain.setValueAtTime(0.025, now);
      const oscR = this.ctx.createOscillator();
      oscR.type = 'triangle';
      oscR.frequency.value = freqMap[rightProfile] || 240;
      oscR.connect(filterR).connect(gainR).connect(this.ctx.destination);
      oscR.start(now);

      this.leftOsc = oscL;
      this.rightOsc = oscR;
      this.leftGain = gainL;
      this.rightGain = gainR;
    } catch (_) {}
  }

  setCrossfade(ratio) {
    // ratio: 0 = full left, 0.5 = center, 1 = full right
    if (!this.ctx || this.muted || !this.leftGain || !this.rightGain) return;
    try {
      const now = this.ctx.currentTime;
      const lVol = Math.max(0.002, (1 - ratio) * 0.065);
      const rVol = Math.max(0.002, ratio * 0.055);
      this.leftGain.gain.setTargetAtTime(lVol, now, 0.04);
      this.rightGain.gain.setTargetAtTime(rVol, now, 0.04);
    } catch (_) {}
  }

  stopAmbience() {
    try {
      if (this.leftOsc) { this.leftOsc.stop(); this.leftOsc.disconnect(); this.leftOsc = null; }
      if (this.rightOsc) { this.rightOsc.stop(); this.rightOsc.disconnect(); this.rightOsc = null; }
      this.leftGain = null;
      this.rightGain = null;
    } catch (_) {}
  }

  playThunk() {
    if (!this.ctx || this.muted) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.exponentialRampToValueAtTime(48, now + 0.14);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(gain).connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.17);
    } catch (_) {}
  }

  playTick(freq = 680, duration = 0.06) {
    if (!this.ctx || this.muted) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain).connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.01);
    } catch (_) {}
  }
}

export default function MobileVibePullChallenge({
  initialCity = 'southbank',
  embeddedDesktopMode = false,
  onDesktopComplete = null
}) {
  const { slug: routeSlug } = useParams();
  const urlParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const cityParam = (routeSlug || urlParams?.get('city') || initialCity || 'southbank').toLowerCase();
  const refParam = urlParams?.get('ref');
  const fromParam = urlParams?.get('from');
  const modeParam = urlParams?.get('mode')?.toLowerCase();
  const creatorParam = urlParams?.get('creator');
  const partnerParam = urlParams?.get('partner');
  const entryParam = urlParams?.get('entry')?.toLowerCase();
  const autostartParam = urlParams?.get('autostart') === '1';
  const hasEntryPick = entryParam === 'left' || entryParam === 'right';
  const isSoloMode = modeParam === 'solo';
  const normalizedCity = cityParam === 'south-bank' ? 'southbank' : cityParam;
  const activeCityKey = CHALLENGE_DESTINATIONS[normalizedCity] ? normalizedCity : 'southbank';
  const config = CHALLENGE_DESTINATIONS[activeCityKey];
  const atmosHood = ATMOSVIBE_NEIGHBOURHOODS[activeCityKey] || ATMOSVIBE_NEIGHBOURHOODS.southbank;
  const defaultReturnPath = activeCityKey === 'southbank' ? '/destinations/london/south-bank' : (activeCityKey === 'copenhagen' ? '/destinations/london/south-bank' : `/destinations/london/${activeCityKey}`);
  const returnBasePath = fromParam && fromParam.startsWith('/') ? fromParam : defaultReturnPath;
  const stepStartTimeRef = useRef(Date.now());
  const decisionTimesRef = useRef([]);
  const trustedEventsRef = useRef([]);
  const pointerMoveCountRef = useRef(0);

  // Screen flow: 'hook' | 'pull' | 'blend' | 'story1' | 'story2' | 'story3' | 'credit'
  const [screen, setScreen] = useState((embeddedDesktopMode || hasEntryPick || autostartParam) ? 'pull' : 'hook');
  const [stepIdx, setStepIdx] = useState(hasEntryPick ? 1 : 0);
  const [splitPct, setSplitPct] = useState(50); // 0 = full right shown, 50 = center, 100 = full left shown
  const [isDragging, setIsDragging] = useState(false);
  const [holdingSide, setHoldingSide] = useState(null); // 'left' | 'right' | null
  const [microReveal, setMicroReveal] = useState(null); // { side, intensity, agreed, microLine }
  const [picks, setPicks] = useState(() => {
    if (!hasEntryPick || !config?.steps?.[0]) return [];
    const step0 = config.steps[0];
    const chosen0 = entryParam === 'left' ? step0.left : step0.right;
    return [{
      stepId: step0.id,
      side: entryParam,
      intensity: 0.78,
      decisionMs: 1200,
      label: chosen0.label,
      photo: chosen0.creatorPhoto || chosen0.photo,
      matchedCreator: entryParam === step0.creatorSide
    }];
  }); // Array of { stepId, side, intensity, label, photo, matchedCreator }
  const [muted, setMuted] = useState(false);
  const spotifyPlayer = useSpotifyPlayer();
  const [reelIdx, setReelIdx] = useState(0);
  const [animatedPct, setAnimatedPct] = useState(0);
  const [copiedGrid, setCopiedGrid] = useState(false);
  const [claimedCredit, setClaimedCredit] = useState(false);
  const [revealProgressPct, setRevealProgressPct] = useState(0);
  const [revealPaused, setRevealPaused] = useState(false);
  const [isDesktopViewport, setIsDesktopViewport] = useState(() => (typeof window !== 'undefined' ? window.innerWidth > 768 : false));

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onResize = () => setIsDesktopViewport(window.innerWidth > 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const activateSpotifyHood = spotifyPlayer?.activateNeighbourhood;
  const setSpotifyCardAnchor = spotifyPlayer?.setCardAnchorRect;
  const isSpotifyActive = Boolean(spotifyPlayer?.isPlaying || spotifyPlayer?.hasStartedPlayback);

  useEffect(() => {
    if (screen === 'pull' && activateSpotifyHood) {
      activateSpotifyHood(activeCityKey, { autoOpenDesktop: true });
    }
  }, [screen, activeCityKey, activateSpotifyHood]);

  const isDesktopStandalone = !embeddedDesktopMode && isDesktopViewport;
  const isContainedFrame = embeddedDesktopMode || isDesktopStandalone;
  const cardViewportRef = useRef(null);

  // Publish exact bounding box of the 440px desktop VibeMatch container so PersistentSpotifyDock
  // snaps flush inside the bottom of the card without ever unmounting across route transitions.
  useEffect(() => {
    if (!setSpotifyCardAnchor) return;
    if (!isContainedFrame || !isDesktopViewport) {
      setSpotifyCardAnchor(null);
      return;
    }

    const updateRect = () => {
      const el = cardViewportRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        setSpotifyCardAnchor({
          left: r.left,
          width: r.width,
          bottom: r.bottom
        });
      }
    };

    updateRect();
    const raf = requestAnimationFrame(updateRect);
    let ro = null;
    if (typeof ResizeObserver !== 'undefined' && cardViewportRef.current) {
      ro = new ResizeObserver(updateRect);
      ro.observe(cardViewportRef.current);
    }
    window.addEventListener('resize', updateRect);
    window.addEventListener('scroll', updateRect, true);

    return () => {
      cancelAnimationFrame(raf);
      if (ro) ro.disconnect();
      window.removeEventListener('resize', updateRect);
      window.removeEventListener('scroll', updateRect, true);
      setSpotifyCardAnchor(null);
    };
  }, [isContainedFrame, isDesktopViewport, screen, setSpotifyCardAnchor]);

  const navigate = useNavigate();
  const [liveHotelRates, setLiveHotelRates] = useState({});
  const [tripContext, setTripContext] = useState(() => getDefaultTripContext());

  const proceedToCompletion = useCallback(() => {
    savePortableTripContext(tripContext);
    if (isDesktopStandalone || activeCityKey !== 'copenhagen') {
      const sep = returnBasePath.includes('?') ? '&' : '?';
      navigate(`${returnBasePath}${sep}matched=1`);
      return;
    }
    setScreen('credit');
  }, [tripContext, isDesktopStandalone, activeCityKey, returnBasePath, navigate]);

  const handleSelectWindow = (winKey) => {
    const { checkin, checkout, nights } = computeTripDates(winKey, tripContext.nights, tripContext.checkin);
    const updated = { ...tripContext, travelWindow: winKey, checkin, checkout, nights };
    setTripContext(updated);
    savePortableTripContext(updated);
  };

  const handleSelectCustomDate = (dateStr) => {
    if (!dateStr) return;
    const { checkin, checkout, nights } = computeTripDates('custom', tripContext.nights, dateStr);
    const updated = { ...tripContext, travelWindow: 'custom', checkin, checkout, nights };
    setTripContext(updated);
    savePortableTripContext(updated);
  };

  const handleSelectNights = (n) => {
    const { checkin, checkout, nights } = computeTripDates(tripContext.travelWindow, n, tripContext.checkin);
    const updated = { ...tripContext, checkin, checkout, nights };
    setTripContext(updated);
    savePortableTripContext(updated);
  };

  const handleSelectParty = (partyType, guests) => {
    const updated = { ...tripContext, partyType, guests };
    setTripContext(updated);
    savePortableTripContext(updated);
  };

  // Smooth 4-second auto-advance from Unified Reveal -> Completion Page (pauses on touch or Share)
  useEffect(() => {
    if (screen !== 'reveal' || revealPaused) return;
    const totalMs = 4000;
    const stepMs = 50;
    const inc = (stepMs / totalMs) * 100;
    const timer = setInterval(() => {
      setRevealProgressPct((prev) => {
        const next = prev + inc;
        if (next >= 100) {
          clearInterval(timer);
          proceedToCompletion();
          return 100;
        }
        return next;
      });
    }, stepMs);
    return () => clearInterval(timer);
  }, [screen, revealPaused, proceedToCompletion]);

  const surfaceRef = useRef(null);
  const dragStartRef = useRef(null);
  const holdTimerRef = useRef(null);
  const advanceTimerRef = useRef(null);
  const advanceNowRef = useRef(null);
  const audioRef = useRef(null);

  if (!audioRef.current) {
    audioRef.current = new PullAudioEngine();
  }

  // Preload all 8 step photos behind Screen 0 so zero pop-in occurs + log hook view
  useEffect(() => {
    trackPullFunnelEvent('hook_viewed', { city: activeCityKey });
    config.steps.forEach(s => {
      const imgL = new Image(); imgL.src = s.left.photo;
      const imgR = new Image(); imgR.src = s.right.photo;
    });
  }, [config, activeCityKey]);

  // Fetch live Nuitée rates in background for Screen 9
  useEffect(() => {
    if (activeCityKey !== 'southbank') return;
    fetchLiveSouthBankNuiteeFeeds()
      .then(res => {
        if (!res?.hotelUpdatesByDemoId) return;
        const sea = res.hotelUpdatesByDemoId['sea-containers'];
        const bank = res.hotelUpdatesByDemoId['bankside-autograph'];
        setLiveHotelRates({
          'sea-containers': { retail: sea?.nightlyRetailGbp || 268, member: sea?.nuiteeChallengeRate || 247 },
          'bankside-hotel': { retail: bank?.nightlyRetailGbp || 317, member: bank?.nuiteeChallengeRate || 292 }
        });
      })
      .catch(() => {});
  }, [activeCityKey]);

  // Manage ambience sound on each Pull step (mute Web Audio drones & SFX whenever Spotify soundtrack is active)
  useEffect(() => {
    if (screen === 'pull' && !microReveal && !isSpotifyActive) {
      const step = config.steps[stepIdx];
      audioRef.current.muted = muted;
      audioRef.current.startAmbience(step.left.soundProfile, step.right.soundProfile);
    } else {
      audioRef.current.muted = muted || isSpotifyActive;
      audioRef.current.stopAmbience();
    }
    return () => audioRef.current.stopAmbience();
  }, [screen, stepIdx, microReveal, muted, isSpotifyActive, config.steps]);

  // Compute real continuous match % across completed picks
  const computeMatchPct = useCallback((currentPicks) => {
    if (currentPicks.length === 0) return 0;
    let totalScore = 0;
    currentPicks.forEach((p, idx) => {
      const step = config.steps[idx];
      if (!step) return;
      // Continuous signed values: left = -intensity, right = +intensity
      const userVal = p.side === 'left' ? -p.intensity : p.intensity;
      const creatorVal = step.creatorSide === 'left' ? -step.creatorIntensity : step.creatorIntensity;
      // Distance in [0, 2] -> similarity in [0, 1]
      const dist = Math.abs(userVal - creatorVal);
      const sim = Math.max(0.18, 1 - dist / 2.15);
      totalScore += sim;
    });
    return Math.min(98, Math.max(38, Math.round((totalScore / currentPicks.length) * 100)));
  }, [config.steps]);

  const liveMatchPct = computeMatchPct(picks.filter((_, i) => !config.steps[i]?.holdBackCreator));
  const finalMatchPct = computeMatchPct(picks);

  // Screen 5: 1.2s slot-reel blend animation
  useEffect(() => {
    if (screen !== 'blend') return;
    const interval = setInterval(() => {
      setReelIdx(prev => (prev + 1) % config.reelAvatars.length);
      audioRef.current.playTick(540 + Math.random() * 180, 0.04);
    }, 150);
    const done = setTimeout(() => {
      clearInterval(interval);
      setReelIdx(config.reelAvatars.length - 1);
      audioRef.current.playThunk();
      setScreen('story1');
    }, 1250);
    return () => {
      clearInterval(interval);
      clearTimeout(done);
    };
  }, [screen, config.reelAvatars.length]);

  // Screen 6: Count up 0 -> finalMatchPct over 900ms
  useEffect(() => {
    if (screen !== 'story1') return;
    setAnimatedPct(0);
    const start = performance.now();
    const duration = 880;
    let raf;
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedPct(Math.round(eased * finalMatchPct));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [screen, finalMatchPct]);

  const handleStart = () => {
    audioRef.current.unlock();
    trackPullFunnelEvent('pull_started', { city: activeCityKey });
    setPicks([]);
    setStepIdx(0);
    setSplitPct(50);
    setMicroReveal(null);
    setScreen('pull');
  };

  const commitChoice = useCallback((side, intensity = 0.78) => {
    if (microReveal) return;
    const step = config.steps[stepIdx];
    const chosen = side === 'left' ? step.left : step.right;
    const matchedCreator = side === step.creatorSide;

    // Android-only haptic bonus (safely ignored on iOS Safari)
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try { navigator.vibrate(18); } catch (_) {}
    }

    audioRef.current.stopAmbience();
    if (!isSpotifyActive) audioRef.current.playThunk();

    // Snap photo full-bleed
    setSplitPct(side === 'left' ? 100 : 0);

    // Prefer vivid Atmosvibe Insider Whisper; fallback to concise reaction
    const microLine = chosen.whisper || (isSoloMode ? 'Vibe captured.' : ('Same as ' + config.creator.firstName + '.'));

    triggerVibeHaptic('tap');
    const decisionMs = Math.max(400, Math.min(15000, Date.now() - stepStartTimeRef.current));
    decisionTimesRef.current = [...decisionTimesRef.current, decisionMs];

    const newPick = {
      stepId: step.id,
      side,
      intensity: Math.max(0.6, Math.min(1, intensity)),
      decisionMs,
      label: chosen.label,
      photo: chosen.creatorPhoto || chosen.photo,
      matchedCreator
    };

    const nextPicks = [...picks, newPick];
    setPicks(nextPicks);
    setMicroReveal({
      side,
      matchedCreator,
      microLine,
      holdBackCreator: Boolean(step.holdBackCreator) || isSoloMode,
      leftPct: step.left.crowdPct,
      rightPct: step.right.crowdPct,
      creatorSide: step.creatorSide
    });

    setTimeout(() => {
      if (!isSpotifyActive) audioRef.current.playTick(matchedCreator ? 780 : 420, 0.07);
    }, 320);

    trackPullFunnelEvent(`pull_step_${stepIdx + 1}`, {
      city: activeCityKey,
      stepId: step.id,
      choice: chosen.id,
      intensity: Number(newPick.intensity.toFixed(2))
    });

    // Interruptible 1100ms insider whisper (tapping again advances immediately)
    const finishAdvance = () => {
      if (advanceTimerRef.current) { clearTimeout(advanceTimerRef.current); advanceTimerRef.current = null; }
      advanceNowRef.current = null;
      setMicroReveal(null);
      if (stepIdx < config.steps.length - 1) {
        stepStartTimeRef.current = Date.now();
        setStepIdx(prev => prev + 1);
        setSplitPct(50);
      } else {
        triggerVibeHaptic('complete');
        const finalPct = computeMatchPct(nextPicks);
        const finalArch = getArchetype(nextPicks);
        const strongest = [...nextPicks].sort((a, b) => b.intensity - a.intensity)[0];
        const savedProfile = savePortableVibeProfile({
          city: activeCityKey,
          picks: nextPicks,
          alignmentPct: finalPct,
          archetype: finalArch,
          strongestPick: strongest
        });

        // Compute Atmosvibe 6-axis demand vector & write back verified intent record (never blocks UI transition)
        try {
          const atmosResult = computeAtmosvibeVector(activeCityKey, nextPicks);
          const avgDecisionMs = Math.round(
            decisionTimesRef.current.reduce((acc, ms) => acc + ms, 0) / Math.max(1, decisionTimesRef.current.length)
          );
          const minDecisionMs = decisionTimesRef.current.length > 0 ? Math.min(...decisionTimesRef.current) : avgDecisionMs;
          const maxDecisionMs = decisionTimesRef.current.length > 0 ? Math.max(...decisionTimesRef.current) : avgDecisionMs;
          const decisionVarianceMs = maxDecisionMs - minDecisionMs;
          const allTrusted = trustedEventsRef.current.length > 0 ? trustedEventsRef.current.every(Boolean) : true;
          const webdriverDetected = typeof navigator !== 'undefined' && Boolean(navigator.webdriver);
          const dragIntensityAvg = Number(
            (nextPicks.reduce((acc, p) => acc + (p.intensity || 0.75), 0) / Math.max(1, nextPicks.length)).toFixed(2)
          );
          writeAtmosvibeIntent({
            location: {
              neighbourhoodId: activeCityKey,
              city: atmosHood.citySlug,
              neighbourhood: atmosHood.neighbourhoodSlug,
              postcode: atmosHood.postcode
            },
            tier: partnerParam ? 'tier3_partner' : (isSoloMode ? 'tier1_solo' : 'tier2_creator'),
            attribution: {
              source: refParam || (embeddedDesktopMode ? 'desktop_directory' : 'direct'),
              creatorHandle: isSoloMode ? null : (creatorParam ? `@${creatorParam.replace(/^@/, '')}` : config.creator.handle),
              partnerId: partnerParam || null
            },
            vibeVector: atmosResult.vibeVector,
            archetype: atmosResult.archetypeKey,
            dispersionSignal: {
              willingToDisperse: atmosResult.willingToDisperse,
              selectedCorridors: atmosResult.selectedCorridors
            },
            categorySignals: atmosResult.categorySignals,
            tripIntent: tripContext,
            verification: {
              avgDecisionMs,
              dragIntensityAvg,
              vibeWalkStarted: false,
              hotelClicked: null,
              humanSignals: {
                allTrusted,
                webdriverDetected,
                pointerMoveFrames: pointerMoveCountRef.current,
                minDecisionMs,
                decisionVarianceMs
              }
            }
          });
        } catch (_) {}

        trackPullFunnelEvent('pull_completed', {
          city: activeCityKey,
          alignmentPct: finalPct,
          archetype: finalArch.name
        });
        trackCoreFunnelEvent('vibe_pull_completed', {
          city: activeCityKey,
          archetype: finalArch.name,
          mode: embeddedDesktopMode ? 'desktop_modal' : (isSoloMode ? 'tier1_solo' : 'standalone'),
          ref: refParam || 'direct'
        });
        if (embeddedDesktopMode && typeof onDesktopComplete === 'function') {
          audioRef.current.stopAmbience();
          onDesktopComplete(savedProfile);
          return;
        }
        audioRef.current.stopAmbience();
        proceedToCompletion();
      }
    };
    advanceNowRef.current = finishAdvance;
    advanceTimerRef.current = setTimeout(finishAdvance, 1100);
  }, [microReveal, config, stepIdx, picks, embeddedDesktopMode, onDesktopComplete, proceedToCompletion, isSoloMode, atmosHood, tripContext, activeCityKey, refParam, creatorParam, partnerParam, isSpotifyActive]);

  // Pointer drag + tap + hold-to-hear handlers
  const handleGoBack = (e) => {
    e.stopPropagation();
    if (advanceTimerRef.current) { clearTimeout(advanceTimerRef.current); advanceTimerRef.current = null; }
    advanceNowRef.current = null;
    setMicroReveal(null);
    if (stepIdx > 0) {
      setPicks(prev => prev.slice(0, stepIdx - 1));
      setStepIdx(prev => Math.max(0, prev - 1));
      setSplitPct(50);
    }
  };

  const handlePointerDown = (e) => {
    if (microReveal) {
      if (typeof advanceNowRef.current === 'function') advanceNowRef.current();
      return;
    }
    if (!surfaceRef.current) return;
    trustedEventsRef.current = [...trustedEventsRef.current, Boolean(e?.isTrusted)];
    try { e.currentTarget?.setPointerCapture?.(e.pointerId); } catch (_) {}
    const rect = surfaceRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    dragStartRef.current = { x: e.clientX, y: e.clientY, time: Date.now(), moved: false, startRelX: relX };
    setIsDragging(true);

    // Start Hold-to-Hear timer (250ms)
    const side = relX < 0.5 ? 'left' : 'right';
    holdTimerRef.current = setTimeout(() => {
      if (dragStartRef.current && !dragStartRef.current.moved) {
        setHoldingSide(side);
        audioRef.current.setCrossfade(side === 'left' ? 0 : 1);
      }
    }, 240);
  };

  const handlePointerMove = (e) => {
    if (!isDragging || microReveal || !surfaceRef.current || !dragStartRef.current) return;
    pointerMoveCountRef.current += 1;
    const rawDx = e.clientX - dragStartRef.current.x;
    if (Math.abs(rawDx) > 18) {
      dragStartRef.current.moved = true;
      if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
      setHoldingSide(null);
    }
    if (!dragStartRef.current.moved) return;
    const rect = surfaceRef.current.getBoundingClientRect();
    // Natural direction: swiping LEFT (rawDx < 0) expands LEFT photo; swiping RIGHT (rawDx > 0) expands RIGHT photo
    const deltaPct = (rawDx / Math.max(1, rect.width)) * 95;
    const newSplit = Math.max(5, Math.min(95, 50 - deltaPct));
    setSplitPct(newSplit);
    // Crossfade audio: 0 = full left (splitPct=100), 1 = full right (splitPct=0)
    audioRef.current.setCrossfade(1 - newSplit / 100);
  };

  const handlePointerUp = (e) => {
    if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
    setHoldingSide(null);
    try { e.currentTarget?.releasePointerCapture?.(e.pointerId); } catch (_) {}
    if (!isDragging || microReveal || !surfaceRef.current || !dragStartRef.current) {
      setIsDragging(false);
      return;
    }
    const rect = surfaceRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const rawDx = e.clientX - dragStartRef.current.x;
    const elapsedMs = Date.now() - dragStartRef.current.time;
    const wasTap = !dragStartRef.current.moved && elapsedMs < 900;
    setIsDragging(false);

    if (wasTap) {
      // Tap Left = Left, Tap Right = Right
      commitChoice(relX < 0.5 ? 'left' : 'right', 0.78);
      return;
    }

    // Natural Swipe: Swipe Left (rawDx <= -28) = Left, Swipe Right (rawDx >= 28) = Right
    if (rawDx <= -28) {
      const intensity = Math.min(1, 0.68 + (Math.abs(rawDx) / Math.max(1, rect.width)) * 0.45);
      commitChoice('left', intensity);
    } else if (rawDx >= 28) {
      const intensity = Math.min(1, 0.68 + (Math.abs(rawDx) / Math.max(1, rect.width)) * 0.45);
      commitChoice('right', intensity);
    } else {
      setSplitPct(50);
      audioRef.current.setCrossfade(0.5);
    }
  };

  const archetype = getArchetype(picks);
  const agreedPicks = picks.filter(p => p.matchedCreator);
  const splitPicks = picks.filter(p => !p.matchedCreator);
  const strongestPick = picks.length > 0 ? [...picks].sort((a, b) => b.intensity - a.intensity)[0] : null;
  const primaryHotel = config.hotels[0];

  const handleCopyWordleGrid = () => {
    const glyphs = picks.map(p => (p.matchedCreator ? '●' : '◐')).join('');
    const shareText = `${glyphs} ${finalMatchPct}% aligned with ${config.creator.handle} · ${archetype.name}\nBeat my ${config.cityName} vibe → ${config.shareUrl}`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(shareText).catch(() => {});
    }
    trackPullFunnelEvent('share_copied', { city: activeCityKey, archetype: archetype.name });
    setCopiedGrid(true);
    setTimeout(() => setCopiedGrid(false), 2200);
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    audioRef.current.muted = next;
    if (next) audioRef.current.stopAmbience();
  };

  const activeStep = config.steps[stepIdx];
  const wantsRooftop = picks[3]?.side === 'right';

  const pullCanonical = activeCityKey === 'copenhagen'
    ? 'https://www.travelvrse.com/pull/copenhagen'
    : `https://www.travelvrse.com/vibe-match/${atmosHood.matchSlug || atmosHood.slug}`;
  const pullTitle = activeCityKey === 'copenhagen'
    ? 'Copenhagen Indre By Vibe Match (20-Second Match) | Travelvrse'
    : `${atmosHood.cityName} (${atmosHood.shortCode || atmosHood.postcode}) Vibe Match (20s) | Travelvrse`;
  const hoodLabel = atmosHood.postcode && !atmosHood.fullTitle?.includes(atmosHood.postcode)
    ? `${atmosHood.fullTitle} (${atmosHood.postcode})`
    : atmosHood.fullTitle;
  const pullDesc = activeCityKey === 'copenhagen'
    ? '4 quick visual trade-offs to match Copenhagen Indre By to your mood, compare with local scouts, and unlock stay credits.'
    : `4 quick visual trade-offs to match ${hoodLabel} to your mood and discover verified stays and independent local gems.`;
  const pullOgImage = activeCityKey === 'copenhagen'
    ? 'https://www.travelvrse.com/media/copenhagen/nyhavn-dusk.jpg'
    : activeCityKey === 'southbank'
      ? 'https://www.travelvrse.com/media/southbank/tate-modern.jpg'
      : `https://www.travelvrse.com${atmosHood.heroPhoto}`;

  const hasActiveSpotifyBar = Boolean(
    spotifyPlayer && (spotifyPlayer.isDockVisible || spotifyPlayer.isPlaying || spotifyPlayer.hasStartedPlayback)
  );
  // On desktop, Spotify floats cleanly as a separate capsule BELOW the card (0px overlap).
  // On mobile, reserve exact bottom clearance so the 2nd panel never clips behind the dock.
  const spotifyBottomClearance = (!isContainedFrame && hasActiveSpotifyBar)
    ? (spotifyPlayer.isDockOpen ? '138px' : '52px')
    : '0px';

  const challengeViewport = (
    <div
      ref={cardViewportRef}
      style={{
        position: 'relative',
        width: '100%',
        height: isContainedFrame ? '100%' : (screen === 'credit' ? 'auto' : '100dvh'),
        minHeight: isContainedFrame ? '100%' : '100dvh',
        background: '#050811',
        color: '#ffffff',
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
        overflow: screen === 'credit' ? 'auto' : 'hidden',
        userSelect: 'none',
        WebkitUserSelect: 'none'
      }}
    >
      {!embeddedDesktopMode && (
        <Helmet>
          <title>{pullTitle}</title>
          <meta name="description" content={pullDesc} />
          <link rel="canonical" href={pullCanonical} />
          <meta name="robots" content="index, follow" />
          <meta property="og:type" content="website" />
          <meta property="og:title" content={pullTitle} />
          <meta property="og:description" content={pullDesc} />
          <meta property="og:url" content={pullCanonical} />
          <meta property="og:image" content={pullOgImage} />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={pullTitle} />
          <meta name="twitter:description" content={pullDesc} />
          <meta name="twitter:image" content={pullOgImage} />
        </Helmet>
      )}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes ghostNudge {
          0%, 100% { transform: translate(-50%, -50%) translateX(0px); }
          30% { transform: translate(-50%, -50%) translateX(26px); }
          70% { transform: translate(-50%, -50%) translateX(-26px); }
        }
        @keyframes popBounce {
          0% { transform: scale(0.5); opacity: 0; }
          70% { transform: scale(1.12); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
      ` }} />

      {/* ============================================================
          SCREEN 0: HOOK (Target 3s, unlocks Web Audio)
         ============================================================ */}
      {screen === 'hook' && (
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: isContainedFrame ? '100%' : '100dvh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            padding: '28px 24px 44px 24px',
            boxSizing: 'border-box',
            backgroundImage: `url(${config.hookBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(5,8,17,0.35) 0%, rgba(5,8,17,0.55) 45%, rgba(5,8,17,0.96) 100%)'
          }} />

          <div style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
            <img
              src={config.creator.avatar}
              alt={config.creator.name}
              style={{
                width: '72px',
                height: '72px',
                borderRadius: '50%',
                objectFit: 'cover',
                border: '3px solid #38bdf8',
                boxShadow: '0 8px 28px rgba(56, 189, 248, 0.45)',
                marginBottom: '12px'
              }}
            />
            <div style={{ fontSize: '13px', fontWeight: 700, color: '#7dd3fc', marginBottom: '10px' }}>
              {config.creator.handle}
            </div>

            <h1 style={{ fontSize: '30px', fontWeight: 900, lineHeight: 1.12, margin: '0 0 10px 0', letterSpacing: '-0.02em' }}>
              {refParam ? config.creatorHeadline : config.hookHeadline}
            </h1>

            <div style={{ fontSize: '14px', color: '#cbd5e1', fontWeight: 600, marginBottom: '6px' }}>
              4 swipes · 20 sec
            </div>
            <div style={{ fontSize: '12.5px', color: '#34d399', fontWeight: 700, marginBottom: '24px' }}>
              Unlock your {config.cityName} Vibe Passport + 10% Stay Credit
            </div>

            <button
              type="button"
              onClick={handleStart}
              style={{
                width: '100%',
                height: '58px',
                borderRadius: '999px',
                border: 'none',
                background: '#ffffff',
                color: '#0b0d10',
                fontSize: '16px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                boxShadow: '0 14px 35px rgba(0, 0, 0, 0.45)'
              }}
            >
              <span>◉</span>
              <span>Tap to feel it</span>
            </button>
          </div>
        </div>
      )}

      {/* ============================================================
          SCREENS 1–4: TOP / BOTTOM FULL-WIDTH CINEMATIC TRENDING FRAMES
         ============================================================ */}
      {screen === 'pull' && activeStep && (
        <div
          ref={surfaceRef}
          onClick={() => {
            if (microReveal && typeof advanceNowRef.current === 'function') {
              advanceNowRef.current();
            }
          }}
          style={{
            position: 'relative',
            width: '100%',
            height: isContainedFrame ? '100%' : '100dvh',
            display: 'flex',
            flexDirection: 'column',
            background: '#0b0d10',
            paddingBottom: spotifyBottomClearance,
            boxSizing: 'border-box',
            overflow: 'hidden',
            userSelect: 'none',
            WebkitUserSelect: 'none'
          }}
        >
          {/* GAMIFIED EDITORIAL HEADER: CRISP BACK CIRCLE + 4-NODE VIBE STEPPER + REFINED PROMPT */}
          <div style={{
            flexShrink: 0,
            padding: isContainedFrame ? '12px 14px 10px 14px' : '42px 14px 10px 14px',
            background: '#0b0d10',
            zIndex: 40
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '9px' }}>
              {/* Exact Vibe Challenge Top-Left Circular Home Button */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    triggerVibeHaptic('back');
                    navigate('/');
                  }}
                  aria-label="Return to Home"
                  title="Return to Home"
                  style={{
                    width: '34px',
                    height: '34px',
                    minHeight: 0,
                    minWidth: 0,
                    padding: 0,
                    borderRadius: '50%',
                    background: 'rgba(0, 0, 0, 0.45)',
                    border: '1px solid rgba(255, 255, 255, 0.18)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.35)'
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                </button>
              </div>

              {/* Gamified 4-Node Connected Vibe Stepper (matches Vibe Challenges) */}
              <div style={{ display: 'flex', alignItems: 'center', flex: 1, maxWidth: '210px' }}>
                {config.steps.map((s, idx) => {
                  const isDone = idx < stepIdx;
                  const isActive = idx === stepIdx;
                  return (
                    <React.Fragment key={s.id}>
                      <div style={{
                        width: isActive ? '22px' : '18px',
                        height: isActive ? '22px' : '18px',
                        borderRadius: '50%',
                        flexShrink: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '10px',
                        fontWeight: 700,
                        background: isDone
                          ? 'linear-gradient(135deg, #34d399, #38bdf8)'
                          : isActive
                            ? '#ffffff'
                            : 'rgba(255, 255, 255, 0.08)',
                        color: isDone || isActive ? '#04101d' : 'rgba(255, 255, 255, 0.45)',
                        border: isActive
                          ? '2px solid rgba(56, 189, 248, 0.65)'
                          : isDone
                            ? 'none'
                            : '1px solid rgba(255, 255, 255, 0.16)',
                        boxShadow: isActive ? '0 0 12px rgba(255, 255, 255, 0.35)' : 'none',
                        transition: 'all 0.25s ease'
                      }}>
                        {isDone ? <Check size={11} strokeWidth={3} /> : idx + 1}
                      </div>
                      {idx < config.steps.length - 1 && (
                        <div style={{
                          flex: 1,
                          height: '2px',
                          margin: '0 4px',
                          borderRadius: '999px',
                          background: isDone
                            ? 'linear-gradient(90deg, #34d399, #38bdf8)'
                            : 'rgba(255, 255, 255, 0.14)',
                          transition: 'background 0.3s ease'
                        }} />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

              {/* Exact Vibe Challenge Unlock Streak Pill (matches TopHUD.jsx) */}
              <div style={{
                padding: '5px 10px',
                borderRadius: '10px',
                border: picks.length >= config.steps.length
                  ? '1px solid rgba(52, 211, 153, 0.45)'
                  : '1px solid rgba(245, 158, 11, 0.35)',
                background: 'linear-gradient(135deg, rgba(20, 14, 5, 0.65) 0%, rgba(10, 10, 10, 0.55) 100%)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                flexShrink: 0,
                boxShadow: '0 4px 12px rgba(245, 158, 11, 0.12)'
              }}>
                <span style={{ fontSize: '11px', lineHeight: 1 }}>
                  {picks.length >= config.steps.length ? '🔓' : '🔒'}
                </span>
                <span style={{
                  color: picks.length >= config.steps.length ? '#34d399' : '#fbbf24',
                  fontSize: '10.5px',
                  letterSpacing: '0.6px',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  fontFamily: "'Outfit', Inter, sans-serif",
                  whiteSpace: 'nowrap'
                }}>
                  {picks.length >= config.steps.length ? 'UNLOCKED' : 'VIBE'}
                </span>
              </div>
            </div>

            <div style={{
              fontFamily: "'Outfit', Inter, system-ui, sans-serif",
              fontSize: '15.5px',
              fontWeight: 600,
              color: '#ffffff',
              letterSpacing: '-0.015em',
              lineHeight: 1.28
            }}>
              {activeStep.storyWhisper || atmosHood?.storyBeats?.[activeStep.id]?.storyWhisper || 'Which scene feels more like your trip?'}
            </div>
          </div>

          {/* TWO GAME-LIKE HEAD-TO-HEAD DUEL PLATES */}
          <style>{`
            .tv-vibe-duel:hover .tv-vibe-plate:not(:hover) { opacity: 0.74 !important; }
            .tv-vibe-plate { transition: flex 0.34s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease, border-color 0.22s ease, transform 0.16s ease, box-shadow 0.22s ease; }
            .tv-vibe-plate:hover { border-color: rgba(255, 255, 255, 0.44) !important; box-shadow: 0 10px 28px rgba(0, 0, 0, 0.55); }
            .tv-vibe-plate:active { transform: scale(0.985); }
            .tv-vibe-plate .tv-vibe-photo { transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1); }
            .tv-vibe-plate:hover .tv-vibe-photo { transform: scale(1.045) !important; }
            .tv-vibe-pick-cue { opacity: 0; transform: translateX(-4px); transition: opacity 0.2s ease, transform 0.2s ease; }
            .tv-vibe-plate:hover .tv-vibe-pick-cue { opacity: 1; transform: translateX(0); }
          `}</style>
          <div
            className="tv-vibe-duel"
            style={{
              position: 'relative',
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              gap: microReveal ? '0px' : '10px',
              padding: '0 10px 10px 10px',
              background: '#080d16',
              overflow: 'hidden',
              boxSizing: 'border-box'
            }}
          >
            {/* TOP MAGAZINE PLATE (LEFT OPTION) */}
            <button
              type="button"
              className="tv-vibe-plate"
              disabled={Boolean(microReveal)}
              onClick={(e) => {
                trustedEventsRef.current = [...trustedEventsRef.current, Boolean(e?.isTrusted)];
                commitChoice('left', 0.85);
              }}
              style={{
                position: 'relative',
                flex: microReveal ? (microReveal.side === 'left' ? '1 1 100%' : '0 0 0%') : '1 1 50%',
                minHeight: 0,
                width: '100%',
                padding: 0,
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '15px',
                overflow: 'hidden',
                cursor: microReveal ? 'default' : 'pointer',
                textAlign: 'left',
                background: '#0b111e',
                opacity: microReveal && microReveal.side !== 'left' ? 0 : 1
              }}
            >
              <div
                className="tv-vibe-photo"
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: `url(${activeStep.left.creatorPhoto || activeStep.left.photo})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  transform: microReveal?.side === 'left' ? 'scale(1.04)' : 'scale(1)'
                }}
              />
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, rgba(5,8,15,0.14) 0%, rgba(5,8,15,0.03) 40%, rgba(5,8,15,0.84) 100%)',
                pointerEvents: 'none'
              }} />

              <div style={{
                position: 'absolute',
                inset: '11px 14px 13px 14px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                pointerEvents: 'none'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                  <span style={{
                    fontSize: '10px',
                    fontWeight: 600,
                    letterSpacing: '0.04em',
                    color: 'rgba(255, 255, 255, 0.92)',
                    background: 'rgba(8, 12, 20, 0.56)',
                    border: '1px solid rgba(255, 255, 255, 0.14)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    padding: '4px 10px',
                    borderRadius: '999px'
                  }}>
                    {activeStep.left.trendingTag || activeStep.left.subLabel || 'Local Pulse'}
                  </span>
                  <span className="tv-vibe-pick-cue" style={{
                    fontSize: '10.5px',
                    fontWeight: 700,
                    color: '#04101d',
                    background: '#ffffff',
                    padding: '3px 9px',
                    borderRadius: '999px'
                  }}>
                    Pick →
                  </span>
                </div>

                <div>
                  <div style={{
                    fontFamily: "'Outfit', Inter, system-ui, sans-serif",
                    fontSize: '19px',
                    fontWeight: 700,
                    color: '#ffffff',
                    letterSpacing: '-0.018em',
                    lineHeight: 1.15,
                    textShadow: '0 2px 12px rgba(0,0,0,0.65)',
                    marginBottom: '3px'
                  }}>
                    {activeStep.left.label}
                  </div>
                  <div style={{
                    fontSize: '12px',
                    fontWeight: 400,
                    color: 'rgba(241, 245, 249, 0.86)',
                    lineHeight: 1.36,
                    textShadow: '0 1px 8px rgba(0,0,0,0.8)',
                    maxWidth: '94%'
                  }}>
                    {activeStep.left.sensoryLine || activeStep.left.whisper}
                  </div>
                </div>
              </div>
            </button>

            {/* PLAYFUL HEAD-TO-HEAD "VS" DUEL EMBLEM */}
            {!microReveal && (
              <span style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 25,
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #0b1322 0%, #111c33 100%)',
                border: '1.5px solid rgba(56, 189, 248, 0.45)',
                color: '#ffffff',
                fontFamily: "'Outfit', Inter, system-ui, sans-serif",
                fontSize: '10.5px',
                fontWeight: 800,
                letterSpacing: '0.06em',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                pointerEvents: 'none',
                boxShadow: '0 6px 18px rgba(0,0,0,0.65), 0 0 14px rgba(56, 189, 248, 0.25)'
              }}>
                VS
              </span>
            )}

            {/* BOTTOM MAGAZINE PLATE (RIGHT OPTION) */}
            <button
              type="button"
              className="tv-vibe-plate"
              disabled={Boolean(microReveal)}
              onClick={(e) => {
                trustedEventsRef.current = [...trustedEventsRef.current, Boolean(e?.isTrusted)];
                commitChoice('right', 0.85);
              }}
              style={{
                position: 'relative',
                flex: microReveal ? (microReveal.side === 'right' ? '1 1 100%' : '0 0 0%') : '1 1 50%',
                minHeight: 0,
                width: '100%',
                padding: 0,
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '15px',
                overflow: 'hidden',
                cursor: microReveal ? 'default' : 'pointer',
                textAlign: 'left',
                background: '#0b111e',
                opacity: microReveal && microReveal.side !== 'right' ? 0 : 1
              }}
            >
              <div
                className="tv-vibe-photo"
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: `url(${activeStep.right.creatorPhoto || activeStep.right.photo})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  transform: microReveal?.side === 'right' ? 'scale(1.04)' : 'scale(1)'
                }}
              />
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, rgba(5,8,15,0.14) 0%, rgba(5,8,15,0.03) 40%, rgba(5,8,15,0.86) 100%)',
                pointerEvents: 'none'
              }} />

              <div style={{
                position: 'absolute',
                inset: '11px 14px 13px 14px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                pointerEvents: 'none'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                  <span style={{
                    fontSize: '10px',
                    fontWeight: 600,
                    letterSpacing: '0.04em',
                    color: 'rgba(255, 255, 255, 0.92)',
                    background: 'rgba(8, 12, 20, 0.56)',
                    border: '1px solid rgba(255, 255, 255, 0.14)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    padding: '4px 10px',
                    borderRadius: '999px'
                  }}>
                    {activeStep.right.trendingTag || activeStep.right.subLabel || 'Trending Now'}
                  </span>
                  <span className="tv-vibe-pick-cue" style={{
                    fontSize: '10.5px',
                    fontWeight: 700,
                    color: '#04101d',
                    background: '#ffffff',
                    padding: '3px 9px',
                    borderRadius: '999px'
                  }}>
                    Pick →
                  </span>
                </div>

                <div>
                  <div style={{
                    fontFamily: "'Outfit', Inter, system-ui, sans-serif",
                    fontSize: '19px',
                    fontWeight: 700,
                    color: '#ffffff',
                    letterSpacing: '-0.018em',
                    lineHeight: 1.15,
                    textShadow: '0 2px 12px rgba(0,0,0,0.65)',
                    marginBottom: '3px'
                  }}>
                    {activeStep.right.label}
                  </div>
                  <div style={{
                    fontSize: '12px',
                    fontWeight: 400,
                    color: 'rgba(241, 245, 249, 0.86)',
                    lineHeight: 1.36,
                    textShadow: '0 1px 8px rgba(0,0,0,0.8)',
                    maxWidth: '94%'
                  }}>
                    {activeStep.right.sensoryLine || activeStep.right.whisper}
                  </div>
                </div>
              </div>
            </button>

            {/* CINEMATIC INSIDER WHISPER OVERLAY (~1.1s, tap anywhere to continue immediately) */}
            {microReveal && (
              <div style={{
                position: 'absolute',
                left: '16px',
                right: '16px',
                bottom: '28px',
                zIndex: 45,
                background: 'rgba(5, 8, 17, 0.88)',
                backdropFilter: 'blur(14px)',
                border: '1px solid rgba(56, 189, 248, 0.35)',
                borderRadius: '18px',
                padding: '15px 18px',
                textAlign: 'center',
                animation: 'popBounce 0.24s ease-out',
                pointerEvents: 'none'
              }}>
                {(() => {
                  const chosenPct = microReveal.side === 'left' ? (microReveal.leftPct || 50) : (microReveal.rightPct || 50);
                  const splitBadge = getInsiderSplitBadge(chosenPct);
                  return (
                    <>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '7px' }}>
                        <span style={{ fontSize: '10.5px', fontWeight: 800, letterSpacing: '0.8px', textTransform: 'uppercase', color: '#7dd3fc' }}>
                          {microReveal.side === 'left' ? activeStep.left.label : activeStep.right.label}
                        </span>
                        <span style={{
                          fontSize: '10.5px',
                          fontWeight: 900,
                          color: splitBadge.color,
                          background: splitBadge.bg,
                          border: `1px solid ${splitBadge.border}`,
                          padding: '2px 9px',
                          borderRadius: '999px'
                        }}>
                          ✦ {splitBadge.pct}% choose this · {splitBadge.tag}
                        </span>
                      </div>
                      <div style={{ fontSize: '16px', fontWeight: 800, lineHeight: 1.35, color: '#ffffff', marginBottom: '8px' }}>
                        {microReveal.microLine}
                      </div>
                      <div style={{ width: '100%', maxWidth: '220px', height: '4px', borderRadius: '999px', background: 'rgba(255,255,255,0.14)', margin: '0 auto 7px auto', overflow: 'hidden' }}>
                        <div style={{ width: `${splitBadge.pct}%`, height: '100%', borderRadius: '999px', background: splitBadge.color, transition: 'width 0.35s ease' }} />
                      </div>
                    </>
                  );
                })()}
                <div style={{ fontSize: '10.5px', color: '#94a3b8' }}>
                  Tap anywhere to continue
                </div>
              </div>
            )}
          </div>

        </div>
      )}

      {/* ============================================================
          SCREEN 5: THE BLEND (1.2s unskippable slot-reel beat)
         ============================================================ */}
      {screen === 'blend' && (
        <div
          onClick={() => setScreen('story1')}
          style={{
            height: '100dvh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            textAlign: 'center',
            background: 'radial-gradient(circle at 50% 35%, #111c38 0%, #050811 100%)',
            cursor: 'pointer'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '26px' }}>
            {picks.map((p, i) => (
              <img
                key={i}
                src={p.photo}
                alt={p.label}
                style={{
                  width: '66px',
                  height: '88px',
                  objectFit: 'cover',
                  borderRadius: '12px',
                  border: '2px solid rgba(255,255,255,0.4)',
                  marginLeft: i === 0 ? 0 : '-18px',
                  transform: `rotate(${(i - 1.5) * 9}deg)`
                }}
              />
            ))}
          </div>

          <img
            src={config.reelAvatars[reelIdx]}
            alt="Scout"
            style={{
              width: '84px',
              height: '84px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '3px solid #38bdf8',
              boxShadow: '0 0 35px rgba(56, 189, 248, 0.5)',
              marginBottom: '18px'
            }}
          />
          <div style={{ fontSize: '19px', fontWeight: 800, color: '#f8fafc', marginBottom: '12px' }}>
            Finding your {config.cityName} twin…
          </div>
          <div style={{ fontSize: '11.5px', color: '#64748b', fontWeight: 600 }}>
            Tap anywhere to skip
          </div>
        </div>
      )}

      {/* ============================================================
          SCREEN 6: STORY CARD 1 OF 3 — CREATOR MATCH
         ============================================================ */}
      {screen === 'story1' && (
        <div
          onClick={() => setScreen('story2')}
          style={{
            height: '100dvh',
            padding: '54px 24px 36px 24px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            background: 'radial-gradient(circle at 50% 20%, #0f2547 0%, #050811 100%)',
            cursor: 'pointer'
          }}
        >
          {/* 3 Story Progress Bars */}
          <div style={{ display: 'flex', gap: '6px' }}>
            <div style={{ height: '4px', flex: 1, borderRadius: '999px', background: '#ffffff' }} />
            <div style={{ height: '4px', flex: 1, borderRadius: '999px', background: 'rgba(255,255,255,0.25)' }} />
            <div style={{ height: '4px', flex: 1, borderRadius: '999px', background: 'rgba(255,255,255,0.25)' }} />
          </div>

          <div style={{ textAlign: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px', marginBottom: '20px' }}>
              <div style={{
                width: '58px', height: '58px', borderRadius: '50%',
                background: 'linear-gradient(135deg, #38bdf8, #6366f1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '15px'
              }}>YOU</div>
              <span style={{ fontSize: '20px', color: '#38bdf8' }}>⟷</span>
              <img
                src={config.creator.avatar}
                alt={config.creator.name}
                style={{ width: '58px', height: '58px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #38bdf8' }}
              />
            </div>

            <div style={{ fontSize: '13px', fontWeight: 700, color: '#7dd3fc', marginBottom: '4px' }}>
              {config.creator.handle}
            </div>
            <div style={{ fontSize: '74px', fontWeight: 900, lineHeight: 1, letterSpacing: '-0.03em' }}>
              {animatedPct}%
            </div>
            <div style={{ fontSize: '15px', fontWeight: 700, color: '#94a3b8', marginBottom: '14px' }}>
              alignment with {config.creator.firstName}’s selections
            </div>
            {strongestPick && (
              <div style={{
                display: 'inline-block',
                fontSize: '11.5px',
                fontWeight: 800,
                color: '#34d399',
                background: 'rgba(16, 185, 129, 0.14)',
                border: '1px solid rgba(52, 211, 153, 0.35)',
                padding: '4px 12px',
                borderRadius: '999px',
                marginBottom: '20px'
              }}>
                Strongest pull: {strongestPick.label}
              </div>
            )}

            <div style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '16px',
              padding: '16px',
              textAlign: 'left',
              fontSize: '13.5px'
            }}>
              {agreedPicks.length > 0 && (
                <div style={{ marginBottom: splitPicks.length > 0 ? '12px' : 0 }}>
                  <div style={{ fontSize: '11px', textTransform: 'uppercase', color: '#34d399', fontWeight: 800, marginBottom: '4px' }}>
                    You both picked
                  </div>
                  <div style={{ fontWeight: 700, color: '#ffffff' }}>
                    {agreedPicks.map(p => p.label).join(' · ')}
                  </div>
                </div>
              )}
              {splitPicks.length > 0 && (
                <div>
                  <div style={{ fontSize: '11px', textTransform: 'uppercase', color: '#fbbf24', fontWeight: 800, marginBottom: '4px' }}>
                    Where you split
                  </div>
                  <div style={{ fontWeight: 600, color: '#e2e8f0' }}>
                    {splitPicks.map(p => p.label).join(' · ')}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div style={{ textAlign: 'center', fontSize: '13px', color: '#7dd3fc', fontWeight: 700 }}>
            Tap to see your crowd rank →
          </div>
        </div>
      )}

      {/* ============================================================
          SCREEN 7: STORY CARD 2 OF 3 — YOU VS THE CROWD
         ============================================================ */}
      {screen === 'story2' && (
        <div
          onClick={() => setScreen('story3')}
          style={{
            height: '100dvh',
            padding: '54px 24px 36px 24px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            background: 'radial-gradient(circle at 50% 25%, #231645 0%, #050811 100%)',
            cursor: 'pointer'
          }}
        >
          <div style={{ display: 'flex', gap: '6px' }}>
            <div style={{ height: '4px', flex: 1, borderRadius: '999px', background: '#ffffff' }} />
            <div style={{ height: '4px', flex: 1, borderRadius: '999px', background: '#ffffff' }} />
            <div style={{ height: '4px', flex: 1, borderRadius: '999px', background: 'rgba(255,255,255,0.25)' }} />
          </div>

          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '11.5px', textTransform: 'uppercase', letterSpacing: '1.5px', color: '#c084fc', fontWeight: 800, marginBottom: '12px' }}>
              Your {config.cityName} Archetype
            </div>
            <h2 style={{ fontSize: '34px', fontWeight: 900, lineHeight: 1.08, margin: '0 0 18px 0', letterSpacing: '-0.02em' }}>
              {archetype.name}
            </h2>
            <p style={{ fontSize: '15px', color: '#cbd5e1', lineHeight: 1.5, margin: '0 0 28px 0' }}>
              {archetype.line}
            </p>

            <div style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(192, 132, 252, 0.35)',
              borderRadius: '16px',
              padding: '18px'
            }}>
              <div style={{ fontSize: '15px', fontWeight: 800, marginBottom: '10px' }}>
                Only <span style={{ color: '#c084fc' }}>{archetype.pct}%</span> of early travellers picked your exact mix
              </div>
              <div style={{ height: '10px', borderRadius: '999px', background: 'rgba(255,255,255,0.12)', overflow: 'hidden' }}>
                <div style={{ width: `${archetype.pct}%`, height: '100%', background: 'linear-gradient(90deg, #a855f7, #38bdf8)', borderRadius: '999px' }} />
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'center', fontSize: '13px', color: '#c084fc', fontWeight: 700 }}>
            Tap for your Vibe Card →
          </div>
        </div>
      )}

      {/* ============================================================
          SCREEN 8: STORY CARD 3 OF 3 — SHARE CARD (Wordle Grid + 2x2)
         ============================================================ */}
      {screen === 'story3' && (
        <div style={{
          height: '100dvh',
          padding: '52px 20px 30px 20px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#050811'
        }}>
          <div style={{ display: 'flex', gap: '6px' }}>
            <div style={{ height: '4px', flex: 1, borderRadius: '999px', background: '#ffffff' }} />
            <div style={{ height: '4px', flex: 1, borderRadius: '999px', background: '#ffffff' }} />
            <div style={{ height: '4px', flex: 1, borderRadius: '999px', background: '#ffffff' }} />
          </div>

          {/* Stories-Ready Share Card */}
          <div style={{
            background: 'linear-gradient(160deg, #111c38 0%, #090f20 100%)',
            border: '1px solid rgba(56, 189, 248, 0.35)',
            borderRadius: '22px',
            padding: '16px',
            boxShadow: '0 20px 50px rgba(0,0,0,0.6)'
          }}>
            <div style={{ fontSize: '11px', letterSpacing: '1.2px', color: '#7dd3fc', fontWeight: 800, marginBottom: '10px', textAlign: 'center' }}>
              MY {config.cityName.toUpperCase()} VIBE
            </div>

            {/* 2x2 Winning Photo Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginBottom: '12px' }}>
              {picks.map((p, idx) => (
                <div key={idx} style={{ position: 'relative', height: '105px', borderRadius: '10px', overflow: 'hidden' }}>
                  <img src={p.photo} alt={p.label} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{
                    position: 'absolute',
                    bottom: '4px',
                    left: '6px',
                    fontSize: '10px',
                    fontWeight: 900,
                    textShadow: '0 1px 4px rgba(0,0,0,0.95)'
                  }}>
                    {p.label}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '18px', fontWeight: 900 }}>{archetype.name}</div>
              <div style={{ fontSize: '12.5px', color: '#cbd5e1', marginTop: '3px' }}>
                Top {archetype.pct}% · {finalMatchPct}% match {config.creator.handle}
              </div>
              <div style={{ fontSize: '14px', letterSpacing: '4px', marginTop: '6px', color: '#38bdf8' }}>
                {picks.map(p => (p.matchedCreator ? '●' : '◐')).join('')}
              </div>
              <div style={{ fontSize: '10.5px', color: '#64748b', marginTop: '6px', fontWeight: 700 }}>
                {config.shareUrl}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <button
                type="button"
                onClick={handleCopyWordleGrid}
                style={{
                  height: '46px',
                  borderRadius: '12px',
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.16)',
                  color: '#ffffff',
                  fontSize: '12.5px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px'
                }}
              >
                {copiedGrid ? <Check size={14} color="#34d399" /> : <Copy size={14} />}
                <span>{copiedGrid ? 'Grid Copied!' : 'Copy Chat Grid'}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyWordleGrid}
                style={{
                  height: '46px',
                  borderRadius: '12px',
                  background: 'rgba(56, 189, 248, 0.14)',
                  border: '1px solid rgba(56, 189, 248, 0.35)',
                  color: '#7dd3fc',
                  fontSize: '12.5px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px'
                }}
              >
                <Share2 size={14} />
                <span>Share Story</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                audioRef.current.playThunk();
                trackPullFunnelEvent('bridge_viewed', { city: activeCityKey, archetype: archetype.name });
                setScreen('bridge');
              }}
              style={{
                width: '100%',
                height: '54px',
                borderRadius: '14px',
                border: 'none',
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                color: '#ffffff',
                fontSize: '15px',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                boxShadow: '0 10px 25px rgba(16, 185, 129, 0.35)'
              }}
            >
              <span>Unlock my Vibe Passport</span>
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      )}

      {/* ============================================================
          SCREEN 8.5: EDITORIAL BRIDGE SCREEN (The Pull -> Vibe Passport)
         ============================================================ */}
      {screen === 'bridge' && primaryHotel && (
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: isContainedFrame ? '100%' : '100dvh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            padding: '28px 22px 40px 22px',
            boxSizing: 'border-box',
            backgroundImage: `url(${wantsRooftop ? primaryHotel.rooftopPhoto : primaryHotel.quietPhoto})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(5,8,17,0.3) 0%, rgba(5,8,17,0.65) 45%, rgba(5,8,17,0.97) 100%)'
          }} />

          <div style={{ position: 'relative', zIndex: 2 }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'rgba(16, 185, 129, 0.18)',
              border: '1px solid rgba(52, 211, 153, 0.45)',
              color: '#34d399',
              padding: '5px 12px',
              borderRadius: '999px',
              fontSize: '11px',
              fontWeight: 800,
              letterSpacing: '0.8px',
              marginBottom: '12px'
            }}>
              <Sparkles size={12} /> VIBE PASSPORT UNLOCKED
            </div>

            <h2 style={{ fontSize: '28px', fontWeight: 900, lineHeight: 1.12, margin: '0 0 10px 0', letterSpacing: '-0.02em' }}>
              Your {config.cityName} stay is matched
            </h2>

            <p style={{ fontSize: '14px', color: '#e2e8f0', lineHeight: 1.5, margin: '0 0 18px 0' }}>
              You chose <strong>{picks[3]?.label || 'DEEP QUIET'}</strong> &amp; <strong>{picks[1]?.label || 'GOLDEN 6PM'}</strong>.{' '}
              Here’s why <strong>{primaryHotel.name}</strong> suits your exact rhythm.
            </p>

            {/* 2-Tap Trip Context Chips (Zero typing, powers live rates & B2B intent) */}
            <div style={{
              background: 'rgba(15, 23, 42, 0.88)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(56, 189, 248, 0.3)',
              borderRadius: '16px',
              padding: '14px',
              marginBottom: '14px'
            }}>
              {/* Row 1: When? */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '7px' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#7dd3fc', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
                  When are you thinking?
                </span>
                <span style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 600 }}>
                  {tripContext.checkin}
                </span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '10px' }}>
                {[
                  { id: 'this_weekend', label: 'This Weekend' },
                  { id: 'next_month', label: 'Next Month' },
                  { id: 'in_2_months', label: '2–3 Months' },
                  { id: 'custom', label: 'Pick Date 📅' }
                ].map(w => {
                  const active = tripContext.travelWindow === w.id;
                  return (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => handleSelectWindow(w.id)}
                      style={{
                        background: active ? '#0284c7' : 'rgba(255,255,255,0.07)',
                        border: active ? '1px solid #38bdf8' : '1px solid rgba(255,255,255,0.12)',
                        color: '#ffffff',
                        borderRadius: '999px',
                        padding: '5px 10px',
                        fontSize: '11.5px',
                        fontWeight: 700,
                        cursor: 'pointer'
                      }}
                    >
                      {w.label}
                    </button>
                  );
                })}
              </div>

              {tripContext.travelWindow === 'custom' && (
                <div style={{ marginBottom: '10px' }}>
                  <input
                    type="date"
                    value={tripContext.checkin}
                    onChange={e => handleSelectCustomDate(e.target.value)}
                    style={{
                      width: '100%',
                      boxSizing: 'border-box',
                      background: 'rgba(0,0,0,0.45)',
                      border: '1px solid rgba(56, 189, 248, 0.45)',
                      borderRadius: '8px',
                      padding: '7px 10px',
                      color: '#ffffff',
                      fontSize: '12.5px',
                      fontWeight: 600
                    }}
                  />
                </div>
              )}

              {/* Row 2: Who + Nights */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '7px' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#7dd3fc', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
                  Who’s going?
                </span>
                <div style={{ display: 'flex', gap: '4px' }}>
                  {[1, 2, 3].map(n => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => handleSelectNights(n)}
                      style={{
                        background: tripContext.nights === n ? 'rgba(16, 185, 129, 0.25)' : 'rgba(255,255,255,0.06)',
                        border: tripContext.nights === n ? '1px solid #34d399' : '1px solid rgba(255,255,255,0.1)',
                        color: tripContext.nights === n ? '#6ee7b7' : '#94a3b8',
                        borderRadius: '6px',
                        padding: '2px 7px',
                        fontSize: '10.5px',
                        fontWeight: 800,
                        cursor: 'pointer'
                      }}
                    >
                      {n === 3 ? '3+ nts' : `${n} nt${n > 1 ? 's' : ''}`}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
                {[
                  { id: 'solo', label: 'Solo', guests: 1 },
                  { id: 'couple', label: 'Couple', guests: 2 },
                  { id: 'friends', label: 'Friends', guests: 3 },
                  { id: 'family', label: 'Family', guests: 4 }
                ].map(pt => {
                  const active = tripContext.partyType === pt.id;
                  return (
                    <button
                      key={pt.id}
                      type="button"
                      onClick={() => handleSelectParty(pt.id, pt.guests)}
                      style={{
                        background: active ? '#0284c7' : 'rgba(255,255,255,0.07)',
                        border: active ? '1px solid #38bdf8' : '1px solid rgba(255,255,255,0.12)',
                        color: '#ffffff',
                        borderRadius: '8px',
                        padding: '6px 4px',
                        fontSize: '11.5px',
                        fontWeight: 700,
                        cursor: 'pointer'
                      }}
                    >
                      {pt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                audioRef.current.playThunk();
                savePortableTripContext(tripContext);
                trackPullFunnelEvent('trip_context_captured', {
                  city: activeCityKey,
                  travelWindow: tripContext.travelWindow,
                  checkin: tripContext.checkin,
                  nights: tripContext.nights,
                  partyType: tripContext.partyType,
                  guests: tripContext.guests
                });
                trackPullFunnelEvent('passport_revealed', { city: activeCityKey, archetype: archetype.name });
                trackCoreFunnelEvent('vibe_pull_completed', { city: activeCityKey, archetype: archetype.name, ref: refParam || 'direct' });
                setScreen('credit');
              }}
              style={{
                width: '100%',
                height: '58px',
                borderRadius: '16px',
                border: 'none',
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                color: '#ffffff',
                fontSize: '16px',
                fontWeight: 900,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: '0 12px 30px rgba(16, 185, 129, 0.45)'
              }}
            >
              <span>Reveal my Vibe Passport</span>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* ============================================================
          UNIFIED 1-SCREEN VIBE REVEAL (MERGES ALIGNMENT + ARCHETYPE + MOSAIC WITH 4S PAUSE-ON-TOUCH AUTO-ADVANCE)
         ============================================================ */}
      {screen === 'reveal' && (
        <div
          onPointerDown={() => {
            if (!revealPaused) setRevealPaused(true);
          }}
          style={{
            height: isContainedFrame ? '100%' : '100dvh',
            width: '100%',
            background: 'radial-gradient(circle at 50% 15%, rgba(14, 165, 233, 0.2) 0%, #050811 65%)',
            padding: hasActiveSpotifyBar
              ? (spotifyPlayer?.isDockOpen ? '16px 18px 130px 18px' : '20px 18px 54px 18px')
              : '20px 18px 24px 18px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
            overflow: 'hidden'
          }}
        >
          <div style={{ width: '100%', maxWidth: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            {/* Top Badge */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'rgba(56, 189, 248, 0.14)',
              border: '1px solid rgba(56, 189, 248, 0.38)',
              color: '#7dd3fc',
              fontSize: '10.5px',
              fontWeight: 800,
              letterSpacing: '0.9px',
              textTransform: 'uppercase',
              padding: '4px 11px',
              borderRadius: '999px',
              marginBottom: '12px'
            }}>
              <Sparkles size={12} />
              <span>Your {config.cityName} Vibe Match</span>
            </div>

            {/* Compact 2x2 Mosaic of the User's 4 Chosen Photos */}
            <div style={{
              width: '100%',
              height: 'min(33vh, 235px)',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gridTemplateRows: '1fr 1fr',
              gap: '6px',
              borderRadius: '18px',
              overflow: 'hidden',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              boxShadow: '0 18px 40px rgba(0, 0, 0, 0.55)',
              marginBottom: '16px'
            }}>
              {picks.slice(0, 4).map((p) => (
                <div
                  key={p.stepId}
                  style={{
                    position: 'relative',
                    backgroundImage: `url(${p.photo})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                >
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, rgba(5,8,17,0) 45%, rgba(5,8,17,0.82) 100%)'
                  }} />
                  <span style={{
                    position: 'absolute',
                    bottom: '6px',
                    left: '8px',
                    fontSize: '10px',
                    fontWeight: 900,
                    color: '#ffffff',
                    letterSpacing: '0.5px',
                    textShadow: '0 1px 4px rgba(0,0,0,0.9)'
                  }}>
                    {p.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Archetype Headline */}
            <h2 style={{
              fontSize: 'clamp(22px, 6vw, 28px)',
              fontWeight: 900,
              color: '#ffffff',
              margin: '0 0 6px 0',
              textAlign: 'center',
              lineHeight: 1.15,
              letterSpacing: '-0.02em'
            }}>
              {archetype.name}
            </h2>
            <p style={{
              fontSize: '13px',
              color: '#cbd5e1',
              textAlign: 'center',
              margin: '0 0 14px 0',
              lineHeight: 1.45,
              maxWidth: '340px'
            }}>
              {archetype.tagline || `Your ${config.cityName} stays & local gems are now matched to your vibe.`}
            </p>

            {/* Unified 2-Pill Social Proof Row (Alignment + Dispersion) */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '8px',
              marginBottom: '12px',
              width: '100%'
            }}>
              {!isSoloMode ? (
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                  background: 'rgba(15, 23, 42, 0.85)',
                  border: '1px solid rgba(56, 189, 248, 0.35)',
                  borderRadius: '999px',
                  padding: '5px 12px 5px 6px'
                }}>
                  <img
                    src={config.creator.avatar}
                    alt={config.creator.firstName}
                    style={{ width: '22px', height: '22px', borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <span style={{ fontSize: '12px', fontWeight: 800, color: '#ffffff' }}>
                    {finalMatchPct}% with <span style={{ color: '#7dd3fc' }}>{config.creator.handle}</span>
                  </span>
                </div>
              ) : (
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  background: 'rgba(15, 23, 42, 0.85)',
                  border: '1px solid rgba(56, 189, 248, 0.35)',
                  borderRadius: '999px',
                  padding: '6px 12px',
                  fontSize: '12px',
                  fontWeight: 800,
                  color: '#7dd3fc'
                }}>
                  <ShieldCheck size={13} />
                  <span>Atmosvibe Matched</span>
                </div>
              )}

              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                background: 'rgba(16, 185, 129, 0.14)',
                border: '1px solid rgba(52, 211, 153, 0.38)',
                borderRadius: '999px',
                padding: '6px 12px',
                fontSize: '12px',
                fontWeight: 800,
                color: '#34d399'
              }}>
                <span>{picks[2]?.side === 'left' ? 'Inland Explorer' : 'Waterfront Buzz'}</span>
              </div>
            </div>

            {/* Compact Secondary Share Button (Pauses Auto-Advance) */}
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => {
                setRevealPaused(true);
                handleShareGrid();
              }}
              style={{
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.16)',
                color: copiedGrid ? '#34d399' : '#e2e8f0',
                borderRadius: '999px',
                padding: '7px 14px',
                fontSize: '12px',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              {copiedGrid ? <Check size={13} /> : <Share2 size={13} />}
              <span>{copiedGrid ? 'Vibe Grid Copied ✓' : 'Share My Vibe'}</span>
            </button>
          </div>

          {/* Bottom Thumb-Zone CTA with Smooth 4-Second Progress-Fill Bar */}
          <div style={{ width: '100%', maxWidth: '400px' }}>
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => {
                audioRef.current.playThunk();
                proceedToCompletion();
              }}
              style={{
                position: 'relative',
                overflow: 'hidden',
                width: '100%',
                height: '56px',
                borderRadius: '16px',
                border: '1px solid rgba(52, 211, 153, 0.5)',
                background: 'rgba(6, 78, 59, 0.88)',
                color: '#ffffff',
                fontSize: '15.5px',
                fontWeight: 900,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: '0 12px 30px rgba(16, 185, 129, 0.35)'
              }}
            >
              {/* Smooth Auto-Advance Fill Layer */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                bottom: 0,
                width: `${revealProgressPct}%`,
                background: 'linear-gradient(135deg, #0ea5e9 0%, #10b981 100%)',
                transition: 'width 50ms linear',
                pointerEvents: 'none'
              }} />
              <span style={{ position: 'relative', zIndex: 2 }}>Open My Vibe Passport &amp; Stays</span>
              <ChevronRight size={18} style={{ position: 'relative', zIndex: 2 }} />
            </button>

            <div style={{ textAlign: 'center', fontSize: '11.5px', color: '#94a3b8', marginTop: '8px', fontWeight: 600 }}>
              {revealPaused
                ? 'Paused — tap above whenever you’re ready'
                : `Opening automatically in ${Math.max(1, Math.ceil((100 - revealProgressPct) / 25))}s · tap screen to pause`}
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          SCREEN 9: EXACT NORMAL DESTINATION CHALLENGE CONFIRMATION PAGE (VibePassportModal)
         ============================================================ */}
      {screen === 'credit' && (
        <div style={{ position: 'relative', width: '100%', height: '100dvh', background: '#0b0d10', overflow: 'hidden' }}>
          <iframe
            src={`${config.completionUrl}?checkin=${encodeURIComponent(tripContext.checkin)}&checkout=${encodeURIComponent(tripContext.checkout)}&nights=${tripContext.nights}&guests=${tripContext.guests}&party=${encodeURIComponent(tripContext.partyType)}`}
            title={`${config.cityName} Vibe Passport Confirmation`}
            style={{
              width: '100%',
              height: '100%',
              border: 'none',
              display: 'block',
              background: '#0b0d10'
            }}
            allow="fullscreen; autoplay"
          />
          <button
            type="button"
            onClick={handleStart}
            style={{
              position: 'fixed',
              bottom: '14px',
              left: '14px',
              zIndex: 9999,
              background: 'rgba(15, 23, 42, 0.88)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(56, 189, 248, 0.4)',
              color: '#7dd3fc',
              padding: '7px 12px',
              borderRadius: '999px',
              fontSize: '11.5px',
              fontWeight: 800,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              boxShadow: '0 4px 16px rgba(0,0,0,0.6)'
            }}
          >
            <RotateCcw size={12} /> Replay Vibe Match
          </button>
          <a
            href={returnBasePath}
            onClick={(e) => { e.preventDefault(); navigate(returnBasePath); }}
            style={{
              position: 'fixed',
              bottom: '14px',
              right: '14px',
              zIndex: 9999,
              background: 'linear-gradient(135deg, #0284c7, #10b981)',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              color: '#ffffff',
              padding: '7px 13px',
              borderRadius: '999px',
              fontSize: '11.5px',
              fontWeight: 800,
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              boxShadow: '0 4px 16px rgba(0,0,0,0.6)'
            }}
          >
            <ChevronLeft size={13} /> Back to {config.cityName}
          </a>
        </div>
      )}
    </div>
  );

  if (isDesktopStandalone) {
    return (
      <div
        style={{
          minHeight: '100vh',
          width: '100vw',
          backgroundImage: `linear-gradient(180deg, rgba(5, 11, 20, 0.86) 0%, rgba(5, 11, 20, 0.94) 100%), url(${config.hookBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '16px 20px 84px 20px',
          boxSizing: 'border-box',
          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif'
        }}
      >
        <div
          style={{
            width: '440px',
            maxWidth: '94vw',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '12px'
          }}
        >
          <Link
            to="/"
            style={{
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.1em',
              color: 'rgba(255, 255, 255, 0.88)',
              textDecoration: 'none',
              textTransform: 'uppercase'
            }}
          >
            Travelvrse · {config.cityName}
          </Link>
        </div>

        <div
          style={{
            width: '440px',
            maxWidth: '94vw',
            height: 'min(74vh, 620px)',
            borderRadius: '24px',
            overflow: 'hidden',
            border: '1px solid rgba(255, 255, 255, 0.11)',
            boxShadow: '0 28px 80px rgba(0, 0, 0, 0.65)',
            background: '#080d16'
          }}
        >
          {challengeViewport}
        </div>
      </div>
    );
  }

  return challengeViewport;
}
