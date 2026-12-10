/**
 * Atmosvibe Live Destination Trend Signals (Separated from Canonical Taxonomy)
 *
 * Stores per-destination live observations driven by our 4-pillar Cultural Attention Score (CAS):
 *   Search (30%) + Gemini GEO (30%) + Editorial UK News RSS (20%) + Social Pulse (20%)
 *   (Zero Spotify analytics, zero Reddit.)
 *
 * Powers:
 *   - Unified Top 5 CAS Vibe Filter Bar on Travelvrse destination pages
 *   - Dynamic 6-slot (a -> f) 1/N card re-ranking & telemetry tagging
 *   - Live Beat 04 / 04 Vibe Match showdown (inline & standalone)
 */

import { getCanonicalTagById } from './atmosvibeTrendTaxonomy.js';

export const ATMOSVIBE_TREND_SIGNALS = {
  richmond: {
    destinationId: 'richmond',
    cityName: 'Richmond',
    auditDate: '2026-12-10',
    periodLabel: 'DEC 2026',
    topTrendingTags: [
      {
        tagId: 'parks_green_spaces',
        casScore: 99,
        isPulse: false,
        velocity: 'steady',
        confidence: 'high',
        whisper:
          'Richmond Park’s dawn red deer, Petersham Meadows and Kew Gardens rank #1 across Search, AI, Editorial and Social — start at Richmond Gate before 9am.',
        evidenceSources: ['Google UK Search', 'Gemini GEO', 'UK Editorial', 'Social Pulse'],
        slotPreferences: {
          vibe_gem: 'petersham-meadows-tw9',
          upgraded_stay: 'harbour-hotel-richmond',
          normal_stay: 'the-petersham',
          hotel_onsite: 'petersham-river-terrace',
          tour: 'richmond-park-dawn',
          music: 'calm'
        }
      },
      {
        tagId: 'food_drink_finds',
        casScore: 83,
        isPulse: false,
        velocity: 'rising',
        confidence: 'high',
        whisper:
          'From Tower House’s glass-roofed fire cooking on Bridge Street to Noci, Mignonette Bistro and quiet riverside pubs, Richmond’s dining scene is surging.',
        evidenceSources: ['Google UK Search', 'Gemini GEO', 'Olive Magazine', 'Social Pulse'],
        slotPreferences: {
          vibe_gem: 'tower-house-tw9',
          upgraded_stay: 'the-petersham',
          normal_stay: 'the-orange-tree',
          hotel_onsite: 'richmond-hill-conservatory',
          tour: 'richmond-beyond-screen',
          music: 'buzz'
        }
      },
      {
        tagId: 'seasonal_walks_views',
        casScore: 56,
        isPulse: true,
        velocity: 'rising',
        confidence: 'high',
        whisper:
          'Christmas at Kew’s 3km light trail (through 3 Jan) and winter dusk views from Richmond Hill are leading December demand — pair with a quiet hilltop or river stay.',
        evidenceSources: ['Google UK Search', 'Kew Gardens', 'Time Out', 'Social Pulse'],
        slotPreferences: {
          vibe_gem: 'petersham-meadows-tw9',
          upgraded_stay: 'the-petersham',
          normal_stay: 'harbour-hotel-richmond',
          hotel_onsite: 'petersham-river-terrace',
          tour: 'christmas-at-kew-trail',
          music: 'calm'
        }
      },
      {
        tagId: 'hidden_gems',
        casScore: 46,
        isPulse: true,
        velocity: 'rising',
        confidence: 'high',
        whisper:
          'Paved Court and Peggy Jean’s river barge are peaking on social feeds — pair them with quieter Brewers Lane and The Coach & Horses just 60 metres across the Green.',
        evidenceSources: ['Social Pulse', 'Gemini GEO', 'Visit Richmond'],
        slotPreferences: {
          vibe_gem: 'paved-court-tw9',
          upgraded_stay: 'the-petersham',
          normal_stay: 'the-orange-tree',
          hotel_onsite: 'richmond-hill-conservatory',
          tour: 'richmond-beyond-screen',
          music: 'buzz'
        }
      },
      {
        tagId: 'festivals_local_markets',
        casScore: 43,
        isPulse: true,
        velocity: 'rising',
        confidence: 'high',
        whisper:
          'Richmond Artisan Market at Heron Square (every December weekend) and Hampton Court Palace Festive Fayre are driving a sharp December UK search spike.',
        evidenceSources: ['Google UK Search', 'MyRichmond', 'Social Pulse'],
        slotPreferences: {
          vibe_gem: 'heron-square-market-tw9',
          upgraded_stay: 'the-petersham',
          normal_stay: 'the-orange-tree',
          hotel_onsite: 'richmond-hill-conservatory',
          tour: 'richmond-beyond-screen',
          music: 'buzz'
        }
      }
    ],
    // Live Beat 04 / 04 for Vibe Match: Real 4-pillar CAS December showdown
    liveBeat04: {
      beatLabel: '04 / 04 · Live Dec 2026',
      storyWhisper: 'How would you rather spend your Richmond weekend?',
      category: 'atmosphere_rhythm',
      left: {
        id: 'kew_winter_lights',
        label: 'WINTER LIGHTS',
        subLabel: 'Christmas at Kew',
        whisper: '3km illuminated trail, glowing arches and evening buzz across Kew Gardens.',
        photo: '/seasonal/richmond/kew-winter-lights.jpg',
        soundProfile: 'golden',
        crowdPct: 54,
        subCategory: 'seasonal_walks_views',
        trendTagId: 'seasonal_walks_views',
        dispersionType: 'temporal_dispersion',
        vectorDelta: { diurnalPeak: +18, culturalDepth: +16 }
      },
      right: {
        id: 'festive_artisan_markets',
        label: 'FESTIVE MARKETS',
        subLabel: 'Heron Square & Hampton Court',
        whisper: 'Weekend artisan stalls, mulled wine, independent makers and festive riverside energy.',
        photo: '/seasonal/richmond/richmond-festive-market.jpg',
        soundProfile: 'courtyard',
        crowdPct: 46,
        subCategory: 'festivals_local_markets',
        trendTagId: 'festivals_local_markets',
        dispersionType: 'spatial_dispersion',
        vectorDelta: { dispersion: +18, culturalDepth: +12 }
      }
    },
    // Clean 1-to-1 handoff from all 8 Beat 01–04 choices -> Top 5 CAS Filter Pills
    beatChoiceToTrendTag: {
      deer_park: 'parks_green_spaces',
      georgian_green: 'hidden_gems',
      towpath_dawn: 'parks_green_spaces',
      hilltop_dusk: 'seasonal_walks_views',
      paved_court: 'hidden_gems',
      river_terraces: 'food_drink_finds',
      kew_winter_lights: 'seasonal_walks_views',
      festive_artisan_markets: 'festivals_local_markets'
    }
  }
};

export function getDestinationTrendSignal(slug) {
  const signal = ATMOSVIBE_TREND_SIGNALS[slug];
  if (!signal) return null;
  return {
    ...signal,
    topTrendingTags: signal.topTrendingTags.map((item) => ({
      ...item,
      tag: getCanonicalTagById(item.tagId)
    }))
  };
}
