import React, { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ArrowLeft,
  ArrowRight,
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
import {
  buildNonTouristyZonesFaqsList,
  buildNonTouristyZonesJsonLd,
  buildNonTouristyZonesMeta,
  getAllLondonNeighbourhoods,
  getLondonNeighbourhoodBySlug,
  toAbsoluteImageUrl
} from '../data/buildDestinationJsonLd';
import { getNonTouristyZonesBySlug } from '../data/londonNonTouristyZones';
import { SITE_ORIGIN } from '../data/southBankCanonicalData';

export default function LondonNonTouristyZonesPage() {
  const { slug } = useParams();
  const hood = useMemo(() => getLondonNeighbourhoodBySlug(slug), [slug]);
  const zoneProfile = useMemo(() => getNonTouristyZonesBySlug(slug), [slug]);
  const faqsList = useMemo(() => buildNonTouristyZonesFaqsList(hood, zoneProfile), [hood, zoneProfile]);
  const jsonLd = useMemo(
    () => (hood && zoneProfile ? buildNonTouristyZonesJsonLd(hood, zoneProfile) : null),
    [hood, zoneProfile]
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!hood || !zoneProfile) {
    return (
      <Layout>
        <Helmet>
          <title>Non-Touristy Zones Not Found | Travelvrse</title>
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
            Non-Touristy Zones Guide Not Found
          </h1>
          <p style={{ color: '#4B5563', maxWidth: '480px', marginBottom: '20px', lineHeight: 1.6 }}>
            We could not find quiet local zones for that route. Explore our verified London neighbourhood guides instead.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link
              to="/destinations/london/soho/non-touristy-zones"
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
              Non-Touristy Soho (W1)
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
  const canonicalUrl = `${SITE_ORIGIN}${hubUrl}/non-touristy-zones`;
  const { title: pageTitle, description: pageDesc } = buildNonTouristyZonesMeta(hood, zoneProfile);
  const ogImage = toAbsoluteImageUrl(hood.heroPhoto);
  const matchPath = `/vibe-match/${hood.matchSlug || hood.slug}`;
  const sig = zoneProfile.zoneVibeSignature || {};
  const quietStays = [...(hood.stays || [])]
    .sort((a, b) => (b.sensoryScores?.acousticCalm || 0) - (a.sensoryScores?.acousticCalm || 0))
    .slice(0, 3);
  const otherHoods = getAllLondonNeighbourhoods().filter((h) => h.slug !== hood.slug);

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
          background: '#FAF9F6',
          color: '#111318',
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
              color: '#6B7280',
              flexWrap: 'wrap'
            }}
          >
            <Link to="/" style={{ color: '#6B7280', textDecoration: 'none', fontWeight: 500 }}>Home</Link>
            <span>›</span>
            <Link to={hubUrl} style={{ color: '#4B5563', textDecoration: 'none', fontWeight: 500 }}>{hood.fullTitle}</Link>
            <span>›</span>
            <span style={{ color: '#4F46E5', fontWeight: 700 }}>Non-Touristy Zones</span>
          </nav>

          {/* Editorial Hero */}
          <header
            style={{
              background: '#FFFFFF',
              border: '1px solid rgba(17, 19, 24, 0.08)',
              borderRadius: '20px',
              padding: '24px',
              boxShadow: '0 10px 30px rgba(17, 19, 24, 0.05)'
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
                  background: '#EEF2FF',
                  border: '1px solid #C7D2FE',
                  color: '#3730A3'
                }}
              >
                Non-Touristy Zones · {hood.postcode}
              </span>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  padding: '4px 10px',
                  borderRadius: '999px',
                  background: '#ECFDF5',
                  border: '1px solid #6EE7B7',
                  color: '#065F46'
                }}
              >
                {zoneProfile.crowdEscapeStat}
              </span>
              <span style={{ fontSize: '12px', color: '#4B5563', fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <MapPin size={13} color="#4F46E5" />
                {hood.fullTitle}
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '20px', alignItems: 'center' }}>
              <div>
                <h1
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: 'clamp(28px, 4vw, 40px)',
                    fontWeight: 600,
                    lineHeight: 1.15,
                    margin: '0 0 12px 0',
                    color: '#111318'
                  }}
                >
                  Non-Touristy {hood.cityName}, London — Quiet Local Zones &amp; Vibe Signature
                </h1>
                <p style={{ fontSize: '14.5px', color: '#374151', lineHeight: 1.6, margin: '0 0 10px 0' }}>
                  <strong style={{ color: '#B45309' }}>Skip:</strong> {zoneProfile.avoidStrip}.
                </p>

                <QuickAnswerFitStrip
                  loveThisIf={zoneProfile.loveThisIf}
                  skipThisIf={zoneProfile.skipThisIf}
                  tone="light"
                />

                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <Link
                    to={hubUrl}
                    style={{
                      minHeight: '42px',
                      borderRadius: '999px',
                      background: '#111318',
                      color: '#FFFFFF',
                      fontSize: '13px',
                      fontWeight: 700,
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '0 18px'
                    }}
                  >
                    <ArrowLeft size={14} />
                    <span>Explore {hood.cityName} Hub</span>
                  </Link>
                  <Link
                    to={matchPath}
                    style={{
                      minHeight: '42px',
                      borderRadius: '999px',
                      background: 'linear-gradient(135deg, #FF5733 0%, #E11D74 52%, #4F46E5 100%)',
                      color: '#FFFFFF',
                      fontSize: '13px',
                      fontWeight: 700,
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '0 18px',
                      boxShadow: '0 8px 20px rgba(225, 29, 116, 0.25)'
                    }}
                  >
                    <Sparkles size={14} />
                    <span>Take {hood.cityName} Vibe Match</span>
                  </Link>
                </div>
              </div>

              {hood.heroPhoto && (
                <div style={{ borderRadius: '16px', overflow: 'hidden', background: '#E5E7EB', aspectRatio: '16 / 10', border: '1px solid rgba(17, 19, 24, 0.08)' }}>
                  <img
                    src={hood.heroPhoto}
                    alt={`Non-touristy local pockets in ${hood.fullTitle}`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>
              )}
            </div>
          </header>

          {/* Non-Touristy Zones Breakdown */}
          <section
            style={{
              background: '#FFFFFF',
              border: '1px solid rgba(17, 19, 24, 0.08)',
              borderRadius: '20px',
              padding: '24px',
              boxShadow: '0 10px 30px rgba(17, 19, 24, 0.05)'
            }}
          >
            <div style={{ fontSize: '10.5px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#4F46E5', marginBottom: '4px' }}>
              Skip the Crowds · Walk Minutes Away
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '23px', fontWeight: 600, margin: '0 0 16px 0', color: '#111318' }}>
              Where Locals Actually Go in {hood.cityName}
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
              {(zoneProfile.zones || []).map((z) => {
                const matchedGem = (hood.gems || []).find((g) => g.id === z.placeSlug);
                const photoSrc = matchedGem?.image || hood.heroPhoto;
                const placeHref = `${hubUrl}/places/${z.placeSlug}`;
                const calmVal = matchedGem?.sensoryScores?.acousticCalm ?? z.acousticCalmScore ?? 75;

                return (
                  <article
                    key={z.id}
                    style={{
                      background: '#FAF9F6',
                      border: '1px solid rgba(17, 19, 24, 0.08)',
                      borderRadius: '16px',
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between'
                    }}
                  >
                    <div>
                      <div style={{ position: 'relative', aspectRatio: '16 / 9', background: '#E5E7EB' }}>
                        <img
                          src={photoSrc}
                          alt={`${z.name} in ${hood.cityName}`}
                          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                        />
                        <span
                          style={{
                            position: 'absolute',
                            top: '10px',
                            left: '10px',
                            fontSize: '10.5px',
                            fontWeight: 700,
                            background: 'rgba(255, 255, 255, 0.94)',
                            color: '#3730A3',
                            border: '1px solid #C7D2FE',
                            padding: '4px 10px',
                            borderRadius: '999px'
                          }}
                        >
                          {z.walkFromPeak}
                        </span>
                      </div>

                      <div style={{ padding: '16px' }}>
                        <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#B45309', marginBottom: '4px' }}>
                          Replaces: {z.replacesWhat}
                        </div>
                        <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '20px', fontWeight: 600, margin: '0 0 8px 0', color: '#111318' }}>
                          <Link to={placeHref} style={{ color: '#111318', textDecoration: 'none' }}>
                            {z.name}
                          </Link>
                        </h3>
                        <p style={{ fontSize: '13px', color: '#374151', lineHeight: 1.55, margin: '0 0 12px 0' }}>
                          {z.whyItFeelsLocal}
                        </p>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', justifyContent: 'space-between', fontSize: '11.5px', marginBottom: '12px' }}>
                          <span style={{ color: '#059669', fontWeight: 700 }}>
                            Best window: {z.bestWindow}
                          </span>
                          <span style={{ color: '#4F46E5', fontWeight: 700 }}>
                            Acoustic Calm {calmVal}/100
                          </span>
                        </div>
                      </div>
                    </div>

                    <div style={{ padding: '0 16px 16px 16px' }}>
                      <Link
                        to={placeHref}
                        style={{
                          width: '100%',
                          minHeight: '42px',
                          borderRadius: '999px',
                          background: '#059669',
                          color: '#FFFFFF',
                          fontSize: '12.5px',
                          fontWeight: 700,
                          textDecoration: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '6px'
                        }}
                      >
                        <span>Read full {z.name} Vibe Signature</span>
                        <ArrowRight size={13} />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* 5-Pillar Non-Touristy Zone Vibe Signature */}
          <section
            style={{
              background: '#FFFFFF',
              border: '1px solid rgba(17, 19, 24, 0.08)',
              borderRadius: '20px',
              padding: '24px',
              boxShadow: '0 10px 30px rgba(17, 19, 24, 0.05)'
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '12px', marginBottom: '16px' }}>
              <div>
                <div style={{ fontSize: '10.5px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#059669', marginBottom: '4px' }}>
                  Atmosvibe 5-Pillar Zone Vibe Signature · {hood.postcode}
                </div>
                <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '22px', fontWeight: 600, margin: 0, color: '#111318' }}>
                  How Non-Touristy {hood.cityName} Actually Feels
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

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '14px' }}>
              {sig.sleepAndSound && (
                <div style={{ background: '#FAF9F6', border: '1px solid rgba(17, 19, 24, 0.07)', borderRadius: '14px', padding: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#059669', marginBottom: '6px' }}>
                    <Volume2 size={14} /> Sleep &amp; Sound
                  </div>
                  <h3 style={{ fontSize: '15px', fontWeight: 700, margin: '0 0 8px 0', color: '#111318' }}>
                    {sig.sleepAndSound.headline}
                  </h3>
                  <p style={{ margin: 0, fontSize: '12.5px', color: '#374151', lineHeight: 1.55 }}>
                    {sig.sleepAndSound.summary}
                  </p>
                </div>
              )}

              {sig.designAndLight && (
                <div style={{ background: '#FAF9F6', border: '1px solid rgba(17, 19, 24, 0.07)', borderRadius: '14px', padding: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#D97706', marginBottom: '6px' }}>
                    <Sun size={14} /> Design &amp; Light
                  </div>
                  <h3 style={{ fontSize: '15px', fontWeight: 700, margin: '0 0 8px 0', color: '#111318' }}>
                    {sig.designAndLight.headline}
                  </h3>
                  <p style={{ margin: 0, fontSize: '12.5px', color: '#374151', lineHeight: 1.55 }}>
                    {sig.designAndLight.summary}
                  </p>
                </div>
              )}

              {sig.hostVibe && (
                <div style={{ background: '#FAF9F6', border: '1px solid rgba(17, 19, 24, 0.07)', borderRadius: '14px', padding: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#E11D74', marginBottom: '6px' }}>
                    <Users size={14} /> Host Vibe
                  </div>
                  <h3 style={{ fontSize: '15px', fontWeight: 700, margin: '0 0 8px 0', color: '#111318' }}>
                    {sig.hostVibe.headline}
                  </h3>
                  <p style={{ margin: 0, fontSize: '12.5px', color: '#374151', lineHeight: 1.55 }}>
                    {sig.hostVibe.summary}
                  </p>
                </div>
              )}

              {(sig.bestTimeOfDay || sig.timeOfDayShift) && (
                <div style={{ background: '#FAF9F6', border: '1px solid rgba(17, 19, 24, 0.07)', borderRadius: '14px', padding: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#4F46E5', marginBottom: '6px' }}>
                    <Clock size={14} /> Best Time of Day &amp; Time-of-Day Shift
                  </div>
                  {sig.bestTimeOfDay && (
                    <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#111318', marginBottom: '8px', lineHeight: 1.45 }}>
                      {sig.bestTimeOfDay}
                    </div>
                  )}
                  {sig.timeOfDayShift && (
                    <div style={{ fontSize: '12px', color: '#374151', lineHeight: 1.5, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <div><strong style={{ color: '#111318' }}>Morning:</strong> {sig.timeOfDayShift.morning}</div>
                      <div><strong style={{ color: '#111318' }}>Golden Hour:</strong> {sig.timeOfDayShift.goldenHour}</div>
                      <div><strong style={{ color: '#111318' }}>After Dark:</strong> {sig.timeOfDayShift.afterDark}</div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>

          {/* Quietest Verified Stays Nearby */}
          {quietStays.length > 0 && (
            <section style={{ background: '#FFFFFF', border: '1px solid rgba(17, 19, 24, 0.08)', borderRadius: '20px', padding: '24px', boxShadow: '0 10px 30px rgba(17, 19, 24, 0.05)' }}>
              <div style={{ fontSize: '10.5px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#FF5733', marginBottom: '4px' }}>
                Quiet Sleep Near These Local Pockets · {hood.postcode}
              </div>
              <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '21px', fontWeight: 600, margin: '0 0 14px 0', color: '#111318' }}>
                Quietest Verified Stays in {hood.cityName}
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '12px' }}>
                {quietStays.map((stay) => {
                  const stayUrl = `${hubUrl}/stays/${stay.id}`;
                  return (
                    <article key={stay.id} style={{ background: '#FAF9F6', border: '1px solid rgba(17, 19, 24, 0.07)', borderRadius: '14px', padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '8px' }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px', marginBottom: '4px' }}>
                          <h3 style={{ fontSize: '16px', fontWeight: 700, margin: 0 }}>
                            <Link to={stayUrl} style={{ color: '#111318', textDecoration: 'none' }}>{stay.name}</Link>
                          </h3>
                          <span style={{ fontSize: '12px', color: '#059669', fontWeight: 700, whiteSpace: 'nowrap' }}>
                            From £{stay.indicativeRate}/nt
                          </span>
                        </div>
                        <div style={{ fontSize: '12px', color: '#374151', marginBottom: '6px' }}>{stay.bestFor}</div>
                        <div style={{ fontSize: '11.5px', color: '#6B7280' }}>
                          {stay.sensoryScores?.acousticCalm ? `Acoustic Calm ${stay.sensoryScores.acousticCalm}/100 · ` : ''}
                          {stay.walkability}
                        </div>
                      </div>
                      <Link to={stayUrl} style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '12px', fontWeight: 700, color: '#4F46E5', textDecoration: 'none' }}>
                        <span>Read Full Stay Signature</span>
                        <ArrowRight size={13} />
                      </Link>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* FAQs */}
          {faqsList.length > 0 && (
            <section style={{ background: '#FFFFFF', border: '1px solid rgba(17, 19, 24, 0.08)', borderRadius: '20px', padding: '24px', boxShadow: '0 10px 30px rgba(17, 19, 24, 0.05)' }}>
              <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '20px', fontWeight: 600, margin: '0 0 12px 0', color: '#111318' }}>
                Frequently Asked Questions: Non-Touristy {hood.cityName}
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {faqsList.map((f, idx) => (
                  <details
                    key={idx}
                    open={idx === 0}
                    style={{ background: '#FAF9F6', border: '1px solid rgba(17, 19, 24, 0.07)', borderRadius: '12px', padding: '12px 14px' }}
                  >
                    <summary style={{ cursor: 'pointer', fontSize: '13.5px', fontWeight: 700, color: '#111318' }}>
                      {f.q}
                    </summary>
                    <p style={{ margin: '8px 0 0 0', fontSize: '13px', color: '#374151', lineHeight: 1.6 }}>{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* Cross-links to other 5 Non-Touristy Zones pages */}
          {otherHoods.length > 0 && (
            <section style={{ background: '#FFFFFF', border: '1px solid rgba(17, 19, 24, 0.08)', borderRadius: '20px', padding: '24px', boxShadow: '0 10px 30px rgba(17, 19, 24, 0.05)' }}>
              <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '19px', fontWeight: 600, margin: '0 0 12px 0', color: '#111318' }}>
                Explore Non-Touristy Zones Across Other London Neighbourhoods
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px' }}>
                {otherHoods.map((other) => (
                  <Link
                    key={other.slug}
                    to={`/destinations/london/${other.slug}/non-touristy-zones`}
                    style={{
                      background: '#FAF9F6',
                      border: '1px solid rgba(17, 19, 24, 0.07)',
                      borderRadius: '12px',
                      padding: '12px 14px',
                      textDecoration: 'none',
                      color: '#111318',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '8px'
                    }}
                  >
                    <div>
                      <strong style={{ fontSize: '14px', display: 'block', color: '#111318' }}>{other.cityName}</strong>
                      <span style={{ fontSize: '11px', color: '#4F46E5', fontWeight: 700 }}>{other.postcode} · Quiet Pockets</span>
                    </div>
                    <ArrowRight size={14} color="#4F46E5" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          <FieldVerificationPanel
            hood={hood}
            address={`${hood.cityName}, London`}
            postcode={hood.postcode}
            tone="light"
          />
        </div>
      </div>
      <Footer />
    </Layout>
  );
}
