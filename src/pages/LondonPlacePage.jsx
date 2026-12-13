import React, { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  MapPin,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
  Volume2
} from 'lucide-react';
import Layout from '../components/Layout';
import Footer from '../components/Footer';
import { buildPlaceFaqsList, buildPlaceJsonLd, buildPlaceMeta, getPlaceBySlug } from '../data/buildDestinationJsonLd';
import { EDITORIAL_DISCLOSURE, SCOUT_ALEX_HURD, SITE_ORIGIN } from '../data/southBankCanonicalData';

export default function LondonPlacePage() {
  const { slug, gemId } = useParams();
  const { hood, gem } = useMemo(() => getPlaceBySlug(slug, gemId), [slug, gemId]);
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
            Local Gem Signature Not Found
          </h1>
          <p style={{ color: 'rgba(248, 247, 244, 0.68)', maxWidth: '480px', marginBottom: '20px', lineHeight: 1.6 }}>
            We could not find that independent spot. Explore our curated London neighbourhood guides instead.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link
              to="/destinations/london/south-bank"
              style={{
                padding: '11px 18px',
                borderRadius: '999px',
                background: '#6ee7b7',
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
  const canonicalUrl = `${SITE_ORIGIN}${hubUrl}/places/${gem.id}`;
  const { title: pageTitle, description: pageDesc } = buildPlaceMeta(hood, gem);
  const ogImage = `${SITE_ORIGIN}${gem.image}`;
  const siblingGems = (hood.gems || []).filter((g) => g.id !== gem.id);
  const closestStays = hood.stays || [];
  const matchPath = hood.slug === 'south-bank' ? '/pull/southbank' : `/vibe-match/${hood.matchSlug || hood.slug}`;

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
            <span style={{ color: '#6ee7b7', fontWeight: 600 }}>{gem.name}</span>
          </nav>

          {/* Hero */}
          <header
            style={{
              background: '#111419',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '20px',
              padding: '22px'
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', marginBottom: '12px' }}>
              {gem.badge && (
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    padding: '4px 10px',
                    borderRadius: '999px',
                    background: 'rgba(110, 231, 183, 0.12)',
                    border: '1px solid rgba(110, 231, 183, 0.32)',
                    color: '#6ee7b7'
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
                    background: 'rgba(230, 197, 135, 0.12)',
                    border: '1px solid rgba(230, 197, 135, 0.32)',
                    color: '#e6c587'
                  }}
                >
                  {gem.walkTime}
                </span>
              )}
              <span style={{ fontSize: '12px', color: 'rgba(248, 247, 244, 0.64)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <MapPin size={13} color="#7dd3fc" />
                {gem.address || hood.cityName}, {gem.postcode || hood.postcode}
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '20px', alignItems: 'center' }}>
              <div>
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
                  {gem.name}: {hood.cityName} Local Gem Signature
                </h1>
                <p style={{ fontSize: '15px', color: 'rgba(248, 247, 244, 0.84)', lineHeight: 1.65, margin: '0 0 18px 0' }}>
                  <strong style={{ color: '#6ee7b7' }}>Quick Answer:</strong> {gem.desc}
                </p>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <Link
                    to={hubUrl}
                    style={{
                      minHeight: '42px',
                      borderRadius: '999px',
                      background: '#ffffff',
                      color: '#0b0d10',
                      fontSize: '13px',
                      fontWeight: 700,
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '0 16px'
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
                      background: 'rgba(110, 231, 183, 0.14)',
                      border: '1px solid rgba(110, 231, 183, 0.35)',
                      color: '#6ee7b7',
                      fontSize: '13px',
                      fontWeight: 700,
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '0 16px'
                    }}
                  >
                    <Sparkles size={14} />
                    <span>Take {hood.cityName} Vibe Match</span>
                  </Link>
                </div>
              </div>

              {gem.image && (
                <div style={{ borderRadius: '14px', overflow: 'hidden', background: '#0b0d10', aspectRatio: '16 / 10' }}>
                  <img
                    src={gem.image}
                    alt={`${gem.name} in ${hood.fullTitle}`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>
              )}
            </div>
          </header>

          {/* 5-Pillar Atmosvibe Local Gem Signature */}
          <section
            style={{
              background: '#111419',
              border: '1px solid rgba(110, 231, 183, 0.24)',
              borderRadius: '18px',
              padding: '22px'
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '12px', marginBottom: '16px' }}>
              <div>
                <div style={{ fontSize: '10.5px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#6ee7b7', marginBottom: '4px' }}>
                  Atmosvibe Local Gem Vibe Signature · {gem.postcode || hood.postcode}
                </div>
                <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '22px', fontWeight: 500, margin: 0 }}>
                  How {gem.name} Feels on the Ground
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

            {gem.sensoryScores && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px', marginBottom: '18px' }}>
                {[
                  { label: 'Acoustic Calm', val: gem.sensoryScores.acousticCalm, color: '#6ee7b7' },
                  { label: 'Local Character', val: gem.sensoryScores.localCharacter, color: '#38bdf8' },
                  { label: 'Design & Setting', val: gem.sensoryScores.designEdge, color: '#e6c587' }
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
              {gem.soundAndAtmosphere && (
                <div style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#6ee7b7', marginBottom: '6px' }}>
                    <Volume2 size={14} /> Pillar 1 · Sound &amp; Atmosphere
                  </div>
                  <h3 style={{ fontSize: '15px', fontWeight: 600, margin: '0 0 8px 0', color: '#f8f7f4' }}>{gem.soundAndAtmosphere.headline}</h3>
                  <p style={{ fontSize: '12.5px', color: 'rgba(248,247,244,0.8)', lineHeight: 1.55, margin: '0 0 6px 0' }}>
                    <strong>Conversation Ease:</strong> {gem.soundAndAtmosphere.conversationEase}
                  </p>
                  {gem.soundAndAtmosphere.acousticNote && (
                    <p style={{ fontSize: '12.5px', color: 'rgba(248,247,244,0.68)', lineHeight: 1.55, margin: 0 }}>
                      {gem.soundAndAtmosphere.acousticNote}
                    </p>
                  )}
                </div>
              )}

              {gem.designAndSetting && (
                <div style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#e6c587', marginBottom: '6px' }}>
                    <Sun size={14} /> Pillar 2 · Design &amp; Setting
                  </div>
                  <h3 style={{ fontSize: '15px', fontWeight: 600, margin: '0 0 8px 0', color: '#f8f7f4' }}>{gem.designAndSetting.headline}</h3>
                  <p style={{ fontSize: '12.5px', color: 'rgba(248,247,244,0.8)', lineHeight: 1.55, margin: '0 0 6px 0' }}>
                    {gem.designAndSetting.character}
                  </p>
                  {gem.designAndSetting.lightingMood && (
                    <p style={{ fontSize: '12.5px', color: 'rgba(248,247,244,0.68)', lineHeight: 1.55, margin: 0 }}>
                      <strong>Light Mood:</strong> {gem.designAndSetting.lightingMood}
                    </p>
                  )}
                </div>
              )}

              {gem.timeOfDayShift && (
                <div style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#fbbf24', marginBottom: '6px' }}>
                    <Clock size={14} /> Pillar 3 &amp; 5 · Time-of-Day Shift &amp; Best Time
                  </div>
                  {gem.bestWindow && (
                    <div style={{ fontSize: '13.5px', fontWeight: 600, color: '#f8f7f4', marginBottom: '8px' }}>
                      Best Time of Day: {gem.bestWindow}
                    </div>
                  )}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12.5px', color: 'rgba(248,247,244,0.76)', lineHeight: 1.5 }}>
                    <div><strong>Morning:</strong> {gem.timeOfDayShift.morning}</div>
                    <div><strong>Midday:</strong> {gem.timeOfDayShift.midday}</div>
                    <div><strong>Evening:</strong> {gem.timeOfDayShift.evening}</div>
                  </div>
                </div>
              )}

              {gem.hostVibe && (
                <div style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#7dd3fc', marginBottom: '6px' }}>
                    <Users size={14} /> Pillar 4 · Host Vibe
                  </div>
                  <h3 style={{ fontSize: '15px', fontWeight: 600, margin: '0 0 8px 0', color: '#f8f7f4' }}>{gem.hostVibe.warmthVerdict}</h3>
                  <div style={{ fontSize: '12.5px', color: 'rgba(248,247,244,0.78)', lineHeight: 1.55, display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <div><strong>Welcome Style:</strong> {gem.hostVibe.welcomeStyle}</div>
                    {gem.hostVibe.localTip && <div style={{ color: '#7dd3fc' }}><strong>Host Tip:</strong> {gem.hostVibe.localTip}</div>}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Insider Field Notes */}
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
            {gem.whoYoullMeet && (
              <div style={{ background: '#111419', border: '1px solid rgba(255, 255, 255, 0.09)', borderRadius: '16px', padding: '18px' }}>
                <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#7dd3fc', marginBottom: '6px' }}>
                  Who You’ll Meet
                </div>
                <p style={{ margin: 0, fontSize: '13.5px', color: 'rgba(248,247,244,0.84)', lineHeight: 1.6 }}>{gem.whoYoullMeet}</p>
              </div>
            )}
            {gem.insiderTip && (
              <div style={{ background: '#111419', border: '1px solid rgba(230, 197, 135, 0.28)', borderRadius: '16px', padding: '18px' }}>
                <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#e6c587', marginBottom: '6px' }}>
                  Local Insider Tip
                </div>
                <p style={{ margin: 0, fontSize: '13.5px', color: 'rgba(248,247,244,0.86)', lineHeight: 1.6 }}>{gem.insiderTip}</p>
              </div>
            )}
            {gem.skipThisIf && (
              <div style={{ background: '#111419', border: '1px solid rgba(251, 191, 36, 0.28)', borderRadius: '16px', padding: '18px' }}>
                <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#fbbf24', marginBottom: '6px' }}>
                  Honest Trade-Off · Skip If…
                </div>
                <p style={{ margin: 0, fontSize: '13.5px', color: 'rgba(248,247,244,0.82)', lineHeight: 1.6 }}>{gem.skipThisIf}</p>
              </div>
            )}
          </section>

          {/* Closest Verified Stays */}
          {closestStays.length > 0 && (
            <section style={{ background: '#111419', border: '1px solid rgba(255, 255, 255, 0.09)', borderRadius: '18px', padding: '22px' }}>
              <div style={{ fontSize: '10.5px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#e6c587', marginBottom: '4px' }}>
                Stay Minutes Away · {hood.cityName}
              </div>
              <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '21px', fontWeight: 500, margin: '0 0 14px 0' }}>
                Closest Verified Stays Near {gem.name}
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '12px' }}>
                {closestStays.map((stay) => {
                  const stayUrl = `${hubUrl}/stays/${stay.id}`;
                  return (
                    <article key={stay.id} style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '8px' }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px', marginBottom: '4px' }}>
                          <h3 style={{ fontSize: '16px', fontWeight: 600, margin: 0 }}>
                            <Link to={stayUrl} style={{ color: '#f8f7f4', textDecoration: 'none' }}>{stay.name}</Link>
                          </h3>
                          <span style={{ fontSize: '12px', color: '#6ee7b7', fontWeight: 700, whiteSpace: 'nowrap' }}>From £{stay.indicativeRate}/nt</span>
                        </div>
                        <div style={{ fontSize: '12px', color: 'rgba(248,247,244,0.68)', marginBottom: '6px' }}>{stay.bestFor}</div>
                        <div style={{ fontSize: '11.5px', color: 'rgba(248,247,244,0.54)' }}>{stay.walkability}</div>
                      </div>
                      <Link to={stayUrl} style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '12px', fontWeight: 600, color: '#7dd3fc', textDecoration: 'none' }}>
                        <span>View Stay Signature &amp; Live Rates</span>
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
            <section style={{ background: '#111419', border: '1px solid rgba(255, 255, 255, 0.09)', borderRadius: '18px', padding: '22px' }}>
              <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '19px', fontWeight: 500, margin: '0 0 12px 0' }}>
                More Independent {hood.cityName} Local Gems
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '10px' }}>
                {siblingGems.map((other) => (
                  <Link
                    key={other.id}
                    to={`${hubUrl}/places/${other.id}`}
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
                      <span style={{ fontSize: '11px', color: '#6ee7b7', fontWeight: 600 }}>{other.walkTime}</span>
                    </div>
                    <div style={{ fontSize: '12px', color: 'rgba(248,247,244,0.68)' }}>{other.badge || other.bestWindow}</div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Local Gem FAQs */}
          {placeFaqs.length > 0 && (
            <section style={{ background: '#111419', border: '1px solid rgba(255, 255, 255, 0.09)', borderRadius: '18px', padding: '22px' }}>
              <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '20px', fontWeight: 500, margin: '0 0 12px 0' }}>
                Frequently asked questions about {gem.name}
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {placeFaqs.map((f, idx) => (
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
