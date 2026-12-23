import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Grid,
  Heart,
  Sparkles,
  Star,
  Sun,
  Users,
  Volume2,
  X
} from 'lucide-react';
import Layout from '../components/Layout';
import Footer from '../components/Footer';
import FieldVerificationPanel from '../components/FieldVerificationPanel';
import StepInside3DCard from '../components/StepInside3DCard';
import { useTripBackpack } from '../context/TripBackpackContext';
import { getScout3DForStay } from '../data/southBankScoutPins';
import { trackStepInside3DEvent } from '../services/vibeIntentTelemetry';
import { buildStayFaqsList, buildStayJsonLd, buildStayMeta, getStayBySlug, toAbsoluteImageUrl } from '../data/buildDestinationJsonLd';
import { getComparisonForNeighbourhood } from '../data/londonComparisons';
import { SITE_ORIGIN } from '../data/southBankCanonicalData';
import { computeTripDates, getDefaultTripContext, savePortableTripContext } from '../services/vibeProfileStore';
import { buildNuiteeStorefrontUrl, fetchLiveLondonNuiteeFeeds, rankPhotosByVibe } from '../services/nuiteeLiveFeedService';
import { getDiningProfileById } from '../data/londonExperiencesBookingRegistry';
import { buildDiningBookingUrl, trackDiningBookingClick } from '../services/experienceBookingService';
import './EditorialDetailPages.css';

export default function LondonStayPage() {
  const { slug, stayId } = useParams();
  const backpack = useTripBackpack();
  const touchStartXRef = useRef(null);
  const { hood, stay } = useMemo(() => getStayBySlug(slug, stayId), [slug, stayId]);
  const scout3D = useMemo(() => getScout3DForStay(hood?.slug, stay?.id), [hood?.slug, stay?.id]);
  const [open3DTrigger, setOpen3DTrigger] = useState(null);
  const comparison = useMemo(() => (hood ? getComparisonForNeighbourhood(hood.slug) : null), [hood]);
  const stayFaqs = useMemo(() => buildStayFaqsList(hood, stay), [hood, stay]);
  const jsonLd = useMemo(() => (hood && stay ? buildStayJsonLd(hood, stay) : null), [hood, stay]);

  const routeKey = `${slug || ''}:${stayId || ''}`;
  const [tripContext, setTripContext] = useState(() => getDefaultTripContext());
  const fetchKey = `${routeKey}:${tripContext.checkin}:${tripContext.checkout}:${tripContext.guests}`;
  const [liveState, setLiveState] = useState({ key: '', hotelsById: {}, done: false });
  const [photoState, setPhotoState] = useState({ key: '', idx: 0 });
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const photoIdx = photoState.key === routeKey ? photoState.idx : 0;
  const setPhotoIdx = (updater) =>
    setPhotoState((prev) => {
      const cur = prev.key === routeKey ? prev.idx : 0;
      const next = typeof updater === 'function' ? updater(cur) : updater;
      return { key: routeKey, idx: next };
    });

  useEffect(() => {
    window.scrollTo(0, 0);
    setLightboxIdx(null);
  }, [slug, stayId]);

  useEffect(() => {
    if (lightboxIdx === null || typeof window === 'undefined') return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx]);

  useEffect(() => {
    if (!stay) return;
    let cancelled = false;
    fetchLiveLondonNuiteeFeeds(hood?.stays || [stay], {
      checkin: tripContext.checkin,
      checkout: tripContext.checkout,
      adults: tripContext.guests || 2,
      onPreliminary: (partial) => {
        if (!cancelled && partial?.hotelsById) {
          setLiveState((prev) => ({
            key: fetchKey,
            hotelsById: partial.hotelsById,
            done: prev.key === fetchKey ? prev.done : false
          }));
        }
      }
    })
      .then((res) => {
        if (!cancelled) {
          setLiveState({ key: fetchKey, hotelsById: res?.hotelsById || {}, done: true });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLiveState({ key: fetchKey, hotelsById: {}, done: true });
        }
      });
    return () => {
      cancelled = true;
    };
  }, [hood, stay, fetchKey, tripContext.checkin, tripContext.checkout, tripContext.guests]);

  const liveHotelsById = liveState.key === fetchKey ? liveState.hotelsById : {};
  const liveHotel = liveHotelsById[stay?.id] || null;
  const loadingRates = Boolean(stay) && !(liveState.key === fetchKey && liveState.done);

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
        <div className="abnb-page" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '64px 20px', textAlign: 'center' }}>
          <h1 className="abnb-h1" style={{ marginBottom: '10px' }}>Hotel Stay Guide Not Found</h1>
          <p className="abnb-lead" style={{ maxWidth: '480px', marginBottom: '22px' }}>
            We could not find that hotel stay guide. Explore our verified London neighbourhood guides instead.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link to="/destinations/london/south-bank" className="abnb-rose-btn">
              Explore South Bank (SE1)
            </Link>
            <Link to="/" className="abnb-outline-btn">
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
  const { title: pageTitle, description: pageDesc } = buildStayMeta(hood, stay);
  const ogImage = toAbsoluteImageUrl(stay.image);

  const rawLivePhotos = liveHotel?.photos?.length
    ? rankPhotosByVibe(liveHotel.photos, [])
    : [{ url: stay.image, caption: stay.name }];
  const supplementalPhotos = [
    { url: stay.image, caption: stay.name },
    ...(stay.onsiteVenues || []).map((v) => ({ url: v.photo, caption: `${v.name} · ${v.tag}` })),
    ...(scout3D?.scenes || []).filter((sc) => sc.isOnProperty).map((sc) => ({ url: sc.previewImage, caption: `${sc.name} · 3D Preview` }))
  ].filter((p) => Boolean(p?.url));

  const seenUrls = new Set();
  const photos = [...rawLivePhotos, ...supplementalPhotos].filter((p) => {
    if (!p?.url || seenUrls.has(p.url)) return false;
    seenUrls.add(p.url);
    return true;
  });
  const mosaicCount = photos.length >= 5 ? 5 : photos.length >= 3 ? 3 : photos.length === 2 ? 2 : 1;
  const mosaicPhotos = photos.slice(0, mosaicCount);
  const mosaicClass = `is-${mosaicCount}`;

  const safePhotoIdx = photoIdx % Math.max(1, photos.length);
  const activePhoto = photos[safePhotoIdx] || { url: stay.image, caption: stay.name };

  const nightlyRate = liveHotel?.liveRate || liveHotel?.retailRate || stay.indicativeRate || 245;
  const totalRate = Math.round(nightlyRate * (tripContext.nights || 2));
  const otherStays = (hood.stays || []).filter((s) => s.id !== stay.id);
  const walkableGems = hood.gems || [];
  const vibeWalkUrl = stay.vibeWalk?.url || '';
  const isExternalWalk = /^https?:\/\//i.test(vibeWalkUrl);
  const matchPath = `/vibe-match/${hood.matchSlug || hood.slug}`;
  const bookingHref = buildNuiteeStorefrontUrl({
    nuiteeHotelId: stay.nuiteeHotelId,
    checkin: tripContext.checkin,
    nights: tripContext.nights || 2,
    adults: tripContext.guests || 2,
    currency: 'GBP',
    language: 'en'
  });
  const stayPackId = `stay:${hood.slug}:${stay.id}`;
  const stayPacked = Boolean(backpack?.isPacked(stayPackId));

  const handleToggleStayBackpack = (e) => {
    backpack?.togglePackItem(
      {
        id: stayPackId,
        type: 'stay',
        shortLabel: stay.name,
        title: stay.name,
        subtitle: stay.bestFor || hood.cityName,
        hoodSlug: hood.slug,
        hoodName: hood.cityName,
        href: `${hubUrl}/stays/${stay.id}`,
        rate: nightlyRate,
        emoji: '🏨'
      },
      e
    );
  };

  const handleMediaTouchStart = (e) => {
    touchStartXRef.current = e.touches?.[0]?.clientX ?? null;
  };

  const handleMediaTouchEnd = (e) => {
    if (touchStartXRef.current === null || photos.length <= 1) return;
    const endX = e.changedTouches?.[0]?.clientX ?? touchStartXRef.current;
    const dx = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(dx) > 40) {
      setPhotoIdx((prev) => (dx < 0 ? (prev + 1) % photos.length : (prev - 1 + photos.length) % photos.length));
    }
  };

  const trackBookingClick = () =>
    trackStepInside3DEvent('booking_cta_click', {
      hoodSlug: hood.slug,
      stayId: stay.id,
      rate: nightlyRate
    });

  return (
    <Layout>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Travelvrse" />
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

      <div className="abnb-page">
        <div className="abnb-container is-detail">
          {/* Minimal Breadcrumb (desktop & crawlers) */}
          <nav aria-label="Breadcrumb" className="abnb-breadcrumb">
            <Link to="/" style={{ color: '#6A6A6A', textDecoration: 'none', fontWeight: 500 }}>Home</Link>
            <span>›</span>
            <Link to={hubUrl} style={{ color: '#6A6A6A', textDecoration: 'none', fontWeight: 500 }}>{hood.fullTitle}</Link>
            <span>›</span>
            <span style={{ color: '#222222', fontWeight: 600 }}>{stay.name}</span>
          </nav>

          {/* Airbnb + Tablet Hotels Minimal Title Row */}
          <header className="abnb-detail-header">
            <div className="abnb-detail-title-row">
              <h1 className="abnb-h1">
                {stay.name} — {hood.cityName} Stay Guide
              </h1>

              <div className="abnb-detail-actions">
                {scout3D && (
                  <button
                    type="button"
                    className="abnb-ghost-btn"
                    onClick={() => setOpen3DTrigger({ ts: Date.now(), sceneId: scout3D.primaryScene.id })}
                  >
                    <Sparkles size={14} color="#FF385C" />
                    <span>Step Inside 3D</span>
                  </button>
                )}
                <button
                  type="button"
                  className="abnb-ghost-btn"
                  aria-label={stayPacked ? `Remove ${stay.name} from My Backpack` : `Save ${stay.name} to My Backpack`}
                  onClick={handleToggleStayBackpack}
                >
                  <Heart
                    size={15}
                    fill={stayPacked ? '#FF385C' : 'none'}
                    stroke={stayPacked ? '#FF385C' : '#222222'}
                    strokeWidth={2}
                  />
                  <span>{stayPacked ? 'In My Backpack' : 'Save'}</span>
                </button>
              </div>
            </div>

            <div className="abnb-detail-subline">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontWeight: 700, color: '#222222' }}>
                <Star size={13} fill="#222222" /> {stay.vibeMatchBase}% Match
              </span>
              <span>·</span>
              <span>{stay.stayFormat || 'Curated Stay'}</span>
              <span>·</span>
              <span>{stay.address || hood.cityName}, {stay.postcode || hood.postcode}</span>
            </div>
          </header>

          {/* Desktop Airbnb Mosaic + Lightbox | Mobile Full-Bleed Swipe Gallery */}
          <div style={{ minWidth: 0 }}>
            <div className={`abnb-mosaic-desktop ${mosaicClass}`}>
              {mosaicPhotos.map((p, idx) => (
                <button
                  key={`${p.url}-${idx}`}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`View photo ${idx + 1} of ${stay.name}`}
                  className={`abnb-mosaic-tile abnb-mosaic-tile-${idx}`}
                >
                  <img
                    src={p.url}
                    alt={p.caption || stay.name}
                    onError={(e) => {
                      if (!e.currentTarget.dataset.fb) {
                        e.currentTarget.dataset.fb = '1';
                        e.currentTarget.src = hood.heroPhoto;
                      }
                    }}
                  />
                </button>
              ))}

              <div className="abnb-mosaic-bottom-bar">
                {scout3D ? (
                  <button
                    type="button"
                    onClick={() => setOpen3DTrigger({ ts: Date.now(), sceneId: scout3D.primaryScene.id })}
                    className="abnb-3d-pill"
                  >
                    <Sparkles size={13} />
                    <span>Step Inside 3D</span>
                  </button>
                ) : (
                  <span />
                )}

                {photos.length > 1 && (
                  <button type="button" className="abnb-show-photos-btn" onClick={() => setLightboxIdx(0)}>
                    <Grid size={13} />
                    <span>Show all {photos.length} photos</span>
                  </button>
                )}
              </div>
            </div>

            <div
              className="abnb-gallery-mobile"
              onTouchStart={handleMediaTouchStart}
              onTouchEnd={handleMediaTouchEnd}
            >
              <img
                src={activePhoto.url}
                alt={activePhoto.caption || stay.name}
                onError={(e) => {
                  if (!e.currentTarget.dataset.fb) {
                    e.currentTarget.dataset.fb = '1';
                    e.currentTarget.src = hood.heroPhoto;
                  }
                }}
              />

              <div style={{ position: 'absolute', top: '12px', left: '14px', right: '14px', zIndex: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Link to={hubUrl} className="abnb-glass-circle" aria-label={`Back to ${hood.cityName} guide`}>
                  <ArrowLeft size={16} />
                </Link>
                <button
                  type="button"
                  onClick={handleToggleStayBackpack}
                  className={`abnb-heart-btn ${stayPacked ? 'is-liked' : ''}`}
                  aria-label={stayPacked ? 'In My Backpack' : 'Add to Backpack'}
                >
                  <Heart
                    size={22}
                    fill={stayPacked ? '#FF385C' : 'rgba(0, 0, 0, 0.48)'}
                    stroke="#FFFFFF"
                    strokeWidth={2}
                  />
                </button>
              </div>

              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() => setPhotoIdx((prev) => (prev - 1 + photos.length) % photos.length)}
                    className="abnb-glass-circle"
                    style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', zIndex: 3 }}
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => setPhotoIdx((prev) => (prev + 1) % photos.length)}
                    className="abnb-glass-circle"
                    style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', zIndex: 3 }}
                  >
                    <ChevronRight size={16} />
                  </button>
                </>
              )}

              <div className="abnb-mosaic-bottom-bar" style={{ bottom: '12px', left: '14px', right: '14px' }}>
                {scout3D ? (
                  <button
                    type="button"
                    onClick={() => setOpen3DTrigger({ ts: Date.now(), sceneId: scout3D.primaryScene.id })}
                    className="abnb-3d-pill"
                  >
                    <Sparkles size={13} />
                    <span>Step Inside 3D</span>
                  </button>
                ) : (
                  <span />
                )}

                {photos.length > 1 && (
                  <span style={{ padding: '4px 10px', borderRadius: '999px', background: 'rgba(0, 0, 0, 0.65)', color: '#FFFFFF', fontSize: '11.5px', fontWeight: 600 }}>
                    {safePhotoIdx + 1} / {photos.length}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Airbnb Two-Column Detail Split: Restraint Left + Sticky Booking Widget Right */}
          <div className="abnb-detail-split">
            <div className="abnb-detail-main">
              <div>
                <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#222222', margin: '0 0 4px 0', letterSpacing: '-0.015em' }}>
                  {stay.bestFor}
                </h2>
                <p style={{ margin: 0, fontSize: '14px', color: '#6A6A6A' }}>
                  {stay.walkability}
                </p>
              </div>

              {/* 3 Concise Tablet/Airbnb Highlight Rows */}
              <div className="abnb-highlight-list">
                <div className="abnb-highlight-row">
                  <Sparkles size={20} className="abnb-highlight-icon" />
                  <div>
                    <div className="abnb-highlight-title">
                      Love this if: {stay.loveThisIf}
                    </div>
                    {stay.avoidThisIf && (
                      <div className="abnb-highlight-sub">
                        Skip if: {stay.avoidThisIf}
                      </div>
                    )}
                  </div>
                </div>

                {stay.sleepAndSound && (
                  <div className="abnb-highlight-row">
                    <Volume2 size={20} className="abnb-highlight-icon" />
                    <div>
                      <div className="abnb-highlight-title">
                        {stay.sleepAndSound.headline}
                        {stay.sensoryScores?.acousticCalm ? ` · ${stay.sensoryScores.acousticCalm}/100 quiet score` : ''}
                      </div>
                      <div className="abnb-highlight-sub">
                        {stay.sleepAndSound.roomTip || stay.sleepAndSound.bedroomQuiet}
                      </div>
                    </div>
                  </div>
                )}

                <div className="abnb-highlight-row">
                  <Clock size={20} className="abnb-highlight-icon" />
                  <div>
                    <div className="abnb-highlight-title">
                      {stay.bestWindow ? `Best timing: ${stay.bestWindow}` : '60-metre neighbourhood sweet spot'}
                    </div>
                    <div className="abnb-highlight-sub">
                      {stay.sixtyMetrePairing || stay.timeOfDayShift?.goldenHour || stay.designAndLight?.headline}
                    </div>
                  </div>
                </div>
              </div>

              {/* Expandable Progressive Disclosure (100% in prerendered HTML for SEO/GEO) */}
              <details className="abnb-disclosure" style={{ borderTop: 'none', paddingTop: '2px' }}>
                <summary>
                  <span>
                    Show full sensory guide
                    {stay.sensoryScores ? ` (${stay.sensoryScores.acousticCalm}/100 acoustic · ${stay.sensoryScores.designEdge}/100 design)` : ''}
                  </span>
                  <ChevronDown size={18} className="abnb-disclosure-chevron" />
                </summary>

                <div className="abnb-disclosure-body" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  {stay.sensoryScores && (
                    <div className="edp-score-strip" style={{ background: '#F7F7F7', border: 'none' }}>
                      {[
                        { label: 'Sleep & Acoustic Calm', val: stay.sensoryScores.acousticCalm, color: '#059669' },
                        { label: 'Local Character', val: stay.sensoryScores.localCharacter, color: '#4F46E5' },
                        { label: 'Design Edge', val: stay.sensoryScores.designEdge, color: '#D97706' }
                      ].map((bar) => (
                        <div key={bar.label}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 600, marginBottom: '6px', color: '#222222' }}>
                            <span>{bar.label}</span>
                            <span style={{ color: bar.color, fontWeight: 700 }}>{bar.val}/100</span>
                          </div>
                          <div style={{ height: '6px', borderRadius: '999px', background: 'rgba(0, 0, 0, 0.08)', overflow: 'hidden' }}>
                            <div style={{ width: `${Math.min(100, bar.val)}%`, height: '100%', background: bar.color, borderRadius: '999px' }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="edp-sensory-grid">
                    {stay.sleepAndSound && (
                      <div className="edp-sensory-item" style={{ borderLeftColor: '#10B981' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#059669', marginBottom: '5px' }}>
                          <Volume2 size={13} /> Sleep &amp; Sound
                        </div>
                        <h3 style={{ fontSize: '15px', fontWeight: 700, margin: '0 0 6px 0', color: '#222222' }}>{stay.sleepAndSound.headline}</h3>
                        <p style={{ fontSize: '13px', color: '#484848', lineHeight: 1.55, margin: '0 0 5px 0' }}>{stay.sleepAndSound.bedroomQuiet}</p>
                        <p style={{ fontSize: '13px', color: '#6A6A6A', lineHeight: 1.55, margin: '0 0 5px 0' }}>{stay.sleepAndSound.socialNoise}</p>
                        {stay.sleepAndSound.roomTip && (
                          <div style={{ fontSize: '12.5px', color: '#222222', lineHeight: 1.5 }}><strong>Room Tip:</strong> {stay.sleepAndSound.roomTip}</div>
                        )}
                      </div>
                    )}

                    {stay.designAndLight && (
                      <div className="edp-sensory-item" style={{ borderLeftColor: '#D97706' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#D97706', marginBottom: '5px' }}>
                          <Sun size={13} /> Design &amp; Light
                        </div>
                        <h3 style={{ fontSize: '15px', fontWeight: 700, margin: '0 0 6px 0', color: '#222222' }}>{stay.designAndLight.headline}</h3>
                        <p style={{ fontSize: '13px', color: '#484848', lineHeight: 1.55, margin: '0 0 5px 0' }}>
                          <strong style={{ color: '#222222' }}>Materials:</strong> {stay.designAndLight.materials}
                        </p>
                        <p style={{ fontSize: '13px', color: '#6A6A6A', lineHeight: 1.55, margin: 0 }}>
                          <strong style={{ color: '#222222' }}>Light Mood:</strong> {stay.designAndLight.lightingMood}
                        </p>
                      </div>
                    )}

                    {stay.timeOfDayShift && (
                      <div className="edp-sensory-item" style={{ borderLeftColor: '#4F46E5' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#4F46E5', marginBottom: '5px' }}>
                          <Clock size={13} /> Time-of-Day Shift &amp; Best Time
                        </div>
                        {stay.bestWindow && (
                          <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#222222', marginBottom: '6px' }}>
                            Best Window: {stay.bestWindow}
                          </div>
                        )}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '13px', color: '#484848', lineHeight: 1.5 }}>
                          <div><strong style={{ color: '#222222' }}>Morning:</strong> {stay.timeOfDayShift.morning}</div>
                          <div><strong style={{ color: '#222222' }}>Golden Hour:</strong> {stay.timeOfDayShift.goldenHour}</div>
                          <div><strong style={{ color: '#222222' }}>After Dark:</strong> {stay.timeOfDayShift.afterDark}</div>
                        </div>
                      </div>
                    )}

                    {stay.hostVibe && (
                      <div className="edp-sensory-item" style={{ borderLeftColor: '#FF385C' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#FF385C', marginBottom: '5px' }}>
                          <Users size={13} /> Host Vibe &amp; Crowd
                        </div>
                        <h3 style={{ fontSize: '15px', fontWeight: 700, margin: '0 0 6px 0', color: '#222222' }}>{stay.hostVibe.warmthVerdict}</h3>
                        <div style={{ fontSize: '13px', color: '#484848', lineHeight: 1.55, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          <div><strong style={{ color: '#222222' }}>Archetype:</strong> {stay.hostVibe.archetype}</div>
                          <div><strong style={{ color: '#222222' }}>Service Pacing:</strong> {stay.hostVibe.servicePacing}</div>
                          {stay.whoYoullMeet && <div><strong style={{ color: '#222222' }}>Who You’ll Meet:</strong> {stay.whoYoullMeet}</div>}
                          {stay.hostVibe.arrivalTip && <div style={{ color: '#222222', fontWeight: 600 }}><strong>Arrival Tip:</strong> {stay.hostVibe.arrivalTip}</div>}
                        </div>
                      </div>
                    )}
                  </div>

                  <a
                    href={`https://atmosvibe.io/signatures/london/${hood.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontSize: '12.5px', color: '#222222', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '2px' }}
                  >
                    Canonical {hood.cityName} sensory dataset on Atmosvibe ↗
                  </a>
                </div>
              </details>

              {scout3D && (
                <StepInside3DCard
                  scout3D={scout3D}
                  hoodSlug={hood.slug}
                  hoodName={hood.cityName}
                  openTrigger={open3DTrigger}
                />
              )}
            </div>

            {/* Right Sticky Airbnb Booking Widget */}
            <aside aria-label="Book or check stay availability" className="abnb-booking-card">
              <div>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '8px' }}>
                  <div>
                    <span style={{ fontSize: '24px', fontWeight: 700, color: '#222222' }}>
                      £{nightlyRate}
                    </span>{' '}
                    <span style={{ fontSize: '14px', color: '#484848' }}>night</span>
                  </div>
                  <span style={{ fontSize: '12px', fontWeight: 600, color: '#059669' }}>
                    {loadingRates ? 'Checking rate…' : liveHotel?.isLiveRate ? 'Live Member Rate' : 'Indicative Rate'}
                  </span>
                </div>
                {liveHotel?.roomName && (
                  <div style={{ fontSize: '12.5px', color: '#6A6A6A', marginTop: '3px' }}>
                    {liveHotel.roomName}
                  </div>
                )}
              </div>

              <div className="abnb-picker-box">
                <div className="abnb-picker-row">
                  <div className="abnb-picker-cell">
                    <label htmlFor="stay-checkin">Check-in</label>
                    <input
                      id="stay-checkin"
                      type="date"
                      value={tripContext.checkin}
                      onChange={(e) => updateTrip({ checkin: e.target.value })}
                    />
                  </div>
                  <div className="abnb-picker-cell">
                    <label htmlFor="stay-nights">Nights</label>
                    <select
                      id="stay-nights"
                      value={tripContext.nights}
                      onChange={(e) => updateTrip({ nights: Number(e.target.value) })}
                    >
                      {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                        <option key={n} value={n}>{n} {n === 1 ? 'night' : 'nights'}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="abnb-picker-cell">
                  <label htmlFor="stay-guests">Guests</label>
                  <select
                    id="stay-guests"
                    value={tripContext.guests}
                    onChange={(e) => updateTrip({ guests: Number(e.target.value) })}
                  >
                    {[1, 2, 3, 4].map((g) => (
                      <option key={g} value={g}>{g} {g === 1 ? 'guest' : 'guests'}</option>
                    ))}
                  </select>
                </div>
              </div>

              <a href={bookingHref} target="_blank" rel="noopener noreferrer" onClick={trackBookingClick} className="abnb-rose-btn">
                <span>Continue to Book</span>
                <ArrowRight size={15} />
              </a>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13.5px', color: '#484848', borderTop: '1px solid #EBEBEB', paddingTop: '12px' }}>
                <span>£{nightlyRate} × {tripContext.nights} nights</span>
                <strong style={{ color: '#222222' }}>£{totalRate} est. total</strong>
              </div>

              {stay.vibeWalk?.enabled && vibeWalkUrl && !scout3D && (
                isExternalWalk ? (
                  <a href={vibeWalkUrl} target="_blank" rel="noopener noreferrer" className="abnb-outline-btn">
                    <Sparkles size={14} color="#FF385C" />
                    <span>{stay.vibeWalk.ctaLabel || 'Step Inside Vibe Walk'}</span>
                  </a>
                ) : (
                  <Link to={vibeWalkUrl} className="abnb-outline-btn">
                    <Sparkles size={14} color="#FF385C" />
                    <span>{stay.vibeWalk.ctaLabel || 'Step Inside Vibe Walk'}</span>
                  </Link>
                )
              )}

              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '8px', fontSize: '12.5px' }}>
                {stay.officialUrl ? (
                  <a
                    href={stay.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: '#222222', fontWeight: 600, textDecoration: 'underline', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                  >
                    Official Website <ExternalLink size={11} />
                  </a>
                ) : (
                  <span />
                )}
                <Link to={matchPath} style={{ color: '#222222', fontWeight: 600, textDecoration: 'underline' }}>
                  20s Vibe Match →
                </Link>
              </div>
            </aside>
          </div>

          {/* BORDERLESS PHOTO RAIL 1: ON-SITE SPACES & DINING */}
          {stay.onsiteVenues?.length > 0 && (
            <section className="abnb-rail-section" style={{ borderTop: '1px solid #EBEBEB', paddingTop: '28px' }}>
              <div className="abnb-rail-head">
                <h2 className="abnb-h2">Inside {stay.name}</h2>
              </div>
              <div className="abnb-rail-track">
                {stay.onsiteVenues.map((v, idx) => {
                  const diningProfile = getDiningProfileById(v.id);
                  const bookUrl = diningProfile ? buildDiningBookingUrl(diningProfile.booking, { hoodSlug: hood.slug }) : null;
                  const ctaLabel = diningProfile?.booking?.ctaLabel || 'Book a Table';
                  return (
                    <article key={v.id} className="abnb-card" style={{ animationDelay: `${idx * 45}ms` }}>
                      <div className="abnb-card-media">
                        <img src={v.photo || stay.image} alt={v.name} loading="lazy" />
                        <span className="abnb-badge">{v.tag}</span>
                      </div>
                      <div className="abnb-card-meta">
                        <div className="abnb-card-row1">
                          <span className="abnb-card-title">{v.name}</span>
                          {(() => {
                            const shortWin = String(v.bestWindow || '').split('·')[0].split('(')[0].split(' or ')[0].trim();
                            return shortWin && shortWin.length <= 13 ? (
                              <span className="abnb-card-metric">{shortWin}</span>
                            ) : null;
                          })()}
                        </div>
                        <div className="abnb-card-sub">{v.note}</div>
                        {bookUrl && (
                          <div className="abnb-card-row3" style={{ marginTop: '6px' }}>
                            <a
                              href={bookUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="abnb-inline-action"
                              style={{ color: '#222222', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                              onClick={() =>
                                trackDiningBookingClick(
                                  { id: v.id, name: v.name, venueScope: 'hotel', booking: diningProfile.booking },
                                  { hoodSlug: hood.slug }
                                )
                              }
                            >
                              <span>{ctaLabel}</span>
                              <ArrowRight size={12} />
                            </a>
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* BORDERLESS PHOTO RAIL 2: WALKABLE LOCAL GEMS */}
          {walkableGems.length > 0 && (
            <section className="abnb-rail-section" style={{ borderTop: '1px solid #EBEBEB', paddingTop: '28px' }}>
              <div className="abnb-rail-head">
                <h2 className="abnb-h2">Walkable local gems around {stay.name}</h2>
              </div>
              <div className="abnb-rail-track">
                {walkableGems.map((gem, idx) => {
                  const gemUrl = `${hubUrl}/places/${gem.id}`;
                  const gemPackId = `gem:${hood.slug}:${gem.id}`;
                  const gemSaved = Boolean(backpack?.isPacked(gemPackId));
                  return (
                    <article key={gem.id} className="abnb-card" style={{ animationDelay: `${idx * 45}ms` }}>
                      <div className="abnb-card-media">
                        <Link to={gemUrl} style={{ display: 'block', width: '100%', height: '100%' }}>
                          <img src={gem.photo || gem.image || hood.heroPhoto} alt={gem.name} loading="lazy" />
                        </Link>
                        {gem.badge && <span className="abnb-badge">{gem.badge}</span>}
                        <button
                          type="button"
                          className={`abnb-heart-btn ${gemSaved ? 'is-liked' : ''}`}
                          aria-label={gemSaved ? `Remove ${gem.name} from My Backpack` : `Save ${gem.name} to My Backpack`}
                          onClick={(e) =>
                            backpack?.togglePackItem(
                              {
                                id: gemPackId,
                                type: 'gem',
                                shortLabel: gem.name,
                                title: gem.name,
                                subtitle: gem.walkTime || gem.bestWindow || hood.cityName,
                                hoodSlug: hood.slug,
                                hoodName: hood.cityName,
                                href: gemUrl,
                                emoji: '📍'
                              },
                              e
                            )
                          }
                        >
                          <Heart
                            size={20}
                            fill={gemSaved ? '#FF385C' : 'rgba(0, 0, 0, 0.45)'}
                            stroke="#FFFFFF"
                            strokeWidth={2}
                          />
                        </button>
                      </div>
                      <div className="abnb-card-meta">
                        <div className="abnb-card-row1">
                          <Link to={gemUrl} className="abnb-card-title">{gem.name}</Link>
                          {gem.walkTime && <span className="abnb-card-metric">{gem.walkTime}</span>}
                        </div>
                        <div className="abnb-card-sub">{gem.desc}</div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* BORDERLESS PHOTO RAIL 3: OTHER STAYS + COMPARISON STRIP */}
          {(otherStays.length > 0 || comparison) && (
            <section className="abnb-rail-section" style={{ borderTop: '1px solid #EBEBEB', paddingTop: '28px' }}>
              <div className="abnb-rail-head">
                <h2 className="abnb-h2">Other verified stays in {hood.cityName}</h2>
                {comparison && (
                  <Link
                    to={`/compare/${comparison.slug}`}
                    style={{ fontSize: '13px', fontWeight: 700, color: '#222222', textDecoration: 'underline', whiteSpace: 'nowrap' }}
                  >
                    Compare side-by-side →
                  </Link>
                )}
              </div>
              {otherStays.length > 0 && (
                <div className="abnb-rail-track">
                  {otherStays.map((other, idx) => {
                    const otherHref = `${hubUrl}/stays/${other.id}`;
                    const otherPackId = `stay:${hood.slug}:${other.id}`;
                    const otherSaved = Boolean(backpack?.isPacked(otherPackId));
                    const otherLive = liveHotelsById[other.id];
                    const otherPhoto = otherLive?.photos?.[0]?.url || other.image || hood.heroPhoto;
                    const otherRate = otherLive?.liveRate || otherLive?.retailRate || other.indicativeRate;
                    return (
                      <article key={other.id} className="abnb-card" style={{ animationDelay: `${idx * 45}ms` }}>
                        <div className="abnb-card-media">
                          <Link to={otherHref} style={{ display: 'block', width: '100%', height: '100%' }}>
                            <img
                              src={otherPhoto}
                              alt={other.name}
                              loading="lazy"
                              onError={(e) => {
                                if (!e.currentTarget.dataset.fb) {
                                  e.currentTarget.dataset.fb = '1';
                                  e.currentTarget.src = hood.heroPhoto;
                                }
                              }}
                            />
                          </Link>
                          <button
                            type="button"
                            className={`abnb-heart-btn ${otherSaved ? 'is-liked' : ''}`}
                            aria-label={otherSaved ? `Remove ${other.name} from My Backpack` : `Save ${other.name} to My Backpack`}
                            onClick={(e) =>
                              backpack?.togglePackItem(
                                {
                                  id: otherPackId,
                                  type: 'stay',
                                  shortLabel: other.name,
                                  title: other.name,
                                  subtitle: other.bestFor || hood.cityName,
                                  hoodSlug: hood.slug,
                                  hoodName: hood.cityName,
                                  href: otherHref,
                                  rate: otherRate,
                                  emoji: '🏨'
                                },
                                e
                              )
                            }
                          >
                            <Heart
                              size={20}
                              fill={otherSaved ? '#FF385C' : 'rgba(0, 0, 0, 0.45)'}
                              stroke="#FFFFFF"
                              strokeWidth={2}
                            />
                          </button>
                        </div>
                        <div className="abnb-card-meta">
                          <div className="abnb-card-row1">
                            <Link to={otherHref} className="abnb-card-title">{other.name}</Link>
                            <span className="abnb-card-metric">
                              <Star size={11} fill="#222222" /> {other.vibeMatchBase}%
                            </span>
                          </div>
                          <div className="abnb-card-sub">{other.bestFor}</div>
                          <div className="abnb-card-row3">
                            <span><strong>£{otherRate}</strong> <span style={{ color: '#6A6A6A' }}>night</span></span>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {/* Stay FAQs */}
          {stayFaqs.length > 0 && (
            <section style={{ borderTop: '1px solid #EBEBEB', paddingTop: '28px' }}>
              <h2 className="abnb-h2" style={{ marginBottom: '10px' }}>
                Frequently asked questions about {stay.name}
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {stayFaqs.map((f, idx) => (
                  <details
                    key={idx}
                    open={idx === 0}
                    className="abnb-disclosure"
                    style={{ borderTop: idx === 0 ? '1px solid #EBEBEB' : 'none', borderBottom: '1px solid #EBEBEB', padding: '14px 0' }}
                  >
                    <summary style={{ fontSize: '14.5px', fontWeight: 600 }}>
                      <span>{f.q}</span>
                      <ChevronDown size={16} className="abnb-disclosure-chevron" />
                    </summary>
                    <p style={{ margin: '10px 0 0 0', fontSize: '13.5px', color: '#484848', lineHeight: 1.6 }}>{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* Editorial Independence & Field Verification */}
          <FieldVerificationPanel
            hood={hood}
            address={stay.address || hood.cityName}
            postcode={stay.postcode || hood.postcode}
          />
        </div>
      </div>

      {/* Pure White Lightbox Gallery Modal */}
      {lightboxIdx !== null && photos.length > 0 && (
        <div
          className="abnb-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${stay.name} photo gallery`}
        >
          <div className="abnb-lightbox-top">
            <button type="button" className="abnb-ghost-btn" onClick={() => setLightboxIdx(null)}>
              <X size={16} />
              <span>Close</span>
            </button>
            <span style={{ fontSize: '13px', fontWeight: 700, color: '#222222' }}>
              {(lightboxIdx % photos.length) + 1} / {photos.length} · {stay.name}
            </span>
            <button type="button" className="abnb-ghost-btn" onClick={handleToggleStayBackpack}>
              <Heart size={15} fill={stayPacked ? '#FF385C' : 'none'} stroke={stayPacked ? '#FF385C' : '#222222'} />
              <span>{stayPacked ? 'Saved' : 'Save'}</span>
            </button>
          </div>
          <div className="abnb-lightbox-stage">
            <img
              src={photos[lightboxIdx % photos.length]?.url || stay.image}
              alt={photos[lightboxIdx % photos.length]?.caption || stay.name}
            />
            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous gallery photo"
                  className="abnb-glass-circle"
                  onClick={() => setLightboxIdx((prev) => (prev - 1 + photos.length) % photos.length)}
                  style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  aria-label="Next gallery photo"
                  className="abnb-glass-circle"
                  onClick={() => setLightboxIdx((prev) => (prev + 1) % photos.length)}
                  style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)' }}
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Fixed Pure-White Thumb-Zone Bottom CTA Bar (Mobile < 768px only) */}
      <div className="abnb-mobile-bar" role="region" aria-label="Quick stay booking actions">
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: '18px', fontWeight: 700, color: '#222222', lineHeight: 1.15 }}>
            £{nightlyRate} <span style={{ fontSize: '13px', fontWeight: 400, color: '#6A6A6A' }}>night</span>
          </div>
          <div style={{ fontSize: '11.5px', color: '#6A6A6A', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {tripContext.nights} nights · {liveHotel?.isLiveRate ? 'Member Rate' : 'Indicative Rate'}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
          {scout3D && (
            <button
              type="button"
              onClick={() => setOpen3DTrigger({ ts: Date.now(), sceneId: scout3D.primaryScene.id })}
              className="abnb-outline-btn"
              style={{ minHeight: '42px', padding: '0 13px', fontSize: '12.5px', borderColor: '#DDDDDD' }}
            >
              <Sparkles size={13} color="#FF385C" />
              <span>3D</span>
            </button>
          )}
          <a href={bookingHref} target="_blank" rel="noopener noreferrer" onClick={trackBookingClick} className="abnb-rose-btn" style={{ minHeight: '42px', padding: '0 18px', fontSize: '13.5px' }}>
            <span>Book</span>
            <ArrowRight size={14} />
          </a>
        </div>
      </div>

      <Footer />
    </Layout>
  );
}
