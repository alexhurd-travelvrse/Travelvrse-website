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
import './PartnerPage.css';

const SCOUT_VERIFIED_SCENES = [
  {
    badge: 'South Bank · SE1',
    title: 'Queen’s Walk & Sea Containers',
    subtitle: 'Full neighbourhood hub & acoustic stay checks',
    image: '/media/southbank/southbank-hero-sunlit.jpg?v=3',
    to: '/destinations/london/south-bank'
  },
  {
    badge: 'Waterloo · SE1',
    title: 'Lower Marsh Independent Market',
    subtitle: 'Zero-chain lunch & independent coffee window',
    image: '/media/southbank/pull-hidden-lanes.jpg?v=2',
    to: '/destinations/london/south-bank/places/lower-marsh-se1'
  },
  {
    badge: 'Richmond · TW9',
    title: 'Brewers Lane & Paved Court',
    subtitle: 'Independent village lanes & meadow walks',
    image: '/media/london/richmond/brewers-lane-tw9.jpg',
    to: '/destinations/london/richmond'
  }
];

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
        <meta property="og:image" content="https://www.travelvrse.com/media/southbank/southbank-hero-sunlit.jpg?v=3" />
        <meta property="og:url" content={CANONICAL_URLS.scoutAlexHurd} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <div className="prtn-page">
        <div
          className="prtn-container"
          style={{ padding: 'clamp(1.75rem, 4vw, 3rem) 20px clamp(4rem, 7vw, 5.5rem) 20px', boxSizing: 'border-box' }}
        >
          {/* Minimalist Hairline Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '12.5px',
              color: '#6A6A6A',
              marginBottom: '24px',
              flexWrap: 'wrap'
            }}
          >
            <Link to="/" style={{ color: '#6A6A6A', textDecoration: 'none', fontWeight: 500 }}>Home</Link>
            <ChevronRight size={13} color="#9CA3AF" />
            <Link to="/destinations/london/south-bank" style={{ color: '#484848', textDecoration: 'none', fontWeight: 500 }}>
              South Bank (SE1)
            </Link>
            <ChevronRight size={13} color="#9CA3AF" />
            <span style={{ color: '#222222', fontWeight: 700 }}>{SCOUT_ALEX_HURD.name}</span>
          </nav>

          {/* Borderless Scout Profile Header */}
          <header
            style={{
              paddingBottom: '28px',
              borderBottom: '1px solid #EBEBEB',
              marginBottom: '36px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '22px',
              alignItems: 'center'
            }}
          >
            <img
              src={SCOUT_ALEX_HURD.avatar}
              alt={SCOUT_ALEX_HURD.name}
              style={{
                width: '88px',
                height: '88px',
                borderRadius: '50%',
                objectFit: 'cover',
                border: '1px solid #EBEBEB'
              }}
            />
            <div style={{ flex: 1, minWidth: '240px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '8px' }}>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    color: '#222222',
                    background: '#F7F7F7',
                    border: '1px solid #EBEBEB',
                    padding: '4px 10px',
                    borderRadius: '999px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em'
                  }}
                >
                  <ShieldCheck size={12} color="#222222" /> Verified Field Scout
                </span>
                <span style={{ fontSize: '12.5px', color: '#6A6A6A', fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <MapPin size={12} color="#222222" /> {SCOUT_ALEX_HURD.location}
                </span>
              </div>
              <h1
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: 'clamp(28px, 3.4vw, 38px)',
                  fontWeight: 700,
                  margin: '0 0 8px 0',
                  color: '#222222',
                  letterSpacing: '-0.025em',
                  textWrap: 'balance'
                }}
              >
                {SCOUT_ALEX_HURD.name}{' '}
                <span style={{ color: '#6A6A6A', fontWeight: 600, fontSize: '18px', fontFamily: "'Plus Jakarta Sans', Inter, sans-serif" }}>
                  {SCOUT_ALEX_HURD.handle}
                </span>
              </h1>
              <p style={{ fontSize: '0.96rem', color: '#484848', lineHeight: 1.62, margin: '0 0 10px 0', maxWidth: '760px' }}>
                {SCOUT_ALEX_HURD.bio}
              </p>
              <p style={{ fontSize: '0.88rem', color: '#6A6A6A', margin: 0, maxWidth: '760px' }}>
                <strong style={{ color: '#222222' }}>Field Method:</strong> {SCOUT_ALEX_HURD.methodologyNote}
              </p>
            </div>
          </header>

          {/* Bright Sunlit Field-Verified Locations */}
          <section style={{ marginBottom: '40px' }}>
            <div className="prtn-eyebrow" style={{ marginBottom: '10px' }}>
              Field-Verified Neighbourhoods
            </div>
            <h2 className="prtn-h2" style={{ fontSize: '1.35rem', marginBottom: '20px' }}>
              Recent guides audited on foot
            </h2>
            <div className="prtn-drops-grid is-three">
              {SCOUT_VERIFIED_SCENES.map((scene) => (
                <Link key={scene.title} to={scene.to} className="prtn-drop-card">
                  <div className="prtn-drop-media">
                    <img src={scene.image} alt={`${scene.title} — ${scene.badge}`} />
                    <span className="prtn-frosted-pill">{scene.badge}</span>
                  </div>
                  <div>
                    <h3 className="prtn-drop-title">{scene.title}</h3>
                    <p className="prtn-drop-sub">{scene.subtitle}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Open Hairline Verified Field Audits Provenance Log */}
          <section
            aria-labelledby="field-audits-heading"
            style={{
              paddingTop: '32px',
              borderTop: '1px solid #EBEBEB',
              marginBottom: '32px'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '18px' }}>
              <h2 id="field-audits-heading" className="prtn-h2" style={{ fontSize: '1.35rem' }}>
                Verified On-Site Field Audits (Provenance Log)
              </h2>
              <span style={{ fontSize: '12.5px', color: '#222222', display: 'inline-flex', alignItems: 'center', gap: '6px', fontWeight: 700 }}>
                <CalendarCheck size={14} /> Latest Audit: 18 Nov 2026
              </span>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13.5px', textAlign: 'left', minWidth: '680px' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #DDDDDD', color: '#6A6A6A', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    <th style={{ padding: '12px 12px 12px 0' }}>Entity</th>
                    <th style={{ padding: '12px' }}>Signal</th>
                    <th style={{ padding: '12px' }}>On-Site Observation</th>
                    <th style={{ padding: '12px' }}>Observed</th>
                    <th style={{ padding: '12px 0 12px 12px' }}>Confidence / Review</th>
                  </tr>
                </thead>
                <tbody>
                  {SCOUT_ALEX_HURD.verifiedAudits.map((audit, idx) => (
                    <tr
                      key={idx}
                      style={{ borderBottom: idx < SCOUT_ALEX_HURD.verifiedAudits.length - 1 ? '1px solid #EBEBEB' : 'none' }}
                    >
                      <td style={{ padding: '14px 12px 14px 0', fontWeight: 700, color: '#222222', verticalAlign: 'top' }}>{audit.entity}</td>
                      <td style={{ padding: '14px 12px', color: '#222222', fontWeight: 600, verticalAlign: 'top' }}>{audit.signal}</td>
                      <td style={{ padding: '14px 12px', color: '#484848', lineHeight: 1.55, verticalAlign: 'top' }}>{audit.observation}</td>
                      <td style={{ padding: '14px 12px', color: '#6A6A6A', whiteSpace: 'nowrap', verticalAlign: 'top' }}>{audit.observedAt}</td>
                      <td style={{ padding: '14px 0 14px 12px', color: '#222222', whiteSpace: 'nowrap', verticalAlign: 'top', fontWeight: 600 }}>
                        {audit.confidence} · {audit.reviewAfterDays}d
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Published Guides Links */}
          <section className="prtn-cta-row" style={{ marginBottom: '32px' }}>
            <Link to="/destinations/london/south-bank" className="prtn-btn-primary">
              <span>South Bank Neighbourhood Hub</span>
              <ArrowRight size={15} />
            </Link>
            <Link to="/compare/sea-containers-vs-bankside-hotel" className="prtn-btn-secondary">
              <span>Sea Containers vs. Bankside Comparison</span>
              <ArrowRight size={15} />
            </Link>
          </section>

          {/* Neutral Airbnb Disclosure Panel */}
          <section
            style={{
              background: '#F7F7F7',
              borderRadius: '20px',
              padding: '22px 24px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <CheckCircle2 size={16} color="#222222" />
              <strong style={{ fontSize: '0.94rem', color: '#222222' }}>{EDITORIAL_DISCLOSURE.title}</strong>
            </div>
            <p style={{ fontSize: '0.88rem', color: '#484848', lineHeight: 1.62, margin: 0 }}>
              {EDITORIAL_DISCLOSURE.summary} {EDITORIAL_DISCLOSURE.affiliateNote}
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </Layout>
  );
}
