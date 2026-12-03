import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight } from 'lucide-react';
import Layout from '../components/Layout';
import TeamSection from '../components/TeamSection';
import BlogJournal from '../components/BlogJournal';
import Footer from '../components/Footer';

const AboutPage = () => {
  return (
    <Layout>
      <Helmet>
        <title>About Us &amp; Journal | Travelvrse â€” The Vibe-First Travel Guide</title>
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
        <section
          style={{
            padding: 'clamp(4.5rem, 8vw, 6.5rem) 20px clamp(2.5rem, 5vw, 4rem) 20px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.07)'
          }}
        >
          <div style={{ maxWidth: '1120px', margin: '0 auto' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                flexWrap: 'wrap',
                marginBottom: '16px'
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
              <span style={{ color: 'rgba(248, 247, 244, 0.25)' }}>Â·</span>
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
                Powered by Atmosvibe â†—
              </a>
            </div>

            <h1
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: 'clamp(2.4rem, 5vw, 4rem)',
                fontWeight: 500,
                lineHeight: 1.08,
                letterSpacing: '-0.02em',
                color: '#f8f7f4',
                maxWidth: '820px',
                margin: '0 0 20px 0'
              }}
            >
              Built for travellers who choose{' '}
              <em style={{ fontStyle: 'italic' }}>the neighbourhood first.</em>
            </h1>

            <p
              style={{
                fontSize: 'clamp(1rem, 1.35vw, 1.14rem)',
                color: 'rgba(248, 247, 244, 0.74)',
                lineHeight: 1.65,
                maxWidth: '680px',
                margin: '0 0 28px 0'
              }}
            >
              Travelvrse pairs on-the-ground neighbourhood verification with mobile-first Vibe Match and Vibe Walk journeys, helping travellers feel a place before they book and helping travel brands convert directly.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <Link
                to="/partner"
                style={{
                  background: '#ffffff',
                  color: '#0b0d10',
                  padding: '12px 22px',
                  borderRadius: '999px',
                  fontSize: '0.92rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px'
                }}
              >
                <span>For Travel Brands &amp; DMOs</span>
                <ArrowRight size={15} />
              </Link>
              <Link
                to="/vibe-match/southbank?autostart=1"
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(248, 247, 244, 0.24)',
                  color: '#f8f7f4',
                  padding: '12px 20px',
                  borderRadius: '999px',
                  fontSize: '0.92rem',
                  fontWeight: 500,
                  textDecoration: 'none'
                }}
              >
                Try South Bank Vibe Match
              </Link>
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
