import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Layout from '../components/Layout';
import Footer from '../components/Footer';
import {
  CANONICAL_URLS,
  EDITORIAL_DISCLOSURE,
  SCOUT_ALEX_HURD,
  buildScoutProfileJsonLd
} from '../data/southBankCanonicalData';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  MapPin,
  ShieldCheck
} from 'lucide-react';

export default function ScoutProfilePage() {
  const pageTitle = 'Alex Hurd (@AlexCulture): London Vibe Scout | Travelvrse';
  const pageDesc =
    'Founder of Travelvrse auditing South Bank and London hotels on foot: quiet rooms, timed walks and independent local gems.';
  const jsonLd = buildScoutProfileJsonLd();

  return (
    <Layout>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
        <link rel="canonical" href={CANONICAL_URLS.scoutAlexHurd} />
        <meta property="og:type" content="profile" />
        <meta property="og:site_name" content="Travelvrse" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:url" content={CANONICAL_URLS.scoutAlexHurd} />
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
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '12.5px',
              color: '#6B7280',
              marginBottom: '16px'
            }}
          >
            <Link to="/" style={{ color: '#6B7280', textDecoration: 'none', fontWeight: 500 }}>Home</Link>
            <ChevronRight size={13} color="#9CA3AF" />
            <Link to="/destinations/london/south-bank" style={{ color: '#4B5563', textDecoration: 'none', fontWeight: 500 }}>
              South Bank (SE1)
            </Link>
            <ChevronRight size={13} color="#9CA3AF" />
            <span style={{ color: '#4F46E5', fontWeight: 700 }}>{SCOUT_ALEX_HURD.name}</span>
          </nav>

          {/* Scout Header Card */}
          <header
            style={{
              background: '#FFFFFF',
              border: '1px solid rgba(17, 19, 24, 0.08)',
              borderRadius: '20px',
              padding: '24px',
              marginBottom: '26px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '20px',
              alignItems: 'center',
              boxShadow: '0 10px 30px rgba(17, 19, 24, 0.05)'
            }}
          >
            <img
              src={SCOUT_ALEX_HURD.avatar}
              alt={SCOUT_ALEX_HURD.name}
              style={{
                width: '84px',
                height: '84px',
                borderRadius: '50%',
                objectFit: 'cover',
                border: '3px solid #4F46E5'
              }}
            />
            <div style={{ flex: 1, minWidth: '240px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
                <span style={{ fontSize: '11.5px', fontWeight: 800, color: '#065F46', background: '#ECFDF5', border: '1px solid #6EE7B7', padding: '3px 9px', borderRadius: '999px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <ShieldCheck size={12} color="#059669" /> Verified Field Scout
                </span>
                <span style={{ fontSize: '12px', color: '#4B5563', fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <MapPin size={12} color="#4F46E5" /> {SCOUT_ALEX_HURD.location}
                </span>
              </div>
              <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(26px, 3vw, 34px)', fontWeight: 600, margin: '0 0 6px 0', color: '#111318' }}>
                {SCOUT_ALEX_HURD.name} <span style={{ color: '#4F46E5', fontWeight: 700, fontSize: '18px', fontFamily: "'Plus Jakarta Sans', Inter, sans-serif" }}>{SCOUT_ALEX_HURD.handle}</span>
              </h1>
              <p style={{ fontSize: '14px', color: '#374151', lineHeight: 1.6, margin: '0 0 10px 0' }}>
                {SCOUT_ALEX_HURD.bio}
              </p>
              <p style={{ fontSize: '12.5px', color: '#4B5563', margin: 0 }}>
                <strong style={{ color: '#111318' }}>Field Method:</strong> {SCOUT_ALEX_HURD.methodologyNote}
              </p>
            </div>
          </header>

          {/* Verified Field Audits Provenance Log */}
          <section
            aria-labelledby="field-audits-heading"
            style={{
              background: '#FFFFFF',
              border: '1px solid rgba(17, 19, 24, 0.08)',
              borderRadius: '20px',
              padding: '24px',
              marginBottom: '26px',
              boxShadow: '0 10px 30px rgba(17, 19, 24, 0.05)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
              <h2 id="field-audits-heading" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '21px', fontWeight: 600, margin: 0, color: '#111318' }}>
                Verified On-Site Field Audits (Provenance Log)
              </h2>
              <span style={{ fontSize: '12px', color: '#059669', display: 'inline-flex', alignItems: 'center', gap: '5px', fontWeight: 700 }}>
                <CalendarCheck size={14} /> Latest Audit: 18 Nov 2026
              </span>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left', minWidth: '680px' }}>
                <thead>
                  <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E5E7EB', color: '#6B7280', fontSize: '11px', textTransform: 'uppercase' }}>
                    <th style={{ padding: '10px 10px' }}>Entity</th>
                    <th style={{ padding: '10px 10px' }}>Signal</th>
                    <th style={{ padding: '10px 10px' }}>On-Site Observation</th>
                    <th style={{ padding: '10px 10px' }}>Observed</th>
                    <th style={{ padding: '10px 10px' }}>Confidence / Review</th>
                  </tr>
                </thead>
                <tbody>
                  {SCOUT_ALEX_HURD.verifiedAudits.map((audit, idx) => (
                    <tr
                      key={idx}
                      style={{ borderBottom: idx < SCOUT_ALEX_HURD.verifiedAudits.length - 1 ? '1px solid rgba(17, 19, 24, 0.07)' : 'none' }}
                    >
                      <td style={{ padding: '12px 10px', fontWeight: 700, color: '#111318', verticalAlign: 'top' }}>{audit.entity}</td>
                      <td style={{ padding: '12px 10px', color: '#4F46E5', fontWeight: 700, verticalAlign: 'top' }}>{audit.signal}</td>
                      <td style={{ padding: '12px 10px', color: '#374151', lineHeight: 1.5, verticalAlign: 'top' }}>{audit.observation}</td>
                      <td style={{ padding: '12px 10px', color: '#6B7280', whiteSpace: 'nowrap', verticalAlign: 'top' }}>{audit.observedAt}</td>
                      <td style={{ padding: '12px 10px', color: '#059669', whiteSpace: 'nowrap', verticalAlign: 'top', fontWeight: 700 }}>
                        {audit.confidence} · {audit.reviewAfterDays}d
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Published Guides Links */}
          <section style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '26px' }}>
            <Link
              to="/destinations/london/south-bank"
              style={{
                background: 'linear-gradient(135deg, #FF5733 0%, #E11D74 52%, #4F46E5 100%)',
                color: '#FFFFFF',
                padding: '11px 18px',
                borderRadius: '999px',
                fontSize: '13px',
                fontWeight: 700,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                boxShadow: '0 8px 20px rgba(225, 29, 116, 0.24)'
              }}
            >
              <span>South Bank Neighbourhood Hub</span>
              <ArrowRight size={14} />
            </Link>
            <Link
              to="/compare/sea-containers-vs-bankside-hotel"
              style={{
                background: '#FFFFFF',
                border: '1px solid #C7D2FE',
                color: '#4F46E5',
                padding: '11px 18px',
                borderRadius: '999px',
                fontSize: '13px',
                fontWeight: 700,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <span>Sea Containers vs. Bankside Comparison</span>
              <ArrowRight size={14} />
            </Link>
          </section>

          {/* Editorial Independence Disclosure */}
          <section
            style={{
              background: '#ECFDF5',
              border: '1px solid #6EE7B7',
              borderRadius: '16px',
              padding: '18px 20px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <CheckCircle2 size={15} color="#059669" />
              <strong style={{ fontSize: '14px', color: '#065F46' }}>{EDITORIAL_DISCLOSURE.title}</strong>
            </div>
            <p style={{ fontSize: '12.5px', color: '#065F46', lineHeight: 1.6, margin: 0 }}>
              {EDITORIAL_DISCLOSURE.summary} {EDITORIAL_DISCLOSURE.affiliateNote}
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </Layout>
  );
}
