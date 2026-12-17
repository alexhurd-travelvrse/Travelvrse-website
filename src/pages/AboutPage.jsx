import React from 'react';
import { Helmet } from 'react-helmet-async';
import Layout from '../components/Layout';
import TeamSection from '../components/TeamSection';
import BlogJournal from '../components/BlogJournal';
import Footer from '../components/Footer';

const AboutPage = () => {
  return (
    <Layout>
      <Helmet>
        <title>About Travelvrse &amp; Vibe Insights Journal | Travelvrse</title>
        <meta
          name="description"
          content="Meet the team behind Travelvrse and Atmosvibe, and read our Vibe Insights journal on neighbourhood discovery and AI travel search."
        />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
        <meta property="og:site_name" content="Travelvrse" />
        <link rel="canonical" href="https://www.travelvrse.com/about" />
      </Helmet>

      <div
        style={{
          background: '#FAF9F6',
          color: '#111318',
          fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif"
        }}
      >
        {/* 2-COLUMN EDITORIAL HERO (BRIGHT SUNLIT EDITORIAL) */}
        <section
          style={{
            padding: 'clamp(3.75rem, 6.5vw, 5.25rem) 20px clamp(2.75rem, 5vw, 4rem) 20px',
            borderBottom: '1px solid rgba(17, 19, 24, 0.08)',
            background: 'linear-gradient(180deg, #FFFDFB 0%, #FAF9F6 100%)'
          }}
        >
          <div
            style={{
              maxWidth: '1120px',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 'clamp(2rem, 5vw, 4rem)',
              alignItems: 'center'
            }}
          >
            {/* LEFT COLUMN */}
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  flexWrap: 'wrap',
                  marginBottom: '18px'
                }}
              >
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: '#4F46E5'
                  }}
                >
                  About Travelvrse
                </span>
                <span style={{ color: '#D1D5DB' }}>·</span>
                <a
                  href="https://atmosvibe.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#111318',
                    textDecoration: 'underline',
                    textUnderlineOffset: '3px'
                  }}
                >
                  Powered by Atmosvibe ↗
                </a>
              </div>

              <h1
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: 'clamp(2.35rem, 4.5vw, 3.75rem)',
                  fontWeight: 600,
                  lineHeight: 1.07,
                  letterSpacing: '-0.02em',
                  color: '#111318',
                  margin: '0 0 24px 0'
                }}
              >
                Built for travellers who choose{' '}
                <em style={{ fontStyle: 'italic', color: '#E11D74' }}>the neighbourhood first</em>
              </h1>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                  maxWidth: '560px'
                }}
              >
                <div
                  style={{
                    borderLeft: '2px solid #4F46E5',
                    paddingLeft: '14px'
                  }}
                >
                  <div style={{ fontSize: '0.96rem', fontWeight: 700, color: '#111318', marginBottom: '2px' }}>
                    Real local atmosphere
                  </div>
                  <div style={{ fontSize: '0.93rem', color: '#374151', lineHeight: 1.55 }}>
                    We complement what is already online with curated local insight, independent gems and verified neighbourhood context.
                  </div>
                </div>

                <div
                  style={{
                    borderLeft: '2px solid #059669',
                    paddingLeft: '14px'
                  }}
                >
                  <div style={{ fontSize: '0.96rem', fontWeight: 700, color: '#111318', marginBottom: '2px' }}>
                    Interactive mobile discovery
                  </div>
                  <div style={{ fontSize: '0.93rem', color: '#374151', lineHeight: 1.55 }}>
                    Pairing Atmosvibe sensory intelligence with Vibe Match and Vibe Walk journeys for travellers, hospitality brands and DMOs.
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: EDITORIAL NEIGHBOURHOOD PROOF CARD */}
            <div
              style={{
                background: '#FFFFFF',
                border: '1px solid rgba(17, 19, 24, 0.08)',
                borderRadius: '24px',
                overflow: 'hidden',
                boxShadow: '0 16px 40px rgba(17, 19, 24, 0.08)'
              }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: '3px', height: '280px', background: '#FAF9F6' }}>
                <div style={{ position: 'relative', overflow: 'hidden' }}>
                  <img
                    src="/media/southbank/southbank-hero-sunlit.jpg?v=2"
                    alt="South Bank, London SE1"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(17,19,24,0) 45%, rgba(17,19,24,0.75) 100%)' }} />
                  <span style={{ position: 'absolute', bottom: '12px', left: '12px', fontSize: '11px', fontWeight: 700, color: '#ffffff' }}>
                    South Bank · SE1
                  </span>
                </div>
                <div style={{ position: 'relative', overflow: 'hidden' }}>
                  <img
                    src="/media/london/richmond.jpg"
                    alt="Richmond, London TW9"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(17,19,24,0) 45%, rgba(17,19,24,0.75) 100%)' }} />
                  <span style={{ position: 'absolute', bottom: '12px', left: '12px', fontSize: '11px', fontWeight: 700, color: '#ffffff' }}>
                    Richmond · TW9
                  </span>
                </div>
              </div>
              <div
                style={{
                  padding: '16px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  flexWrap: 'wrap'
                }}
              >
                <div>
                  <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#059669' }}>
                    London Flagship · Verified on Foot
                  </div>
                  <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#111318', marginTop: '2px' }}>
                    6 London Neighbourhoods · Team &amp; Research Journal Below
                  </div>
                </div>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#059669', flexShrink: 0 }} />
              </div>
            </div>
          </div>
        </section>

        <TeamSection />
        <BlogJournal />
      </div>

      <Footer />
    </Layout>
  );
};

export default AboutPage;
