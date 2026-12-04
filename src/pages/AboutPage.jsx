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
        <title>About Us &amp; Journal | Travelvrse — The Vibe-First Travel Guide</title>
        <meta
          name="description"
          content="Meet the team behind Travelvrse and Atmosvibe, and read our latest Vibe Insights journal on neighbourhood discovery, mobile travel conversion and AI search."
        />
        <link rel="canonical" href="https://www.travelvrse.com/about" />
      </Helmet>

      <div
        style={{
          background: '#0b0d10',
          color: '#f8f7f4',
          fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif"
        }}
      >
        {/* 2-COLUMN EDITORIAL HERO (MATCHING /partner & HOMEPAGE) */}
        <section
          style={{
            padding: 'clamp(3.75rem, 6.5vw, 5.25rem) 20px clamp(2.75rem, 5vw, 4rem) 20px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            background: '#0b0d10'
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
                    fontWeight: 600,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: 'rgba(248, 247, 244, 0.56)'
                  }}
                >
                  About Travelvrse
                </span>
                <span style={{ color: 'rgba(248, 247, 244, 0.25)' }}>·</span>
                <a
                  href="https://atmosvibe.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'rgba(248, 247, 244, 0.84)',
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
                  fontWeight: 500,
                  lineHeight: 1.07,
                  letterSpacing: '-0.02em',
                  color: '#f8f7f4',
                  margin: '0 0 24px 0'
                }}
              >
                Built for travellers who choose{' '}
                <em style={{ fontStyle: 'italic' }}>the neighbourhood first</em>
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
                    borderLeft: '2px solid rgba(248, 247, 244, 0.4)',
                    paddingLeft: '14px'
                  }}
                >
                  <div style={{ fontSize: '0.96rem', fontWeight: 600, color: '#f8f7f4', marginBottom: '2px' }}>
                    Field-verified local atmosphere
                  </div>
                  <div style={{ fontSize: '0.93rem', color: 'rgba(248, 247, 244, 0.68)', lineHeight: 1.55 }}>
                    Every neighbourhood, walking time and independent local gem is checked on foot, never scraped from generic hotel grids.
                  </div>
                </div>

                <div
                  style={{
                    borderLeft: '2px solid #6ee7b7',
                    paddingLeft: '14px'
                  }}
                >
                  <div style={{ fontSize: '0.96rem', fontWeight: 600, color: '#f8f7f4', marginBottom: '2px' }}>
                    Interactive mobile discovery
                  </div>
                  <div style={{ fontSize: '0.93rem', color: 'rgba(248, 247, 244, 0.68)', lineHeight: 1.55 }}>
                    Pairing Atmosvibe sensory intelligence with Vibe Match and Vibe Walk journeys for travellers, hospitality brands and DMOs.
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: EDITORIAL NEIGHBOURHOOD PROOF CARD */}
            <div
              style={{
                background: '#111419',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '24px',
                overflow: 'hidden',
                boxShadow: '0 24px 56px rgba(0, 0, 0, 0.55)'
              }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: '3px', height: '280px', background: '#0b0d10' }}>
                <div style={{ position: 'relative', overflow: 'hidden' }}>
                  <img
                    src="/media/southbank/southbank-hero-sunlit.jpg"
                    alt="South Bank, London SE1"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(11,13,16,0.1) 0%, rgba(11,13,16,0.78) 100%)' }} />
                  <span style={{ position: 'absolute', bottom: '12px', left: '12px', fontSize: '11px', fontWeight: 600, color: '#f8f7f4' }}>
                    South Bank · SE1
                  </span>
                </div>
                <div style={{ position: 'relative', overflow: 'hidden' }}>
                  <img
                    src="/media/london/richmond.jpg"
                    alt="Richmond, London TW9"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(11,13,16,0.1) 0%, rgba(11,13,16,0.78) 100%)' }} />
                  <span style={{ position: 'absolute', bottom: '12px', left: '12px', fontSize: '11px', fontWeight: 600, color: '#f8f7f4' }}>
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
                  <div style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(248, 247, 244, 0.48)' }}>
                    London Flagship · Verified on Foot
                  </div>
                  <div style={{ fontSize: '13.5px', fontWeight: 600, color: '#f8f7f4', marginTop: '2px' }}>
                    6 London Neighbourhoods · Team &amp; Research Journal Below
                  </div>
                </div>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#6ee7b7', flexShrink: 0 }} />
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
