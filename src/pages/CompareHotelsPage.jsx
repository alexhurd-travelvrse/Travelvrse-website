import React, { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Layout from '../components/Layout';
import Footer from '../components/Footer';
import FieldVerificationPanel from '../components/FieldVerificationPanel';
import {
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
          <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '28px', marginBottom: '10px', color: '#111318' }}>Comparison Not Found</h1>
          <p style={{ color: '#4B5563', marginBottom: '18px' }}>Explore our verified London hotel side-by-side comparisons.</p>
          <Link
            to="/compare/sea-containers-vs-bankside-hotel"
            style={{
              background: 'linear-gradient(135deg, #FF5733 0%, #E11D74 52%, #4F46E5 100%)',
              color: '#FFFFFF',
              padding: '11px 20px',
              borderRadius: '999px',
              fontWeight: 700,
              textDecoration: 'none',
              boxShadow: '0 8px 20px rgba(225, 29, 116, 0.25)'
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
          background: '#FAF9F6',
          color: '#111318',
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
              color: '#6B7280',
              marginBottom: '14px',
              flexWrap: 'wrap'
            }}
          >
            <Link to="/" style={{ color: '#6B7280', textDecoration: 'none', fontWeight: 500 }}>Home</Link>
            <ChevronRight size={13} color="#9CA3AF" />
            <Link to={hubPath} style={{ color: '#4B5563', textDecoration: 'none', fontWeight: 500 }}>
              {hood.fullTitle} ({hood.postcode})
            </Link>
            <ChevronRight size={13} color="#9CA3AF" />
            <span style={{ color: '#4F46E5', fontWeight: 700 }}>{stayA.name} vs. {stayB.name}</span>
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
                  background: '#ECFDF5',
                  border: '1px solid #6EE7B7',
                  color: '#065F46',
                  fontSize: '11.5px',
                  fontWeight: 700
                }}
              >
                <CalendarCheck size={13} color="#059669" /> Audited On-Site · {comparison.auditedLabel}
              </span>
              <Link
                to="/scouts/alex-hurd"
                style={{ fontSize: '12.5px', color: '#4F46E5', textDecoration: 'none', fontWeight: 700 }}
              >
                Verified by {SCOUT_ALEX_HURD.name} ({SCOUT_ALEX_HURD.handle}) →
              </Link>
              <a
                href={`https://atmosvibe.io/signatures/london/${hood.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: '12px', color: '#C2410C', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '2px' }}
              >
                Atmosvibe {hood.cityName} Dataset ↗
              </a>
            </div>

            <h1
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: 'clamp(28px, 3.8vw, 40px)',
                fontWeight: 600,
                lineHeight: 1.14,
                margin: '0 0 12px 0',
                color: '#111318'
              }}
            >
              {comparison.headline}
            </h1>

            <p style={{ fontSize: '15.5px', color: '#374151', lineHeight: 1.65, maxWidth: '840px', margin: '0 0 12px 0' }}>
              {comparison.subtitle}
            </p>
            <div
              style={{
                background: '#EEF2FF',
                border: '1px solid #C7D2FE',
                borderRadius: '14px',
                padding: '12px 16px',
                fontSize: '13.5px',
                color: '#1E1B4B',
                lineHeight: 1.55,
                maxWidth: '840px'
              }}
            >
              <strong style={{ color: '#4F46E5' }}>Verdict Summary:</strong> {comparison.verdictSummary}
            </div>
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
                background: '#FFFFFF',
                border: '1px solid #C7D2FE',
                borderRadius: '20px',
                padding: '22px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '12px',
                boxShadow: '0 10px 30px rgba(79, 70, 229, 0.06)'
              }}
            >
              <div>
                <div style={{ fontSize: '11px', fontWeight: 800, color: '#4F46E5', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '6px' }}>
                  Choose {stayA.name} if…
                </div>
                <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '21px', fontWeight: 600, margin: '0 0 8px 0', color: '#111318' }}>
                  {stayA.name}
                </h2>
                <p style={{ fontSize: '13.5px', color: '#374151', lineHeight: 1.55, margin: '0 0 12px 0' }}>
                  {stayA.loveThisIf}
                </p>
                <div style={{ fontSize: '12.5px', color: '#92400E', background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: '10px', padding: '10px 12px', lineHeight: 1.45 }}>
                  <strong>Good to know:</strong> {stayA.avoidThisIf}
                </div>
              </div>
              <Link to={stayAPath} style={{ fontSize: '13px', fontWeight: 700, color: '#4F46E5', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <span>Explore {stayA.name} Full Vibe Signature</span>
                <ArrowRight size={13} />
              </Link>
            </div>

            <div
              style={{
                background: '#FFFFFF',
                border: '1px solid #DDD6FE',
                borderRadius: '20px',
                padding: '22px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '12px',
                boxShadow: '0 10px 30px rgba(124, 58, 237, 0.06)'
              }}
            >
              <div>
                <div style={{ fontSize: '11px', fontWeight: 800, color: '#7C3AED', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '6px' }}>
                  Choose {stayB.name} if…
                </div>
                <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '21px', fontWeight: 600, margin: '0 0 8px 0', color: '#111318' }}>
                  {stayB.name}
                </h2>
                <p style={{ fontSize: '13.5px', color: '#374151', lineHeight: 1.55, margin: '0 0 12px 0' }}>
                  {stayB.loveThisIf}
                </p>
                <div style={{ fontSize: '12.5px', color: '#92400E', background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: '10px', padding: '10px 12px', lineHeight: 1.45 }}>
                  <strong>Good to know:</strong> {stayB.avoidThisIf}
                </div>
              </div>
              <Link to={stayBPath} style={{ fontSize: '13px', fontWeight: 700, color: '#7C3AED', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <span>Explore {stayB.name} Full Vibe Signature</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </section>

          {/* Side-by-Side Comparison Table (All 5 Vibe Signature Pillars) */}
          <section
            aria-labelledby="side-by-side-heading"
            style={{
              background: '#FFFFFF',
              border: '1px solid rgba(17, 19, 24, 0.08)',
              borderRadius: '20px',
              padding: '24px',
              marginBottom: '28px',
              boxShadow: '0 10px 30px rgba(17, 19, 24, 0.05)'
            }}
          >
            <h2 id="side-by-side-heading" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '22px', fontWeight: 600, margin: '0 0 16px 0', color: '#111318' }}>
              Verified Side-by-Side Comparison ({hood.postcode}) · 5-Pillar Vibe Signatures
            </h2>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13.5px', textAlign: 'left', minWidth: '640px' }}>
                <thead>
                  <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E5E7EB', color: '#6B7280', fontSize: '11.5px', textTransform: 'uppercase' }}>
                    <th style={{ padding: '12px', width: '22%' }}>Dimension</th>
                    <th style={{ padding: '12px', width: '39%', color: '#4F46E5' }}>
                      <Link to={stayAPath} style={{ color: '#4F46E5', textDecoration: 'underline', textUnderlineOffset: '3px', fontWeight: 800 }}>
                        {stayA.name}
                      </Link>
                    </th>
                    <th style={{ padding: '12px', width: '39%', color: '#7C3AED' }}>
                      <Link to={stayBPath} style={{ color: '#7C3AED', textDecoration: 'underline', textUnderlineOffset: '3px', fontWeight: 800 }}>
                        {stayB.name}
                      </Link>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid rgba(17, 19, 24, 0.07)' }}>
                    <td style={{ padding: '12px', fontWeight: 700, color: '#111318' }}>Address &amp; Postcode</td>
                    <td style={{ padding: '12px', color: '#374151' }}>{addressA}</td>
                    <td style={{ padding: '12px', color: '#374151' }}>{addressB}</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid rgba(17, 19, 24, 0.07)' }}>
                    <td style={{ padding: '12px', fontWeight: 700, color: '#111318' }}>{comparison.anchorA.label}</td>
                    <td style={{ padding: '12px', color: '#4F46E5', fontWeight: 700 }}>{comparison.anchorA.valA}</td>
                    <td style={{ padding: '12px', color: '#7C3AED', fontWeight: 700 }}>{comparison.anchorA.valB}</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid rgba(17, 19, 24, 0.07)' }}>
                    <td style={{ padding: '12px', fontWeight: 700, color: '#111318' }}>{comparison.anchorB.label}</td>
                    <td style={{ padding: '12px', color: '#374151' }}>{comparison.anchorB.valA}</td>
                    <td style={{ padding: '12px', color: '#374151' }}>{comparison.anchorB.valB}</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid rgba(17, 19, 24, 0.07)' }}>
                    <td style={{ padding: '12px', fontWeight: 700, color: '#111318' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <Volume2 size={14} color="#059669" /> Evening Acoustic Feel (Sleep &amp; Sound)
                      </span>
                    </td>
                    <td style={{ padding: '12px', color: '#374151', lineHeight: 1.55 }}>{acousticA}</td>
                    <td style={{ padding: '12px', color: '#374151', lineHeight: 1.55 }}>{acousticB}</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid rgba(17, 19, 24, 0.07)' }}>
                    <td style={{ padding: '12px', fontWeight: 700, color: '#111318' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <Sun size={14} color="#D97706" /> Design &amp; Light
                      </span>
                    </td>
                    <td style={{ padding: '12px', color: '#374151', lineHeight: 1.55 }}>{lightA}</td>
                    <td style={{ padding: '12px', color: '#374151', lineHeight: 1.55 }}>{lightB}</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid rgba(17, 19, 24, 0.07)' }}>
                    <td style={{ padding: '12px', fontWeight: 700, color: '#111318' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <Clock size={14} color="#4F46E5" /> Time-of-Day Shift
                      </span>
                    </td>
                    <td style={{ padding: '12px', color: '#374151', lineHeight: 1.55 }}>
                      <div><strong style={{ color: '#111318' }}>Morning:</strong> {stayA.timeOfDayShift?.morning}</div>
                      <div><strong style={{ color: '#111318' }}>Golden Hour:</strong> {stayA.timeOfDayShift?.goldenHour}</div>
                      <div><strong style={{ color: '#111318' }}>After Dark:</strong> {stayA.timeOfDayShift?.afterDark}</div>
                    </td>
                    <td style={{ padding: '12px', color: '#374151', lineHeight: 1.55 }}>
                      <div><strong style={{ color: '#111318' }}>Morning:</strong> {stayB.timeOfDayShift?.morning}</div>
                      <div><strong style={{ color: '#111318' }}>Golden Hour:</strong> {stayB.timeOfDayShift?.goldenHour}</div>
                      <div><strong style={{ color: '#111318' }}>After Dark:</strong> {stayB.timeOfDayShift?.afterDark}</div>
                    </td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid rgba(17, 19, 24, 0.07)' }}>
                    <td style={{ padding: '12px', fontWeight: 700, color: '#111318' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <Users size={14} color="#E11D74" /> Host Vibe &amp; Service
                      </span>
                    </td>
                    <td style={{ padding: '12px', color: '#374151', lineHeight: 1.55 }}>
                      <strong style={{ color: '#111318' }}>{stayA.hostVibe?.warmthVerdict}</strong> — {stayA.hostVibe?.archetype}. {stayA.hostVibe?.arrivalTip}
                    </td>
                    <td style={{ padding: '12px', color: '#374151', lineHeight: 1.55 }}>
                      <strong style={{ color: '#111318' }}>{stayB.hostVibe?.warmthVerdict}</strong> — {stayB.hostVibe?.archetype}. {stayB.hostVibe?.arrivalTip}
                    </td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid rgba(17, 19, 24, 0.07)' }}>
                    <td style={{ padding: '12px', fontWeight: 700, color: '#111318' }}>Best Time of Day</td>
                    <td style={{ padding: '12px', color: '#374151', lineHeight: 1.5 }}>{stayA.bestWindow}</td>
                    <td style={{ padding: '12px', color: '#374151', lineHeight: 1.5 }}>{stayB.bestWindow}</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid rgba(17, 19, 24, 0.07)' }}>
                    <td style={{ padding: '12px', fontWeight: 700, color: '#111318' }}>On-Site Spaces</td>
                    <td style={{ padding: '12px', color: '#374151', lineHeight: 1.5 }}>
                      {(stayA.onsiteVenues || []).map((v) => v.name).join(' · ')}
                    </td>
                    <td style={{ padding: '12px', color: '#374151', lineHeight: 1.5 }}>
                      {(stayB.onsiteVenues || []).map((v) => v.name).join(' · ')}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ padding: '12px', fontWeight: 700, color: '#111318' }}>Indicative Rate</td>
                    <td style={{ padding: '12px', color: '#059669', fontWeight: 800 }}>{rateA}</td>
                    <td style={{ padding: '12px', color: '#059669', fontWeight: 800 }}>{rateB}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Interactive CTA Banner */}
          <section
            style={{
              background: 'linear-gradient(135deg, #FFF5F2 0%, #EEF2FF 100%)',
              border: '1px solid #C7D2FE',
              borderRadius: '20px',
              padding: '24px',
              marginBottom: '28px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px'
            }}
          >
            <div style={{ maxWidth: '600px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#E11D74', fontSize: '11.5px', fontWeight: 800, textTransform: 'uppercase', marginBottom: '4px' }}>
                <Sparkles size={13} /> Still Undecided?
              </div>
              <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '20px', fontWeight: 600, margin: '0 0 4px 0', color: '#111318' }}>
                Test Your {hood.cityName} Vibe &amp; Check Live Member Rates
              </h3>
              <p style={{ fontSize: '13.5px', color: '#374151', margin: 0 }}>
                Explore the full {hood.cityName} guide for live Nuitée rates, walkable local gems, and your 20-second visual Vibe Match.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <Link
                to={hubPath}
                style={{
                  background: 'linear-gradient(135deg, #FF5733 0%, #E11D74 52%, #4F46E5 100%)',
                  color: '#FFFFFF',
                  padding: '11px 20px',
                  borderRadius: '999px',
                  fontSize: '13.5px',
                  fontWeight: 700,
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                  boxShadow: '0 8px 20px rgba(225, 29, 116, 0.25)'
                }}
              >
                <span>Open {hood.cityName} Hub</span>
                <ArrowRight size={15} />
              </Link>
              <Link
                to={`/vibe-match/${hood.matchSlug || hood.slug}`}
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #D1D5DB',
                  color: '#111318',
                  padding: '11px 18px',
                  borderRadius: '999px',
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
                background: '#FFFFFF',
                border: '1px solid rgba(17, 19, 24, 0.08)',
                borderRadius: '20px',
                padding: '24px',
                marginBottom: '24px',
                boxShadow: '0 10px 30px rgba(17, 19, 24, 0.05)'
              }}
            >
              <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '20px', fontWeight: 600, margin: '0 0 12px 0', color: '#111318' }}>
                Frequently Asked Questions: {stayA.name} vs. {stayB.name}
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {comparisonFaqs.map((item, idx) => (
                  <details
                    key={idx}
                    open={idx === 0}
                    style={{
                      background: '#FAF9F6',
                      border: '1px solid rgba(17, 19, 24, 0.07)',
                      borderRadius: '12px',
                      padding: '12px 14px'
                    }}
                  >
                    <summary style={{ cursor: 'pointer', fontSize: '13.5px', fontWeight: 700, color: '#111318' }}>
                      {item.q}
                    </summary>
                    <p style={{ margin: '8px 0 0 0', fontSize: '13px', color: '#374151', lineHeight: 1.6 }}>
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
                background: '#FFFFFF',
                border: '1px solid rgba(17, 19, 24, 0.08)',
                borderRadius: '20px',
                padding: '24px',
                marginBottom: '24px',
                boxShadow: '0 10px 30px rgba(17, 19, 24, 0.05)'
              }}
            >
              <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '19px', fontWeight: 600, margin: '0 0 12px 0', color: '#111318' }}>
                More Verified London Hotel Comparisons
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '10px' }}>
                {otherComparisons.map((c) => (
                  <Link
                    key={c.slug}
                    to={`/compare/${c.slug}`}
                    style={{
                      background: '#FAF9F6',
                      border: '1px solid rgba(17, 19, 24, 0.07)',
                      borderRadius: '12px',
                      padding: '12px 14px',
                      textDecoration: 'none',
                      color: '#111318',
                      fontSize: '13px',
                      fontWeight: 700
                    }}
                  >
                    {c.headline}
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Editorial Independence & Field Verification */}
          <FieldVerificationPanel
            hood={hood}
            address={`${hood.cityName}, London`}
            postcode={hood.postcode}
            auditDate={comparison.auditedLabel}
          />
        </div>
      </div>
      <Footer />
    </Layout>
  );
}
