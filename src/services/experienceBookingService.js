// Unified Booking Deep-Link & Telemetry Helper for Restaurants, Bars & Tours
// Appends UTM tracking + optional affiliate IDs from Vite env (VITE_DMN_AFFILIATE_ID,
// VITE_OPENTABLE_AFFILIATE_ID, VITE_GYG_PARTNER_ID) and logs click intent to Clarity & Vercel Analytics.

import { trackCoreFunnelEvent } from './vibeIntentTelemetry';

function appendParams(rawUrl, params = {}) {
  try {
    const parsed = new URL(rawUrl);
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && String(v).trim() !== '' && !parsed.searchParams.has(k)) {
        parsed.searchParams.set(k, String(v));
      }
    });
    return parsed.toString();
  } catch {
    return rawUrl;
  }
}

export function buildDiningBookingUrl(booking, { hoodSlug = 'london' } = {}) {
  if (!booking?.url) return null;
  const env = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : {};
  const extra = {
    utm_source: 'travelvrse',
    utm_medium: 'vibe_guide',
    utm_campaign: hoodSlug
  };
  if (booking.provider === 'designmynight' && env.VITE_DMN_AFFILIATE_ID) {
    extra.ref = env.VITE_DMN_AFFILIATE_ID;
  }
  if (booking.provider === 'opentable' && env.VITE_OPENTABLE_AFFILIATE_ID) {
    extra.ref = env.VITE_OPENTABLE_AFFILIATE_ID;
  }
  return appendParams(booking.url, extra);
}

export function buildTourBookingUrl(tour, { hoodSlug = 'london' } = {}) {
  const booking = tour?.booking;
  if (!booking) return null;
  const env = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : {};
  if (booking.directUrl) {
    return appendParams(booking.directUrl, {
      utm_source: 'travelvrse',
      utm_medium: 'vibe_guide',
      utm_campaign: hoodSlug
    });
  }
  const query = booking.query || `${tour?.name || ''} London`;
  const params = {
    q: query,
    utm_source: 'travelvrse',
    utm_medium: 'vibe_guide',
    utm_campaign: hoodSlug
  };
  if (env.VITE_GYG_PARTNER_ID) {
    params.partner_id = env.VITE_GYG_PARTNER_ID;
  }
  return appendParams('https://www.getyourguide.com/s/', params);
}

export function trackDiningBookingClick(venue, { hoodSlug, activeMood = null, activeTrendTag = null } = {}) {
  trackCoreFunnelEvent('restaurant_booking_clicked', {
    neighbourhood: hoodSlug || 'london',
    venue_id: venue?.id || 'unknown',
    venue_name: venue?.name || 'unknown',
    venue_scope: venue?.venueScope || 'hotel',
    provider: venue?.booking?.provider || 'direct',
    active_mood: activeMood || 'none',
    active_trend_tag: activeTrendTag || 'none'
  });
}

export function trackTourBookingClick(tour, { hoodSlug, activeMood = null, activeTrendTag = null } = {}) {
  trackCoreFunnelEvent('tour_booking_clicked', {
    neighbourhood: hoodSlug || 'london',
    tour_id: tour?.id || 'unknown',
    tour_name: tour?.name || 'unknown',
    provider: tour?.booking?.provider || 'getyourguide',
    price: tour?.price || null,
    active_mood: activeMood || 'none',
    active_trend_tag: activeTrendTag || 'none'
  });
}
