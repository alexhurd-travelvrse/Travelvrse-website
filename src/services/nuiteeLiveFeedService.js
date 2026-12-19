/**
 * Live Nuitée (LiteAPI v3.0) Content, Photo Re-Ranker & Rate Feed Service
 * Powered by Sandbox Key: sand_71a1ef1d-0412-402f-9585-2e1d190eebb7
 *
 * Connects the South Bank V2 Demo (/demo & /demo/southbank) directly to:
 * 1. GET  https://api.liteapi.travel/v3.0/data/hotel?hotelId=... (Live Nuitée hotelImages & room photos + OTA Clutter Filter)
 * 2. POST https://api.liteapi.travel/v3.0/hotels/rates          (Live GBP retail rates, SSP, offerIds & CUG Finisher Stay Credits)
 * 3. POST https://api.liteapi.travel/v3.0/rates/prebook         (Live Nuitée prebook session & prebookId generation)
 * 4. GET  https://api.liteapi.travel/v3.0/data/places           (Live Nuitée South Bank SE1 place & geo entity resolution)
 */

const LITEAPI_BASE_URL = 'https://api.liteapi.travel/v3.0';
const LITEAPI_BOOK_URL = 'https://book.liteapi.travel/v3.0';
const DEFAULT_SANDBOX_KEY = 'sand_71a1ef1d-0412-402f-9585-2e1d190eebb7';
export const DEFAULT_NUITEE_STOREFRONT_URL = 'https://travelvrse.nuitee.link';
export const PUBLIC_NUITEE_MARGIN_PCT = 10;

export function getNuiteeStorefrontBaseUrl() {
    try {
        const raw =
            typeof import.meta !== 'undefined' && import.meta && import.meta.env
                ? import.meta.env.VITE_NUITEE_STOREFRONT_URL
                : undefined;
        if (raw && String(raw).trim()) {
            return String(raw).trim().replace(/\/+$/, '');
        }
    } catch (_) {
        // ignore
    }
    return DEFAULT_NUITEE_STOREFRONT_URL;
}

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function addDaysUtc(isoDate, days) {
    const [y, m, d] = isoDate.split('-').map(Number);
    return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

function encodeBase64Utf8(str) {
    if (typeof btoa === 'function') {
        return btoa(str);
    }
    if (typeof Buffer !== 'undefined') {
        return Buffer.from(str, 'utf8').toString('base64');
    }
    return '';
}

export function buildNuiteeStorefrontUrl({
    nuiteeHotelId,
    checkin,
    checkout,
    nights = 2,
    adults = 2,
    currency = 'GBP',
    language = 'en',
    baseUrl
} = {}) {
    const base = String(baseUrl || getNuiteeStorefrontBaseUrl()).trim().replace(/\/+$/, '');
    const safeNights = Math.max(1, Number(nights) || 2);
    const todayUtc = new Date().toISOString().slice(0, 10);

    const safeCheckin =
        checkin && ISO_DATE_RE.test(String(checkin)) && String(checkin) >= todayUtc
            ? String(checkin)
            : getDefaultSouthBankDates(28, safeNights).checkin;

    const safeCheckout =
        checkout && ISO_DATE_RE.test(String(checkout)) && String(checkout) > safeCheckin
            ? String(checkout)
            : addDaysUtc(safeCheckin, safeNights);

    const safeAdults = Math.max(1, Math.min(8, Number(adults) || 2));
    const occupancies = encodeBase64Utf8(JSON.stringify([{ adults: safeAdults }]));

    const params = new URLSearchParams({
        checkin: safeCheckin,
        checkout: safeCheckout,
        occupancies,
        currency: String(currency || 'GBP').toUpperCase(),
        language: String(language || 'en').toLowerCase()
    });

    const cleanId = String(nuiteeHotelId || '').trim();
    if (cleanId) {
        return `${base}/hotels/${encodeURIComponent(cleanId)}?${params.toString()}`;
    }
    return `${base}/?${params.toString()}`;
}

export function getLiteApiKey() {
    try {
        if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_LITEAPI_KEY) {
            return import.meta.env.VITE_LITEAPI_KEY;
        }
    } catch (_) {
        // ignore
    }
    return DEFAULT_SANDBOX_KEY;
}

function shouldUseServerProxy() {
    return typeof window !== 'undefined';
}

async function callNuiteeApi(endpoint, { method = 'GET', query = {}, body = null } = {}) {
    // 1. Production (/api/nuitee Vercel function) & local Vite dev/preview middleware
    if (shouldUseServerProxy()) {
        try {
            const params = new URLSearchParams({ endpoint, ...query });
            const res = await fetch(`/api/nuitee?${params.toString()}`, {
                method,
                headers: {
                    accept: 'application/json',
                    ...(method === 'POST' ? { 'content-type': 'application/json' } : {})
                },
                ...(method === 'POST' && body ? { body: JSON.stringify(body) } : {})
            });
            const json = await res.json().catch(() => null);
            const publicKeyMode = res.headers.get('x-nuitee-mode') || 'live';
            if (res.ok && json) {
                return { ok: true, json, mode: 'live-proxy', publicKeyMode };
            }
            const host = window.location.hostname;
            const isLocalhost = host === 'localhost' || host === '127.0.0.1';
            if (!(isLocalhost && (res.status === 404 || !json))) {
                return { ok: false, json, mode: 'live-proxy', publicKeyMode, status: res.status };
            }
        } catch (_) {
            // Fall back to sandbox below if proxy unavailable
        }
    }

    // 2. Local dev / fallback: call LiteAPI directly using sandbox key
    const apiKey = getLiteApiKey();
    const qs = new URLSearchParams(query).toString();
    const isBookHost = endpoint === 'rates/prebook' || endpoint === 'rates/book';
    const base = isBookHost ? LITEAPI_BOOK_URL : LITEAPI_BASE_URL;
    const url = `${base}/${endpoint}${qs ? `?${qs}` : ''}`;
    const res = await fetch(url, {
        method,
        headers: {
            'X-API-Key': apiKey,
            accept: 'application/json',
            ...(method === 'POST' ? { 'content-type': 'application/json' } : {})
        },
        ...(method === 'POST' && body ? { body: JSON.stringify(body) } : {})
    });
    const json = await res.json().catch(() => null);
    const publicKeyMode = apiKey.startsWith('prod_') ? 'live' : 'sandbox';
    if (!res.ok) return { ok: false, json, mode: 'sandbox', publicKeyMode, status: res.status };
    return { ok: true, json, mode: 'sandbox', publicKeyMode };
}

/**
 * Canonical mapping between Travelvrse South Bank Demo Hotel IDs and real Nuitée LiteAPI v3.0 hotelIds
 */
export const SOUTHBANK_NUITEE_HOTEL_MAP = {
    'sea-containers': 'lp73eb3',
    'bankside-autograph': 'lpfc870',
    'hoxton-southwark': 'lp20e425',
    'citizenm-bankside': 'lp70f2e'
};

export const NUITEE_ID_TO_DEMO_ID = {
    lp73eb3: 'sea-containers',
    lpfc870: 'bankside-autograph',
    lp20e425: 'hoxton-southwark',
    lp70f2e: 'citizenm-bankside'
};

/**
 * Compute valid future check-in / check-out dates (respecting LiteAPI server clock in Nov 2026+)
 */
export function getDefaultSouthBankDates(daysAhead = 28, nights = 2) {
    const baseMs = Math.max(Date.now(), new Date('2026-11-15T12:00:00Z').getTime());
    const checkinDate = new Date(baseMs + daysAhead * 86400000);
    const checkoutDate = new Date(baseMs + (daysAhead + nights) * 86400000);
    return {
        checkin: checkinDate.toISOString().slice(0, 10),
        checkout: checkoutDate.toISOString().slice(0, 10),
        nights
    };
}

/**
 * Analyze raw Nuitée `/v3.0/data/hotel` `hotelImages` array to count & filter out OTA clutter
 * (bathrooms, meeting rooms, conference tables, banquet halls, elevators) and promote Vibe Hero shots.
 */
export function analyzeNuiteePhotoFeed(hotelId, hotelData, fallbackNuiteeImages) {
    const images = Array.isArray(hotelData?.hotelImages) ? hotelData.hotelImages : [];
    const rooms = Array.isArray(hotelData?.rooms) ? hotelData.rooms : [];

    if (images.length === 0) {
        return fallbackNuiteeImages;
    }

    let bathroomCount = 0;
    let meetingCount = 0;
    let banquetCount = 0;
    let corridorOrFacilityCount = 0;

    images.forEach((img) => {
        const cap = (img.caption || '').toLowerCase();
        if (cap.includes('bathroom') || cap.includes('toilet') || cap.includes('shower') || cap.includes('sink')) {
            bathroomCount += 1;
        } else if (cap.includes('meeting') || cap.includes('conference') || cap.includes('boardroom')) {
            meetingCount += 1;
        } else if (cap.includes('banquet') || cap.includes('ballroom')) {
            banquetCount += 1;
        } else if (cap.includes('fitness') || cap.includes('gym') || cap.includes('corridor') || cap.includes('hallway')) {
            corridorOrFacilityCount += 1;
        }
    });

    const totalClutter = bathroomCount + meetingCount + banquetCount + corridorOrFacilityCount;
    const categoryParts = [];
    if (bathroomCount > 0) categoryParts.push(`${bathroomCount} Bathroom Shots`);
    if (meetingCount > 0) categoryParts.push(`${meetingCount} Meeting Rooms`);
    if (banquetCount > 0) categoryParts.push(`${banquetCount} Banquet Hall${banquetCount > 1 ? 's' : ''}`);
    if (corridorOrFacilityCount > 0) categoryParts.push(`${corridorOrFacilityCount} Gym/Corridor Shots`);

    return {
        ...fallbackNuiteeImages,
        totalRawCount: images.length,
        totalRoomsCatalogCount: rooms.length,
        filteredClutterCount: totalClutter > 0 ? totalClutter : fallbackNuiteeImages.filteredClutterCount,
        filteredCategories:
            categoryParts.length > 0 ? categoryParts.join(', ') : fallbackNuiteeImages.filteredCategories,
        liveSyncedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    };
}

/**
 * Fetch live Nuitée hotel content (`/v3.0/data/hotel`), live rates (`/v3.0/hotels/rates`),
 * and live South Bank places (`/v3.0/data/places`) for all 4 South Bank demo properties.
 */
export async function fetchLiveSouthBankNuiteeFeeds(customDates = null, guestNationality = 'GB') {
    const { checkin, checkout, nights } = customDates || getDefaultSouthBankDates(28, 2);
    const hotelIds = Object.values(SOUTHBANK_NUITEE_HOTEL_MAP);

    try {
        // 1. Fetch live /v3.0/hotels/rates for all 4 South Bank hotels (via /api/nuitee in prod)
        const ratesPromise = callNuiteeApi('hotels/rates', {
            method: 'POST',
            body: {
                hotelIds,
                checkin,
                checkout,
                currency: 'GBP',
                guestNationality: guestNationality || 'GB',
                margin: 0,
                occupancies: [{ adults: 2 }],
                maxRatesPerHotel: 15
            }
        }).catch(() => ({ ok: false, json: null, mode: 'sandbox' }));

        // 2. Fetch live /v3.0/data/hotel content & photo galleries in parallel
        const hotelDetailsPromises = hotelIds.map((hId) =>
            callNuiteeApi('data/hotel', {
                method: 'GET',
                query: { hotelId: hId }
            }).then((r) => (r.ok ? r.json : null)).catch(() => null)
        );

        // 3. Fetch live /v3.0/data/places for South Bank London SE1
        const placesPromise = callNuiteeApi('data/places', {
            method: 'GET',
            query: { textQuery: 'South Bank London' }
        }).then((r) => (r.ok ? r.json : null)).catch(() => null);

        const [ratesCall, placesRes, ...detailsList] = await Promise.all([
            ratesPromise,
            placesPromise,
            ...hotelDetailsPromises
        ]);
        const ratesRes = ratesCall?.ok ? ratesCall.json : null;
        const apiMode = ratesCall?.mode || 'sandbox';

        const detailsByNuiteeId = {};
        detailsList.forEach((item, idx) => {
            const hId = hotelIds[idx];
            if (item && item.data) {
                detailsByNuiteeId[hId] = item.data;
            }
        });

        const ratesByNuiteeId = {};
        if (ratesRes && Array.isArray(ratesRes.data)) {
            ratesRes.data.forEach((hotelRateObj) => {
                if (hotelRateObj && hotelRateObj.hotelId) {
                    ratesByNuiteeId[hotelRateObj.hotelId] = hotelRateObj;
                }
            });
        }

        const hotelUpdatesByDemoId = {};

        Object.entries(SOUTHBANK_NUITEE_HOTEL_MAP).forEach(([demoId, nuiteeId]) => {
            const detail = detailsByNuiteeId[nuiteeId];
            const rateEntry = ratesByNuiteeId[nuiteeId];
            const roomTypes = Array.isArray(rateEntry?.roomTypes) ? rateEntry.roomTypes : [];

            // Pick a clean representative room offer + vibe-specific room options
            let chosenOffer = null;
            let roomOptionsByPreference = {};

            if (roomTypes.length > 0) {
                const sorted = [...roomTypes].filter(
                    (rt) => rt?.offerRetailRate?.amount && rt?.rates?.[0]?.name
                ).sort((a, b) => a.offerRetailRate.amount - b.offerRetailRate.amount);

                chosenOffer = sorted[0] || roomTypes[0];

                const formatOffer = (rt, matchReason) => {
                    if (!rt) return null;
                    const totRetail = Number(rt.offerRetailRate?.amount || 0);
                    const totSsp = Number(rt.suggestedSellingPrice?.amount || totRetail * 1.12);
                    const ntRetail = Math.max(120, Math.round(totRetail / Math.max(1, nights)));
                    const ntSsp = Math.max(ntRetail + 12, Math.round(totSsp / Math.max(1, nights)));
                    const finCredit = Math.max(15, Math.round(ntRetail * 0.08));
                    return {
                        roomName: rt.rates?.[0]?.name || 'Standard Double Room',
                        boardName: rt.rates?.[0]?.boardName || 'Room Only',
                        offerId: rt.offerId,
                        nightlyRetailGbp: ntRetail,
                        nightlySspGbp: ntSsp,
                        finisherCreditGbp: finCredit,
                        nuiteeChallengeRate: ntRetail - finCredit,
                        cancellationTag: rt.rates?.[0]?.cancellationPolicies?.refundableTag || 'RFN',
                        matchReason
                    };
                };

                const viewOrRiver = sorted.find((rt) => /river|view|balcony|skyline|terrace|deluxe|executive/i.test(rt.rates?.[0]?.name || '')) || sorted[Math.min(1, sorted.length - 1)];
                const studioOrDesign = sorted.find((rt) => /studio|superior|king|biggy|design|corner/i.test(rt.rates?.[0]?.name || '')) || sorted[Math.min(1, sorted.length - 1)];
                const quietOrBreakfast = sorted.find((rt) => /courtyard|quiet|breakfast|queen|standard/i.test(`${rt.rates?.[0]?.name || ''} ${rt.rates?.[0]?.boardName || ''}`)) || sorted[0];

                roomOptionsByPreference = {
                    standard_entry: formatOffer(chosenOffer, 'Lowest Entry Rate'),
                    quiet_sanctuary: formatOffer(quietOrBreakfast, 'Matched to Sleep ≤36dB / Morning Sanctuary Profile'),
                    design_studio: formatOffer(studioOrDesign, 'Matched to Tate / Cultural Design Profile'),
                    social_view: formatOffer(viewOrRiver, 'Matched to Rooftop / After-Dark Pulse Profile'),
                    long_haul_comfort: formatOffer(studioOrDesign || viewOrRiver, 'Matched to Long-Haul King / Space Priority')
                };
            }

            let nightlyRetailGbp = null;
            let nightlySspGbp = null;
            let finisherCreditGbp = null;
            let nuiteeChallengeRate = null;
            let liveRoomName = null;
            let liveBoardName = null;
            let liveOfferId = null;
            let cancellationTag = null;

            if (chosenOffer) {
                const totalRetail = Number(chosenOffer.offerRetailRate?.amount || 0);
                const totalSsp = Number(chosenOffer.suggestedSellingPrice?.amount || totalRetail * 1.12);
                nightlyRetailGbp = Math.max(120, Math.round(totalRetail / Math.max(1, nights)));
                nightlySspGbp = Math.max(nightlyRetailGbp + 12, Math.round(totalSsp / Math.max(1, nights)));
                finisherCreditGbp = Math.max(15, Math.round(nightlyRetailGbp * 0.08));
                nuiteeChallengeRate = nightlyRetailGbp - finisherCreditGbp;
                liveRoomName = chosenOffer.rates?.[0]?.name || 'Standard Double Room';
                liveBoardName = chosenOffer.rates?.[0]?.boardName || 'Room Only';
                liveOfferId = chosenOffer.offerId;
                cancellationTag = chosenOffer.rates?.[0]?.cancellationPolicies?.refundableTag || 'RFN';
            }

            hotelUpdatesByDemoId[demoId] = {
                nuiteeHotelId: nuiteeId,
                hasLiveNuiteeDetail: Boolean(detail),
                hasLiveNuiteeRate: Boolean(chosenOffer),
                nuiteeRating: detail?.rating || null,
                nuiteeReviewCount: detail?.reviewCount || null,
                nuiteeStars: detail?.starRating || null,
                nuiteeAddress: detail?.address || null,
                rawHotelDetail: detail || null,
                liveRoomTypesCount: roomTypes.length,
                nightlyRetailGbp,
                nightlySspGbp,
                finisherCreditGbp,
                nuiteeChallengeRate,
                liveRoomName,
                liveBoardName,
                liveOfferId,
                cancellationTag,
                roomOptionsByPreference,
                guestNationality: guestNationality || 'GB',
                checkin,
                checkout,
                nights
            };
        });

        return {
            isLive: Object.values(hotelUpdatesByDemoId).some((u) => u.hasLiveNuiteeDetail || u.hasLiveNuiteeRate),
            apiMode,
            checkin,
            checkout,
            nights,
            placesFound: Array.isArray(placesRes?.data) ? placesRes.data.slice(0, 4) : [],
            hotelUpdatesByDemoId,
            syncedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
        };
    } catch (err) {
        return {
            isLive: false,
            error: err?.message || 'Failed to reach LiteAPI v3.0',
            checkin,
            checkout,
            nights,
            placesFound: [],
            hotelUpdatesByDemoId: {}
        };
    }
}

/**
 * Execute a live `POST /v3.0/rates/prebook` call with `usePaymentSdk: true`
 * Returns `prebookId`, `transactionId`, and `secretKey` for LiteAPI Payment SDK checkout.
 */
export async function executeSouthBankLivePrebook({
    nuiteeHotelId,
    offerId,
    hotelName,
    roomName,
    retailRate,
    challengeRate,
    finisherCreditGbp,
    checkin,
    checkout,
    nights = 2,
    voucherCode = ''
}) {
    if (offerId && !String(offerId).startsWith('static_')) {
        try {
            const cleanVoucher = String(voucherCode || '').trim();
            const prebookBody = {
                offerId,
                usePaymentSdk: true,
                ...(cleanVoucher ? { voucherCode: cleanVoucher } : {})
            };

            const { ok, json, publicKeyMode } = await callNuiteeApi('rates/prebook', {
                method: 'POST',
                body: prebookBody
            });

            const prebookData = json?.data;

            if (ok && prebookData?.prebookId) {
                return {
                    status: 'READY_FOR_PAYMENT',
                    isLiveApi: true,
                    publicKeyMode: publicKeyMode || 'live',
                    prebookId: prebookData.prebookId,
                    transactionId: prebookData.transactionId || null,
                    secretKey: prebookData.secretKey || null,
                    offerId: prebookData.offerId || offerId,
                    hotelId: prebookData.hotelId || nuiteeHotelId,
                    hotelName,
                    roomName: prebookData.roomTypes?.[0]?.rates?.[0]?.name || roomName,
                    totalPrice: prebookData.price ?? (challengeRate * nights),
                    currency: prebookData.currency || 'GBP',
                    voucherApplied: cleanVoucher || null,
                    checkin: prebookData.checkin || checkin,
                    checkout: prebookData.checkout || checkout,
                    nights,
                    retailRate,
                    challengeRate,
                    finisherCreditGbp,
                    createdAt: new Date().toLocaleTimeString()
                };
            }
            return {
                status: 'PREBOOK_ERROR',
                isLiveApi: false,
                error: json?.error?.message || (cleanVoucher ? `Voucher "${cleanVoucher}" was not accepted by Nuitée — check code or continue without a voucher.` : 'Rate expired or unavailable — please refresh dates and try again.'),
                hotelName,
                roomName,
                retailRate,
                challengeRate,
                finisherCreditGbp,
                offerId,
                nuiteeHotelId,
                checkin,
                checkout,
                nights
            };
        } catch (err) {
            return {
                status: 'PREBOOK_ERROR',
                isLiveApi: false,
                error: err?.message || 'Unable to connect to live booking engine.',
                hotelName,
                roomName,
                retailRate,
                challengeRate,
                finisherCreditGbp
            };
        }
    }

    return {
        status: 'PREBOOK_ERROR',
        isLiveApi: false,
        error: 'Live Nuitée rate is still loading — please wait a moment and click Reserve Stay again.',
        hotelName,
        roomName,
        retailRate,
        challengeRate,
        finisherCreditGbp
    };
}

/**
 * Mint a unique, single-use, 7-day Nuitée voucher server-side (`POST /api/nuitee?endpoint=vouchers/mint`)
 * Cached in localStorage so the same user doesn't mint duplicate codes on replay.
 */
export async function mintPersonalVibeVoucher() {
    const STORAGE_KEY = 'travelvrse_personal_vibe_voucher_v1';
    try {
        const cachedRaw = localStorage.getItem(STORAGE_KEY);
        if (cachedRaw) {
            const cached = JSON.parse(cachedRaw);
            if (cached?.voucherCode && cached?.validUntil && cached.validUntil >= new Date().toISOString().slice(0, 10)) {
                return cached;
            }
        }
    } catch (_) {
        // ignore
    }

    if (shouldUseServerProxy()) {
        try {
            const res = await fetch('/api/nuitee?endpoint=vouchers/mint', {
                method: 'POST',
                headers: { accept: 'application/json', 'content-type': 'application/json' },
                body: JSON.stringify({})
            });
            const json = await res.json().catch(() => null);
            if (res.ok && json?.ok && json?.voucherCode) {
                try {
                    localStorage.setItem(STORAGE_KEY, JSON.stringify(json));
                } catch (_) {
                    // ignore
                }
                return json;
            }
        } catch (_) {
            // ignore
        }
    }

    // Local preview fallback (single-use preview format — live minting runs server-side on Vercel)
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let suffix = '';
    for (let i = 0; i < 6; i++) {
        suffix += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
    const validUntil = new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10);
    const localPreview = {
        ok: true,
        isLocalPreview: true,
        voucherCode: `VIBE-${suffix}`,
        discountPercent: 5,
        maxDiscountGbp: 30,
        minSpendGbp: 150,
        validUntil,
        usagesLimit: 1
    };
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(localPreview));
    } catch (_) {
        // ignore
    }
    return localPreview;
}

/**
 * Finalize a real Nuitée booking after LiteAPI Payment SDK succeeds (`POST /v3.0/rates/book`)
 */
export async function completeSouthBankLiveBooking({
    prebookId,
    transactionId,
    firstName,
    lastName,
    email
}) {
    const { ok, json } = await callNuiteeApi('rates/book', {
        method: 'POST',
        body: {
            prebookId,
            holder: {
                firstName,
                lastName,
                email
            },
            payment: {
                method: 'TRANSACTION_ID',
                transactionId
            },
            guests: [
                {
                    occupancyNumber: 1,
                    firstName,
                    lastName,
                    email
                }
            ]
        }
    });

    if (ok && json?.data) {
        return {
            ok: true,
            booking: json.data
        };
    }

    return {
        ok: false,
        error: json?.error?.message || json?.error?.description || 'Could not finalize booking with Nuitée.'
    };
}

/**
 * Generic Live Nuitée Photo & Rate Feed Fetcher for ANY London Neighbourhood's curated stays.
 * Uses the exact same `/v3.0/data/hotel` (clutter-filtered real hotel images) and `/v3.0/hotels/rates`
 * endpoints as South Bank so all 6 London neighbourhoods share 1 unified live hotel experience.
 */
const LONDON_HOTEL_CLUTTER_RE = /(pool|bath|toilet|sink|shower|meeting|conference|boardroom|banquet|ballroom|fitness|gym|corridor|hallway|parking|elevator)/i;

const hotelSummaryCache = new Map();
const hotelDetailCache = new Map();
const hotelDetailInFlight = new Map();
const londonFeedInFlight = new Map();

function curateHotelImages(hotelData, fallbackMainPhoto) {
    const rawImgs = Array.isArray(hotelData?.hotelImages) ? hotelData.hotelImages : [];
    const seen = new Set();
    const curated = [];
    for (const img of rawImgs) {
        const url = img.urlHd || img.url;
        if (!url || seen.has(url)) continue;
        const cap = (img.caption || '').trim();
        if (LONDON_HOTEL_CLUTTER_RE.test(cap)) continue;
        seen.add(url);
        curated.push({ url, caption: cap || hotelData?.name || 'Hotel View' });
        if (curated.length >= 8) break;
    }
    const primaryPhoto = hotelData?.main_photo || fallbackMainPhoto;
    if (curated.length === 0 && primaryPhoto) {
        curated.push({ url: primaryPhoto, caption: hotelData?.name || 'Hotel Exterior' });
    }
    return curated;
}

async function fetchHotelDetailWithRetry(nuiteeId) {
    if (hotelDetailCache.has(nuiteeId)) return hotelDetailCache.get(nuiteeId);
    if (hotelDetailInFlight.has(nuiteeId)) return hotelDetailInFlight.get(nuiteeId);

    const job = (async () => {
        let res = await callNuiteeApi('data/hotel', { query: { hotelId: nuiteeId } }).catch(() => ({ ok: false, json: null }));
        if (!res?.ok || !res?.json?.data) {
            await new Promise((r) => setTimeout(r, 650));
            res = await callNuiteeApi('data/hotel', { query: { hotelId: nuiteeId } }).catch(() => ({ ok: false, json: null }));
        }
        const data = res?.ok ? res.json?.data : null;
        if (!data) return null;
        const summary = hotelSummaryCache.get(nuiteeId);
        const entry = {
            photos: curateHotelImages(data, summary?.main_photo || null),
            address: data.address || summary?.address || null,
            starRating: data.stars || summary?.stars || null
        };
        hotelDetailCache.set(nuiteeId, entry);
        return entry;
    })();

    hotelDetailInFlight.set(nuiteeId, job);
    try {
        return await job;
    } finally {
        hotelDetailInFlight.delete(nuiteeId);
    }
}

function cloneHotelsMap(map) {
    const out = {};
    for (const [k, v] of Object.entries(map)) {
        out[k] = { ...v, photos: Array.isArray(v?.photos) ? [...v.photos] : [] };
    }
    return out;
}

export async function fetchLiveLondonNuiteeFeeds(stays = [], { checkin, checkout, adults = 2, onPreliminary = null } = {}) {
    const validStays = (stays || []).filter((s) => Boolean(s?.nuiteeHotelId));
    if (validStays.length === 0) return { hotelsById: {}, isLive: false };

    const defaultDates = getDefaultSouthBankDates(28, 2);
    const activeCheckin = checkin || defaultDates.checkin;
    const activeCheckout = checkout || defaultDates.checkout;
    const nights = Math.max(
        1,
        Math.round((new Date(activeCheckout).getTime() - new Date(activeCheckin).getTime()) / 86400000) || 2
    );

    const hotelIds = validStays.map((s) => s.nuiteeHotelId);
    const cacheKey = `${hotelIds.join(',')}|${activeCheckin}|${activeCheckout}|${Number(adults) || 2}`;

    const existing = londonFeedInFlight.get(cacheKey);
    if (existing) {
        if (typeof onPreliminary === 'function') {
            if (existing.preliminaryResult) {
                onPreliminary(existing.preliminaryResult);
            } else {
                existing.listeners.push(onPreliminary);
            }
        }
        return existing.promise;
    }

    const idToStay = {};
    validStays.forEach((s) => { idToStay[s.nuiteeHotelId] = s; });

    const tracker = {
        listeners: typeof onPreliminary === 'function' ? [onPreliminary] : [],
        preliminaryResult: null,
        promise: null
    };

    tracker.promise = (async () => {
        // Phase 1: Single bulk hotel summary call + single rates call in parallel (zero 429 bursts)
        const uncachedSummaryIds = hotelIds.filter((id) => !hotelSummaryCache.has(id) && !hotelDetailCache.has(id));
        const [summaryRes, ratesRes] = await Promise.all([
            uncachedSummaryIds.length > 0
                ? callNuiteeApi('data/hotels', { query: { hotelIds: uncachedSummaryIds.join(',') } }).catch(() => ({ ok: false, json: null }))
                : Promise.resolve(null),
            callNuiteeApi('hotels/rates', {
                method: 'POST',
                body: {
                    hotelIds,
                    checkin: activeCheckin,
                    checkout: activeCheckout,
                    currency: 'GBP',
                    guestNationality: 'GB',
                    margin: PUBLIC_NUITEE_MARGIN_PCT,
                    occupancies: [{ adults: Number(adults) || 2 }]
                }
            }).catch(() => ({ ok: false, json: null }))
        ]);

        if (summaryRes?.ok && Array.isArray(summaryRes?.json?.data)) {
            for (const item of summaryRes.json.data) {
                if (!item?.id) continue;
                hotelSummaryCache.set(item.id, {
                    main_photo: item.main_photo || null,
                    address: item.address || null,
                    stars: item.stars || null,
                    name: item.name || null
                });
            }
        }

        const hotelsById = {};
        for (const stay of validStays) {
            const detail = hotelDetailCache.get(stay.nuiteeHotelId);
            const summary = hotelSummaryCache.get(stay.nuiteeHotelId);
            const photos = detail?.photos?.length
                ? detail.photos
                : (summary?.main_photo ? [{ url: summary.main_photo, caption: summary.name || stay.name }] : []);
            hotelsById[stay.id] = {
                nuiteeHotelId: stay.nuiteeHotelId,
                photos,
                address: detail?.address || summary?.address || null,
                starRating: detail?.starRating || summary?.stars || null,
                liveRate: null,
                roomName: null,
                isLiveRate: false
            };
        }

        // Attach live GBP nightly rates from Nuitée
        const rateList = Array.isArray(ratesRes?.json?.data) ? ratesRes.json.data : [];
        for (const hRate of rateList) {
            const stay = idToStay[hRate.hotelId];
            if (!stay || !hotelsById[stay.id]) continue;
            let bestTotal = Infinity;
            let bestRoom = null;
            for (const rt of (hRate.roomTypes || [])) {
                const offerTotal = Number(rt?.offerRetailRate?.amount ?? rt?.rates?.[0]?.retailRate?.total?.[0]?.amount ?? Infinity);
                if (Number.isFinite(offerTotal) && offerTotal > 0 && offerTotal < bestTotal) {
                    bestTotal = offerTotal;
                    bestRoom = rt?.rates?.[0]?.name || rt?.name || 'Curated Room';
                }
            }
            if (Number.isFinite(bestTotal) && bestTotal < Infinity) {
                hotelsById[stay.id].liveRate = Math.round(bestTotal / nights);
                hotelsById[stay.id].roomName = bestRoom;
                hotelsById[stay.id].isLiveRate = true;
            }
        }

        const preliminary = {
            hotelsById: cloneHotelsMap(hotelsById),
            checkin: activeCheckin,
            checkout: activeCheckout,
            nights,
            isLive: Object.values(hotelsById).some((h) => h.photos.length > 0 || h.isLiveRate)
        };
        tracker.preliminaryResult = preliminary;
        for (const cb of tracker.listeners) {
            try { cb(preliminary); } catch {}
        }

        // Phase 2: Paced multi-photo gallery hydration (avoids LiteAPI concurrent /data/hotel 429 bursts)
        const missingDetailStays = validStays.filter((stay) => !hotelDetailCache.has(stay.nuiteeHotelId));
        for (let i = 0; i < missingDetailStays.length; i++) {
            const stay = missingDetailStays[i];
            if (i > 0 && validStays.length > 1) {
                await new Promise((r) => setTimeout(r, 180));
            }
            const detail = await fetchHotelDetailWithRetry(stay.nuiteeHotelId);
            if (detail && hotelsById[stay.id]) {
                const summary = hotelSummaryCache.get(stay.nuiteeHotelId);
                const mergedPhotos = detail.photos.length > 0
                    ? detail.photos
                    : (summary?.main_photo ? [{ url: summary.main_photo, caption: summary.name || stay.name }] : hotelsById[stay.id].photos);
                hotelsById[stay.id] = {
                    ...hotelsById[stay.id],
                    photos: mergedPhotos,
                    address: detail.address || hotelsById[stay.id].address,
                    starRating: detail.starRating || hotelsById[stay.id].starRating
                };
            }
        }

        return {
            hotelsById: cloneHotelsMap(hotelsById),
            checkin: activeCheckin,
            checkout: activeCheckout,
            nights,
            isLive: Object.values(hotelsById).some((h) => h.photos.length > 0 || h.isLiveRate)
        };
    })();

    londonFeedInFlight.set(cacheKey, tracker);
    try {
        return await tracker.promise;
    } finally {
        londonFeedInFlight.delete(cacheKey);
    }
}

const VIBE_CLUTTER_RE = /\b(bath(room)?|shower|toilet|wc|sink|vanity|corridor|hallway|elevator|lift|gym|fitness|workout|meeting|conference|boardroom|banquet|parking|garage|laundry)\b/i;

/**
 * Strips OTA utility clutter and dynamically re-ranks hotel photos based on the user's 4 Vibe Match picks:
 * - Dusk / Social Terrace / Buzz (rightCount >= 2): Rooftop / Skyline / Bar / Terrace -> Design / Lobby -> Room
 * - Morning Calm / Sanctuary / Hidden Lanes (rightCount < 2): Courtyard / Architecture / Exterior / Calm Lounge -> Serene Room -> Dining
 */
export function rankPhotosByVibe(photos = [], picks = []) {
    if (!Array.isArray(photos) || photos.length === 0) return [];
    const cleaned = photos.filter((p) => {
        if (!p?.url) return false;
        const text = `${p.caption || ''} ${p.title || ''} ${p.category || ''}`;
        return !VIBE_CLUTTER_RE.test(text);
    });
    const list = cleaned.length > 0 ? cleaned : photos.filter((p) => Boolean(p?.url));
    const rightCount = Array.isArray(picks) ? picks.filter((p) => p?.side === 'right').length : 0;
    const isBuzz = rightCount >= 2;

    const scorePhoto = (p) => {
        const text = `${p.caption || ''} ${p.title || ''} ${p.category || ''} ${p.vibeTag || ''}`.toLowerCase();
        if (isBuzz) {
            if (/rooftop|skyline|terrace|bar|cocktail|night|dusk|sunset|view|river/.test(text)) return 100;
            if (/lobby|design|lounge|interior|restaurant|dining/.test(text)) return 70;
            if (/suite|room|bed/.test(text)) return 45;
            return 30;
        }
        if (/courtyard|garden|exterior|facade|architecture|meadow|river|quiet|lounge|spa|sanctuary/.test(text)) return 100;
        if (/suite|room|bed|window/.test(text)) return 75;
        if (/dining|breakfast|cafe|restaurant|lobby/.test(text)) return 50;
        return 30;
    };

    return [...list].sort((a, b) => scorePhoto(b) - scorePhoto(a));
}
