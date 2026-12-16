import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ArrowLeft,
  ArrowRight,
  Backpack,
  Check,
  Clock,
  MapPin,
  Sparkles,
  Sun,
  Users,
  Volume2
} from 'lucide-react';
import Layout from '../components/Layout';
import Footer from '../components/Footer';
import FieldVerificationPanel from '../components/FieldVerificationPanel';
import QuickAnswerFitStrip from '../components/QuickAnswerFitStrip';
import StepInside3DCard from '../components/StepInside3DCard';
import { useTripBackpack } from '../context/TripBackpackContext';
import { getScout3DForPlace } from '../data/southBankScoutPins';
import { buildPlaceFaqsList, buildPlaceJsonLd, buildPlaceLoveThisIf, buildPlaceMeta, getPlaceBySlug, toAbsoluteImageUrl } from '../data/buildDestinationJsonLd';
import { SITE_ORIGIN } from '../data/southBankCanonicalData';
import './EditorialDetailPages.css';

export default function LondonPlacePage() {
  const { slug, gemId } = useParams();
  const backpack = useTripBackpack();
  const [open3DTrigger, setOpen3DTrigger] = useState(null);
  const { hood, gem } = useMemo(() => getPlaceBySlug(slug, gemId), [slug, gemId]);
  const scout3D = useMemo(() => getScout3DForPlace(hood?.slug, gem?.id), [hood?.slug, gem?.id]);
  const placeFaqs = useMemo(() => buildPlaceFaqsList(hood, gem), [hood, gem]);
  const jsonLd = useMemo(() => (hood && gem ? buildPlaceJsonLd(hood, gem) : null), [hood, gem]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug, gemId]);

  if (!hood || !gem) {
    return (
      <Layout>
        <Helmet>
          <title>Local Spot Not Found | Travelvrse</title>
          <meta name="robots" content="noindex" />
        </Helmet>
        <div
          style={{
            minHeight: '70vh',
            background: '#FAF9F6',
            color: '#111318',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '48px 20px',
            textAlign: 'center'
          }}
        >
          <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '30px', marginBottom: '10px', color: '#111318' }}>
            Local Spot Guide Not Found
          </h1>
          <p style={{ color: '#4B5563', maxWidth: '480px', marginBottom: '20px', lineHeight: 1.6 }}>
            We could not find that independent spot. Explore our curated London neighbourhood guides instead.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link
              to="/destinations/london/south-bank"
              style={{
                padding: '11px 18px',
                borderRadius: '999px',
                background: 'linear-gradient(135deg, #FF5733 0%, #E11D74 52%, #4F46E5 100%)',
                color: '#FFFFFF',
                fontWeight: 700,
                fontSize: '13px',
                textDecoration: 'none',
                boxShadow: '0 8px 20px rgba(225, 29, 116, 0.25)'
              }}
            >
              Explore South Bank (SE1)
            </Link>
            <Link
              to="/"
              style={{
                padding: '11px 18px',
                borderRadius: '999px',
                background: '#FFFFFF',
                border: '1px solid #D1D5DB',
                color: '#111318',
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
  const canonicalUrl = `${SITE_ORIGIN}${hubUrl}/places/${gem.id}`;
  const { title: pageTitle, description: pageDesc } = buildPlaceMeta(hood, gem);
  const placeHeroPhoto = gem.image || hood.heroPhoto || '/media/southbank/southbank-hero-sunlit.jpg';
  const ogImage = toAbsoluteImageUrl(placeHeroPhoto);
  const siblingGems = (hood.gems || []).filter((g) => g.id !== gem.id);
  const closestStays = hood.stays || [];
  const matchPath = `/vibe-match/${hood.matchSlug || hood.slug}`;
  const placePackId = `gem:${hood.slug}:${gem.id}`;
  const placePacked = Boolean(backpack?.isPacked(placePackId));
  const primary3DSceneId = scout3D?.primaryScene?.id || scout3D?.scenes?.[0]?.id || null;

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

      <div className="edp-page">
        <div className="edp-container">
          {/* Breadcrumbs (desktop & crawlers; mobile uses hero floating back pill so photo fills fold 1) */}
          <nav aria-label="Breadcrumb" className="edp-breadcrumb">
            <Link to="/" style={{ color: '#6B7280', textDecoration: 'none', fontWeight: 500 }}>Home</Link>
            <span>›</span>
            <Link to={hubUrl} style={{ color: '#4B5563', textDecoration: 'none', fontWeight: 500 }}>{hood.fullTitle}</Link>
            <span>›</span>
            <span style={{ color: '#059669', fontWeight: 700 }}>{gem.name}</span>
          </nav>

          {/* Un-boxed Hero: Full-Bleed Photo First on Mobile + Integrated 3D, Vibe Match & Backpack */}
          <header className="edp-place-hero">
            <div className="edp-place-copy">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', marginBottom: '10px' }}>
                {gem.badge && (
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      padding: '4px 10px',
                      borderRadius: '999px',
                      background: '#ECFDF5',
                      border: '1px solid #6EE7B7',
                      color: '#065F46'
                    }}
                  >
                    {gem.badge}
                  </span>
                )}
                {gem.walkTime && (
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      padding: '4px 10px',
                      borderRadius: '999px',
                      background: '#FFF1EE',
                      border: '1px solid #FDBA74',
                      color: '#C2410C'
                    }}
                  >
                    {gem.walkTime}
                  </span>
                )}
                <span style={{ fontSize: '12px', color: '#4B5563', fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <MapPin size={13} color="#4F46E5" />
                  {gem.address || hood.cityName}, {gem.postcode || hood.postcode}
                </span>
              </div>

              <h1 className="edp-h1">
                {gem.name} — {hood.cityName} Local Guide
              </h1>

              <p className="edp-lead">
                {gem.desc}
              </p>

              <QuickAnswerFitStrip loveThisIf={buildPlaceLoveThisIf(gem)} skipThisIf={gem.skipThisIf} variant="editorial" />

              <div style={{ display: 'flex', gap: '9px', flexWrap: 'wrap', marginTop: '14px' }}>
                {scout3D && primary3DSceneId && (
                  <button
                    type="button"
                    onClick={() => setOpen3DTrigger({ ts: Date.now(), sceneId: primary3DSceneId })}
                    style={{
                      minHeight: '42px',
                      borderRadius: '999px',
                      border: 'none',
                      background: 'linear-gradient(135deg, #FF5733 0%, #E11D74 52%, #4F46E5 100%)',
                      color: '#FFFFFF',
                      fontSize: '13px',
                      fontWeight: 800,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '0 18px',
                      cursor: 'pointer',
                      boxShadow: '0 8px 20px rgba(225, 29, 116, 0.25)'
                    }}
                  >
                    <Sparkles size={14} />
                    <span>Step Inside 3D</span>
                  </button>
                )}

                <Link
                  to={matchPath}
                  style={{
                    minHeight: '42px',
                    borderRadius: '999px',
                    background: scout3D ? '#FFFFFF' : 'linear-gradient(135deg, #FF5733 0%, #E11D74 52%, #4F46E5 100%)',
                    border: scout3D ? '1px solid rgba(17, 19, 24, 0.14)' : 'none',
                    color: scout3D ? '#111318' : '#FFFFFF',
                    fontSize: '13px',
                    fontWeight: 700,
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '0 16px',
                    boxShadow: scout3D ? 'none' : '0 8px 20px rgba(225, 29, 116, 0.25)'
                  }}
                >
                  <Sparkles size={14} />
                  <span>{scout3D ? '20s Vibe Match' : `Take ${hood.cityName} Vibe Match`}</span>
                </Link>

                <Link
                  to={hubUrl}
                  style={{
                    minHeight: '42px',
                    borderRadius: '999px',
                    background: '#FAF9F6',
                    border: '1px solid rgba(17, 19, 24, 0.14)',
                    color: '#111318',
                    fontSize: '13px',
                    fontWeight: 600,
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '0 16px'
                  }}
                >
                  <ArrowLeft size={14} />
                  <span>{hood.cityName} Hub</span>
                </Link>
              </div>
            </div>

            {/* Full-Bleed Mobile / Crisp Rounded Desktop Photo Hero */}
            <div className="edp-place-media">
              <div className="edp-hero-media">
                <img
                  src={placeHeroPhoto}
                  alt={`${gem.name} in ${hood.fullTitle}`}
                />
                <div className="edp-media-scrim-top" />
                <div className="edp-media-scrim-bottom" />

                <div style={{ position: 'absolute', top: '12px', left: '12px', right: '12px', zIndex: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                  <Link to={hubUrl} className="edp-glass-pill edp-mobile-only-pill">
                    <ArrowLeft size={13} />
                    <span>{hood.cityName}</span>
                  </Link>
                  <button
                    type="button"
                    onClick={handleTogglePlaceBackpack}
                    className={`edp-glass-pill ${placePacked ? 'is-packed' : ''}`}
                    style={{ marginLeft: 'auto', minHeight: '36px' }}
                  >
                    {placePacked ? <Check size={13} /> : <Backpack size={13} />}
                    <span>{placePacked ? 'In My Backpack' : '+ Backpack'}</span>
                  </button>
                </div>

                <div style={{ position: 'absolute', bottom: '12px', left: '12px', right: '12px', zIndex: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                  {scout3D && primary3DSceneId ? (
                    <button
                      type="button"
                      onClick={() => setOpen3DTrigger({ ts: Date.now(), sceneId: primary3DSceneId })}
                      className="edp-3d-hero-pill"
                      style={{ minHeight: '38px' }}
                    >
                      <Sparkles size={13} />
                      <span>Step Inside 3D</span>
                    </button>
                  ) : <span />}

                  {(gem.walkTime || gem.bestWindow) && (
                    <div
                      style={{
                        padding: '4px 10px',
                        borderRadius: '999px',
                        background: 'rgba(255, 255, 255, 0.92)',
                        border: '1px solid rgba(17, 19, 24, 0.1)',
                        fontSize: '11px',
                        fontWeight: 700,
                        color: '#111318',
                        maxWidth: '58%',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}
                    >
                      {gem.walkTime || gem.bestWindow}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </header>

          {scout3D && (
            <StepInside3DCard
              scout3D={scout3D}
              hoodSlug={hood.slug}
              hoodName={hood.cityName}
              openTrigger={open3DTrigger}
            />
          )}

          {/* Un-boxed Sensory Field Breakdown */}
          <section className="edp-section">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '12px' }}>
              <div>
                <div style={{ fontSize: '10.5px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#059669', marginBottom: '4px' }}>
                  On-Foot Local Breakdown · {gem.postcode || hood.postcode}
                </div>
                <h2 className="edp-h2">
                  How {gem.name} Feels on the Ground
                </h2>
              </div>
              <a
                href={`https://atmosvibe.io/signatures/london/${hood.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: '12px', color: '#4F46E5', fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: '2px' }}
              >
                Canonical {hood.cityName} sensory dataset on Atmosvibe ↗
              </a>
            </div>

            {gem.sensoryScores && (
              <div className="edp-score-strip">
                {[
                  { label: 'Acoustic Calm', val: gem.sensoryScores.acousticCalm, color: '#059669' },
                  { label: 'Local Character', val: gem.sensoryScores.localCharacter, color: '#4F46E5' },
                  { label: 'Design & Setting', val: gem.sensoryScores.designEdge, color: '#D97706' }
                ].map((bar) => (
                  <div key={bar.label}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 600, marginBottom: '6px', color: '#111318' }}>
                      <span>{bar.label}</span>
                      <span style={{ color: bar.color, fontWeight: 700 }}>{bar.val}/100</span>
                    </div>
                    <div style={{ height: '6px', borderRadius: '999px', background: 'rgba(17, 19, 24, 0.08)', overflow: 'hidden' }}>
                      <div style={{ width: `${Math.min(100, bar.val)}%`, height: '100%', background: bar.color, borderRadius: '999px' }} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="edp-sensory-grid">
              {gem.soundAndAtmosphere && (
                <div className="edp-sensory-item" style={{ borderLeftColor: '#10B981' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#059669', marginBottom: '6px' }}>
                    <Volume2 size={14} /> Sound &amp; Atmosphere
                  </div>
                  <h3 style={{ fontSize: '15px', fontWeight: 700, margin: '0 0 8px 0', color: '#111318' }}>{gem.soundAndAtmosphere.headline}</h3>
                  <p style={{ fontSize: '13px', color: '#374151', lineHeight: 1.55, margin: '0 0 6px 0' }}>
                    <strong style={{ color: '#111318' }}>Conversation Ease:</strong> {gem.soundAndAtmosphere.conversationEase}
                  </p>
                  {gem.soundAndAtmosphere.acousticNote && (
                    <p style={{ fontSize: '13px', color: '#4B5563', lineHeight: 1.55, margin: 0 }}>
                      {gem.soundAndAtmosphere.acousticNote}
                    </p>
                  )}
                </div>
              )}

              {gem.designAndSetting && (
                <div className="edp-sensory-item" style={{ borderLeftColor: '#D97706' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#D97706', marginBottom: '6px' }}>
                    <Sun size={14} /> Design &amp; Setting
                  </div>
                  <h3 style={{ fontSize: '15px', fontWeight: 700, margin: '0 0 8px 0', color: '#111318' }}>{gem.designAndSetting.headline}</h3>
                  <p style={{ fontSize: '13px', color: '#374151', lineHeight: 1.55, margin: '0 0 6px 0' }}>
                    {gem.designAndSetting.character}
                  </p>
                  {gem.designAndSetting.lightingMood && (
                    <p style={{ fontSize: '13px', color: '#4B5563', lineHeight: 1.55, margin: 0 }}>
                      <strong style={{ color: '#111318' }}>Light Mood:</strong> {gem.designAndSetting.lightingMood}
                    </p>
                  )}
                </div>
              )}

              {gem.timeOfDayShift && (
                <div className="edp-sensory-item" style={{ borderLeftColor: '#4F46E5' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#4F46E5', marginBottom: '6px' }}>
                    <Clock size={14} /> Time-of-Day Shift &amp; Best Time
                  </div>
                  {gem.bestWindow && (
                    <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#111318', marginBottom: '8px' }}>
                      Best Time of Day: {gem.bestWindow}
                    </div>
                  )}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px', color: '#374151', lineHeight: 1.5 }}>
                    <div><strong style={{ color: '#111318' }}>Morning:</strong> {gem.timeOfDayShift.morning}</div>
                    <div><strong style={{ color: '#111318' }}>Midday:</strong> {gem.timeOfDayShift.midday}</div>
                    <div><strong style={{ color: '#111318' }}>Evening:</strong> {gem.timeOfDayShift.evening}</div>
                  </div>
                </div>
              )}

              {gem.hostVibe && (
                <div className="edp-sensory-item" style={{ borderLeftColor: '#E11D74' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#E11D74', marginBottom: '6px' }}>
                    <Users size={14} /> Host Vibe
                  </div>
                  <h3 style={{ fontSize: '15px', fontWeight: 700, margin: '0 0 8px 0', color: '#111318' }}>{gem.hostVibe.warmthVerdict}</h3>
                  <div style={{ fontSize: '13px', color: '#374151', lineHeight: 1.55, display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <div><strong style={{ color: '#111318' }}>Welcome Style:</strong> {gem.hostVibe.welcomeStyle}</div>
                    {gem.hostVibe.localTip && <div style={{ color: '#4F46E5', fontWeight: 500 }}><strong>Host Tip:</strong> {gem.hostVibe.localTip}</div>}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Insider Field Notes */}
          {(gem.whoYoullMeet || gem.insiderTip) && (
            <section className="edp-section">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
                {gem.whoYoullMeet && (
                  <div style={{ background: 'rgba(255, 255, 255, 0.85)', border: '1px solid rgba(17, 19, 24, 0.08)', borderLeft: '3px solid #4F46E5', borderRadius: '12px', padding: '14px 16px' }}>
                    <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#4F46E5', marginBottom: '6px' }}>
                      Who You’ll Meet
                    </div>
                    <p style={{ margin: 0, fontSize: '13.5px', color: '#374151', lineHeight: 1.6 }}>{gem.whoYoullMeet}</p>
                  </div>
                )}
                {gem.insiderTip && (
                  <div style={{ background: 'rgba(255, 255, 255, 0.85)', border: '1px solid rgba(17, 19, 24, 0.08)', borderLeft: '3px solid #F59E0B', borderRadius: '12px', padding: '14px 16px' }}>
                    <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#D97706', marginBottom: '6px' }}>
                      Local Insider Tip
                    </div>
                    <p style={{ margin: 0, fontSize: '13.5px', color: '#78350F', lineHeight: 1.6 }}>{gem.insiderTip}</p>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Closest Verified Stays */}
          {closestStays.length > 0 && (
            <section className="edp-section">
              <div>
                <div style={{ fontSize: '10.5px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#FF5733', marginBottom: '4px' }}>
                  Stay Minutes Away · {hood.cityName}
                </div>
                <h2 className="edp-h2">
                  Closest Verified Stays Near {gem.name}
                </h2>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '12px' }}>
                {closestStays.map((stay) => {
                  const stayUrl = `${hubUrl}/stays/${stay.id}`;
                  return (
                    <article key={stay.id} className="edp-item-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '8px' }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px', marginBottom: '4px' }}>
                          <h3 style={{ fontSize: '16px', fontWeight: 700, margin: 0 }}>
                            <Link to={stayUrl} style={{ color: '#111318', textDecoration: 'none' }}>{stay.name}</Link>
                          </h3>
                          <span style={{ fontSize: '12px', color: '#059669', fontWeight: 700, whiteSpace: 'nowrap' }}>From £{stay.indicativeRate}/nt</span>
                        </div>
                        <div style={{ fontSize: '12px', color: '#374151', marginBottom: '6px' }}>{stay.bestFor}</div>
                        <div style={{ fontSize: '11.5px', color: '#6B7280' }}>{stay.walkability}</div>
                      </div>
                      <Link to={stayUrl} style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '12px', fontWeight: 700, color: '#4F46E5', textDecoration: 'none' }}>
                        <span>View Hotel Guide &amp; Live Rates</span>
                        <ArrowRight size={13} />
                      </Link>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* Sibling Gems */}
          {siblingGems.length > 0 && (
            <section className="edp-section">
              <h2 className="edp-h2">
                More Independent {hood.cityName} Local Gems
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '10px' }}>
                {siblingGems.map((other) => (
                  <Link
                    key={other.id}
                    to={`${hubUrl}/places/${other.id}`}
                    className="edp-item-card"
                    style={{
                      padding: '12px 14px',
                      textDecoration: 'none',
                      color: '#111318',
                      display: 'block'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px', marginBottom: '4px' }}>
                      <strong style={{ fontSize: '14.5px', color: '#111318' }}>{other.name}</strong>
                      <span style={{ fontSize: '11px', color: '#059669', fontWeight: 700 }}>{other.walkTime}</span>
                    </div>
                    <div style={{ fontSize: '12px', color: '#6B7280' }}>{other.badge || other.bestWindow}</div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Local Gem FAQs */}
          {placeFaqs.length > 0 && (
            <section className="edp-section">
              <h2 className="edp-h2">
                Frequently asked questions about {gem.name}
              </h2>
              <div className="edp-faq-list">
                {placeFaqs.map((f, idx) => (
                  <details
                    key={idx}
                    open={idx === 0}
                    className="edp-faq-item"
                  >
                    <summary style={{ cursor: 'pointer', fontSize: '14px', fontWeight: 700, color: '#111318' }}>
                      {f.q}
                    </summary>
                    <p style={{ margin: '8px 0 0 0', fontSize: '13.5px', color: '#374151', lineHeight: 1.6 }}>{f.a}</p>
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

      {/* Fixed Thumb-Zone Bottom Bar (Mobile < 768px only) */}
      <div className="edp-mobile-bar" role="region" aria-label="Quick spot actions">
        {scout3D && primary3DSceneId ? (
          <button
            type="button"
            onClick={() => setOpen3DTrigger({ ts: Date.now(), sceneId: primary3DSceneId })}
            style={{
              flex: 1,
              minHeight: '42px',
              padding: '0 16px',
              borderRadius: '999px',
              border: 'none',
              background: 'linear-gradient(135deg, #FF5733 0%, #E11D74 52%, #4F46E5 100%)',
              color: '#FFFFFF',
              fontSize: '13px',
              fontWeight: 800,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              cursor: 'pointer',
              boxShadow: '0 6px 16px rgba(225, 29, 116, 0.28)'
            }}
          >
            <Sparkles size={14} />
            <span>Step Inside 3D</span>
          </button>
        ) : (
          <Link
            to={matchPath}
            style={{
              flex: 1,
              minHeight: '42px',
              padding: '0 16px',
              borderRadius: '999px',
              background: 'linear-gradient(135deg, #FF5733 0%, #E11D74 52%, #4F46E5 100%)',
              color: '#FFFFFF',
              fontSize: '13px',
              fontWeight: 800,
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              boxShadow: '0 6px 16px rgba(225, 29, 116, 0.28)'
            }}
          >
            <Sparkles size={14} />
            <span>20s Vibe Match</span>
          </Link>
        )}

        <button
          type="button"
          onClick={handleTogglePlaceBackpack}
          style={{
            minHeight: '42px',
            padding: '0 15px',
            borderRadius: '999px',
            background: placePacked ? '#111318' : '#FAF9F6',
            border: placePacked ? '1px solid #111318' : '1px solid rgba(17, 19, 24, 0.16)',
            color: placePacked ? '#FFFFFF' : '#111318',
            fontSize: '12.5px',
            fontWeight: 800,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            cursor: 'pointer',
            flexShrink: 0
          }}
        >
          {placePacked ? <Check size={14} /> : <Backpack size={14} />}
          <span>{placePacked ? 'In Backpack' : '+ Backpack'}</span>
        </button>
      </div>

      <Footer />
    </Layout>
  );
}
