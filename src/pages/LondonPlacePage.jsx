import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ArrowLeft,
  ChevronDown,
  Clock,
  ExternalLink,
  Heart,
  Sparkles,
  Star,
  Sun,
  Users,
  Utensils,
  Volume2
} from 'lucide-react';
import Layout from '../components/Layout';
import Footer from '../components/Footer';
import FieldVerificationPanel from '../components/FieldVerificationPanel';
import StepInside3DCard from '../components/StepInside3DCard';
import { useTripBackpack } from '../context/TripBackpackContext';
import { getScout3DForPlace } from '../data/southBankScoutPins';
import { getDestinationTrendSignal } from '../data/atmosvibeTrendSignals';
import { buildNeighbourhoodDiningAndBars, getDiningProfileById } from '../data/londonExperiencesBookingRegistry';
import { buildPlaceFaqsList, buildPlaceJsonLd, buildPlaceLoveThisIf, buildPlaceMeta, getPlaceBySlug, toAbsoluteImageUrl } from '../data/buildDestinationJsonLd';
import { SITE_ORIGIN } from '../data/southBankCanonicalData';
import { getDefaultTripContext } from '../services/vibeProfileStore';
import { buildNuiteeStorefrontUrl, fetchLiveLondonNuiteeFeeds } from '../services/nuiteeLiveFeedService';
import { buildDiningBookingUrl, trackDiningBookingClick } from '../services/experienceBookingService';
import { trackStepInside3DEvent } from '../services/vibeIntentTelemetry';
import './EditorialDetailPages.css';

export default function LondonPlacePage() {
  const { slug, gemId } = useParams();
  const backpack = useTripBackpack();
  const [open3DTrigger, setOpen3DTrigger] = useState(null);
  const [liveHotelsById, setLiveHotelsById] = useState({});
  const tripContext = useMemo(() => getDefaultTripContext(), []);
  const { hood, gem } = useMemo(() => getPlaceBySlug(slug, gemId), [slug, gemId]);
  const scout3D = useMemo(() => getScout3DForPlace(hood?.slug, gem?.id), [hood?.slug, gem?.id]);
  const trendSignal = useMemo(() => (hood ? getDestinationTrendSignal(hood.slug) : null), [hood]);
  const matchedTrend = useMemo(() => {
    if (!trendSignal || !gem) return null;
    const weeklyHit = (trendSignal.trendingThisWeek || []).find((e) => e.placeSlug === gem.id);
    if (weeklyHit) {
      const byTag = (trendSignal.topTrendingTags || []).find((t) => t.tagId === weeklyHit.tagId);
      if (byTag) return byTag;
    }
    return (trendSignal.topTrendingTags || []).find((t) => t.slotPreferences?.vibe_gem === gem.id) || null;
  }, [trendSignal, gem]);
  const gemDiningProfile = useMemo(() => (gem ? getDiningProfileById(gem.id) : null), [gem]);
  const gemDirectBookUrl = useMemo(
    () => (gemDiningProfile && hood ? buildDiningBookingUrl(gemDiningProfile.booking, { hoodSlug: hood.slug }) : null),
    [gemDiningProfile, hood]
  );
  const nearbyDiningAndBars = useMemo(
    () =>
      hood && gem
        ? buildNeighbourhoodDiningAndBars({
            slug: hood.slug,
            stays: hood.stays || [],
            gems: hood.gems || [],
            heroPhoto: hood.heroPhoto
          })
            .filter((v) => v.id !== gem.id)
            .slice(0, 8)
        : [],
    [hood, gem]
  );
  const placeFaqs = useMemo(() => buildPlaceFaqsList(hood, gem), [hood, gem]);
  const jsonLd = useMemo(() => (hood && gem ? buildPlaceJsonLd(hood, gem) : null), [hood, gem]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug, gemId]);

  useEffect(() => {
    if (!hood?.stays?.length) {
      setLiveHotelsById({});
      return undefined;
    }
    let cancelled = false;
    setLiveHotelsById({});
    fetchLiveLondonNuiteeFeeds(hood.stays, {
      checkin: tripContext.checkin,
      checkout: tripContext.checkout,
      adults: tripContext.guests || 2,
      onPreliminary: (partial) => {
        if (!cancelled && partial?.hotelsById) {
          setLiveHotelsById(partial.hotelsById);
        }
      }
    })
      .then((res) => {
        if (!cancelled && res?.hotelsById) {
          setLiveHotelsById(res.hotelsById);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [hood, tripContext]);

  if (!hood || !gem) {
    return (
      <Layout>
        <Helmet>
          <title>Local Spot Not Found | Travelvrse</title>
          <meta name="robots" content="noindex" />
        </Helmet>
        <div className="abnb-page" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '64px 20px', textAlign: 'center' }}>
          <h1 className="abnb-h1" style={{ marginBottom: '10px' }}>Local Spot Guide Not Found</h1>
          <p className="abnb-lead" style={{ maxWidth: '480px', marginBottom: '22px' }}>
            We could not find that independent spot. Explore our curated London neighbourhood guides instead.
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
  const canonicalUrl = `${SITE_ORIGIN}${hubUrl}/places/${gem.id}`;
  const { title: pageTitle, description: pageDesc } = buildPlaceMeta(hood, gem);
  const placeHeroPhoto = gem.photo || gem.image || hood.heroPhoto || '/media/southbank/southbank-hero-sunlit.jpg?v=3';
  const ogImage = toAbsoluteImageUrl(placeHeroPhoto);
  const siblingGems = (hood.gems || []).filter((g) => g.id !== gem.id);
  const closestStays = hood.stays || [];
  const stayRates = closestStays
    .map((s) => {
      const live = liveHotelsById[s.id];
      return Number(live?.liveRate || live?.retailRate || s.indicativeRate);
    })
    .filter((n) => Number.isFinite(n) && n > 0);
  const minStayRate = stayRates.length ? Math.min(...stayRates) : null;
  const matchPath = `/vibe-match/${hood.matchSlug || hood.slug}`;
  const placePackId = `gem:${hood.slug}:${gem.id}`;
  const placePacked = Boolean(backpack?.isPacked(placePackId));
  const primary3DSceneId = scout3D?.primaryScene?.id || scout3D?.scenes?.[0]?.id || null;
  const secondary3DPhoto = scout3D?.primaryScene?.previewImage && scout3D.primaryScene.previewImage !== placeHeroPhoto
    ? scout3D.primaryScene.previewImage
    : null;
  const loveThisIfCopy = buildPlaceLoveThisIf(gem);

  const handleTogglePlaceBackpack = (e) => {
    backpack?.togglePackItem(
      {
        id: placePackId,
        type: 'gem',
        shortLabel: gem.name,
        title: gem.name,
        subtitle: gem.walkTime || gem.bestWindow || hood.cityName,
        hoodSlug: hood.slug,
        hoodName: hood.cityName,
        href: `${hubUrl}/places/${gem.id}`,
        emoji: '📍'
      },
      e
    );
  };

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
            <span style={{ color: '#222222', fontWeight: 600 }}>{gem.name}</span>
          </nav>

          {/* Apple Maps Guide + Airbnb Header */}
          <header className="abnb-detail-header">
            <div className="abnb-detail-title-row">
              <h1 className="abnb-h1">
                {gem.name} — {hood.cityName} Local Guide
              </h1>

              <div className="abnb-detail-actions">
                {scout3D && primary3DSceneId && (
                  <button
                    type="button"
                    className="abnb-ghost-btn"
                    onClick={() => setOpen3DTrigger({ ts: Date.now(), sceneId: primary3DSceneId })}
                  >
                    <Sparkles size={14} color="#FF385C" />
                    <span>Step Inside 3D</span>
                  </button>
                )}
                <button
                  type="button"
                  className="abnb-ghost-btn"
                  aria-label={placePacked ? `Remove ${gem.name} from My Backpack` : `Save ${gem.name} to My Backpack`}
                  onClick={handleTogglePlaceBackpack}
                >
                  <Heart
                    size={15}
                    fill={placePacked ? '#FF385C' : 'none'}
                    stroke={placePacked ? '#FF385C' : '#222222'}
                    strokeWidth={2}
                  />
                  <span>{placePacked ? 'In My Backpack' : 'Save'}</span>
                </button>
              </div>
            </div>

            <div className="abnb-detail-subline">
              {gem.badge && <span style={{ fontWeight: 700, color: '#222222' }}>{gem.badge}</span>}
              {gem.badge && gem.walkTime && <span>·</span>}
              {gem.walkTime && <span>{gem.walkTime}</span>}
              <span>·</span>
              <span>{gem.address || hood.cityName}, {gem.postcode || hood.postcode}</span>
              {matchedTrend && (
                <Link
                  to={`${hubUrl}?vibe=${matchedTrend.tagId}`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '3px 10px',
                    borderRadius: '999px',
                    background: '#FFF1F3',
                    border: '1px solid rgba(225, 29, 116, 0.24)',
                    color: '#BE123C',
                    fontSize: '12px',
                    fontWeight: 700,
                    textDecoration: 'none',
                    marginLeft: '4px'
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      background: '#E11D74',
                      boxShadow: '0 0 0 2px rgba(225, 29, 116, 0.16)'
                    }}
                  />
                  <span>Trending in {hood.cityName}: {matchedTrend.displayLabel} →</span>
                </Link>
              )}
            </div>
          </header>

          {/* Clean Wide Hero (Desktop 1- or 2-Tile Rounded Hero | Mobile Full-Bleed Swipe Hero) */}
          <div style={{ minWidth: 0 }}>
            <div className={`abnb-mosaic-desktop ${secondary3DPhoto ? 'is-2' : 'is-1'}`}>
              <div className="abnb-mosaic-tile abnb-mosaic-tile-0" style={{ cursor: 'default' }}>
                <img src={placeHeroPhoto} alt={`${gem.name} in ${hood.fullTitle}`} />
              </div>
              {secondary3DPhoto && (
                <button
                  type="button"
                  onClick={() => setOpen3DTrigger({ ts: Date.now(), sceneId: primary3DSceneId })}
                  aria-label={`Preview ${gem.name} in 3D`}
                  className="abnb-mosaic-tile"
                >
                  <img src={secondary3DPhoto} alt={`${gem.name} 3D social preview`} />
                </button>
              )}

              <div className="abnb-mosaic-bottom-bar">
                {scout3D && primary3DSceneId ? (
                  <button
                    type="button"
                    onClick={() => setOpen3DTrigger({ ts: Date.now(), sceneId: primary3DSceneId })}
                    className="abnb-3d-pill"
                  >
                    <Sparkles size={13} />
                    <span>Step Inside 3D</span>
                  </button>
                ) : (
                  <span />
                )}

                {gem.bestWindow && (
                  <span style={{ padding: '6px 12px', borderRadius: '999px', background: 'rgba(255, 255, 255, 0.94)', color: '#222222', fontSize: '12px', fontWeight: 700, boxShadow: '0 2px 10px rgba(0,0,0,0.12)' }}>
                    Best window: {gem.bestWindow}
                  </span>
                )}
              </div>
            </div>

            <div className="abnb-gallery-mobile">
              <img src={placeHeroPhoto} alt={`${gem.name} in ${hood.fullTitle}`} />

              <div style={{ position: 'absolute', top: '12px', left: '14px', right: '14px', zIndex: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Link to={hubUrl} className="abnb-glass-circle" aria-label={`Back to ${hood.cityName} guide`}>
                  <ArrowLeft size={16} />
                </Link>
                <button
                  type="button"
                  onClick={handleTogglePlaceBackpack}
                  className={`abnb-heart-btn ${placePacked ? 'is-liked' : ''}`}
                  aria-label={placePacked ? 'In My Backpack' : 'Add to Backpack'}
                >
                  <Heart
                    size={22}
                    fill={placePacked ? '#FF385C' : 'rgba(0, 0, 0, 0.48)'}
                    stroke="#FFFFFF"
                    strokeWidth={2}
                  />
                </button>
              </div>

              <div className="abnb-mosaic-bottom-bar" style={{ bottom: '12px', left: '14px', right: '14px' }}>
                {scout3D && primary3DSceneId ? (
                  <button
                    type="button"
                    onClick={() => setOpen3DTrigger({ ts: Date.now(), sceneId: primary3DSceneId })}
                    className="abnb-3d-pill"
                  >
                    <Sparkles size={13} />
                    <span>Step Inside 3D</span>
                  </button>
                ) : (
                  <span />
                )}

                {(gem.walkTime || gem.bestWindow) && (
                  <span style={{ padding: '4px 10px', borderRadius: '999px', background: 'rgba(255, 255, 255, 0.94)', color: '#222222', fontSize: '11px', fontWeight: 700 }}>
                    {gem.walkTime || gem.bestWindow}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* 2-Column Split: Apple Maps Concise Highlights Left + Sticky Action Card Right */}
          <div className="abnb-detail-split">
            <div className="abnb-detail-main">
              <p className="abnb-lead" style={{ fontSize: '16px', color: '#222222', fontWeight: 500 }}>
                {gem.desc}
              </p>

              {/* 3 Instant Scannable Highlights */}
              <div className="abnb-highlight-list">
                {(loveThisIfCopy || gem.skipThisIf) && (
                  <div className="abnb-highlight-row">
                    <Sparkles size={20} className="abnb-highlight-icon" />
                    <div>
                      {loveThisIfCopy && (
                        <div className="abnb-highlight-title">
                          Love this if: {loveThisIfCopy}
                        </div>
                      )}
                      {gem.skipThisIf && (
                        <div className="abnb-highlight-sub">
                          Skip if: {gem.skipThisIf}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {gem.soundAndAtmosphere && (
                  <div className="abnb-highlight-row">
                    <Volume2 size={20} className="abnb-highlight-icon" />
                    <div>
                      <div className="abnb-highlight-title">
                        {gem.soundAndAtmosphere.headline}
                        {gem.sensoryScores?.acousticCalm ? ` · ${gem.sensoryScores.acousticCalm}/100 quiet score` : ''}
                      </div>
                      <div className="abnb-highlight-sub">
                        {gem.soundAndAtmosphere.conversationEase}
                      </div>
                    </div>
                  </div>
                )}

                <div className="abnb-highlight-row">
                  <Clock size={20} className="abnb-highlight-icon" />
                  <div>
                    <div className="abnb-highlight-title">
                      {gem.bestWindow ? `Best time to go: ${gem.bestWindow}` : `Walk timing: ${gem.walkTime || 'Anytime'}`}
                    </div>
                    <div className="abnb-highlight-sub">
                      {gem.designAndSetting?.headline || gem.timeOfDayShift?.evening || gem.walkTime}
                    </div>
                  </div>
                </div>
              </div>

              {/* Expandable Full On-Foot Sensory Field Notes (100% in prerendered HTML for SEO/GEO) */}
              <details className="abnb-disclosure" style={{ borderTop: 'none', paddingTop: '2px' }}>
                <summary>
                  <span>
                    Show full on-foot sensory notes
                    {gem.sensoryScores ? ` (${gem.sensoryScores.acousticCalm}/100 quiet · ${gem.sensoryScores.localCharacter}/100 local)` : ''}
                  </span>
                  <ChevronDown size={18} className="abnb-disclosure-chevron" />
                </summary>

                <div className="abnb-disclosure-body" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  {gem.sensoryScores && (
                    <div className="edp-score-strip" style={{ background: '#F7F7F7', border: 'none' }}>
                      {[
                        { label: 'Acoustic Calm', val: gem.sensoryScores.acousticCalm, color: '#059669' },
                        { label: 'Local Character', val: gem.sensoryScores.localCharacter, color: '#4F46E5' },
                        { label: 'Design & Setting', val: gem.sensoryScores.designEdge, color: '#D97706' }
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
                    {gem.soundAndAtmosphere && (
                      <div className="edp-sensory-item" style={{ borderLeftColor: '#10B981' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#059669', marginBottom: '5px' }}>
                          <Volume2 size={13} /> Sound &amp; Atmosphere
                        </div>
                        <h3 style={{ fontSize: '15px', fontWeight: 700, margin: '0 0 6px 0', color: '#222222' }}>{gem.soundAndAtmosphere.headline}</h3>
                        <p style={{ fontSize: '13px', color: '#484848', lineHeight: 1.55, margin: '0 0 5px 0' }}>
                          <strong style={{ color: '#222222' }}>Conversation Ease:</strong> {gem.soundAndAtmosphere.conversationEase}
                        </p>
                        {gem.soundAndAtmosphere.acousticNote && (
                          <p style={{ fontSize: '13px', color: '#6A6A6A', lineHeight: 1.55, margin: 0 }}>{gem.soundAndAtmosphere.acousticNote}</p>
                        )}
                      </div>
                    )}

                    {gem.designAndSetting && (
                      <div className="edp-sensory-item" style={{ borderLeftColor: '#D97706' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#D97706', marginBottom: '5px' }}>
                          <Sun size={13} /> Design &amp; Setting
                        </div>
                        <h3 style={{ fontSize: '15px', fontWeight: 700, margin: '0 0 6px 0', color: '#222222' }}>{gem.designAndSetting.headline}</h3>
                        <p style={{ fontSize: '13px', color: '#484848', lineHeight: 1.55, margin: '0 0 5px 0' }}>{gem.designAndSetting.character}</p>
                        {gem.designAndSetting.lightingMood && (
                          <p style={{ fontSize: '13px', color: '#6A6A6A', lineHeight: 1.55, margin: 0 }}>
                            <strong style={{ color: '#222222' }}>Light Mood:</strong> {gem.designAndSetting.lightingMood}
                          </p>
                        )}
                      </div>
                    )}

                    {gem.timeOfDayShift && (
                      <div className="edp-sensory-item" style={{ borderLeftColor: '#4F46E5' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#4F46E5', marginBottom: '5px' }}>
                          <Clock size={13} /> Time-of-Day Shift &amp; Best Time
                        </div>
                        {gem.bestWindow && (
                          <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#222222', marginBottom: '6px' }}>
                            Best Time of Day: {gem.bestWindow}
                          </div>
                        )}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '13px', color: '#484848', lineHeight: 1.5 }}>
                          <div><strong style={{ color: '#222222' }}>Morning:</strong> {gem.timeOfDayShift.morning}</div>
                          <div><strong style={{ color: '#222222' }}>Midday:</strong> {gem.timeOfDayShift.midday}</div>
                          <div><strong style={{ color: '#222222' }}>Evening:</strong> {gem.timeOfDayShift.evening}</div>
                        </div>
                      </div>
                    )}

                    {gem.hostVibe && (
                      <div className="edp-sensory-item" style={{ borderLeftColor: '#FF385C' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#FF385C', marginBottom: '5px' }}>
                          <Users size={13} /> Host Vibe
                        </div>
                        <h3 style={{ fontSize: '15px', fontWeight: 700, margin: '0 0 6px 0', color: '#222222' }}>{gem.hostVibe.warmthVerdict}</h3>
                        <div style={{ fontSize: '13px', color: '#484848', lineHeight: 1.55, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          <div><strong style={{ color: '#222222' }}>Welcome Style:</strong> {gem.hostVibe.welcomeStyle}</div>
                          {gem.whoYoullMeet && <div><strong style={{ color: '#222222' }}>Who You’ll Meet:</strong> {gem.whoYoullMeet}</div>}
                          {gem.hostVibe.localTip && <div style={{ color: '#222222', fontWeight: 600 }}><strong>Host Tip:</strong> {gem.hostVibe.localTip}</div>}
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

            {/* Right Sticky Minimal Action Card */}
            <aside aria-label="Local spot quick actions" className="abnb-booking-card">
              <div>
                <div style={{ fontSize: '11.5px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#6A6A6A', marginBottom: '4px' }}>
                  {gem.badge || `${hood.cityName} Local Gem`}
                </div>
                <div style={{ fontSize: '18px', fontWeight: 700, color: '#222222', lineHeight: 1.25 }}>
                  {gem.bestWindow || 'Free public access'}
                </div>
                {gem.walkTime && (
                  <div style={{ fontSize: '13px', color: '#6A6A6A', marginTop: '3px' }}>
                    {gem.walkTime} · Free to explore
                  </div>
                )}
              </div>

              {gemDirectBookUrl ? (
                <>
                  <a
                    href={gemDirectBookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="abnb-rose-btn"
                    onClick={() =>
                      trackDiningBookingClick(
                        { id: gem.id, name: gem.name, venueScope: 'local', booking: gemDiningProfile.booking },
                        { hoodSlug: hood.slug, activeTrendTag: matchedTrend?.tagId || null }
                      )
                    }
                  >
                    <Utensils size={14} />
                    <span>{gemDiningProfile.booking?.ctaLabel || 'Book a Table'}</span>
                    <ExternalLink size={13} />
                  </a>
                  {scout3D && primary3DSceneId ? (
                    <button
                      type="button"
                      onClick={() => setOpen3DTrigger({ ts: Date.now(), sceneId: primary3DSceneId })}
                      className="abnb-outline-btn"
                    >
                      <Sparkles size={15} />
                      <span>Step Inside 3D</span>
                    </button>
                  ) : (
                    <Link to={matchPath} className="abnb-outline-btn">
                      <Sparkles size={15} />
                      <span>Take {hood.cityName} Vibe Match</span>
                    </Link>
                  )}
                </>
              ) : scout3D && primary3DSceneId ? (
                <button
                  type="button"
                  onClick={() => setOpen3DTrigger({ ts: Date.now(), sceneId: primary3DSceneId })}
                  className="abnb-rose-btn"
                >
                  <Sparkles size={15} />
                  <span>Step Inside 3D</span>
                </button>
              ) : (
                <Link to={matchPath} className="abnb-rose-btn">
                  <Sparkles size={15} />
                  <span>Take {hood.cityName} Vibe Match</span>
                </Link>
              )}

              <button type="button" onClick={handleTogglePlaceBackpack} className="abnb-outline-btn">
                <Heart
                  size={15}
                  fill={placePacked ? '#FF385C' : 'none'}
                  stroke={placePacked ? '#FF385C' : '#222222'}
                  strokeWidth={2}
                />
                <span>{placePacked ? 'Saved in My Backpack' : 'Save to My Backpack'}</span>
              </button>

              {(closestStays.length > 0 || nearbyDiningAndBars.length > 0) && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', borderTop: '1px solid #EBEBEB', paddingTop: '12px', fontSize: '12.5px' }}>
                  {closestStays.length > 0 && (
                    <a href="#nearby-stays" style={{ color: '#222222', fontWeight: 700, textDecoration: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span>Hotels nearby{minStayRate ? ` (from £${minStayRate})` : ''}</span>
                      <span style={{ color: '#E11D74' }}>↓</span>
                    </a>
                  )}
                  {nearbyDiningAndBars.length > 0 && (
                    <a href="#nearby-bars" style={{ color: '#222222', fontWeight: 700, textDecoration: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span>Bookable bars ({nearbyDiningAndBars.length})</span>
                      <span style={{ color: '#E11D74' }}>↓</span>
                    </a>
                  )}
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', borderTop: '1px solid #EBEBEB', paddingTop: '12px', fontSize: '12.5px' }}>
                <Link to={hubUrl} style={{ color: '#222222', fontWeight: 600, textDecoration: 'underline' }}>
                  ← {hood.cityName} Hub
                </Link>
                <Link to={matchPath} style={{ color: '#222222', fontWeight: 600, textDecoration: 'underline' }}>
                  20s Vibe Match →
                </Link>
              </div>
            </aside>
          </div>

          {/* BORDERLESS PHOTO RAIL 1: CLOSEST VERIFIED STAYS */}
          {closestStays.length > 0 && (
            <section id="nearby-stays" className="abnb-rail-section" style={{ borderTop: '1px solid #EBEBEB', paddingTop: '28px', scrollMarginTop: '84px' }}>
              <div className="abnb-rail-head">
                <h2 className="abnb-h2">Closest verified stays near {gem.name}</h2>
              </div>
              <div className="abnb-rail-track">
                {closestStays.map((stay, idx) => {
                  const stayUrl = `${hubUrl}/stays/${stay.id}`;
                  const stayPackId = `stay:${hood.slug}:${stay.id}`;
                  const staySaved = Boolean(backpack?.isPacked(stayPackId));
                  const live = liveHotelsById[stay.id];
                  const stayPhoto = live?.photos?.[0]?.url || stay.image || hood.heroPhoto;
                  const stayRate = live?.liveRate || live?.retailRate || stay.indicativeRate;
                  const stayBookUrl = buildNuiteeStorefrontUrl({
                    nuiteeHotelId: stay.nuiteeHotelId,
                    checkin: tripContext.checkin,
                    nights: tripContext.nights || 2,
                    adults: tripContext.guests || 2,
                    currency: 'GBP',
                    language: 'en'
                  });
                  return (
                    <article key={stay.id} className="abnb-card" style={{ animationDelay: `${idx * 45}ms` }}>
                      <div className="abnb-card-media">
                        <Link to={stayUrl} style={{ display: 'block', width: '100%', height: '100%' }}>
                          <img
                            src={stayPhoto}
                            alt={stay.name}
                            loading="lazy"
                            onError={(e) => {
                              if (!e.currentTarget.dataset.fb) {
                                e.currentTarget.dataset.fb = '1';
                                e.currentTarget.src = hood.heroPhoto;
                              }
                            }}
                          />
                        </Link>
                        {stay.stayFormat && <span className="abnb-badge">{stay.stayFormat}</span>}
                        <button
                          type="button"
                          className={`abnb-heart-btn ${staySaved ? 'is-liked' : ''}`}
                          aria-label={staySaved ? `Remove ${stay.name} from My Backpack` : `Save ${stay.name} to My Backpack`}
                          onClick={(e) =>
                            backpack?.togglePackItem(
                              {
                                id: stayPackId,
                                type: 'stay',
                                shortLabel: stay.name,
                                title: stay.name,
                                subtitle: stay.bestFor || hood.cityName,
                                hoodSlug: hood.slug,
                                hoodName: hood.cityName,
                                href: stayUrl,
                                rate: stayRate,
                                emoji: '🏨'
                              },
                              e
                            )
                          }
                        >
                          <Heart
                            size={20}
                            fill={staySaved ? '#FF385C' : 'rgba(0, 0, 0, 0.45)'}
                            stroke="#FFFFFF"
                            strokeWidth={2}
                          />
                        </button>
                      </div>
                      <div className="abnb-card-meta">
                        <div className="abnb-card-row1">
                          <Link to={stayUrl} className="abnb-card-title">{stay.name}</Link>
                          <span className="abnb-card-metric">
                            <Star size={11} fill="#222222" /> {stay.vibeMatchBase}%
                          </span>
                        </div>
                        <div className="abnb-card-sub">{stay.bestFor || stay.walkability}</div>
                        <div className="abnb-card-row3" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                          <span><strong>£{stayRate}</strong> <span style={{ color: '#6A6A6A' }}>night</span></span>
                          {stayBookUrl && (
                            <a
                              href={stayBookUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() =>
                                trackStepInside3DEvent('booking_cta_click', {
                                  hoodSlug: hood.slug,
                                  stayId: stay.id,
                                  rate: stayRate,
                                  source: 'place_nearby_stays'
                                })
                              }
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '3px',
                                fontSize: '12px',
                                fontWeight: 700,
                                color: '#222222',
                                textDecoration: 'underline',
                                textUnderlineOffset: '2px',
                                whiteSpace: 'nowrap'
                              }}
                            >
                              <span>Check rates</span>
                              <ExternalLink size={11} />
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* BORDERLESS PHOTO RAIL 2: BOOKABLE BARS & DINING NEARBY */}
          {nearbyDiningAndBars.length > 0 && (
            <section id="nearby-bars" className="abnb-rail-section" style={{ borderTop: '1px solid #EBEBEB', paddingTop: '28px', scrollMarginTop: '84px' }}>
              <div className="abnb-rail-head">
                <h2 className="abnb-h2">Bookable bars &amp; dining near {gem.name}</h2>
              </div>
              <div className="abnb-rail-track">
                {nearbyDiningAndBars.map((venue, idx) => {
                  const internalHref = venue.stayHref || venue.gemHref || hubUrl;
                  const internalLabel = venue.stayHref ? 'Hotel guide' : 'Local guide';
                  const bookUrl = buildDiningBookingUrl(venue.booking, { hoodSlug: hood.slug });
                  const ctaLabel = venue.booking?.ctaLabel || 'Book a Table';
                  const badgeLabel = venue.venueScope === 'hotel' ? 'Hotel Bar & Dining' : 'Local Bar & Eats';
                  const shortWindow = venue.bestWindow ? String(venue.bestWindow).split('·')[0].trim() : '';
                  return (
                    <article key={venue.id} className="abnb-card" style={{ animationDelay: `${idx * 45}ms` }}>
                      <div className="abnb-card-media">
                        <Link to={internalHref} style={{ display: 'block', width: '100%', height: '100%' }}>
                          <img
                            src={venue.photo || hood.heroPhoto}
                            alt={venue.name}
                            loading="lazy"
                            onError={(e) => {
                              if (!e.currentTarget.dataset.fb) {
                                e.currentTarget.dataset.fb = '1';
                                e.currentTarget.src = hood.heroPhoto;
                              }
                            }}
                          />
                        </Link>
                        <span className="abnb-badge">{badgeLabel}</span>
                      </div>
                      <div className="abnb-card-meta">
                        <div className="abnb-card-row1">
                          <Link to={internalHref} className="abnb-card-title" style={{ minWidth: 0, flex: 1 }}>{venue.name}</Link>
                          {shortWindow && (
                            <span
                              className="abnb-card-metric"
                              style={{ flexShrink: 0, maxWidth: '108px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: '11.5px', color: '#6A6A6A' }}
                            >
                              {shortWindow}
                            </span>
                          )}
                        </div>
                        <div className="abnb-card-sub">
                          {venue.hotelName || hood.cityName} · {venue.tag}
                        </div>
                        <div className="abnb-card-row3" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                          <Link
                            to={internalHref}
                            style={{ fontSize: '12px', color: '#6A6A6A', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '2px' }}
                          >
                            {internalLabel}
                          </Link>
                          {bookUrl && (
                            <a
                              href={bookUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() =>
                                trackDiningBookingClick(venue, {
                                  hoodSlug: hood.slug,
                                  activeTrendTag: matchedTrend?.tagId || null
                                })
                              }
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '3px',
                                fontSize: '12px',
                                fontWeight: 700,
                                color: '#222222',
                                textDecoration: 'underline',
                                textUnderlineOffset: '2px',
                                whiteSpace: 'nowrap'
                              }}
                            >
                              <span>{ctaLabel}</span>
                              <ExternalLink size={11} />
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* BORDERLESS PHOTO RAIL 2: MORE INDEPENDENT LOCAL GEMS */}
          {siblingGems.length > 0 && (
            <section className="abnb-rail-section" style={{ borderTop: '1px solid #EBEBEB', paddingTop: '28px' }}>
              <div className="abnb-rail-head">
                <h2 className="abnb-h2">More independent {hood.cityName} local gems</h2>
              </div>
              <div className="abnb-rail-track">
                {siblingGems.map((other, idx) => {
                  const otherHref = `${hubUrl}/places/${other.id}`;
                  const otherPackId = `gem:${hood.slug}:${other.id}`;
                  const otherSaved = Boolean(backpack?.isPacked(otherPackId));
                  return (
                    <article key={other.id} className="abnb-card" style={{ animationDelay: `${idx * 45}ms` }}>
                      <div className="abnb-card-media">
                        <Link to={otherHref} style={{ display: 'block', width: '100%', height: '100%' }}>
                          <img src={other.photo || other.image || hood.heroPhoto} alt={other.name} loading="lazy" />
                        </Link>
                        {other.badge && <span className="abnb-badge">{other.badge}</span>}
                        <button
                          type="button"
                          className={`abnb-heart-btn ${otherSaved ? 'is-liked' : ''}`}
                          aria-label={otherSaved ? `Remove ${other.name} from My Backpack` : `Save ${other.name} to My Backpack`}
                          onClick={(e) =>
                            backpack?.togglePackItem(
                              {
                                id: otherPackId,
                                type: 'gem',
                                shortLabel: other.name,
                                title: other.name,
                                subtitle: other.walkTime || other.bestWindow || hood.cityName,
                                hoodSlug: hood.slug,
                                hoodName: hood.cityName,
                                href: otherHref,
                                emoji: '📍'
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
                          {other.walkTime && <span className="abnb-card-metric">{other.walkTime}</span>}
                        </div>
                        <div className="abnb-card-sub">{other.bestWindow || other.desc}</div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* Local Gem FAQs */}
          {placeFaqs.length > 0 && (
            <section style={{ borderTop: '1px solid #EBEBEB', paddingTop: '28px' }}>
              <h2 className="abnb-h2" style={{ marginBottom: '10px' }}>
                Frequently asked questions about {gem.name}
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {placeFaqs.map((f, idx) => (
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
            address={gem.address || hood.cityName}
            postcode={gem.postcode || hood.postcode}
          />
        </div>
      </div>

      {/* Fixed Pure-White Thumb-Zone Bottom Bar (Mobile < 768px only) */}
      <div className="abnb-mobile-bar" role="region" aria-label="Quick spot actions">
        {scout3D && primary3DSceneId ? (
          <button
            type="button"
            onClick={() => setOpen3DTrigger({ ts: Date.now(), sceneId: primary3DSceneId })}
            className="abnb-rose-btn"
            style={{ flex: 1, minHeight: '42px', padding: '0 16px', fontSize: '13.5px' }}
          >
            <Sparkles size={14} />
            <span>Step Inside 3D</span>
          </button>
        ) : (
          <Link to={matchPath} className="abnb-rose-btn" style={{ flex: 1, minHeight: '42px', padding: '0 16px', fontSize: '13.5px' }}>
            <Sparkles size={14} />
            <span>20s Vibe Match</span>
          </Link>
        )}

        <button
          type="button"
          onClick={handleTogglePlaceBackpack}
          className="abnb-outline-btn"
          style={{ minHeight: '42px', padding: '0 15px', fontSize: '13px', borderColor: '#DDDDDD' }}
        >
          <Heart
            size={15}
            fill={placePacked ? '#FF385C' : 'none'}
            stroke={placePacked ? '#FF385C' : '#222222'}
            strokeWidth={2}
          />
          <span>{placePacked ? 'Saved' : 'Save'}</span>
        </button>
      </div>

      <Footer />
    </Layout>
  );
}
