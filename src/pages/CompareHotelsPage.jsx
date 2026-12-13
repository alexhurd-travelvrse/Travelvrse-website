import React, { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Layout from '../components/Layout';
import Footer from '../components/Footer';
import {
  EDITORIAL_DISCLOSURE,
  SCOUT_ALEX_HURD,
  SITE_ORIGIN,
  SOUTHBANK_HOTELS_CANONICAL
} from '../data/southBankCanonicalData';
import { LONDON_COMPARISONS, getLondonComparisonBySlug } from '../data/londonComparisons';
import {
  buildComparisonFaqsList,
  buildComparisonJsonLd,
  buildComparisonMeta,
  getLondonNeighbourhoodBySlug
} from '../data/buildDestinationJsonLd';
import {
  ArrowRight,
  CalendarCheck,
  ChevronRight,
  Clock,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
  Volume2
} from 'lucide-react';

export default function CompareHotelsPage() {
  const { comparisonSlug } = useParams();
  const activeSlug = comparisonSlug || 'sea-containers-vs-bankside-hotel';

  const comparison = useMemo(() => getLondonComparisonBySlug(activeSlug), [activeSlug]);
  const hood = useMemo(
    () => (comparison ? getLondonNeighbourhoodBySlug(comparison.neighbourhoodSlug) : null),
    [comparison]
  );
  const stayA = useMemo(
    () => (hood && comparison ? hood.stays.find((s) => s.id === comparison.stayAId) : null),
    [hood, comparison]
  );
  const stayB = useMemo(
    () => (hood && comparison ? hood.stays.find((s) => s.id === comparison.stayBId) : null),
    [hood, comparison]
  );
  const comparisonFaqs = useMemo(() => buildComparisonFaqsList(comparison), [comparison]);
  const { title: pageTitle, description: pageDesc } = useMemo(
    () => (comparison ? buildComparisonMeta(comparison) : { title: 'Hotel Comparison | Travelvrse', description: '' }),
    [comparison]
  );
  const jsonLd = useMemo(
    () => (comparison && hood && stayA && stayB ? buildComparisonJsonLd(comparison, hood, stayA, stayB) : null),
    [comparison, hood, stayA, stayB]
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeSlug]);

  if (!comparison || !hood || !stayA || !stayB) {
    return (
      <Layout>
        <Helmet>
          <title>Hotel Comparison Not Found | Travelvrse</title>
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
          <h1 style={{ fontSize: '28px', marginBottom: '10px' }}>Comparison Not Found</h1>
          <p style={{ color: '#94a3b8', marginBottom: '18px' }}>Explore our verified London hotel side-by-side comparisons.</p>
          <Link
            to="/compare/sea-containers-vs-bankside-hotel"
            style={{
              background: '#38bdf8',
              color: '#0b0d10',
              padding: '11px 18px',
              borderRadius: '999px',
              fontWeight: 700,
              textDecoration: 'none'
            }}
          >
            Compare Sea Containers vs. Bankside Hotel
          </Link>
        </div>
        <Footer />
      </Layout>
    );
  }

  const isSouthBank = comparison.slug === 'sea-containers-vs-bankside-hotel';
  const [canonicalSea, canonicalBankside] = SOUTHBANK_HOTELS_CANONICAL;

  const hubPath = `/destinations/london/${hood.slug}`;
  const stayAPath = `${hubPath}/stays/${stayA.id}`;
  const stayBPath = `${hubPath}/stays/${stayB.id}`;
  const canonicalUrl = `${SITE_ORIGIN}/compare/${comparison.slug}`;

  const addressA = isSouthBank ? canonicalSea.address : `${stayA.address || hood.cityName}, ${stayA.postcode || hood.postcode}`;
  const addressB = isSouthBank ? canonicalBankside.address : `${stayB.address || hood.cityName}, ${stayB.postcode || hood.postcode}`;

  const acousticA = isSouthBank
    ? `${canonicalSea.acousticProfile} (${stayA.sleepAndSound?.roomTip || ''})`
    : `${stayA.sleepAndSound?.headline}. ${stayA.sleepAndSound?.bedroomQuiet} ${stayA.sleepAndSound?.socialNoise || ''}`;
  const acousticB = isSouthBank
    ? `${canonicalBankside.acousticProfile} (${stayB.sleepAndSound?.roomTip || ''})`
    : `${stayB.sleepAndSound?.headline}. ${stayB.sleepAndSound?.bedroomQuiet} ${stayB.sleepAndSound?.socialNoise || ''}`;

  const lightA = isSouthBank
    ? `${canonicalSea.lightProfile} (${stayA.designAndLight?.materials || ''})`
    : `${stayA.designAndLight?.headline}. ${stayA.designAndLight?.lightingMood} (${stayA.designAndLight?.materials})`;
  const lightB = isSouthBank
    ? `${canonicalBankside.lightProfile} (${stayB.designAndLight?.materials || ''})`
    : `${stayB.designAndLight?.headline}. ${stayB.designAndLight?.lightingMood} (${stayB.designAndLight?.materials})`;

  const rateA = isSouthBank
    ? `${canonicalSea.indicativeRate} (checked ${canonicalSea.rateCheckedDate})`
    : `From £${stayA.indicativeRate}/night (checked ${comparison.auditedLabel})`;
  const rateB = isSouthBank
    ? `${canonicalBankside.indicativeRate} (checked ${canonicalBankside.rateCheckedDate})`
    : `From £${stayB.indicativeRate}/night (checked ${comparison.auditedLabel})`;

  const otherComparisons = LONDON_COMPARISONS.filter((c) => c.slug !== comparison.slug);

  return (
    <Layout>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={comparison.ogImage} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDesc} />
        <meta name="twitter:image" content={comparison.ogImage} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <div
        style={{
          background: 'linear-gradient(180deg, #0b0d10 0%, #070e1c 45%, #0b0d10 100%)',
          color: '#f8fafc',
          minHeight: '100vh',
          padding: '24px 20px 80px 20px',
          fontFamily: "'Plus Jakarta Sans', Inter, system-ui, sans-serif"
        }}
      >
        <div style={{ maxWidth: '1040px', margin: '0 auto' }}>
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '12.5px',
              color: '#94a3b8',
              marginBottom: '14px',
              flexWrap: 'wrap'
            }}
          >
            <Link to="/" style={{ color: '#94a3b8', textDecoration: 'none' }}>Home</Link>
            <ChevronRight size={13} color="#475569" />
            <Link to={hubPath} style={{ color: '#94a3b8', textDecoration: 'none' }}>
              {hood.fullTitle} ({hood.postcode})
            </Link>
            <ChevronRight size={13} color="#475569" />
            <span style={{ color: '#38bdf8', fontWeight: 700 }}>{stayA.name} vs. {stayB.name}</span>
          </nav>

          {/* Header */}
          <header style={{ marginBottom: '28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '10px' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '4px 10px',
                  borderRadius: '999px',
                  background: 'rgba(16, 185, 129, 0.12)',
                  border: '1px solid rgba(52, 211, 153, 0.3)',
                  color: '#34d399',
                  fontSize: '11.5px',
                  fontWeight: 700
                }}
              >
                <CalendarCheck size={13} /> Audited On-Site · {comparison.auditedLabel}
              </span>
              <Link
                to="/scouts/alex-hurd"
                style={{ fontSize: '12.5px', color: '#7dd3fc', textDecoration: 'none', fontWeight: 600 }}
              >
                Verified by {SCOUT_ALEX_HURD.name} ({SCOUT_ALEX_HURD.handle}) →
              </Link>
              <a
                href={`https://atmosvibe.io/signatures/london/${hood.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: '12px', color: '#e6c587', textDecoration: 'underline', textUnderlineOffset: '2px' }}
              >
                Atmosvibe {hood.cityName} Dataset ↗
              </a>
            </div>

            <h1
              style={{
                fontSize: 'clamp(26px, 3.6vw, 38px)',
                fontWeight: 900,
                lineHeight: 1.15,
                margin: '0 0 12px 0',
                background: 'linear-gradient(135deg, #ffffff 45%, #93c5fd 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            >
              {comparison.headline}
            </h1>

            <p style={{ fontSize: '15.5px', color: '#cbd5e1', lineHeight: 1.65, maxWidth: '840px', margin: '0 0 10px 0' }}>
              {comparison.subtitle}
            </p>
            <p style={{ fontSize: '13.5px', color: '#e6c587', lineHeight: 1.55, maxWidth: '840px', margin: 0 }}>
              <strong>Verdict Summary:</strong> {comparison.verdictSummary}
            </p>
          </header>

          {/* Quick Verdict Cards */}
          <section
            aria-label="Quick Verdict"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: '16px',
              marginBottom: '28px'
            }}
          >
            <div
              style={{
                background: 'rgba(15, 23, 42, 0.78)',
                border: '1px solid rgba(56, 189, 248, 0.3)',
                borderRadius: '18px',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '12px'
              }}
            >
              <div>
                <div style={{ fontSize: '11px', fontWeight: 800, color: '#38bdf8', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '6px' }}>
                  Choose {stayA.name} if…
                </div>
                <h2 style={{ fontSize: '20px', fontWeight: 800, margin: '0 0 8px 0', color: '#ffffff' }}>
                  {stayA.name}
                </h2>
                <p style={{ fontSize: '13.5px', color: '#cbd5e1', lineHeight: 1.55, margin: '0 0 12px 0' }}>
                  {stayA.loveThisIf}
                </p>
                <div style={{ fontSize: '12.5px', color: '#fcd34d', lineHeight: 1.45 }}>
                  <strong>Good to know:</strong> {stayA.avoidThisIf}
                </div>
              </div>
              <Link to={stayAPath} style={{ fontSize: '13px', fontWeight: 700, color: '#7dd3fc', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <span>Explore {stayA.name} Full Vibe Signature</span>
                <ArrowRight size={13} />
              </Link>
            </div>

            <div
              style={{
                background: 'rgba(15, 23, 42, 0.78)',
                border: '1px solid rgba(167, 139, 250, 0.3)',
                borderRadius: '18px',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '12px'
              }}
            >
              <div>
                <div style={{ fontSize: '11px', fontWeight: 800, color: '#a78bfa', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '6px' }}>
                  Choose {stayB.name} if…
                </div>
                <h2 style={{ fontSize: '20px', fontWeight: 800, margin: '0 0 8px 0', color: '#ffffff' }}>
                  {stayB.name}
                </h2>
                <p style={{ fontSize: '13.5px', color: '#cbd5e1', lineHeight: 1.55, margin: '0 0 12px 0' }}>
                  {stayB.loveThisIf}
                </p>
                <div style={{ fontSize: '12.5px', color: '#fcd34d', lineHeight: 1.45 }}>
                  <strong>Good to know:</strong> {stayB.avoidThisIf}
                </div>
              </div>
              <Link to={stayBPath} style={{ fontSize: '13px', fontWeight: 700, color: '#c4b5fd', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <span>Explore {stayB.name} Full Vibe Signature</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </section>

          {/* Side-by-Side Comparison Table (All 5 Vibe Signature Pillars) */}
          <section
            aria-labelledby="side-by-side-heading"
            style={{
              background: 'rgba(15, 23, 42, 0.72)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '18px',
              padding: '22px',
              marginBottom: '28px'
            }}
          >
            <h2 id="side-by-side-heading" style={{ fontSize: '20px', fontWeight: 800, margin: '0 0 16px 0', color: '#ffffff' }}>
              Verified Side-by-Side Comparison ({hood.postcode}) · 5-Pillar Vibe Signatures
            </h2>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13.5px', textAlign: 'left', minWidth: '640px' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.12)', color: '#94a3b8', fontSize: '11.5px', textTransform: 'uppercase' }}>
                    <th style={{ padding: '10px 12px', width: '22%' }}>Dimension</th>
                    <th style={{ padding: '10px 12px', width: '39%', color: '#7dd3fc' }}>
                      <Link to={stayAPath} style={{ color: '#7dd3fc', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
                        {stayA.name}
                      </Link>
                    </th>
                    <th style={{ padding: '10px 12px', width: '39%', color: '#c4b5fd' }}>
                      <Link to={stayBPath} style={{ color: '#c4b5fd', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
                        {stayB.name}
                      </Link>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    <td style={{ padding: '12px', fontWeight: 700, color: '#e2e8f0' }}>Address &amp; Postcode</td>
                    <td style={{ padding: '12px', color: '#cbd5e1' }}>{addressA}</td>
                    <td style={{ padding: '12px', color: '#cbd5e1' }}>{addressB}</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    <td style={{ padding: '12px', fontWeight: 700, color: '#e2e8f0' }}>{comparison.anchorA.label}</td>
                    <td style={{ padding: '12px', color: '#7dd3fc', fontWeight: 700 }}>{comparison.anchorA.valA}</td>
                    <td style={{ padding: '12px', color: '#c4b5fd', fontWeight: 700 }}>{comparison.anchorA.valB}</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    <td style={{ padding: '12px', fontWeight: 700, color: '#e2e8f0' }}>{comparison.anchorB.label}</td>
                    <td style={{ padding: '12px', color: '#cbd5e1' }}>{comparison.anchorB.valA}</td>
                    <td style={{ padding: '12px', color: '#cbd5e1' }}>{comparison.anchorB.valB}</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    <td style={{ padding: '12px', fontWeight: 700, color: '#e2e8f0' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <Volume2 size={14} color="#38bdf8" /> Evening Acoustic Feel (Sleep &amp; Sound)
                      </span>
                    </td>
                    <td style={{ padding: '12px', color: '#cbd5e1', lineHeight: 1.55 }}>{acousticA}</td>
                    <td style={{ padding: '12px', color: '#cbd5e1', lineHeight: 1.55 }}>{acousticB}</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    <td style={{ padding: '12px', fontWeight: 700, color: '#e2e8f0' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <Sun size={14} color="#fbbf24" /> Design &amp; Light
                      </span>
                    </td>
                    <td style={{ padding: '12px', color: '#cbd5e1', lineHeight: 1.55 }}>{lightA}</td>
                    <td style={{ padding: '12px', color: '#cbd5e1', lineHeight: 1.55 }}>{lightB}</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    <td style={{ padding: '12px', fontWeight: 700, color: '#e2e8f0' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <Clock size={14} color="#e6c587" /> Time-of-Day Shift
                      </span>
                    </td>
                    <td style={{ padding: '12px', color: '#cbd5e1', lineHeight: 1.55 }}>
                      <div><strong>Morning:</strong> {stayA.timeOfDayShift?.morning}</div>
                      <div><strong>Golden Hour:</strong> {stayA.timeOfDayShift?.goldenHour}</div>
                      <div><strong>After Dark:</strong> {stayA.timeOfDayShift?.afterDark}</div>
                    </td>
                    <td style={{ padding: '12px', color: '#cbd5e1', lineHeight: 1.55 }}>
                      <div><strong>Morning:</strong> {stayB.timeOfDayShift?.morning}</div>
                      <div><strong>Golden Hour:</strong> {stayB.timeOfDayShift?.goldenHour}</div>
                      <div><strong>After Dark:</strong> {stayB.timeOfDayShift?.afterDark}</div>
                    </td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    <td style={{ padding: '12px', fontWeight: 700, color: '#e2e8f0' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <Users size={14} color="#6ee7b7" /> Host Vibe &amp; Service
                      </span>
                    </td>
                    <td style={{ padding: '12px', color: '#cbd5e1', lineHeight: 1.55 }}>
                      <strong>{stayA.hostVibe?.warmthVerdict}</strong> — {stayA.hostVibe?.archetype}. {stayA.hostVibe?.arrivalTip}
                    </td>
                    <td style={{ padding: '12px', color: '#cbd5e1', lineHeight: 1.55 }}>
                      <strong>{stayB.hostVibe?.warmthVerdict}</strong> — {stayB.hostVibe?.archetype}. {stayB.hostVibe?.arrivalTip}
                    </td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    <td style={{ padding: '12px', fontWeight: 700, color: '#e2e8f0' }}>Best Time of Day</td>
                    <td style={{ padding: '12px', color: '#cbd5e1', lineHeight: 1.5 }}>{stayA.bestWindow}</td>
                    <td style={{ padding: '12px', color: '#cbd5e1', lineHeight: 1.5 }}>{stayB.bestWindow}</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    <td style={{ padding: '12px', fontWeight: 700, color: '#e2e8f0' }}>On-Site Spaces</td>
                    <td style={{ padding: '12px', color: '#cbd5e1', lineHeight: 1.5 }}>
                      {(stayA.onsiteVenues || []).map((v) => v.name).join(' · ')}
                    </td>
                    <td style={{ padding: '12px', color: '#cbd5e1', lineHeight: 1.5 }}>
                      {(stayB.onsiteVenues || []).map((v) => v.name).join(' · ')}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ padding: '12px', fontWeight: 700, color: '#e2e8f0' }}>Indicative Rate</td>
                    <td style={{ padding: '12px', color: '#34d399', fontWeight: 800 }}>{rateA}</td>
                    <td style={{ padding: '12px', color: '#34d399', fontWeight: 800 }}>{rateB}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Interactive CTA Banner */}
          <section
            style={{
              background: 'linear-gradient(135deg, rgba(2, 132, 199, 0.2), rgba(16, 185, 129, 0.16))',
              border: '1px solid rgba(56, 189, 248, 0.35)',
              borderRadius: '18px',
              padding: '22px 24px',
              marginBottom: '28px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px'
            }}
          >
            <div style={{ maxWidth: '600px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#7dd3fc', fontSize: '11.5px', fontWeight: 800, textTransform: 'uppercase', marginBottom: '4px' }}>
                <Sparkles size={13} /> Still Undecided?
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '0 0 4px 0', color: '#ffffff' }}>
                Test Your {hood.cityName} Vibe &amp; Check Live Member Rates
              </h3>
              <p style={{ fontSize: '13px', color: '#cbd5e1', margin: 0 }}>
                Explore the full {hood.cityName} guide for live Nuitée rates, walkable local gems, and your 20-second visual Vibe Match.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <Link
                to={hubPath}
                style={{
                  background: 'linear-gradient(135deg, #0284c7, #10b981)',
                  color: '#ffffff',
                  padding: '11px 18px',
                  borderRadius: '10px',
                  fontSize: '13.5px',
                  fontWeight: 800,
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px'
                }}
              >
                <span>Open {hood.cityName} Hub</span>
                <ArrowRight size={15} />
              </Link>
              <Link
                to={hood.slug === 'south-bank' ? '/pull/southbank' : `/vibe-match/${hood.matchSlug || hood.slug}`}
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: '#ffffff',
                  padding: '11px 16px',
                  borderRadius: '10px',
                  fontSize: '13px',
                  fontWeight: 700,
                  textDecoration: 'none'
                }}
              >
                Take {hood.cityName} Vibe Match →
              </Link>
            </div>
          </section>

          {/* Comparison FAQ (Matches FAQPage JSON-LD 1:1) */}
          {comparisonFaqs.length > 0 && (
            <section
              style={{
                background: 'rgba(15, 23, 42, 0.72)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '16px',
                padding: '20px',
                marginBottom: '24px'
              }}
            >
              <h2 style={{ fontSize: '18px', fontWeight: 800, margin: '0 0 12px 0', color: '#ffffff' }}>
                Frequently Asked Questions: {stayA.name} vs. {stayB.name}
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {comparisonFaqs.map((item, idx) => (
                  <details
                    key={idx}
                    open={idx === 0}
                    style={{
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.09)',
                      borderRadius: '12px',
                      padding: '12px 14px'
                    }}
                  >
                    <summary style={{ cursor: 'pointer', fontSize: '13.5px', fontWeight: 700, color: '#f8fafc' }}>
                      {item.q}
                    </summary>
                    <p style={{ margin: '8px 0 0 0', fontSize: '13px', color: '#cbd5e1', lineHeight: 1.6 }}>
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* More London Hotel Comparisons */}
          {otherComparisons.length > 0 && (
            <section
              style={{
                background: 'rgba(15, 23, 42, 0.65)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '16px',
                padding: '20px',
                marginBottom: '24px'
              }}
            >
              <h2 style={{ fontSize: '17px', fontWeight: 800, margin: '0 0 12px 0', color: '#ffffff' }}>
                More Verified London Hotel Comparisons
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '10px' }}>
                {otherComparisons.map((c) => (
                  <Link
                    key={c.slug}
                    to={`/compare/${c.slug}`}
                    style={{
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.09)',
                      borderRadius: '12px',
                      padding: '12px 14px',
                      textDecoration: 'none',
                      color: '#e2e8f0',
                      fontSize: '13px',
                      fontWeight: 600
                    }}
                  >
                    {c.headline}
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Editorial Independence & Commercial Disclosure */}
          <section
            aria-labelledby="editorial-disclosure-heading"
            style={{
              background: 'rgba(15, 23, 42, 0.6)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '16px',
              padding: '18px 20px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <ShieldCheck size={16} color="#34d399" />
              <h2 id="editorial-disclosure-heading" style={{ fontSize: '14.5px', fontWeight: 800, margin: 0, color: '#ffffff' }}>
                {EDITORIAL_DISCLOSURE.title}
              </h2>
            </div>
            <p style={{ fontSize: '12.5px', color: '#cbd5e1', lineHeight: 1.6, margin: '0 0 8px 0' }}>
              {EDITORIAL_DISCLOSURE.summary}
            </p>
            <p style={{ fontSize: '12px', color: '#94a3b8', lineHeight: 1.55, margin: 0 }}>
              {EDITORIAL_DISCLOSURE.affiliateNote} ·{' '}
              <a href="https://atmosvibe.io/" target="_blank" rel="noopener noreferrer" style={{ color: '#7dd3fc', textDecoration: 'none', fontWeight: 600 }}>
                Atmosvibe Methodology ↗
              </a>
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </Layout>
  );
}
