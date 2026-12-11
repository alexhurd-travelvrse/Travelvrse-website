/**
 * Vercel Serverless Function: /api/atmosvibe-intent
 * Captures verified, anonymised `atmosvibe.intent.v1` traveller intent payloads
 * from Vibe Match & Vibe Walk sessions and serves live aggregated demand vectors
 * for the Atmosvibe B2B Intelligence Dashboard.
 *
 * Optional persistent store:
 *  - If UPSTASH_REDIS_REST_URL & UPSTASH_REDIS_REST_TOKEN are set in Vercel Env,
 *    persists every record durably to Redis.
 *  - Otherwise keeps a warm in-memory ring buffer per region (and the client mirrors
 *    to localStorage so live demos always show instant real-time updates).
 */

const memoryStore = new Map(); // neighbourhoodId -> Array<record>
const ipRateWindows = new Map(); // ip -> Array<timestampMs>
const MAX_RECORDS = 500;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000; // 1 hour
const MAX_WRITES_PER_IP_PER_HOUR = 60;

const ALLOWED_DECK_EVENTS = new Set([
  'vibe_tile_select',
  'card_swap',
  'card_like',
  'card_save',
  'inline_vibe_match_complete',
  'view_availability',
  'add_dates',
  'booking_click',
  'completed_booking',
  'vibe_match_complete'
]);

function normaliseNeighbourhoodId(raw) {
  const clean = String(raw || 'south-bank')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-_]/g, '');
  if (clean === 'southbank' || clean === 'south_bank' || clean === 'south-bank') return 'south-bank';
  if (clean === 'fulham' || clean === 'putney' || clean === 'fulham_putney') return 'fulham-putney';
  if (clean === 'borough' || clean === 'bermondsey' || clean === 'borough_bermondsey') return 'borough-bermondsey';
  return clean || 'south-bank';
}

const BOT_UA_RE = /(bot|crawler|spider|headless|playwright|puppeteer|selenium|phantomjs|webdriver|curl|wget|python-requests|httpclient|scrapy|gptbot|oai-searchbot|perplexitybot|claudebot|anthropic-ai)/i;
const ALLOWED_ORIGIN_RE = /^https?:\/\/((www\.)?travelvrse\.com|([a-z0-9-]+\.)?vercel\.app|localhost(:\d+)?|127\.0\.0\.1(:\d+)?)$/i;

function getClientIp(req) {
  const xff = req.headers?.['x-forwarded-for'];
  if (typeof xff === 'string' && xff.length > 0) {
    return xff.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function isAllowedOrigin(req) {
  const origin = req.headers?.origin || '';
  const referer = req.headers?.referer || '';
  if (origin && ALLOWED_ORIGIN_RE.test(origin)) return true;
  if (referer) {
    try {
      const refOrigin = new URL(referer).origin;
      if (ALLOWED_ORIGIN_RE.test(refOrigin)) return true;
    } catch {
      return false;
    }
  }
  return false;
}

function checkRateLimit(ip) {
  const now = Date.now();
  const prev = (ipRateWindows.get(ip) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (prev.length >= MAX_WRITES_PER_IP_PER_HOUR) {
    ipRateWindows.set(ip, prev);
    return false;
  }
  prev.push(now);
  ipRateWindows.set(ip, prev);
  return true;
}

function evaluateHumanVerification(req, body) {
  const ua = String(req.headers?.['user-agent'] || '');
  const signals = body?.verification?.humanSignals || {};
  const reasons = [];

  if (!ua || BOT_UA_RE.test(ua)) reasons.push('bot_user_agent');
  if (signals.webdriverDetected === true) reasons.push('webdriver_detected');
  if (signals.allTrusted === false) reasons.push('untrusted_pointer_event');
  if (typeof signals.minDecisionMs === 'number' && signals.minDecisionMs < 250) reasons.push('subhuman_step_speed');
  if (typeof body?.verification?.avgDecisionMs === 'number' && body.verification.avgDecisionMs < 450) {
    reasons.push('subhuman_avg_speed');
  }
  if (
    typeof signals.decisionVarianceMs === 'number' &&
    signals.decisionVarianceMs < 15 &&
    Number(body?.verification?.avgDecisionMs || 0) < 1500
  ) {
    reasons.push('robotic_timing_variance');
  }

  return {
    verificationStatus: reasons.length === 0 ? 'verified_human' : 'suspected_agent',
    reasons
  };
}

async function persistToUpstash(neighbourhoodId, record) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return false;

  try {
    const key = `atmosvibe:intent:${neighbourhoodId}`;
    await fetch(`${url}/lpush/${encodeURIComponent(key)}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify([JSON.stringify(record)])
    });
    await fetch(`${url}/ltrim/${encodeURIComponent(key)}/0/${MAX_RECORDS - 1}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` }
    });
    return true;
  } catch {
    return false;
  }
}

async function readFromUpstash(neighbourhoodId) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;

  try {
    const key = `atmosvibe:intent:${neighbourhoodId}`;
    const res = await fetch(`${url}/lrange/${encodeURIComponent(key)}/0/${MAX_RECORDS - 1}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (!Array.isArray(data?.result)) return null;
    return data.result
      .map((item) => {
        try {
          return JSON.parse(item);
        } catch {
          return null;
        }
      })
      .filter(Boolean);
  } catch {
    return null;
  }
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'POST') {
    try {
      // Layer 1: Same-origin enforcement (crawlers can GET pages, but only real site sessions can POST intent)
      if (!isAllowedOrigin(req)) {
        return res.status(403).json({ ok: false, error: 'Forbidden origin' });
      }

      const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
      const neighbourhoodId = normaliseNeighbourhoodId(
        body?.location?.neighbourhoodId || body?.neighbourhoodId || body?.neighbourhoodSlug || body?.cityKey || 'south-bank'
      );

      const eventType = typeof body.eventType === 'string' ? body.eventType.slice(0, 64) : 'vibe_match_complete';
      const hasVibeVector = Boolean(body.vibeVector && typeof body.vibeVector === 'object');
      const isAllowedDeckEvent = ALLOWED_DECK_EVENTS.has(eventType);

      if (!hasVibeVector && !isAllowedDeckEvent) {
        return res.status(400).json({ ok: false, error: 'Missing vibeVector or recognised eventType in atmosvibe.intent.v1 payload' });
      }

      // Layer 2 & 3: Silent behavioral/kinematic verification & quarantine (zero CAPTCHA friction for humans)
      const humanCheck = evaluateHumanVerification(req, body);
      if (humanCheck.verificationStatus === 'suspected_agent') {
        return res.status(200).json({
          ok: true,
          quarantined: true,
          verificationStatus: 'suspected_agent'
        });
      }

      // Layer 4: Per-IP sliding-window rate limit (max 60 verified write-backs / IP / hour)
      const clientIp = getClientIp(req);
      if (!checkRateLimit(clientIp)) {
        return res.status(429).json({
          ok: false,
          error: 'Rate limit exceeded for this IP. Try again later.'
        });
      }

      const record = {
        schemaVersion: body.schemaVersion || 'atmosvibe.intent.v1',
        eventId: body.eventId || `av_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
        timestamp: body.timestamp || new Date().toISOString(),
        eventType,
        verificationStatus: 'verified_human',
        location: {
          neighbourhoodId,
          city: body?.location?.city || 'london',
          neighbourhood: body?.location?.neighbourhood || neighbourhoodId,
          postcode: body?.location?.postcode || null
        },
        tier: body.tier || 'tier1_solo',
        attribution: {
          source: body?.attribution?.source || 'direct',
          creatorHandle: body?.attribution?.creatorHandle || null,
          partnerId: body?.attribution?.partnerId || null
        },
        vibeVector: hasVibeVector ? body.vibeVector : null,
        archetype: body.archetype || null,
        interaction: {
          activeTrendTag: body?.activeTrendTag || body?.interaction?.activeTrendTag || null,
          slot: body?.slot || body?.interaction?.slot || null,
          entityId: body?.entityId || body?.interaction?.entityId || null,
          entityName: body?.entityName || body?.interaction?.entityName || null,
          fromEntityId: body?.fromEntityId || body?.interaction?.fromEntityId || null,
          fromEntityName: body?.fromEntityName || body?.interaction?.fromEntityName || null,
          liked: typeof body?.liked === 'boolean' ? body.liked : (typeof body?.interaction?.liked === 'boolean' ? body.interaction.liked : null),
          picks: body?.picks || body?.interaction?.picks || null
        },
        dispersionSignal: {
          willingToDisperse: Boolean(body?.dispersionSignal?.willingToDisperse),
          selectedCorridors: Array.isArray(body?.dispersionSignal?.selectedCorridors)
            ? body.dispersionSignal.selectedCorridors.slice(0, 6)
            : []
        },
        categorySignals: Array.isArray(body.categorySignals) ? body.categorySignals.slice(0, 8) : [],
        tripIntent: body.tripIntent || null,
        verification: {
          avgDecisionMs: Number(body?.verification?.avgDecisionMs) || 2200,
          dragIntensityAvg: Number(body?.verification?.dragIntensityAvg) || 0.78,
          vibeWalkStarted: Boolean(body?.verification?.vibeWalkStarted),
          hotelClicked: body?.verification?.hotelClicked || null
        }
      };

      // Update warm memory buffer
      const list = memoryStore.get(neighbourhoodId) || [];
      list.unshift(record);
      if (list.length > MAX_RECORDS) list.length = MAX_RECORDS;
      memoryStore.set(neighbourhoodId, list);

      const persisted = await persistToUpstash(neighbourhoodId, record);

      return res.status(200).json({
        ok: true,
        eventId: record.eventId,
        persistedToStore: persisted,
        count: list.length
      });
    } catch (err) {
      return res.status(400).json({ ok: false, error: err?.message || 'Invalid intent payload' });
    }
  }

  if (req.method === 'GET') {
    const neighbourhoodId = normaliseNeighbourhoodId(req.query?.neighbourhood || 'south-bank');

    const persistedRecords = await readFromUpstash(neighbourhoodId);
    const records = persistedRecords || memoryStore.get(neighbourhoodId) || [];

    return res.status(200).json({
      ok: true,
      neighbourhoodId,
      storageMode: persistedRecords ? 'upstash_redis' : 'edge_memory',
      totalLiveSessions: records.length,
      records: records.slice(0, 200)
    });
  }

  return res.status(405).json({ ok: false, error: 'Method not allowed' });
}
