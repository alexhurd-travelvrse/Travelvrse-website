import React, { useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import PasswordGate from '../components/PasswordGate';
import {
  Search,
  Calendar,
  Users,
  ShieldCheck,
  AlertTriangle,
  Sparkles,
  CheckCircle2,
  X,
  Loader2,
  CreditCard,
  Building2,
  MapPin,
  ArrowLeft,
  ExternalLink,
  RefreshCw,
  Tag
} from 'lucide-react';

const GARDEN_ROUTE_PRESETS = [
  {
    id: 'lp8276b',
    name: 'Periwinkle Lodge Guest House',
    city: 'Plettenberg Bay',
    countryCode: 'ZA',
    tag: 'Robberg Beach • 4★ Boutique'
  },
  {
    id: 'lp817c9',
    name: 'Brenton Haven Beachfront Resort',
    city: 'Knysna (Brenton-on-Sea)',
    countryCode: 'ZA',
    tag: 'Beachfront Villas • 4★'
  },
  {
    id: 'lp655bd189',
    name: 'The Cottage Pie Guest House',
    city: 'Plettenberg Bay',
    countryCode: 'ZA',
    tag: 'Central Plett • Walkable'
  },
  {
    id: 'lpb8a08',
    name: 'Dune Villa Wilderness',
    city: 'Wilderness',
    countryCode: 'ZA',
    tag: 'Dune Beachfront • 4★'
  },
  {
    id: 'lp4ca54',
    name: 'aha The Rex Hotel',
    city: 'Knysna',
    countryCode: 'ZA',
    tag: 'Town Centre • 4★'
  }
];

const CURRENCY_SYMBOLS = {
  GBP: '£',
  USD: '$',
  EUR: '€',
  ZAR: 'R '
};

function formatMoney(amount, currency = 'GBP') {
  const num = Number(amount);
  if (!Number.isFinite(num)) return '—';
  const sym = CURRENCY_SYMBOLS[currency] || `${currency} `;
  return `${sym}${num.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function calcNights(checkin, checkout) {
  if (!checkin || !checkout) return 1;
  const start = new Date(`${checkin}T00:00:00Z`);
  const end = new Date(`${checkout}T00:00:00Z`);
  const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 1;
}

function parseOffersFromRatesResponse(payload, nights) {
  const hotelRows = Array.isArray(payload?.data) ? payload.data : [];
  const hotel = hotelRows[0];
  if (!hotel) return [];

  const roomTypes = Array.isArray(hotel.roomTypes) ? hotel.roomTypes : [];
  const parsed = [];

  for (const rt of roomTypes) {
    const rate = Array.isArray(rt?.rates) ? rt.rates[0] : null;
    if (!rate) continue;

    const totalAmount =
      Number(rt?.offerRetailRate?.amount) ||
      Number(rate?.retailRate?.total?.[0]?.amount) ||
      0;
    const currency =
      rt?.offerRetailRate?.currency ||
      rate?.retailRate?.total?.[0]?.currency ||
      'GBP';
    const sspAmount =
      Number(rt?.suggestedSellingPrice?.amount) ||
      Number(rate?.retailRate?.suggestedSellingPrice?.[0]?.amount) ||
      0;
    const cancelTag = rate?.cancellationPolicies?.refundableTag || 'NRFN';
    const cancelDeadline =
      rate?.cancellationPolicies?.cancelPolicyInfos?.[0]?.cancelTime || null;

    if (!rt.offerId || totalAmount <= 0) continue;

    parsed.push({
      offerId: rt.offerId,
      roomName: rate.name || 'Standard Room',
      boardName: rate.boardName || 'Room Only',
      maxOccupancy: rate.maxOccupancy || null,
      totalAmount,
      nightlyAmount: totalAmount / Math.max(1, nights),
      currency,
      sspAmount: sspAmount > totalAmount ? sspAmount : null,
      savingsPct:
        sspAmount > totalAmount
          ? Math.round(((sspAmount - totalAmount) / sspAmount) * 100)
          : 0,
      refundableTag: cancelTag,
      isRefundable: cancelTag === 'RFN',
      cancelDeadline
    });
  }

  parsed.sort((a, b) => a.totalAmount - b.totalAmount);
  return parsed;
}

export default function PrivateBookPage() {
  // Mode detected from X-Nuitee-Mode header ('live' | 'sandbox' | null)
  const [nuiteeMode, setNuiteeMode] = useState(null);

  // Stay parameters
  const [checkin, setCheckin] = useState('2027-02-05');
  const [checkout, setCheckout] = useState('2027-02-08');
  const [adults, setAdults] = useState(2);
  const [currency, setCurrency] = useState('GBP');
  const [guestNationality, setGuestNationality] = useState('GB');
  const [deskMargin, setDeskMargin] = useState(3);

  // Universal search form
  const [countryCode, setCountryCode] = useState('ZA');
  const [cityName, setCityName] = useState('Plettenberg Bay');
  const [hotelNameQuery, setHotelNameQuery] = useState('');
  const [directHotelId, setDirectHotelId] = useState('');

  // Search results state
  const [searchingHotels, setSearchingHotels] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  // Active hotel & live rates state
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [loadingRates, setLoadingRates] = useState(false);
  const [ratesError, setRatesError] = useState('');
  const [offers, setOffers] = useState([]);
  const [filterMode, setFilterMode] = useState('all'); // 'all' | 'refundable' | 'breakfast'

  // Prebook + LiteAPI Payment SDK checkout modal state
  const [checkoutOffer, setCheckoutOffer] = useState(null);
  const [checkoutStep, setCheckoutStep] = useState('guest'); // 'guest' | 'payment'
  const [guestFirstName, setGuestFirstName] = useState('Alex');
  const [guestLastName, setGuestLastName] = useState('Hurd');
  const [guestEmail, setGuestEmail] = useState('');
  const [prebooking, setPrebooking] = useState(false);
  const [prebookError, setPrebookError] = useState('');
  const [prebookPriceDrift, setPrebookPriceDrift] = useState(false);
  const [prebookSession, setPrebookSession] = useState(null);
  const [paymentSdkError, setPaymentSdkError] = useState('');

  const nights = useMemo(() => calcNights(checkin, checkout), [checkin, checkout]);

  const filteredOffers = useMemo(() => {
    return offers.filter((o) => {
      if (filterMode === 'refundable') return o.isRefundable;
      if (filterMode === 'breakfast') {
        return /breakfast/i.test(o.boardName || '');
      }
      return true;
    });
  }, [offers, filterMode]);

  const captureModeHeader = (res) => {
    const mode = res.headers.get('X-Nuitee-Mode');
    if (mode === 'live' || mode === 'sandbox') {
      setNuiteeMode(mode);
    }
  };

  // Search hotels worldwide via /api/nuitee?endpoint=data/hotels
  const handleHotelSearch = async (e) => {
    if (e) e.preventDefault();
    setSearchError('');
    setSearchResults([]);

    if (directHotelId.trim()) {
      await fetchRatesForHotel({
        id: directHotelId.trim(),
        name: hotelNameQuery.trim() || `Hotel ${directHotelId.trim()}`,
        city: cityName.trim() || countryCode.trim()
      });
      return;
    }

    if (!countryCode.trim()) {
      setSearchError('Enter a 2-letter Country Code (e.g. ZA, GB, FR, US).');
      return;
    }

    setSearchingHotels(true);
    try {
      const qs = new URLSearchParams({
        endpoint: 'data/hotels',
        countryCode: countryCode.trim().toUpperCase(),
        limit: '15'
      });
      if (cityName.trim()) qs.set('cityName', cityName.trim());
      if (hotelNameQuery.trim()) qs.set('hotelName', hotelNameQuery.trim());

      const res = await fetch(`/api/nuitee?${qs.toString()}`);
      captureModeHeader(res);
      const data = await res.json();

      if (!res.ok) {
        setSearchError(data?.error?.message || data?.error || `Search failed (HTTP ${res.status}).`);
        return;
      }

      const list = Array.isArray(data?.data) ? data.data : [];
      if (list.length === 0) {
        setSearchError('No hotels matched that query. Try a broader city or hotel name.');
      }
      setSearchResults(list);
    } catch (err) {
      setSearchError(err?.message || 'Network error searching hotels.');
    } finally {
      setSearchingHotels(false);
    }
  };

  // Fetch live room rates for a specific Nuitée hotelId
  const fetchRatesForHotel = async (hotelObj, marginOverride = null) => {
    const activeMargin = marginOverride !== null ? Number(marginOverride) : Number(deskMargin);
    setSelectedHotel(hotelObj);
    setLoadingRates(true);
    setRatesError('');
    setOffers([]);

    try {
      const res = await fetch('/api/nuitee?endpoint=hotels/rates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          hotelIds: [hotelObj.id],
          checkin,
          checkout,
          currency,
          guestNationality,
          margin: activeMargin,
          occupancies: [{ adults: Number(adults) || 2 }],
          roomMapping: true,
          maxRatesPerHotel: 40
        })
      });
      captureModeHeader(res);
      const data = await res.json();

      if (!res.ok) {
        const msg = [data?.error?.message || (typeof data?.error === 'string' ? data.error : ''), data?.error?.description]
          .filter(Boolean)
          .join(' — ');
        setRatesError(msg || `Rates request failed (HTTP ${res.status}).`);
        return;
      }

      const parsed = parseOffersFromRatesResponse(data, calcNights(checkin, checkout));
      if (parsed.length === 0) {
        const detail = [data?.error?.message, data?.error?.description].filter(Boolean).join(' — ');
        setRatesError(
          `No live rooms returned for ${hotelObj.name} (${checkin} → ${checkout})${detail ? `: ${detail}` : ''}. Try adjusting dates, occupancy, or Desk Margin.`
        );
      }
      setOffers(parsed);
    } catch (err) {
      setRatesError(err?.message || 'Network error fetching live rates.');
    } finally {
      setLoadingRates(false);
    }
  };

  // Start checkout modal for a specific offer
  const openCheckout = (offer) => {
    setCheckoutOffer(offer);
    setCheckoutStep('guest');
    setPrebookError('');
    setPrebookPriceDrift(false);
    setPrebookSession(null);
    setPaymentSdkError('');
  };

  const closeCheckout = () => {
    setCheckoutOffer(null);
    setCheckoutStep('guest');
    setPrebookError('');
    setPrebookPriceDrift(false);
    setPrebookSession(null);
    setPaymentSdkError('');
  };

  // Step 1 -> Step 2: Call rates/prebook with usePaymentSdk: true
  const handlePrebook = async (e) => {
    e.preventDefault();
    if (!checkoutOffer) return;
    if (!guestFirstName.trim() || !guestLastName.trim() || !guestEmail.trim()) {
      setPrebookError('Please enter guest first name, last name, and email address.');
      return;
    }

    setPrebooking(true);
    setPrebookError('');
    setPrebookPriceDrift(false);

    try {
      const res = await fetch('/api/nuitee?endpoint=rates/prebook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          offerId: checkoutOffer.offerId,
          usePaymentSdk: true
        })
      });
      captureModeHeader(res);
      const json = await res.json();

      if (!res.ok || !json?.data?.prebookId || !json?.data?.secretKey) {
        const errDesc = json?.error?.description || '';
        const errMsg = json?.error?.message || (typeof json?.error === 'string' ? json.error : '');
        const isPriceDrift = res.status === 409 || /exceeds locked selling price|price/i.test(errDesc);
        setPrebookPriceDrift(isPriceDrift);
        if (isPriceDrift) {
          setPrebookError(
            `Supplier rate ticked above the ${deskMargin}% locked selling price (${errDesc || errMsg}). Click below to re-fetch fresh rates with a slightly higher buffer.`
          );
        } else {
          setPrebookError(
            [errMsg, errDesc].filter(Boolean).join(' — ') ||
              'Prebook failed — this rate may have expired. Refresh rates and try again.'
          );
        }
        return;
      }

      const mode = res.headers.get('X-Nuitee-Mode') === 'live' ? 'live' : 'sandbox';
      const sessionData = {
        prebookId: json.data.prebookId,
        transactionId: json.data.transactionId || '',
        secretKey: json.data.secretKey,
        price: json.data.price ?? checkoutOffer.totalAmount,
        currency: json.data.currency || checkoutOffer.currency || currency,
        publicKeyMode: mode
      };

      // Persist guest & booking summary for /booking/confirm
      try {
        sessionStorage.setItem(
          'travelvrse_pending_booking',
          JSON.stringify({
            firstName: guestFirstName.trim(),
            lastName: guestLastName.trim(),
            email: guestEmail.trim(),
            hotelName: selectedHotel?.name || 'Hotel Booking',
            roomName: checkoutOffer.roomName,
            checkin,
            checkout,
            totalAmount: sessionData.price,
            currency: sessionData.currency
          })
        );
      } catch {
        // ignore storage errors
      }

      setPrebookSession(sessionData);
      setCheckoutStep('payment');
    } catch (err) {
      setPrebookError(err?.message || 'Network error during prebook.');
    } finally {
      setPrebooking(false);
    }
  };

  // Mount LiteAPI Payment SDK when entering 'payment' step
  useEffect(() => {
    if (!prebookSession || checkoutStep !== 'payment' || !prebookSession.secretKey) return;
    let cancelled = false;
    setPaymentSdkError('');

    const mountSdk = () => {
      if (cancelled) return;
      const target = document.getElementById('private-book-payment-element');
      if (!target || typeof window.LiteAPIPayment !== 'function') {
        setPaymentSdkError('Secure payment form could not initialise. Please try again.');
        return;
      }
      target.innerHTML = '';
      try {
        const returnUrl = `${window.location.origin}/booking/confirm?pid=${encodeURIComponent(
          prebookSession.prebookId
        )}&tid=${encodeURIComponent(prebookSession.transactionId || '')}`;
        const payment = new window.LiteAPIPayment({
          publicKey: prebookSession.publicKeyMode || 'live',
          secretKey: prebookSession.secretKey,
          targetElement: '#private-book-payment-element',
          returnUrl,
          appearance: { theme: 'night' }
        });
        payment.handlePayment();
      } catch (err) {
        setPaymentSdkError(err?.message || 'Unable to render LiteAPI Payment SDK.');
      }
    };

    if (typeof window.LiteAPIPayment === 'function') {
      mountSdk();
    } else {
      const existing = document.querySelector('script[data-liteapi-payment-sdk="1"]');
      if (existing) {
        existing.addEventListener('load', mountSdk, { once: true });
      } else {
        const script = document.createElement('script');
        script.src = 'https://payment-wrapper.liteapi.travel/dist/liteAPIPayment.js?v=a1';
        script.async = true;
        script.dataset.liteapiPaymentSdk = '1';
        script.onload = mountSdk;
        script.onerror = () => {
          if (!cancelled) setPaymentSdkError('Failed to load LiteAPI Payment SDK.');
        };
        document.body.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
    };
  }, [prebookSession, checkoutStep]);

  const inputStyle = {
    width: '100%',
    padding: '10px 12px',
    borderRadius: '10px',
    border: '1px solid rgba(255,255,255,0.14)',
    background: 'rgba(15, 23, 42, 0.9)',
    color: '#f8fafc',
    fontSize: '14px',
    outline: 'none'
  };

  const labelStyle = {
    display: 'block',
    fontSize: '11px',
    fontWeight: 700,
    letterSpacing: '0.6px',
    textTransform: 'uppercase',
    color: '#94a3b8',
    marginBottom: '6px'
  };

  return (
    <PasswordGate
      title="Private Nuitée Booking Desk"
      subtitle="Direct partner-rate hotel search and live LiteAPI checkout for TravelVRSE internal bookings."
      badgeText="PRIVATE BOOKING DESK • NOINDEX"
      buttonText="Unlock Booking Desk"
    >
      <Helmet>
        <title>Private Nuitée Booking Desk | TravelVRSE</title>
        <meta name="robots" content="noindex, nofollow, noarchive, nosnippet" />
        <meta name="googlebot" content="noindex, nofollow, noarchive, nosnippet" />
      </Helmet>

      <div
        style={{
          minHeight: '100vh',
          background: 'linear-gradient(180deg, #05070e 0%, #0b1120 100%)',
          color: '#f8fafc',
          fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
          paddingBottom: '96px'
        }}
      >
        {/* Top Bar */}
        <header
          style={{
            position: 'sticky',
            top: 0,
            zIndex: 50,
            background: 'rgba(5, 7, 14, 0.94)',
            backdropFilter: 'blur(14px)',
            borderBottom: '1px solid rgba(56, 189, 248, 0.2)',
            padding: '12px 20px'
          }}
        >
          <div
            style={{
              maxWidth: '1160px',
              margin: '0 auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <Link
                to="/"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: '#94a3b8',
                  textDecoration: 'none',
                  fontSize: '13px',
                  fontWeight: 600
                }}
              >
                <ArrowLeft size={15} />
                TravelVRSE
              </Link>
              <span style={{ color: '#334155' }}>|</span>
              <span style={{ fontWeight: 800, fontSize: '15px', color: '#f8fafc' }}>
                Private Nuitée Booking Desk
              </span>

              {nuiteeMode === 'live' && (
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '11px',
                    fontWeight: 800,
                    letterSpacing: '0.6px',
                    padding: '4px 10px',
                    borderRadius: '999px',
                    background: 'rgba(16, 185, 129, 0.16)',
                    border: '1px solid rgba(16, 185, 129, 0.45)',
                    color: '#34d399'
                  }}
                >
                  <ShieldCheck size={13} />
                  LIVE PRODUCTION (prod_)
                </span>
              )}

              {nuiteeMode === 'sandbox' && (
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '11px',
                    fontWeight: 800,
                    letterSpacing: '0.6px',
                    padding: '4px 10px',
                    borderRadius: '999px',
                    background: 'rgba(245, 158, 11, 0.16)',
                    border: '1px solid rgba(245, 158, 11, 0.45)',
                    color: '#fbbf24'
                  }}
                >
                  <AlertTriangle size={13} />
                  SANDBOX MODE (sand_) — TEST ONLY
                </span>
              )}

              <span
                title="3% is Nuitée's safe minimum buffer so supplier price ticks don't trigger HTTP 409 on Payment SDK prebooks. Surplus margin is credited back to your Nuitée account."
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  fontSize: '11px',
                  fontWeight: 800,
                  letterSpacing: '0.6px',
                  padding: '4px 10px',
                  borderRadius: '999px',
                  background: 'rgba(56, 189, 248, 0.14)',
                  border: '1px solid rgba(56, 189, 248, 0.4)',
                  color: '#38bdf8'
                }}
              >
                <Tag size={12} />
                {deskMargin}% DESK MARGIN
              </span>
            </div>

            <a
              href="https://dashboard.liteapi.travel"
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '12px',
                fontWeight: 700,
                color: '#38bdf8',
                textDecoration: 'none',
                padding: '6px 12px',
                borderRadius: '8px',
                border: '1px solid rgba(56, 189, 248, 0.3)',
                background: 'rgba(56, 189, 248, 0.08)'
              }}
            >
              <span>Nuitée Dashboard</span>
              <ExternalLink size={13} />
            </a>
          </div>
        </header>

        <main style={{ maxWidth: '1160px', margin: '0 auto', padding: '28px 20px 0' }}>
          {/* Sandbox warning callout if detected */}
          {nuiteeMode === 'sandbox' && (
            <div
              style={{
                marginBottom: '20px',
                padding: '14px 16px',
                borderRadius: '14px',
                background: 'rgba(245, 158, 11, 0.1)',
                border: '1px solid rgba(245, 158, 11, 0.35)',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
                fontSize: '13px',
                color: '#fde68a'
              }}
            >
              <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '2px', color: '#fbbf24' }} />
              <div>
                <strong>Sandbox API Key Active:</strong> Bookings completed right now are test reservations and will{' '}
                <strong>not</strong> be sent to the hotel. To make a real booking, set{' '}
                <code style={{ color: '#fff' }}>NUITEE_API_KEY</code> in Vercel Environment Variables to your{' '}
                <code style={{ color: '#fff' }}>prod_...</code> key and redeploy.
              </div>
            </div>
          )}

          {/* Stay Parameters Card */}
          <section
            style={{
              background: 'rgba(15, 23, 42, 0.72)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '18px',
              padding: '20px',
              marginBottom: '20px'
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '14px',
                flexWrap: 'wrap',
                gap: '8px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, fontSize: '15px' }}>
                <Calendar size={16} color="#38bdf8" />
                <span>Stay Dates, Guests &amp; Currency</span>
              </div>
              <span
                style={{
                  fontSize: '12px',
                  fontWeight: 700,
                  color: '#38bdf8',
                  background: 'rgba(56, 189, 248, 0.12)',
                  padding: '4px 10px',
                  borderRadius: '999px'
                }}
              >
                {nights} {nights === 1 ? 'night' : 'nights'}
              </span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                gap: '12px'
              }}
            >
              <div>
                <label style={labelStyle}>Check-in</label>
                <input
                  type="date"
                  value={checkin}
                  onChange={(e) => setCheckin(e.target.value)}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Check-out</label>
                <input
                  type="date"
                  value={checkout}
                  onChange={(e) => setCheckout(e.target.value)}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Adults</label>
                <select
                  value={adults}
                  onChange={(e) => setAdults(Number(e.target.value))}
                  style={inputStyle}
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'Adult' : 'Adults'}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label style={labelStyle}>Currency</label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  style={inputStyle}
                >
                  <option value="GBP">GBP (£)</option>
                  <option value="ZAR">ZAR (R)</option>
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                </select>
              </div>
              <div>
                <label style={labelStyle}>Guest Nationality</label>
                <select
                  value={guestNationality}
                  onChange={(e) => setGuestNationality(e.target.value)}
                  style={inputStyle}
                >
                  <option value="GB">GB (United Kingdom)</option>
                  <option value="ZA">ZA (South Africa)</option>
                  <option value="US">US (United States)</option>
                  <option value="DE">DE (Germany)</option>
                  <option value="FR">FR (France)</option>
                </select>
              </div>
              <div>
                <label style={labelStyle}>Desk Margin</label>
                <select
                  aria-label="Desk Margin"
                  value={deskMargin}
                  onChange={(e) => setDeskMargin(Number(e.target.value))}
                  style={inputStyle}
                >
                  <option value={3}>3% (Min Safe Prebook)</option>
                  <option value={5}>5% (Extra Buffer)</option>
                  <option value={10}>10% (Standard Retail)</option>
                  <option value={1}>1% (Low Buffer — May 409)</option>
                </select>
              </div>
            </div>
          </section>

          {/* 1-Click Garden Route Shortlist */}
          <section style={{ marginBottom: '22px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '12px',
                fontSize: '13px',
                fontWeight: 800,
                color: '#cbd5e1',
                letterSpacing: '0.4px'
              }}
            >
              <Sparkles size={15} color="#00e5ff" />
              <span>1-CLICK GARDEN ROUTE SHORTLIST (LIVE NUITÉE RATES)</span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                gap: '10px'
              }}
            >
              {GARDEN_ROUTE_PRESETS.map((preset) => {
                const isSelected = selectedHotel?.id === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => fetchRatesForHotel(preset)}
                    style={{
                      textAlign: 'left',
                      padding: '14px',
                      borderRadius: '14px',
                      cursor: 'pointer',
                      border: isSelected
                        ? '1px solid #00e5ff'
                        : '1px solid rgba(255, 255, 255, 0.1)',
                      background: isSelected
                        ? 'rgba(0, 229, 255, 0.12)'
                        : 'rgba(15, 23, 42, 0.7)',
                      color: '#f8fafc',
                      transition: 'all 0.18s ease'
                    }}
                  >
                    <div style={{ fontWeight: 800, fontSize: '14px', marginBottom: '4px' }}>
                      {preset.name}
                    </div>
                    <div
                      style={{
                        fontSize: '12px',
                        color: '#94a3b8',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        marginBottom: '6px'
                      }}
                    >
                      <MapPin size={12} />
                      <span>{preset.city}</span>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '6px',
                        fontSize: '11px'
                      }}
                    >
                      <span style={{ color: '#38bdf8', fontWeight: 600 }}>{preset.tag}</span>
                      <code style={{ color: '#64748b' }}>{preset.id}</code>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Worldwide Hotel Search */}
          <section
            style={{
              background: 'rgba(15, 23, 42, 0.72)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '18px',
              padding: '20px',
              marginBottom: '26px'
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontWeight: 800,
                fontSize: '15px',
                marginBottom: '14px'
              }}
            >
              <Search size={16} color="#38bdf8" />
              <span>Search Any Hotel Worldwide on Nuitée</span>
            </div>

            <form
              onSubmit={handleHotelSearch}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                gap: '12px',
                alignItems: 'end'
              }}
            >
              <div>
                <label style={labelStyle}>Country (ISO-2)</label>
                <input
                  type="text"
                  maxLength={2}
                  placeholder="ZA, GB, FR..."
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value.toUpperCase())}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>City Name</label>
                <input
                  type="text"
                  placeholder="e.g. Plettenberg Bay"
                  value={cityName}
                  onChange={(e) => setCityName(e.target.value)}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Hotel Name (optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Periwinkle"
                  value={hotelNameQuery}
                  onChange={(e) => setHotelNameQuery(e.target.value)}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Or Direct Hotel ID</label>
                <input
                  type="text"
                  placeholder="e.g. lp8276b"
                  value={directHotelId}
                  onChange={(e) => setDirectHotelId(e.target.value)}
                  style={inputStyle}
                />
              </div>
              <button
                type="submit"
                disabled={searchingHotels}
                style={{
                  padding: '11px 18px',
                  borderRadius: '10px',
                  border: 'none',
                  background: 'linear-gradient(135deg, #00e5ff 0%, #3b82f6 100%)',
                  color: '#05131e',
                  fontWeight: 800,
                  fontSize: '14px',
                  cursor: searchingHotels ? 'wait' : 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  height: '42px'
                }}
              >
                {searchingHotels ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
                <span>{directHotelId.trim() ? 'Check Rates' : 'Search Hotels'}</span>
              </button>
            </form>

            {searchError && (
              <div
                style={{
                  marginTop: '12px',
                  color: '#fca5a5',
                  fontSize: '13px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <AlertTriangle size={14} />
                <span>{searchError}</span>
              </div>
            )}

            {searchResults.length > 0 && (
              <div style={{ marginTop: '16px', display: 'grid', gap: '8px' }}>
                {searchResults.map((h) => (
                  <div
                    key={h.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '12px',
                      padding: '12px 14px',
                      borderRadius: '12px',
                      background: 'rgba(2, 6, 23, 0.7)',
                      border: '1px solid rgba(255, 255, 255, 0.08)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      {h.main_photo ? (
                        <img
                          src={h.main_photo}
                          alt={h.name}
                          style={{
                            width: '54px',
                            height: '42px',
                            objectFit: 'cover',
                            borderRadius: '8px',
                            flexShrink: 0
                          }}
                        />
                      ) : (
                        <div
                          style={{
                            width: '54px',
                            height: '42px',
                            borderRadius: '8px',
                            background: 'rgba(56, 189, 248, 0.12)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                        >
                          <Building2 size={18} color="#38bdf8" />
                        </div>
                      )}
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '14px' }}>
                          {h.name}{' '}
                          {h.stars ? (
                            <span style={{ color: '#fbbf24', fontSize: '12px', marginLeft: '4px' }}>
                              {'★'.repeat(Math.min(5, Math.round(h.stars)))}
                            </span>
                          ) : null}
                        </div>
                        <div style={{ fontSize: '12px', color: '#94a3b8' }}>
                          {h.city || cityName}
                          {h.address ? ` • ${h.address}` : ''} • <code>{h.id}</code>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        fetchRatesForHotel({
                          id: h.id,
                          name: h.name,
                          city: h.city || cityName
                        })
                      }
                      style={{
                        padding: '8px 14px',
                        borderRadius: '8px',
                        border: '1px solid rgba(0, 229, 255, 0.4)',
                        background: 'rgba(0, 229, 255, 0.12)',
                        color: '#00e5ff',
                        fontWeight: 700,
                        fontSize: '13px',
                        cursor: 'pointer'
                      }}
                    >
                      Check Live Rates
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Live Room Rates Section */}
          {selectedHotel && (
            <section
              style={{
                background: 'rgba(15, 23, 42, 0.78)',
                border: '1px solid rgba(56, 189, 248, 0.25)',
                borderRadius: '18px',
                padding: '22px'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '12px',
                  marginBottom: '16px'
                }}
              >
                <div>
                  <div style={{ fontSize: '12px', color: '#38bdf8', fontWeight: 700, marginBottom: '2px' }}>
                    LIVE NUITÉE INVENTORY • <code>{selectedHotel.id}</code>
                  </div>
                  <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 800 }}>{selectedHotel.name}</h2>
                  <div style={{ fontSize: '13px', color: '#94a3b8', marginTop: '4px' }}>
                    {checkin} → {checkout} ({nights} {nights === 1 ? 'night' : 'nights'}) • {adults}{' '}
                    {adults === 1 ? 'adult' : 'adults'} • {currency}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  {['all', 'refundable', 'breakfast'].map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setFilterMode(mode)}
                      style={{
                        padding: '6px 12px',
                        borderRadius: '999px',
                        border:
                          filterMode === mode
                            ? '1px solid #00e5ff'
                            : '1px solid rgba(255,255,255,0.14)',
                        background:
                          filterMode === mode ? 'rgba(0, 229, 255, 0.16)' : 'transparent',
                        color: filterMode === mode ? '#00e5ff' : '#94a3b8',
                        fontSize: '12px',
                        fontWeight: 700,
                        cursor: 'pointer'
                      }}
                    >
                      {mode === 'all'
                        ? `All (${offers.length})`
                        : mode === 'refundable'
                        ? 'Refundable Only'
                        : 'Breakfast Included'}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => fetchRatesForHotel(selectedHotel)}
                    disabled={loadingRates}
                    style={{
                      padding: '6px 12px',
                      borderRadius: '999px',
                      border: '1px solid rgba(255,255,255,0.16)',
                      background: 'rgba(255,255,255,0.06)',
                      color: '#f8fafc',
                      fontSize: '12px',
                      fontWeight: 700,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px'
                    }}
                  >
                    <RefreshCw size={12} />
                    Refresh
                  </button>
                </div>
              </div>

              {loadingRates && (
                <div
                  style={{
                    padding: '40px 20px',
                    textAlign: 'center',
                    color: '#94a3b8',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '10px'
                  }}
                >
                  <Loader2 size={28} color="#00e5ff" className="animate-spin" />
                  <span>Fetching live Nuitée room rates for {selectedHotel.name}...</span>
                </div>
              )}

              {!loadingRates && ratesError && (
                <div
                  style={{
                    padding: '16px',
                    borderRadius: '12px',
                    background: 'rgba(239, 68, 68, 0.12)',
                    border: '1px solid rgba(239, 68, 68, 0.35)',
                    color: '#fca5a5',
                    fontSize: '14px'
                  }}
                >
                  {ratesError}
                </div>
              )}

              {!loadingRates && !ratesError && filteredOffers.length === 0 && offers.length > 0 && (
                <div style={{ padding: '20px', color: '#94a3b8', fontSize: '14px' }}>
                  No rooms match the current filter. Switch back to <strong>All</strong> to view all{' '}
                  {offers.length} available rates.
                </div>
              )}

              {!loadingRates && filteredOffers.length > 0 && (
                <div style={{ display: 'grid', gap: '12px' }}>
                  {filteredOffers.map((offer) => (
                    <div
                      key={offer.offerId}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: '16px',
                        padding: '16px 18px',
                        borderRadius: '14px',
                        background: 'rgba(2, 6, 23, 0.72)',
                        border: '1px solid rgba(255, 255, 255, 0.09)'
                      }}
                    >
                      <div style={{ flex: '1 1 320px' }}>
                        <div style={{ fontWeight: 800, fontSize: '15px', marginBottom: '6px' }}>
                          {offer.roomName}
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
                          <span
                            style={{
                              fontSize: '12px',
                              fontWeight: 700,
                              padding: '3px 9px',
                              borderRadius: '999px',
                              background: /breakfast/i.test(offer.boardName)
                                ? 'rgba(16, 185, 129, 0.15)'
                                : 'rgba(148, 163, 184, 0.14)',
                              color: /breakfast/i.test(offer.boardName) ? '#34d399' : '#cbd5e1'
                            }}
                          >
                            {offer.boardName}
                          </span>
                          <span
                            style={{
                              fontSize: '12px',
                              fontWeight: 700,
                              padding: '3px 9px',
                              borderRadius: '999px',
                              background: offer.isRefundable
                                ? 'rgba(56, 189, 248, 0.15)'
                                : 'rgba(245, 158, 11, 0.14)',
                              color: offer.isRefundable ? '#38bdf8' : '#fbbf24'
                            }}
                          >
                            {offer.isRefundable ? 'Refundable (RFN)' : 'Non-Refundable (NRFN)'}
                          </span>
                          {offer.cancelDeadline && offer.isRefundable && (
                            <span style={{ fontSize: '11px', color: '#94a3b8' }}>
                              Free cancel until {offer.cancelDeadline.slice(0, 10)}
                            </span>
                          )}
                          {offer.savingsPct > 0 && (
                            <span
                              style={{
                                fontSize: '11px',
                                fontWeight: 800,
                                color: '#34d399',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '3px'
                              }}
                            >
                              <Tag size={11} />
                              {offer.savingsPct}% below OTA retail
                            </span>
                          )}
                        </div>
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '18px',
                          flexWrap: 'wrap'
                        }}
                      >
                        <div style={{ textAlign: 'right' }}>
                          {offer.sspAmount && (
                            <div
                              style={{
                                fontSize: '12px',
                                color: '#64748b',
                                textDecoration: 'line-through'
                              }}
                            >
                              OTA {formatMoney(offer.sspAmount, offer.currency)}
                            </div>
                          )}
                          <div style={{ fontSize: '20px', fontWeight: 900, color: '#f8fafc' }}>
                            {formatMoney(offer.totalAmount, offer.currency)}
                          </div>
                          <div style={{ fontSize: '11px', color: '#94a3b8' }}>
                            {formatMoney(offer.nightlyAmount, offer.currency)} / night • total incl. taxes
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => openCheckout(offer)}
                          style={{
                            padding: '11px 18px',
                            borderRadius: '10px',
                            border: 'none',
                            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                            color: '#ffffff',
                            fontWeight: 800,
                            fontSize: '13px',
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '7px'
                          }}
                        >
                          <CreditCard size={15} />
                          <span>Prebook &amp; Pay</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}
        </main>

        {/* Prebook & LiteAPI Payment SDK Modal */}
        {checkoutOffer && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 1000,
              background: 'rgba(2, 6, 23, 0.82)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
              overflowY: 'auto'
            }}
          >
            <div
              style={{
                width: '100%',
                maxWidth: '540px',
                maxHeight: '92vh',
                overflowY: 'auto',
                background: '#0f172a',
                border: '1px solid rgba(56, 189, 248, 0.35)',
                borderRadius: '20px',
                padding: '24px',
                boxShadow: '0 24px 70px rgba(0, 0, 0, 0.7)'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: '12px',
                  marginBottom: '16px'
                }}
              >
                <div>
                  <div style={{ fontSize: '11px', fontWeight: 800, color: '#00e5ff', letterSpacing: '0.8px' }}>
                    {checkoutStep === 'guest' ? 'STEP 1 OF 2 • GUEST DETAILS' : 'STEP 2 OF 2 • SECURE PAYMENT'}
                  </div>
                  <h3 style={{ margin: '4px 0 2px', fontSize: '18px', fontWeight: 800 }}>
                    {selectedHotel?.name}
                  </h3>
                  <div style={{ fontSize: '13px', color: '#94a3b8' }}>
                    {checkoutOffer.roomName} • {checkoutOffer.boardName}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeCheckout}
                  style={{
                    background: 'rgba(255,255,255,0.08)',
                    border: 'none',
                    color: '#cbd5e1',
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <X size={16} />
                </button>
              </div>

              {/* Booking Summary Pill */}
              <div
                style={{
                  padding: '12px 14px',
                  borderRadius: '12px',
                  background: 'rgba(2, 6, 23, 0.7)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '8px',
                  marginBottom: '18px',
                  fontSize: '13px'
                }}
              >
                <div>
                  <div style={{ color: '#cbd5e1', fontWeight: 700 }}>
                    {checkin} → {checkout} ({nights} nights)
                  </div>
                  <div style={{ color: '#94a3b8', fontSize: '12px' }}>
                    {checkoutOffer.isRefundable ? 'Refundable (RFN)' : 'Non-Refundable (NRFN)'}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '18px', fontWeight: 900, color: '#34d399' }}>
                    {formatMoney(
                      prebookSession?.price ?? checkoutOffer.totalAmount,
                      prebookSession?.currency ?? checkoutOffer.currency
                    )}
                  </div>
                  <div style={{ fontSize: '11px', color: '#94a3b8' }}>Total payable</div>
                </div>
              </div>

              {checkoutStep === 'guest' && (
                <form onSubmit={handlePrebook} style={{ display: 'grid', gap: '14px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <div>
                      <label style={labelStyle}>Lead Guest First Name</label>
                      <input
                        type="text"
                        required
                        value={guestFirstName}
                        onChange={(e) => setGuestFirstName(e.target.value)}
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Lead Guest Last Name</label>
                      <input
                        type="text"
                        required
                        value={guestLastName}
                        onChange={(e) => setGuestLastName(e.target.value)}
                        style={inputStyle}
                      />
                    </div>
                  </div>
                  <div>
                    <label style={labelStyle}>Confirmation Email</label>
                    <input
                      type="email"
                      required
                      placeholder="alex@travelvrse.com"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      style={inputStyle}
                    />
                  </div>

                  {prebookError && (
                    <div
                      style={{
                        padding: '10px 12px',
                        borderRadius: '10px',
                        background: 'rgba(239, 68, 68, 0.14)',
                        border: '1px solid rgba(239, 68, 68, 0.35)',
                        color: '#fca5a5',
                        fontSize: '13px'
                      }}
                    >
                      <div>{prebookError}</div>
                      {prebookPriceDrift && selectedHotel && (
                        <button
                          type="button"
                          onClick={() => {
                            const nextMargin = Math.min(10, Math.max(5, Number(deskMargin) + 2));
                            setDeskMargin(nextMargin);
                            closeCheckout();
                            fetchRatesForHotel(selectedHotel, nextMargin);
                          }}
                          style={{
                            marginTop: '8px',
                            padding: '7px 12px',
                            borderRadius: '8px',
                            border: '1px solid rgba(56, 189, 248, 0.45)',
                            background: 'rgba(56, 189, 248, 0.16)',
                            color: '#7dd3fc',
                            fontSize: '12px',
                            fontWeight: 700,
                            cursor: 'pointer'
                          }}
                        >
                          Re-fetch Rates at {Math.min(10, Math.max(5, Number(deskMargin) + 2))}% Margin →
                        </button>
                      )}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={prebooking}
                    style={{
                      padding: '12px 18px',
                      borderRadius: '12px',
                      border: 'none',
                      background: 'linear-gradient(135deg, #00e5ff 0%, #3b82f6 100%)',
                      color: '#05131e',
                      fontWeight: 800,
                      fontSize: '14px',
                      cursor: prebooking ? 'wait' : 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px'
                    }}
                  >
                    {prebooking ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle2 size={16} />}
                    <span>{prebooking ? 'Locking Live Rate...' : 'Lock Rate & Open Payment'}</span>
                  </button>
                </form>
              )}

              {checkoutStep === 'payment' && prebookSession && (
                <div>
                  <div
                    style={{
                      marginBottom: '12px',
                      fontSize: '12px',
                      color: '#94a3b8',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '8px'
                    }}
                  >
                    <span>
                      Prebook ID: <code style={{ color: '#cbd5e1' }}>{prebookSession.prebookId}</code>
                    </span>
                    <span
                      style={{
                        fontWeight: 800,
                        color: prebookSession.publicKeyMode === 'live' ? '#34d399' : '#fbbf24'
                      }}
                    >
                      {prebookSession.publicKeyMode === 'live' ? 'LIVE CARD PAYMENT' : 'SANDBOX TEST PAYMENT'}
                    </span>
                  </div>

                  {paymentSdkError && (
                    <div
                      style={{
                        padding: '10px 12px',
                        borderRadius: '10px',
                        background: 'rgba(239, 68, 68, 0.14)',
                        border: '1px solid rgba(239, 68, 68, 0.35)',
                        color: '#fca5a5',
                        fontSize: '13px',
                        marginBottom: '12px'
                      }}
                    >
                      {paymentSdkError}
                    </div>
                  )}

                  <div
                    id="private-book-payment-element"
                    style={{
                      minHeight: '260px',
                      borderRadius: '12px',
                      background: 'rgba(2, 6, 23, 0.6)',
                      padding: '12px'
                    }}
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </PasswordGate>
  );
}
