import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  MapPin,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
  Volume2
} from 'lucide-react';
import Layout from '../components/Layout';
import Footer from '../components/Footer';
import { buildStayJsonLd, getStayBySlug } from '../data/buildDestinationJsonLd';
import { getComparisonForNeighbourhood } from '../data/londonComparisons';
import { EDITORIAL_DISCLOSURE, SCOUT_ALEX_HURD, SITE_ORIGIN } from '../data/southBankCanonicalData';
import { computeTripDates, getDefaultTripContext, savePortableTripContext } from '../services/vibeProfileStore';
import { fetchLiveLondonNuiteeFeeds, rankPhotosByVibe } from '../services/nuiteeLiveFeedService';

export default function LondonStayPage() {
  const { slug, stayId } = useParams();
  const { hood, stay } = useMemo(() => getStayBySlug(slug, stayId), [slug, stayId]);
  const comparison = useMemo(() => (hood ? getComparisonForNeighbourhood(hood.slug) : null), [hood]);
  const jsonLd = useMemo(() => (hood && stay ? buildStayJsonLd(hood, stay) : null), [hood, stay]);

  const routeKey = `${slug || ''}:${stayId || ''}`;
  const [tripContext, setTripContext] = useState(() => getDefaultTripContext());
  const fetchKey = `${routeKey}:${tripContext.checkin}:${tripContext.checkout}:${tripContext.guests}`;
  const [liveState, setLiveState] = useState({ key: '', hotel: null });
  const [photoState, setPhotoState] = useState({ key: '', idx: 0 });

  const photoIdx = photoState.key === routeKey ? photoState.idx : 0;
  const setPhotoIdx = (updater) =>
    setPhotoState((prev) => {
      const cur = prev.key === routeKey ? prev.idx : 0;
      const next = typeof updater === 'function' ? updater(cur) : updater;
      return { key: routeKey, idx: next };
    });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug, stayId]);

  useEffect(() => {
    if (!stay) return;
    let cancelled = false;
    fetchLiveLondonNuiteeFeeds([stay], {
      checkin: tripContext.checkin,
      checkout: tripContext.checkout,
      adults: tripContext.guests || 2
    })
      .then((res) => {
        if (!cancelled) {
          setLiveState({ key: fetchKey, hotel: res?.hotelsById?.[stay.id] || null });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLiveState({ key: fetchKey, hotel: null });
        }
      });
    return () => {
      cancelled = true;
    };
  }, [stay, fetchKey, tripContext.checkin, tripContext.checkout, tripContext.guests]);

  const liveHotel = liveState.key === fetchKey ? liveState.hotel : null;
  const loadingRates = Boolean(stay) && liveState.key !== fetchKey;

  const updateTrip = (patch) => {
    const nextNights = patch.nights ?? tripContext.nights;
    const nextCheckin = patch.checkin ?? tripContext.checkin;
    const { checkin, checkout, nights } = computeTripDates('custom', nextNights, nextCheckin);
    const updated = {
      ...tripContext,
      ...patch,
      checkin,
      checkout,
      nights
    };
    setTripContext(updated);
    savePortableTripContext(updated);
  };

  if (!hood || !stay) {
    return (
      <Layout>
        <Helmet>
          <title>Stay Not Found | Travelvrse</title>
          <meta name="robots" content="noindex" />
        </Helmet>
        <div
          style={{
            minHeight: '70vh',
            background: '#0b0d10',
            color: '#f8f7f4',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '48px 20px',
            textAlign: 'center'
          }}
        >
          <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '30px', marginBottom: '10px' }}>
            Hotel Vibe Signature Not Found
          </h1>
          <p style={{ color: 'rgba(248, 247, 244, 0.68)', maxWidth: '480px', marginBottom: '20px', lineHeight: 1.6 }}>
            We could not find that property signature. Explore our verified London neighbourhood guides instead.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link
              to="/destinations/london/south-bank"
              style={{
                padding: '11px 18px',
                borderRadius: '999px',
                background: '#e6c587',
                color: '#0b0d10',
                fontWeight: 700,
                fontSize: '13px',
                textDecoration: 'none'
              }}
            >
              Explore South Bank (SE1)
            </Link>
            <Link
              to="/"
              style={{
                padding: '11px 18px',
                borderRadius: '999px',
                border: '1px solid rgba(255,255,255,0.2)',
                color: '#f8f7f4',
                fontWeight: 600,
                fontSize: '13px',
                textDecoration: 'none'
              }}
            >
              Travelvrse Home
            </Link>
          </div>
        </div>
        <Footer />
      </Layout>
    );
  }

  const hubUrl = `/destinations/london/${hood.slug}`;
  const canonicalUrl = `${SITE_ORIGIN}${hubUrl}/stays/${stay.id}`;
  const pageTitle = `${stay.name} Vibe Signature — ${hood.cityName}, London (${stay.postcode || hood.postcode}) | Travelvrse`;
  const pageDesc = `${stay.bestFor} in ${hood.fullTitle}. ${stay.sleepAndSound?.headline || stay.loveThisIf} Indicative rate from £${stay.indicativeRate}/night.`;
  const ogImage = `${SITE_ORIGIN}${stay.image}`;

  const rawPhotos = liveHotel?.photos?.length
    ? rankPhotosByVibe(liveHotel.photos, [])
    : [{ url: stay.image, caption: stay.name }];
  const photos = rawPhotos.length > 0 ? rawPhotos : [{ url: stay.image, caption: stay.name }];
  const safePhotoIdx = photoIdx % photos.length;
  const activePhoto = photos[safePhotoIdx] || { url: stay.image, caption: stay.name };

  const nightlyRate = liveHotel?.liveRate || liveHotel?.retailRate || stay.indicativeRate || 245;
  const totalRate = Math.round(nightlyRate * (tripContext.nights || 2));
  const otherStays = (hood.stays || []).filter((s) => s.id !== stay.id);
  const walkableGems = hood.gems || [];
  const vibeWalkUrl = stay.vibeWalk?.url || '';
  const isExternalWalk = /^https?:\/\//i.test(vibeWalkUrl);

  return (
    <Layout>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:image" content={ogImage} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDesc} />
        <meta name="twitter:image" content={ogImage} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <div
        style={{
          background: '#0b0d10',
          color: '#f8f7f4',
          minHeight: '100vh',
          padding: '24px 20px 88px 20px',
          fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif"
        }}
      >
        <div style={{ maxWidth: '1120px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '7px',
              fontSize: '12.5px',
              color: 'rgba(248, 247, 244, 0.62)',
              flexWrap: 'wrap'
            }}
          >
            <Link to="/" style={{ color: 'rgba(248, 247, 244, 0.62)', textDecoration: 'none' }}>Home</Link>
            <span>›</span>
            <Link to={hubUrl} style={{ color: 'rgba(248, 247, 244, 0.78)', textDecoration: 'none' }}>{hood.fullTitle}</Link>
            <span>›</span>
            <span style={{ color: '#e6c587', fontWeight: 600 }}>{stay.name}</span>
          </nav>

          {/* Hero & Live Booking Box */}
          <header
            style={{
              background: '#111419',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '20px',
              padding: '22px'
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', marginBottom: '12px' }}>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  padding: '4px 10px',
                  borderRadius: '999px',
                  background: 'rgba(230, 197, 135, 0.14)',
                  border: '1px solid rgba(230, 197, 135, 0.35)',
                  color: '#e6c587'
                }}
              >
                {stay.stayFormat || 'Curated Stay'}
              </span>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  padding: '4px 10px',
                  borderRadius: '999px',
                  background: 'rgba(110, 231, 183, 0.12)',
                  border: '1px solid rgba(110, 231, 183, 0.3)',
                  color: '#6ee7b7'
                }}
              >
                {stay.vibeMatchBase}% {hood.cityName} Vibe Match
              </span>
              <span style={{ fontSize: '12px', color: 'rgba(248, 247, 244, 0.64)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <MapPin size={13} color="#7dd3fc" />
                {stay.address || hood.cityName}, {stay.postcode || hood.postcode}
              </span>
            </div>

            <h1
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: 'clamp(28px, 4vw, 40px)',
                fontWeight: 500,
                lineHeight: 1.15,
                margin: '0 0 12px 0',
                color: '#f8f7f4'
              }}
            >
              {stay.name}: 5-Pillar Vibe Signature &amp; Stay Guide
            </h1>

            <p style={{ fontSize: '15px', color: 'rgba(248, 247, 244, 0.84)', lineHeight: 1.65, margin: '0 0 18px 0', maxWidth: '880px' }}>
              <strong style={{ color: '#e6c587' }}>Quick Answer:</strong> {stay.bestFor}. {stay.loveThisIf}{' '}
              <span>({stay.walkability}.)</span>
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '18px', alignItems: 'stretch' }}>
              {/* Photo Carousel */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ position: 'relative', borderRadius: '14px', overflow: 'hidden', background: '#0b0d10', aspectRatio: '16 / 10' }}>
                  <img
                    src={activePhoto.url}
                    alt={activePhoto.caption || stay.name}
                    onError={(e) => {
                      if (e.currentTarget.src !== `${window.location.origin}${stay.image}`) {
                        e.currentTarget.src = stay.image;
                      }
                    }}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                  {photos.length > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Previous photo"
                        onClick={() => setPhotoIdx((prev) => (prev - 1 + photos.length) % photos.length)}
                        style={{
                          position: 'absolute',
                          left: '10px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          width: '34px',
                          height: '34px',
                          minHeight: '34px',
                          borderRadius: '999px',
                          border: '1px solid rgba(255,255,255,0.25)',
                          background: 'rgba(11, 13, 16, 0.72)',
                          color: '#ffffff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer'
                        }}
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <button
                        type="button"
                        aria-label="Next photo"
                        onClick={() => setPhotoIdx((prev) => (prev + 1) % photos.length)}
                        style={{
                          position: 'absolute',
                          right: '10px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          width: '34px',
                          height: '34px',
                          minHeight: '34px',
                          borderRadius: '999px',
                          border: '1px solid rgba(255,255,255,0.25)',
                          background: 'rgba(11, 13, 16, 0.72)',
                          color: '#ffffff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer'
                        }}
                      >
                        <ChevronRight size={16} />
                      </button>
                      <div
                        style={{
                          position: 'absolute',
                          bottom: '10px',
                          right: '10px',
                          padding: '4px 9px',
                          borderRadius: '999px',
                          background: 'rgba(11, 13, 16, 0.78)',
                          fontSize: '11px',
                          color: '#f8f7f4'
                        }}
                      >
                        {safePhotoIdx + 1} / {photos.length}
                      </div>
                    </>
                  )}
                </div>
                {photos.length > 1 && (
                  <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '2px' }}>
                    {photos.slice(0, 6).map((p, idx) => (
                      <button
                        key={`${p.url}-${idx}`}
                        type="button"
                        onClick={() => setPhotoIdx(idx)}
                        style={{
                          padding: 0,
                          minHeight: 0,
                          width: '68px',
                          height: '46px',
                          borderRadius: '8px',
                          overflow: 'hidden',
                          border: idx === safePhotoIdx ? '2px solid #e6c587' : '1px solid rgba(255,255,255,0.14)',
                          background: '#0b0d10',
                          cursor: 'pointer',
                          flexShrink: 0
                        }}
                      >
                        <img src={p.url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Rate, Dates & Booking Card */}
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '14px',
                  padding: '18px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '14px'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '10px', marginBottom: '6px' }}>
                    <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#6ee7b7' }}>
                      {loadingRates ? 'Checking Live Nuitée Rate…' : liveHotel?.isLiveRate ? 'Live Nuitée Member Rate' : 'Verified Indicative Rate'}
                    </span>
                    <span style={{ fontSize: '26px', fontWeight: 700, color: '#f8f7f4' }}>
                      £{nightlyRate}
                      <span style={{ fontSize: '13px', fontWeight: 500, color: 'rgba(248, 247, 244, 0.62)' }}>/nt</span>
                    </span>
                  </div>
                  <div style={{ fontSize: '12.5px', color: 'rgba(248, 247, 244, 0.68)', marginBottom: '12px' }}>
                    Est. £{totalRate} total for {tripContext.nights} nights · {tripContext.guests} guests
                    {liveHotel?.roomName ? ` · ${liveHotel.roomName}` : ''}
                  </div>

                  {/* Trip Controls */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr', gap: '8px', marginBottom: '12px' }}>
                    <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '11px', color: 'rgba(248, 247, 244, 0.62)' }}>
                      Check-in
                      <input
                        type="date"
                        value={tripContext.checkin}
                        onChange={(e) => updateTrip({ checkin: e.target.value })}
                        style={{
                          background: '#0b0d10',
                          border: '1px solid rgba(255, 255, 255, 0.16)',
                          borderRadius: '8px',
                          color: '#f8f7f4',
                          padding: '7px 8px',
                          fontSize: '12px'
                        }}
                      />
                    </label>
                    <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '11px', color: 'rgba(248, 247, 244, 0.62)' }}>
                      Nights
                      <select
                        value={tripContext.nights}
                        onChange={(e) => updateTrip({ nights: Number(e.target.value) })}
                        style={{
                          background: '#0b0d10',
                          border: '1px solid rgba(255, 255, 255, 0.16)',
                          borderRadius: '8px',
                          color: '#f8f7f4',
                          padding: '7px 8px',
                          fontSize: '12px'
                        }}
                      >
                        {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                          <option key={n} value={n}>{n} {n === 1 ? 'night' : 'nights'}</option>
                        ))}
                      </select>
                    </label>
                    <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '11px', color: 'rgba(248, 247, 244, 0.62)' }}>
                      Guests
                      <select
                        value={tripContext.guests}
                        onChange={(e) => updateTrip({ guests: Number(e.target.value) })}
                        style={{
                          background: '#0b0d10',
                          border: '1px solid rgba(255, 255, 255, 0.16)',
                          borderRadius: '8px',
                          color: '#f8f7f4',
                          padding: '7px 8px',
                          fontSize: '12px'
                        }}
                      >
                        {[1, 2, 3, 4].map((g) => (
                          <option key={g} value={g}>{g} {g === 1 ? 'guest' : 'guests'}</option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <div style={{ fontSize: '12px', color: 'rgba(248, 247, 244, 0.72)', lineHeight: 1.5 }}>
                    <div><strong>Walkability:</strong> {stay.walkability}</div>
                    {stay.officialUrl && (
                      <div style={{ marginTop: '4px' }}>
                        <a
                          href={stay.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: '#7dd3fc', textDecoration: 'underline', textUnderlineOffset: '2px', inlineSize: 'auto', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                        >
                          Official Property Website <ExternalLink size={12} />
                        </a>
                      </div>
                    )}
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
                  <Link
                    to={`/booking/confirm?hotel=${encodeURIComponent(stay.id)}&tier=normal&checkin=${encodeURIComponent(tripContext.checkin)}&nights=${tripContext.nights}&guests=${tripContext.guests}&hood=${encodeURIComponent(hood.slug)}`}
                    style={{
                      minHeight: '44px',
                      borderRadius: '999px',
                      background: '#ffffff',
                      color: '#0b0d10',
                      fontSize: '13.5px',
                      fontWeight: 700,
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px'
                    }}
                  >
                    <span>Continue to Book</span>
                    <ArrowRight size={15} />
                  </Link>

                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <Link
                      to={hubUrl}
                      style={{
                        flex: 1,
                        minHeight: '40px',
                        borderRadius: '999px',
                        background: 'rgba(255, 255, 255, 0.06)',
                        border: '1px solid rgba(255, 255, 255, 0.16)',
                        color: '#f8f7f4',
                        fontSize: '12.5px',
                        fontWeight: 600,
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '5px',
                        padding: '0 12px'
                      }}
                    >
                      <ArrowLeft size={13} />
                      <span>Back to {hood.cityName} Guide</span>
                    </Link>

                    {stay.vibeWalk?.enabled && vibeWalkUrl && (
                      isExternalWalk ? (
                        <a
                          href={vibeWalkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            flex: 1,
                            minHeight: '40px',
                            borderRadius: '999px',
                            background: 'rgba(230, 197, 135, 0.14)',
                            border: '1px solid rgba(230, 197, 135, 0.35)',
                            color: '#e6c587',
                            fontSize: '12.5px',
                            fontWeight: 700,
                            textDecoration: 'none',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '5px',
                            padding: '0 12px'
                          }}
                        >
                          <Sparkles size={13} />
                          <span>{stay.vibeWalk.ctaLabel || 'Step Inside Vibe Walk'}</span>
                        </a>
                      ) : (
                        <Link
                          to={vibeWalkUrl}
                          style={{
                            flex: 1,
                            minHeight: '40px',
                            borderRadius: '999px',
                            background: 'rgba(230, 197, 135, 0.14)',
                            border: '1px solid rgba(230, 197, 135, 0.35)',
                            color: '#e6c587',
                            fontSize: '12.5px',
                            fontWeight: 700,
                            textDecoration: 'none',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '5px',
                            padding: '0 12px'
                          }}
                        >
                          <Sparkles size={13} />
                          <span>{stay.vibeWalk.ctaLabel || 'Step Inside Vibe Walk'}</span>
                        </Link>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* 5-Pillar Atmosvibe Property Signature */}
          <section
            style={{
              background: '#111419',
              border: '1px solid rgba(230, 197, 135, 0.24)',
              borderRadius: '18px',
              padding: '22px'
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '12px', marginBottom: '16px' }}>
              <div>
                <div style={{ fontSize: '10.5px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#e6c587', marginBottom: '4px' }}>
                  Atmosvibe Property Vibe Signature · {stay.postcode || hood.postcode}
                </div>
                <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '22px', fontWeight: 500, margin: 0 }}>
                  How {stay.name} Actually Feels
                </h2>
              </div>
              <a
                href={`https://atmosvibe.io/signatures/london/${hood.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: '12px', color: '#7dd3fc', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '2px' }}
              >
                Canonical {hood.cityName} sensory dataset on Atmosvibe ↗
              </a>
            </div>

            {stay.sensoryScores && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px', marginBottom: '18px' }}>
                {[
                  { label: 'Sleep & Acoustic Calm', val: stay.sensoryScores.acousticCalm, color: '#6ee7b7' },
                  { label: 'Local Character', val: stay.sensoryScores.localCharacter, color: '#38bdf8' },
                  { label: 'Design Edge', val: stay.sensoryScores.designEdge, color: '#e6c587' }
                ].map((bar) => (
                  <div key={bar.label} style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '12px 14px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>
                      <span>{bar.label}</span>
                      <span style={{ color: bar.color }}>{bar.val}/100</span>
                    </div>
                    <div style={{ height: '6px', borderRadius: '999px', background: 'rgba(255,255,255,0.1)', overflow: 'hidden' }}>
                      <div style={{ width: `${Math.min(100, bar.val)}%`, height: '100%', background: bar.color, borderRadius: '999px' }} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
              {stay.sleepAndSound && (
                <div style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#6ee7b7', marginBottom: '6px' }}>
                    <Volume2 size={14} /> Pillar 1 · Sleep &amp; Sound
                  </div>
                  <h3 style={{ fontSize: '15px', fontWeight: 600, margin: '0 0 8px 0', color: '#f8f7f4' }}>{stay.sleepAndSound.headline}</h3>
                  <p style={{ fontSize: '12.5px', color: 'rgba(248,247,244,0.78)', lineHeight: 1.55, margin: '0 0 6px 0' }}>{stay.sleepAndSound.bedroomQuiet}</p>
                  <p style={{ fontSize: '12.5px', color: 'rgba(248,247,244,0.68)', lineHeight: 1.55, margin: '0 0 6px 0' }}>{stay.sleepAndSound.socialNoise}</p>
                  {stay.sleepAndSound.roomTip && (
                    <div style={{ fontSize: '12px', color: '#6ee7b7', lineHeight: 1.5 }}><strong>Room Tip:</strong> {stay.sleepAndSound.roomTip}</div>
                  )}
                </div>
              )}

              {stay.designAndLight && (
                <div style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#e6c587', marginBottom: '6px' }}>
                    <Sun size={14} /> Pillar 2 · Design &amp; Light
                  </div>
                  <h3 style={{ fontSize: '15px', fontWeight: 600, margin: '0 0 8px 0', color: '#f8f7f4' }}>{stay.designAndLight.headline}</h3>
                  <p style={{ fontSize: '12.5px', color: 'rgba(248,247,244,0.78)', lineHeight: 1.55, margin: '0 0 6px 0' }}>
                    <strong>Materials:</strong> {stay.designAndLight.materials}
                  </p>
                  <p style={{ fontSize: '12.5px', color: 'rgba(248,247,244,0.72)', lineHeight: 1.55, margin: 0 }}>
                    <strong>Light Mood:</strong> {stay.designAndLight.lightingMood}
                  </p>
                </div>
              )}

              {stay.timeOfDayShift && (
                <div style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#fbbf24', marginBottom: '6px' }}>
                    <Clock size={14} /> Pillar 3 &amp; 5 · Time-of-Day Shift &amp; Best Time
                  </div>
                  {stay.bestWindow && (
                    <div style={{ fontSize: '13.5px', fontWeight: 600, color: '#f8f7f4', marginBottom: '8px' }}>
                      Best Window: {stay.bestWindow}
                    </div>
                  )}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12.5px', color: 'rgba(248,247,244,0.76)', lineHeight: 1.5 }}>
                    <div><strong>Morning:</strong> {stay.timeOfDayShift.morning}</div>
                    <div><strong>Golden Hour:</strong> {stay.timeOfDayShift.goldenHour}</div>
                    <div><strong>After Dark:</strong> {stay.timeOfDayShift.afterDark}</div>
                  </div>
                </div>
              )}

              {stay.hostVibe && (
                <div style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#7dd3fc', marginBottom: '6px' }}>
                    <Users size={14} /> Pillar 4 · Host Vibe &amp; Crowd
                  </div>
                  <h3 style={{ fontSize: '15px', fontWeight: 600, margin: '0 0 8px 0', color: '#f8f7f4' }}>{stay.hostVibe.warmthVerdict}</h3>
                  <div style={{ fontSize: '12.5px', color: 'rgba(248,247,244,0.78)', lineHeight: 1.55, display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <div><strong>Archetype:</strong> {stay.hostVibe.archetype}</div>
                    <div><strong>Service Pacing:</strong> {stay.hostVibe.servicePacing}</div>
                    {stay.whoYoullMeet && <div><strong>Who You’ll Meet:</strong> {stay.whoYoullMeet}</div>}
                    {stay.hostVibe.arrivalTip && <div style={{ color: '#7dd3fc' }}><strong>Arrival Tip:</strong> {stay.hostVibe.arrivalTip}</div>}
                  </div>
                </div>
              )}
            </div>

            {stay.sixtyMetrePairing && (
              <div
                style={{
                  marginTop: '14px',
                  padding: '12px 14px',
                  borderRadius: '12px',
                  background: 'rgba(110, 231, 183, 0.08)',
                  border: '1px solid rgba(110, 231, 183, 0.25)',
                  fontSize: '13px',
                  color: '#6ee7b7',
                  lineHeight: 1.55
                }}
              >
                <strong>60-Metre Local Pairing:</strong> {stay.sixtyMetrePairing}
              </div>
            )}
          </section>

          {/* Honest Fit Cards */}
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
            <div style={{ background: '#111419', border: '1px solid rgba(110, 231, 183, 0.28)', borderRadius: '16px', padding: '18px' }}>
              <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#6ee7b7', marginBottom: '6px' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <CheckCircle2 size={14} /> Love This Stay If…
                </span>
              </div>
              <p style={{ margin: 0, fontSize: '13.5px', color: 'rgba(248,247,244,0.84)', lineHeight: 1.6 }}>{stay.loveThisIf}</p>
            </div>
            <div style={{ background: '#111419', border: '1px solid rgba(251, 191, 36, 0.28)', borderRadius: '16px', padding: '18px' }}>
              <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#fbbf24', marginBottom: '6px' }}>
                Honest Trade-Off · Skip If…
              </div>
              <p style={{ margin: 0, fontSize: '13.5px', color: 'rgba(248,247,244,0.82)', lineHeight: 1.6 }}>{stay.avoidThisIf}</p>
            </div>
          </section>

          {/* On-Site Spaces & Dining */}
          {stay.onsiteVenues?.length > 0 && (
            <section style={{ background: '#111419', border: '1px solid rgba(255, 255, 255, 0.09)', borderRadius: '18px', padding: '22px' }}>
              <div style={{ fontSize: '10.5px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#e6c587', marginBottom: '4px' }}>
                On-Site Spaces &amp; Drinking / Dining
              </div>
              <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '21px', fontWeight: 500, margin: '0 0 14px 0' }}>
                Inside {stay.name}
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }}>
                {stay.onsiteVenues.map((v) => (
                  <article key={v.id} style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', overflow: 'hidden' }}>
                    {v.photo && (
                      <div style={{ aspectRatio: '16 / 9', overflow: 'hidden', background: '#0b0d10' }}>
                        <img src={v.photo} alt={v.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                      </div>
                    )}
                    <div style={{ padding: '14px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '5px' }}>
                        <span style={{ fontSize: '10.5px', fontWeight: 700, textTransform: 'uppercase', color: '#e6c587' }}>{v.tag}</span>
                        {v.bestWindow && <span style={{ fontSize: '11px', color: '#6ee7b7' }}>{v.bestWindow}</span>}
                      </div>
                      <h3 style={{ fontSize: '16px', fontWeight: 600, margin: '0 0 6px 0', color: '#f8f7f4' }}>{v.name}</h3>
                      <p style={{ margin: 0, fontSize: '12.5px', color: 'rgba(248,247,244,0.74)', lineHeight: 1.55 }}>{v.note}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* Walkable Local Gems */}
          {walkableGems.length > 0 && (
            <section style={{ background: '#111419', border: '1px solid rgba(255, 255, 255, 0.09)', borderRadius: '18px', padding: '22px' }}>
              <div style={{ fontSize: '10.5px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#6ee7b7', marginBottom: '4px' }}>
                Step Out the Door · {hood.cityName}
              </div>
              <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '21px', fontWeight: 500, margin: '0 0 14px 0' }}>
                Walkable Independent Local Gems Around {stay.name}
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }}>
                {walkableGems.map((gem) => {
                  const gemUrl = `${hubUrl}/places/${gem.id}`;
                  return (
                    <article key={gem.id} style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '14px 16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '8px' }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px', marginBottom: '4px' }}>
                          <h3 style={{ fontSize: '16px', fontWeight: 600, margin: 0 }}>
                            <Link to={gemUrl} style={{ color: '#f8f7f4', textDecoration: 'none' }}>{gem.name}</Link>
                          </h3>
                          <span style={{ fontSize: '11px', color: '#6ee7b7', fontWeight: 600, whiteSpace: 'nowrap' }}>{gem.walkTime}</span>
                        </div>
                        <p style={{ margin: 0, fontSize: '12.5px', color: 'rgba(248,247,244,0.74)', lineHeight: 1.5 }}>{gem.desc}</p>
                      </div>
                      <Link to={gemUrl} style={{ fontSize: '12px', fontWeight: 600, color: '#7dd3fc', textDecoration: 'none' }}>
                        View Local Gem Vibe Signature →
                      </Link>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* Comparison Callout + Sibling Stays */}
          {(comparison || otherStays.length > 0) && (
            <section style={{ background: '#111419', border: '1px solid rgba(255, 255, 255, 0.09)', borderRadius: '18px', padding: '22px' }}>
              {comparison && (
                <div
                  style={{
                    marginBottom: otherStays.length > 0 ? '16px' : 0,
                    padding: '14px 16px',
                    borderRadius: '12px',
                    background: 'rgba(125, 211, 252, 0.08)',
                    border: '1px solid rgba(125, 211, 252, 0.25)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px'
                  }}
                >
                  <div>
                    <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: '#7dd3fc', marginBottom: '3px' }}>
                      Head-to-Head Comparison
                    </div>
                    <div style={{ fontSize: '14px', fontWeight: 600, color: '#f8f7f4' }}>{comparison.headline}</div>
                  </div>
                  <Link
                    to={`/compare/${comparison.slug}`}
                    style={{ fontSize: '12.5px', fontWeight: 700, color: '#7dd3fc', textDecoration: 'none' }}
                  >
                    Compare Side-by-Side →
                  </Link>
                </div>
              )}

              {otherStays.length > 0 && (
                <>
                  <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '19px', fontWeight: 500, margin: '0 0 12px 0' }}>
                    Other Verified Stays in {hood.cityName}
                  </h2>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '10px' }}>
                    {otherStays.map((other) => (
                      <Link
                        key={other.id}
                        to={`${hubUrl}/stays/${other.id}`}
                        style={{
                          background: 'rgba(255,255,255,0.025)',
                          border: '1px solid rgba(255,255,255,0.08)',
                          borderRadius: '12px',
                          padding: '12px 14px',
                          textDecoration: 'none',
                          color: '#f8f7f4'
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px', marginBottom: '4px' }}>
                          <strong style={{ fontSize: '14.5px' }}>{other.name}</strong>
                          <span style={{ fontSize: '12px', color: '#6ee7b7', fontWeight: 700 }}>£{other.indicativeRate}/nt</span>
                        </div>
                        <div style={{ fontSize: '12px', color: 'rgba(248,247,244,0.68)' }}>{other.bestFor}</div>
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </section>
          )}

          {/* Stay FAQs */}
          {stay.faqs?.length > 0 && (
            <section style={{ background: '#111419', border: '1px solid rgba(255, 255, 255, 0.09)', borderRadius: '18px', padding: '22px' }}>
              <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '20px', fontWeight: 500, margin: '0 0 12px 0' }}>
                Frequently asked questions about {stay.name}
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {stay.faqs.map((f, idx) => (
                  <details
                    key={idx}
                    open={idx === 0}
                    style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '12px 14px' }}
                  >
                    <summary style={{ cursor: 'pointer', fontSize: '13.5px', fontWeight: 600, color: '#f8f7f4' }}>
                      {f.q}
                    </summary>
                    <p style={{ margin: '8px 0 0 0', fontSize: '13px', color: 'rgba(248,247,244,0.78)', lineHeight: 1.6 }}>{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* Editorial Independence */}
          <section style={{ background: '#111419', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '16px', padding: '18px 20px', fontSize: '12.5px', color: 'rgba(248,247,244,0.68)', lineHeight: 1.6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '7px', color: '#f8f7f4', fontWeight: 600, marginBottom: '6px' }}>
              <ShieldCheck size={15} color="#6ee7b7" />
              <span>{EDITORIAL_DISCLOSURE.title}</span>
            </div>
            <p style={{ margin: '0 0 6px 0' }}>{EDITORIAL_DISCLOSURE.summary}</p>
            <p style={{ margin: 0 }}>
              Field-audited by <Link to="/scouts/alex-hurd" style={{ color: '#e6c587' }}>{SCOUT_ALEX_HURD.name} ({SCOUT_ALEX_HURD.handle})</Link> · {EDITORIAL_DISCLOSURE.affiliateNote}
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </Layout>
  );
}
