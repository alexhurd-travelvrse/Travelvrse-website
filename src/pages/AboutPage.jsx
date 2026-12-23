import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Compass, MapPin } from 'lucide-react';
import Layout from '../components/Layout';
import TeamSection from '../components/TeamSection';
import BlogJournal from '../components/BlogJournal';
import Footer from '../components/Footer';
import './PartnerPage.css';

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
        <meta property="og:image" content="https://www.travelvrse.com/media/southbank/southbank-hero-sunlit.jpg?v=3" />
        <link rel="canonical" href="https://www.travelvrse.com/about" />
      </Helmet>

      <div className="prtn-page">
        {/* PURE WHITE 2-COLUMN EDITORIAL HERO */}
        <section className="prtn-hero">
          <div className="prtn-container prtn-hero-grid">
            {/* LEFT COLUMN */}
            <div>
              <div className="prtn-eyebrow">
                <span>About Travelvrse</span>
                <span aria-hidden="true">·</span>
                <a
                  href="https://atmosvibe.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="prtn-eyebrow-link"
                >
                  Powered by Atmosvibe ↗
                </a>
              </div>

              <h1 className="prtn-hero-h1">
                Built for travellers who choose{' '}
                <em style={{ fontStyle: 'italic', color: '#E11D74', fontWeight: 600 }}>
                  the neighbourhood first
                </em>
              </h1>

              <div className="prtn-tracks">
                <div className="prtn-track-row">
                  <span className="prtn-track-icon" aria-hidden="true">
                    <MapPin size={17} strokeWidth={1.85} />
                  </span>
                  <div>
                    <div style={{ fontSize: '0.96rem', fontWeight: 700, color: '#222222', marginBottom: '2px' }}>
                      Real local atmosphere
                    </div>
                    <div style={{ fontSize: '0.92rem', color: '#6A6A6A', lineHeight: 1.55 }}>
                      We complement what is already online with curated local insight, independent gems and verified neighbourhood context.
                    </div>
                  </div>
                </div>

                <div className="prtn-track-row">
                  <span className="prtn-track-icon" aria-hidden="true">
                    <Compass size={17} strokeWidth={1.85} />
                  </span>
                  <div>
                    <div style={{ fontSize: '0.96rem', fontWeight: 700, color: '#222222', marginBottom: '2px' }}>
                      Interactive mobile discovery
                    </div>
                    <div style={{ fontSize: '0.92rem', color: '#6A6A6A', lineHeight: 1.55 }}>
                      Pairing Atmosvibe sensory intelligence with Vibe Match and Vibe Walk journeys for travellers, hospitality brands and DMOs.
                    </div>
                  </div>
                </div>
              </div>

              <div className="prtn-cta-row">
                <Link to="/destinations/london/south-bank" className="prtn-btn-dark">
                  <span>Explore London Guides</span>
                  <ArrowRight size={15} />
                </Link>
                <Link to="/partner" className="prtn-btn-secondary">
                  <span>For Travel Brands &amp; DMOs</span>
                </Link>
              </div>
            </div>

            {/* RIGHT COLUMN: BORDERLESS PHOTO-FIRST NEIGHBOURHOOD SHOWCASE */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', minWidth: 0 }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1.15fr 0.85fr',
                  gap: '8px',
                  height: '310px'
                }}
              >
                <Link
                  to="/destinations/london/south-bank"
                  className="prtn-journey-media"
                  style={{ height: '100%', aspectRatio: 'auto' }}
                  aria-label="Explore South Bank, London SE1"
                >
                  <img
                    src="/media/southbank/southbank-hero-sunlit.jpg?v=3"
                    alt="South Bank, London SE1"
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(180deg, rgba(17,19,24,0) 48%, rgba(17,19,24,0.72) 100%)'
                    }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      bottom: '12px',
                      left: '14px',
                      fontSize: '12px',
                      fontWeight: 700,
                      color: '#FFFFFF'
                    }}
                  >
                    South Bank · SE1
                  </span>
                </Link>

                <Link
                  to="/destinations/london/richmond"
                  className="prtn-journey-media"
                  style={{ height: '100%', aspectRatio: 'auto' }}
                  aria-label="Explore Richmond, London TW9"
                >
                  <img
                    src="/media/london/richmond.jpg?v=2"
                    alt="Richmond, London TW9"
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(180deg, rgba(17,19,24,0) 48%, rgba(17,19,24,0.72) 100%)'
                    }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      bottom: '12px',
                      left: '14px',
                      fontSize: '12px',
                      fontWeight: 700,
                      color: '#FFFFFF'
                    }}
                  >
                    Richmond · TW9
                  </span>
                </Link>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  flexWrap: 'wrap',
                  padding: '2px 2px 0 2px'
                }}
              >
                <div>
                  <div className="prtn-eyebrow" style={{ marginBottom: '2px', fontSize: '10.5px' }}>
                    London Flagship · Verified on Foot
                  </div>
                  <div style={{ fontSize: '0.94rem', fontWeight: 700, color: '#222222' }}>
                    6 London Neighbourhoods · Team &amp; Research Journal Below
                  </div>
                </div>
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
