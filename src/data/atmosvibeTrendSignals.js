/**
 * Atmosvibe Live Destination Trend Signals (Separated from Canonical Taxonomy)
 *
 * Stores per-destination live observations, Top 3 Trending Vibes for playback,
 * dynamic 6-slot (a -> f) item ranking maps, and live Beat 04 Vibe Match showdowns.
 *
 * Note: Richmond (TW9) is our first live proof-of-concept harvest (Dec 2026),
 * compiled strictly from editorial, venue calendars, hospitality and public web/TikTok signals
 * (excluding Spotify analytics and Reddit).
 */

import { getCanonicalTagById } from './atmosvibeTrendTaxonomy.js';

export const ATMOSVIBE_TREND_SIGNALS = {
  richmond: {
    destinationId: 'richmond',
    cityName: 'Richmond',
    auditDate: '2026-12-08',
    periodLabel: 'DEC 2026',
    topTrendingTags: [
      {
        tagId: 'seasonal_walks_views',
        velocity: 'rising',
        confidence: 'high',
        whisper:
          'Christmas at Kew’s 3km light trail is drawing evening crowds — here is the verified Richmond pairing that balances the lights with a quiet riverside stay.',
        evidenceSources: ['Time Out', 'Kew Gardens', 'MyRichmond'],
        // Maps each fixed Confirmation Board slot (a -> f) to preferred item ID (or moodKey for music)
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
        tagId: 'new_noteworthy',
        velocity: 'rising',
        confidence: 'high',
        whisper:
          'Tower House on Bridge Street, Noci’s handmade pasta on Hill Rise and Michelin Bib Gourmand Mignonette have turned Richmond into a serious dining destination.',
        evidenceSources: ['Olive Magazine', 'SquareMeal', 'Richmond Online'],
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
        tagId: 'viral_spots_hidden_gems',
        velocity: 'rising',
        confidence: 'high',
        whisper:
          'Ted Lasso’s Paved Court and Peggy Jean’s riverside barge are peaking on social feeds — pair them with quieter Brewers Lane and The Coach & Horses 60 metres away.',
        evidenceSources: ['TikTok', 'Visit Richmond', 'Richmond Online'],
        slotPreferences: {
          vibe_gem: 'paved-court-tw9',
          upgraded_stay: 'the-petersham',
          normal_stay: 'the-orange-tree',
          hotel_onsite: 'richmond-hill-conservatory',
          tour: 'richmond-beyond-screen',
          music: 'buzz'
        }
      }
    ],
    // Live Beat 04 / 04 for Vibe Match: Hype vs. Intent seasonal showdown
    liveBeat04: {
      beatLabel: '04 / 04 · Live Dec 2026',
      storyWhisper: 'How would you rather spend your Richmond evening?',
      category: 'atmosphere_rhythm',
      left: {
        id: 'kew_winter_lights',
        label: 'WINTER LIGHTS',
        subLabel: 'Christmas at Kew',
        whisper: '3km illuminated trail, glowing arches and evening buzz across Kew Gardens.',
        photo: '/media/london/richmond/b2-right.jpg',
        trendTagId: 'seasonal_walks_views',
        dispersionType: 'temporal_dispersion',
        vectorDelta: { diurnalPeak: +18, culturalDepth: +16 }
      },
      right: {
        id: 'tower_house_fire',
        label: 'RIVERSIDE FIRE',
        subLabel: 'Tower House & Towpath',
        whisper: 'New glass-roofed Mediterranean fire cooking and a quiet riverside walk home.',
        photo: '/media/london/richmond/b4-right.jpg',
        trendTagId: 'new_noteworthy',
        dispersionType: 'spatial_dispersion',
        vectorDelta: { designEdge: +16, acousticCalm: +14 }
      }
    },
    // Maps Beat 01–04 choice IDs to their canonical Vibe Trend Tag ID for instant handoff
    beatChoiceToTrendTag: {
      deer_park: 'seasonal_walks_views',
      georgian_green: 'viral_spots_hidden_gems',
      towpath_dawn: 'seasonal_walks_views',
      hilltop_dusk: 'seasonal_walks_views',
      paved_court: 'viral_spots_hidden_gems',
      river_terraces: 'new_noteworthy',
      kew_winter_lights: 'seasonal_walks_views',
      tower_house_fire: 'new_noteworthy'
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
