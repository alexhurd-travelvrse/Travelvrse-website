import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import Footer from '../components/Footer';
import { Helmet } from 'react-helmet-async';
import {
  ArrowRight,
  BadgeCheck,
  Compass,
  Instagram,
  Sparkles,
  Youtube
} from 'lucide-react';
import './PartnerPage.css';

const CREATOR_PILLARS = [
  {
    icon: Compass,
    title: 'Curate real neighbourhood taste',
    body: 'Turn the local cafés, independent makers, quiet windows and stays you actually recommend into a live 20-second Vibe Match.'
  },
  {
    icon: Sparkles,
    title: 'Earn when travellers match and book',
    body: 'Attach your handle to your drops and earn from qualified engagement and direct bookings generated through your neighbourhood guides.'
  },
  {
    icon: BadgeCheck,
    title: 'Verified Scout authority',
    body: 'Get credited across Travelvrse guides, Atmosvibe local signatures and AI search citations as a named field-verified local scout.'
  }
];

const SUNLIT_SCOUT_DROPS = [
  {
    badge: 'South Bank · SE1',
    title: 'Queen’s Walk & Riverfront',
    subtitle: 'Curated by @AlexCulture · 20s Vibe Match',
    image: '/media/southbank/southbank-hero-sunlit.jpg?v=3',
    to: '/vibe-match/south-bank'
  },
  {
    badge: 'Richmond · TW9',
    title: 'Brewers Lane & Blossom Passage',
    subtitle: 'Village boutiques & riverside calm',
    image: '/media/london/richmond/brewers-lane-tw9.jpg',
    to: '/destinations/london/richmond'
  },
  {
    badge: 'Waterloo · SE1',
    title: 'Lower Marsh Street Market',
    subtitle: 'Zero-chain lunch spots & cafés',
    image: '/media/southbank/pull-hidden-lanes.jpg?v=2',
    to: '/destinations/london/south-bank/places/lower-marsh-se1'
  },
  {
    badge: 'Copenhagen · Indre By',
    title: 'Torvehallerne & Nyhavn',
    subtitle: '20s international Vibe Match',
    image: '/media/copenhagen/torvehallerne.jpg',
    to: '/pull/copenhagen'
  }
];

const CreatorPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);

    try {
      const response = await fetch('https://formspree.io/f/mgopgyyy', {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json'
        }
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        alert('Something went wrong. Please try again.');
      }
    } catch {
      alert('Connection error. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <Helmet>
        <title>Become a Verified Local Scout &amp; Curator | Travelvrse</title>
        <meta
          name="description"
          content="Turn your neighbourhood taste into live Vibe Matches on Travelvrse, curate local stays and independent gems, and earn as a Verified Scout."
        />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
        <meta property="og:site_name" content="Travelvrse" />
        <meta property="og:image" content="https://www.travelvrse.com/media/southbank/southbank-hero-sunlit.jpg?v=3" />
        <link rel="canonical" href="https://www.travelvrse.com/creator" />
      </Helmet>

      <div className="prtn-page">
        <section className="prtn-hero">
          <div className="prtn-container prtn-signup-grid" style={{ alignItems: 'center' }}>
            {/* LEFT COLUMN: BORDERLESS HAIRLINE CREATOR PITCH */}
            <div>
              <div className="prtn-eyebrow">
                <span>For Local Scouts &amp; Creators</span>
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
                Turn your local taste into{' '}
                <em style={{ fontStyle: 'italic', color: '#E11D74', fontWeight: 500 }}>
                  interactive Vibe Matches
                </em>
              </h1>

              <div className="prtn-tracks">
                {CREATOR_PILLARS.map((pillar) => {
                  const IconComp = pillar.icon;
                  return (
                    <div key={pillar.title} className="prtn-track-row">
                      <span className="prtn-track-icon" aria-hidden="true">
                        <IconComp size={17} strokeWidth={1.85} />
                      </span>
                      <div>
                        <div style={{ fontSize: '0.96rem', fontWeight: 700, color: '#222222', marginBottom: '2px' }}>
                          {pillar.title}
                        </div>
                        <div style={{ fontSize: '0.92rem', color: '#6A6A6A', lineHeight: 1.55 }}>
                          {pillar.body}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <Link to="/scouts/alex-hurd" className="prtn-text-link">
                <span>See a live Verified Scout profile</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            {/* RIGHT COLUMN: ELEVATED AIRBNB NEUTRAL CREATOR SIGN-UP CARD */}
            <div className="prtn-form-card">
              {!submitted ? (
                <>
                  <div className="prtn-eyebrow" style={{ marginBottom: '6px' }}>
                    Applications Open · Creator Cohort
                  </div>
                  <h2
                    style={{
                      fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
                      fontSize: '1.5rem',
                      fontWeight: 700,
                      letterSpacing: '-0.02em',
                      color: '#222222',
                      margin: '0 0 6px 0'
                    }}
                  >
                    Creator sign-up
                  </h2>
                  <p style={{ color: '#6A6A6A', margin: '0 0 22px 0', fontSize: '0.9rem' }}>
                    Share your handles and the neighbourhoods you know best.
                  </p>

                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '13px' }}>
                    <input type="text" name="name" placeholder="Full Name" required className="prtn-input" />
                    <input type="email" name="email" placeholder="Email Address" required className="prtn-input" />

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px' }}>
                      <div style={{ position: 'relative' }}>
                        <Instagram
                          size={15}
                          style={{
                            position: 'absolute',
                            left: '14px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            color: '#6A6A6A',
                            pointerEvents: 'none'
                          }}
                        />
                        <input
                          type="text"
                          name="instagram"
                          placeholder="Instagram"
                          className="prtn-input"
                          style={{ paddingLeft: '38px' }}
                        />
                      </div>
                      <div style={{ position: 'relative' }}>
                        <Youtube
                          size={15}
                          style={{
                            position: 'absolute',
                            left: '14px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            color: '#6A6A6A',
                            pointerEvents: 'none'
                          }}
                        />
                        <input
                          type="text"
                          name="tiktok_youtube"
                          placeholder="TikTok / YouTube"
                          className="prtn-input"
                          style={{ paddingLeft: '38px' }}
                        />
                      </div>
                    </div>

                    <select name="propertyType" required className="prtn-input">
                      <option value="">Preferred Focus</option>
                      <option value="neighbourhood-guides">Neighbourhood Guides &amp; Local Gems</option>
                      <option value="hotels">Boutique Hotels &amp; Stays</option>
                      <option value="resorts">Resorts</option>
                      <option value="cruise">Cruise &amp; Coastal</option>
                      <option value="landmark">Culture, Food &amp; Experiences</option>
                    </select>

                    <button
                      type="submit"
                      disabled={loading}
                      className="prtn-btn-primary"
                      style={{ marginTop: '6px', width: '100%' }}
                    >
                      <span>{loading ? 'Sending...' : 'Apply to Creator Cohort'}</span>
                      <ArrowRight size={16} />
                    </button>
                  </form>
                </>
              ) : (
                <div style={{ textAlign: 'center', padding: '2.5rem 0' }}>
                  <h3
                    style={{
                      fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
                      fontSize: '1.65rem',
                      fontWeight: 700,
                      color: '#222222',
                      marginBottom: '10px'
                    }}
                  >
                    Application received
                  </h3>
                  <p style={{ color: '#6A6A6A', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>
                    We’re reviewing applications for our creator cohort and will be in touch soon.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* BORDERLESS SUNLIT SCOUT DROPS SHOWCASE */}
        <section className="prtn-section" style={{ paddingBottom: 'clamp(4rem, 7vw, 5.75rem)' }}>
          <div className="prtn-container">
            <div style={{ maxWidth: '720px', marginBottom: '32px' }}>
              <div className="prtn-eyebrow" style={{ marginBottom: '10px' }}>
                Live Scout Drops
              </div>
              <h2 className="prtn-h2">
                See what verified neighbourhood curation looks like
              </h2>
              <p className="prtn-lead">
                Every scout drop pairs bright, on-the-ground local photography with timed recommendations and interactive Vibe Matches.
              </p>
            </div>

            <div className="prtn-drops-grid">
              {SUNLIT_SCOUT_DROPS.map((drop) => (
                <Link key={drop.title} to={drop.to} className="prtn-drop-card">
                  <div className="prtn-drop-media">
                    <img src={drop.image} alt={`${drop.title} — ${drop.badge}`} />
                    <span className="prtn-frosted-pill">{drop.badge}</span>
                  </div>
                  <div>
                    <h3 className="prtn-drop-title">{drop.title}</h3>
                    <p className="prtn-drop-sub">{drop.subtitle}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </Layout>
  );
};

export default CreatorPage;
