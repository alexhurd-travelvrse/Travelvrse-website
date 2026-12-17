import React, { useState } from 'react';
import Layout from '../components/Layout';
import Footer from '../components/Footer';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Instagram, Youtube } from 'lucide-react';

const CREATOR_PILLARS = [
  {
    accent: '#E11D74',
    title: 'Curate real neighbourhood taste',
    body: 'Turn the local cafés, independent makers, quiet windows and stays you actually recommend into a live 20-second Vibe Match.'
  },
  {
    accent: '#059669',
    title: 'Earn when travellers match and book',
    body: 'Attach your handle to your drops and earn from qualified engagement and direct bookings generated through your neighbourhood guides.'
  },
  {
    accent: '#4F46E5',
    title: 'Verified Scout authority',
    body: 'Get credited across Travelvrse guides, Atmosvibe local signatures and AI search citations as a named field-verified local scout.'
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
    } catch (error) {
      alert('Connection error. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: '100%',
    background: '#F9FAFB',
    border: '1px solid #D1D5DB',
    padding: '13px 15px',
    borderRadius: '10px',
    color: '#111318',
    fontSize: '0.94rem',
    fontFamily: 'var(--font-main)'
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
        <link rel="canonical" href="https://www.travelvrse.com/creator" />
      </Helmet>

      <div
        style={{
          background: '#FAF9F6',
          color: '#111318',
          fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif"
        }}
      >
        <section
          style={{
            padding: 'clamp(3.75rem, 6.5vw, 5.25rem) 20px clamp(4rem, 7vw, 6rem) 20px',
            minHeight: '80vh',
            display: 'flex',
            alignItems: 'center'
          }}
        >
          <div
            style={{
              maxWidth: '1120px',
              margin: '0 auto',
              width: '100%',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
              gap: 'clamp(2.25rem, 5vw, 4rem)',
              alignItems: 'center'
            }}
          >
            {/* LEFT COLUMN: EDITORIAL CREATOR PITCH */}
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
                    color: '#E11D74'
                  }}
                >
                  For Local Scouts &amp; Creators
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
                  fontSize: 'clamp(2.35rem, 4.5vw, 3.7rem)',
                  fontWeight: 600,
                  lineHeight: 1.07,
                  letterSpacing: '-0.02em',
                  color: '#111318',
                  margin: '0 0 24px 0'
                }}
              >
                Turn your local taste into{' '}
                <em style={{ fontStyle: 'italic', color: '#E11D74' }}>interactive Vibe Matches</em>
              </h1>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '540px' }}>
                {CREATOR_PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    style={{
                      borderLeft: `3px solid ${pillar.accent}`,
                      paddingLeft: '14px'
                    }}
                  >
                    <div style={{ fontSize: '0.96rem', fontWeight: 700, color: '#111318', marginBottom: '2px' }}>
                      {pillar.title}
                    </div>
                    <div style={{ fontSize: '0.92rem', color: '#374151', lineHeight: 1.55 }}>
                      {pillar.body}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT COLUMN: CREATOR COHORT SIGN-UP */}
            <div
              style={{
                background: '#FFFFFF',
                border: '1px solid rgba(17, 19, 24, 0.08)',
                borderTop: '3px solid #E11D74',
                borderRadius: '24px',
                padding: 'clamp(26px, 4vw, 38px)',
                boxShadow: '0 14px 36px rgba(17, 19, 24, 0.06)'
              }}
            >
              {!submitted ? (
                <>
                  <div
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: '#059669',
                      marginBottom: '8px'
                    }}
                  >
                    Applications Open · Creator Cohort
                  </div>
                  <h2
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontSize: '1.85rem',
                      fontWeight: 600,
                      color: '#111318',
                      margin: '0 0 6px 0'
                    }}
                  >
                    Creator sign-up
                  </h2>
                  <p
                    style={{
                      color: '#4B5563',
                      margin: '0 0 22px 0',
                      fontSize: '0.9rem'
                    }}
                  >
                    Share your handles and the neighbourhoods you know best.
                  </p>

                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <input type="text" name="name" placeholder="Full Name" required style={inputStyle} />
                    <input type="email" name="email" placeholder="Email Address" required style={inputStyle} />

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px' }}>
                      <div style={{ position: 'relative' }}>
                        <Instagram size={15} style={{ position: 'absolute', left: '13px', top: '50%', transform: 'translateY(-50%)', color: '#6B7280' }} />
                        <input type="text" name="instagram" placeholder="Instagram" style={{ ...inputStyle, paddingLeft: '36px' }} />
                      </div>
                      <div style={{ position: 'relative' }}>
                        <Youtube size={15} style={{ position: 'absolute', left: '13px', top: '50%', transform: 'translateY(-50%)', color: '#6B7280' }} />
                        <input type="text" name="tiktok_youtube" placeholder="TikTok / YouTube" style={{ ...inputStyle, paddingLeft: '36px' }} />
                      </div>
                    </div>

                    <select name="propertyType" required style={{ ...inputStyle, background: '#F9FAFB', color: '#111318' }}>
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
                      style={{
                        marginTop: '8px',
                        width: '100%',
                        background: 'linear-gradient(135deg, #FF5733 0%, #E11D74 52%, #4F46E5 100%)',
                        color: '#FFFFFF',
                        border: 'none',
                        borderRadius: '999px',
                        padding: '14px 22px',
                        fontSize: '0.95rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        boxShadow: '0 8px 20px rgba(225, 29, 116, 0.25)'
                      }}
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
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontSize: '1.85rem',
                      fontWeight: 600,
                      color: '#111318',
                      marginBottom: '12px'
                    }}
                  >
                    Application received
                  </h3>
                  <p style={{ color: '#4B5563', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>
                    We’re reviewing applications for our creator cohort and will be in touch soon.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </Layout>
  );
};

export default CreatorPage;
