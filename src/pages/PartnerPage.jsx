import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import Footer from '../components/Footer';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';

const CHALLENGES = [
  {
    num: '01',
    accent: '#FF5733',
    title: 'Low mobile conversion rates',
    body: 'Over 60% of travel starts on mobile, yet direct conversion for non-OTA travel brands remains tiny compared to desktop.'
  },
  {
    num: '02',
    accent: '#059669',
    title: 'Neighbourhoods come before rooms',
    body: 'Travellers research the neighbourhood and experiences they want to have first, then choose the hotel, cruise or tour that fits.'
  },
  {
    num: '03',
    accent: '#4F46E5',
    title: 'AI defaults to the biggest brands',
    body: 'AI answers repeat OTAs, big chains and crowded spots. Specific local content helps distinctive brands stand out for the right trips.'
  },
  {
    num: '04',
    accent: '#E11D74',
    title: 'Next-Gen expects interactivity',
    body: 'Modern travellers scroll straight past static room grids and text lists. They expect fast, visual, interactive discovery built for a phone screen.'
  },
  {
    num: '05',
    accent: '#7C3AED',
    title: 'No personalisation or atmosphere intent',
    body: 'Brands show every visitor the same generic page because they lack pre-booking data on the atmosphere, pace and experiences guests actually want.'
  }
];

const COMMERCIAL_OUTCOMES = [
  {
    num: '01',
    accent: '#FF5733',
    title: 'Close the mobile conversion gap',
    body: 'Turn short mobile visits into active two-way discovery instead of bounce traffic.'
  },
  {
    num: '02',
    accent: '#059669',
    title: 'Drive direct bookings',
    body: 'Convert matched guests straight inside your white-label journey on a simple licence fee, without OTA commissions.'
  },
  {
    num: '03',
    accent: '#4F46E5',
    title: 'Upsell rooms, experiences and tours',
    body: 'Recommend the right room category, dining table, spa slot or excursion based on each guest\'s Vibe Match.'
  },
  {
    num: '04',
    accent: '#E11D74',
    title: 'Showcase your strongest visuals dynamically',
    body: 'Lead with the photography and scenes that match what each individual traveller cares about most.'
  },
  {
    num: '05',
    accent: '#7C3AED',
    title: 'Get found in local search & AI',
    body: 'Anchor your brand as the local gateway for search and AI recommendations.'
  }
];

const BI_SIGNALS = [
  {
    title: 'Travel intent',
    body: 'See which moods, trip styles and experience combinations travellers choose before they book.'
  },
  {
    title: 'What\'s vibing locally',
    body: 'Track which local gems, times of day and neighbourhood angles pull the strongest engagement.'
  },
  {
    title: 'How you stack up',
    body: 'Benchmark how your property\'s atmosphere and visual appeal perform against the wider neighbourhood.'
  }
];

const PARTNER_FAQS = [
  {
    q: 'How does Travelvrse improve mobile direct booking conversion for hotels, cruise lines and tour operators?',
    a: 'Over 60% of travel starts on mobile, where static room grids lose attention fast. Travelvrse replaces passive scrolling with a 20-second interactive Vibe Match and Vibe Walk that capture each traveller\'s mood, show their best-matching visuals and room or excursion upgrades, and convert them straight inside a white-label mobile journey.'
  },
  {
    q: 'How do white-label Vibe Match and Vibe Walk deploy across our existing channels?',
    a: 'Each journey is configured under your own brand and runs in any mobile or desktop browser with no app download required. Travel brands and DMOs link to it from paid social, Instagram, TikTok, email campaigns, QR codes and their own website so they can act as their own creator across every channel.'
  },
  {
    q: 'How does Travelvrse help DMOs and tourism boards with visitor dispersion and destination data?',
    a: 'Instead of funnelling visitors to the same overcrowded landmarks, Travelvrse pairs flagship icons with adjacent neighbourhoods, quieter times of day and independent local businesses. Every session captures live first-party demand data on visitor moods, pace and neighbourhood preferences to support campaigns and funding bids.'
  },
  {
    q: 'How does Travelvrse support AI search visibility (GEO) in ChatGPT, Gemini and Perplexity?',
    a: 'AI travel answers overwhelmingly repeat OTAs, big chains and crowded spots. Travelvrse anchors your hotel, cruise or tour to structured, neighbourhood-specific local content and Atmosvibe sensory context so search engines and AI assistants can connect your brand to high-intent local trips.'
  },
  {
    q: 'How is Travelvrse priced for travel brands and DMOs?',
    a: 'Travelvrse is licensed on a simple white-label licence fee rather than OTA-style booking commissions, allowing hotels, cruise and tour operators to convert matched guests and sell room or experience upgrades without paying percentage OTA commission drag.'
  }
];

const PARTNER_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://www.travelvrse.com/partner#platform',
      name: 'Travelvrse White-Label Vibe Match & Vibe Walk Platform',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web, iOS, Android',
      url: 'https://www.travelvrse.com/partner',
      description: 'White-label mobile discovery, personalisation, room and excursion upsell, AI search visibility (GEO) and visitor dispersion platform for hotels, cruise lines, tour operators and DMOs.',
      featureList: [
        'White-label 20-second mobile Vibe Match',
        'Interactive property and street Vibe Walk',
        'Dynamic room, dining, spa and tour upsells',
        'Atmosvibe first-party travel intent and local benchmarking intelligence',
        'DMO visitor dispersion and destination demand data',
        'Local SEO and AI search visibility (GEO) gateway'
      ],
      provider: {
        '@type': 'Organization',
        '@id': 'https://www.travelvrse.com/#organization',
        name: 'Travelvrse',
        url: 'https://www.travelvrse.com',
        sameAs: ['https://www.linkedin.com/company/travelvrse', 'https://travelvrse.substack.com']
      },
      citation: 'https://atmosvibe.io',
      audience: {
        '@type': 'BusinessAudience',
        audienceType: 'Hotels, Resorts, Cruise Lines, Tour Operators and Destination Marketing Organisations (DMOs)'
      }
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://www.travelvrse.com/partner#faq',
      mainEntity: PARTNER_FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    }
  ]
};

const PartnerPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState(-1);
  const [activeChallengeIdx, setActiveChallengeIdx] = useState(0);
  const challengesRailRef = useRef(null);
  const [activeOutcomeIdx, setActiveOutcomeIdx] = useState(0);
  const outcomesRailRef = useRef(null);

  const scrollRail = (ref, dir) => {
    const rail = ref.current;
    if (!rail) return;
    const cardStep = Math.min(348, rail.clientWidth * 0.85);
    rail.scrollBy({ left: dir * cardStep, behavior: 'smooth' });
  };

  const scrollToCard = (ref, idx, setIdx) => {
    const rail = ref.current;
    if (!rail) return;
    const child = rail.children[idx];
    if (child) {
      rail.scrollTo({ left: child.offsetLeft, behavior: 'smooth' });
      setIdx(idx);
    }
  };

  const handleRailScroll = (ref, count, setIdx) => {
    const rail = ref.current;
    if (!rail || !rail.children.length) return;
    const step = rail.children[0].offsetWidth + 18;
    const idx = Math.round(rail.scrollLeft / Math.max(1, step));
    setIdx(Math.max(0, Math.min(count - 1, idx)));
  };

  const scrollChallenges = (dir) => scrollRail(challengesRailRef, dir);
  const scrollToChallenge = (idx) => scrollToCard(challengesRailRef, idx, setActiveChallengeIdx);
  const handleChallengesScroll = () => handleRailScroll(challengesRailRef, CHALLENGES.length, setActiveChallengeIdx);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);

    try {
      const response = await fetch('https://formspree.io/f/xaqlrjor', {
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
        <title>White-Label Discovery for Travel Brands &amp; DMOs | Travelvrse</title>
        <meta
          name="description"
          content="Lift mobile booking conversion, personalisation and AI search visibility (GEO) for hotels, cruise, tour brands &amp; DMOs on a simple licence fee."
        />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
        <meta property="og:site_name" content="Travelvrse" />
        <link rel="canonical" href="https://www.travelvrse.com/partner" />
        <script type="application/ld+json">{JSON.stringify(PARTNER_JSON_LD)}</script>
      </Helmet>

      <div
        style={{
          background: '#FAF9F6',
          color: '#111318',
          fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif"
        }}
      >
        {/* ============================================================
            SECTION 1: 2-COLUMN MOBILE-FIRST WHITE-LABEL HERO
           ============================================================ */}
        <section
          style={{
            position: 'relative',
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
            {/* LEFT COLUMN: UNIFIED HEADLINE + TWO CLEAN AUDIENCE TRACKS */}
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
                  For Travel Brands &amp; DMOs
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
                White-label mobile discovery{' '}
                <em style={{ fontStyle: 'italic', color: '#E11D74' }}>for travel brands &amp; DMOs</em>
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
                    borderLeft: '3px solid #4F46E5',
                    paddingLeft: '14px'
                  }}
                >
                  <div style={{ fontSize: '0.96rem', fontWeight: 700, color: '#111318', marginBottom: '2px' }}>
                    Hotels, cruise &amp; tour brands
                  </div>
                  <div style={{ fontSize: '0.93rem', color: '#374151', lineHeight: 1.55 }}>
                    Personalisation, higher mobile conversion and AI visibility.
                  </div>
                </div>

                <div
                  style={{
                    borderLeft: '3px solid #059669',
                    paddingLeft: '14px'
                  }}
                >
                  <div style={{ fontSize: '0.96rem', fontWeight: 700, color: '#111318', marginBottom: '2px' }}>
                    DMOs &amp; tourism boards
                  </div>
                  <div style={{ fontSize: '0.93rem', color: '#374151', lineHeight: 1.55 }}>
                    Visitor dispersion and live destination data.
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: BRUSHED TITANIUM MOBILE WHITE-LABEL PREVIEW */}
            <div style={{ display: 'flex', justifyContent: 'center', position: 'relative', padding: '6px 0' }}>
              <div
                aria-label="White-label mobile Vibe Match preview"
                style={{
                  position: 'relative',
                  width: '100%',
                  maxWidth: '286px',
                  aspectRatio: '9 / 17.5',
                  borderRadius: '38px',
                  padding: '9px',
                  background: 'linear-gradient(145deg, #3a3f4a 0%, #1c1f26 48%, #2e333d 100%)',
                  boxShadow: '0 26px 56px rgba(17, 19, 24, 0.22), inset 0 1px 1px rgba(255, 255, 255, 0.25)'
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    borderRadius: '30px',
                    overflow: 'hidden',
                    background: '#0b0d10',
                    display: 'flex',
                    flexDirection: 'column'
                  }}
                >
                  {/* Dynamic Island + White-Label Brand Header */}
                  <div
                    style={{
                      padding: '10px 14px 10px 14px',
                      background: '#0b0d10',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '8px',
                      flexShrink: 0
                    }}
                  >
                    <div style={{ width: '68px', height: '16px', borderRadius: '999px', background: '#000000', border: '1px solid rgba(255,255,255,0.08)' }} />
                    <div style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.14em', color: '#f8f7f4', textTransform: 'uppercase' }}>
                        Your Brand
                      </span>
                      <span style={{ fontSize: '9.5px', fontWeight: 600, letterSpacing: '0.08em', color: '#6ee7b7', background: 'rgba(110, 231, 183, 0.12)', border: '1px solid rgba(110, 231, 183, 0.3)', padding: '2px 8px', borderRadius: '999px', textTransform: 'uppercase' }}>
                        White-Label
                      </span>
                    </div>
                  </div>

                  {/* Mobile Split Duel Screen */}
                  <div style={{ position: 'relative', flex: 1, display: 'grid', gridTemplateRows: '1fr 1fr', gap: '3px', padding: '0 8px' }}>
                    <div style={{ position: 'relative', borderRadius: '14px', overflow: 'hidden' }}>
                      <img src="/media/southbank/pull-misty-morning.jpg?v=2" alt="White-label Vibe Match morning option" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(11,13,16,0.12) 0%, rgba(11,13,16,0.78) 100%)' }} />
                      <span style={{ position: 'absolute', bottom: '10px', left: '12px', fontSize: '12px', fontWeight: 600, color: '#ffffff' }}>
                        Quiet 8:30am Riverside
                      </span>
                    </div>

                    <div style={{ position: 'relative', borderRadius: '14px', overflow: 'hidden' }}>
                      <img src="/media/southbank/pull-rooftop-buzz.jpg?v=2" alt="White-label Vibe Match rooftop dusk option" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(11,13,16,0.15) 0%, rgba(11,13,16,0.82) 100%)' }} />
                      <span style={{ position: 'absolute', bottom: '10px', left: '12px', fontSize: '12px', fontWeight: 600, color: '#ffffff' }}>
                        Golden Hour Rooftop
                      </span>
                    </div>

                    {/* VS Pill */}
                    <div
                      style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        background: '#0b0d10',
                        border: '1px solid rgba(255, 255, 255, 0.3)',
                        color: '#f8f7f4',
                        fontSize: '10px',
                        fontWeight: 700,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      VS
                    </div>
                  </div>

                  {/* Bottom Mobile Signal Bar */}
                  <div style={{ padding: '10px 10px 14px 10px', background: '#0b0d10', flexShrink: 0 }}>
                    <div
                      style={{
                        background: '#171b22',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '12px',
                        padding: '8px 10px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '8px'
                      }}
                    >
                      <div>
                        <div style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(248, 247, 244, 0.5)' }}>
                          Atmosvibe Intent Captured
                        </div>
                        <div style={{ fontSize: '11px', fontWeight: 600, color: '#f8f7f4', marginTop: '1px' }}>
                          Matched Stay · Upsell · Local Gem
                        </div>
                      </div>
                      <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#6ee7b7', flexShrink: 0 }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 2: THE 4 CHALLENGES FACING DIRECT TRAVEL BRANDS (SCROLLABLE CAROUSEL)
           ============================================================ */}
        <section style={{ padding: 'clamp(3.25rem, 6vw, 4.75rem) 20px' }}>
          <style>{`.partner-challenges-rail::-webkit-scrollbar { display: none; }`}</style>
          <div style={{ maxWidth: '1120px', margin: '0 auto' }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: '16px',
                marginBottom: '28px'
              }}
            >
              <div style={{ maxWidth: '720px' }}>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: '#FF5733',
                    display: 'block',
                    marginBottom: '10px'
                  }}
                >
                  Why Direct Brands Lose Out
                </span>
                <h2
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: 'clamp(1.9rem, 3.4vw, 2.75rem)',
                    fontWeight: 600,
                    lineHeight: 1.12,
                    letterSpacing: '-0.02em',
                    color: '#111318',
                    margin: 0
                  }}
                >
                  Challenges facing travel brands{' '}
                  <em style={{ fontStyle: 'italic', color: '#E11D74' }}>selling direct</em>
                </h2>
              </div>

              {/* Carousel Prev / Next Controls */}
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <button
                  type="button"
                  aria-label="Previous challenge"
                  onClick={() => scrollChallenges(-1)}
                  style={{
                    width: '40px',
                    height: '40px',
                    minWidth: '40px',
                    minHeight: '40px',
                    padding: 0,
                    borderRadius: '50%',
                    border: '1px solid #D1D5DB',
                    background: '#FFFFFF',
                    color: '#111318',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 2px 8px rgba(17, 19, 24, 0.05)'
                  }}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  aria-label="Next challenge"
                  onClick={() => scrollChallenges(1)}
                  style={{
                    width: '40px',
                    height: '40px',
                    minWidth: '40px',
                    minHeight: '40px',
                    padding: 0,
                    borderRadius: '50%',
                    border: '1px solid #D1D5DB',
                    background: '#FFFFFF',
                    color: '#111318',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 2px 8px rgba(17, 19, 24, 0.05)'
                  }}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            <div
              ref={challengesRailRef}
              onScroll={handleChallengesScroll}
              className="partner-challenges-rail"
              style={{
                display: 'flex',
                gap: '18px',
                overflowX: 'auto',
                scrollSnapType: 'x mandatory',
                WebkitOverflowScrolling: 'touch',
                scrollbarWidth: 'none',
                paddingBottom: '8px'
              }}
            >
              {CHALLENGES.map((item) => (
                <div
                  key={item.num}
                  style={{
                    flex: '0 0 clamp(275px, 78vw, 332px)',
                    scrollSnapAlign: 'start',
                    background: '#FFFFFF',
                    border: '1px solid rgba(17, 19, 24, 0.08)',
                    borderTop: `3px solid ${item.accent}`,
                    borderRadius: '20px',
                    padding: '26px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-start',
                    boxShadow: '0 10px 30px rgba(17, 19, 24, 0.05)'
                  }}
                >
                  <div
                    style={{
                      fontSize: '12px',
                      fontWeight: 800,
                      letterSpacing: '0.14em',
                      color: item.accent,
                      marginBottom: '14px'
                    }}
                  >
                    {item.num}
                  </div>
                  <h3
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontSize: '1.3rem',
                      fontWeight: 600,
                      color: '#111318',
                      margin: '0 0 10px 0',
                      lineHeight: 1.25
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.92rem',
                      color: '#374151',
                      lineHeight: 1.6,
                      margin: 0
                    }}
                  >
                    {item.body}
                  </p>
                </div>
              ))}
            </div>

            {/* Subtle Clickable Progress Dots */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '18px' }}>
              {CHALLENGES.map((item, idx) => (
                <button
                  key={item.num}
                  type="button"
                  aria-label={`View challenge ${item.num}`}
                  onClick={() => scrollToChallenge(idx)}
                  style={{
                    width: activeChallengeIdx === idx ? '22px' : '7px',
                    height: '7px',
                    minWidth: 0,
                    minHeight: 0,
                    padding: 0,
                    borderRadius: '999px',
                    border: 'none',
                    background: activeChallengeIdx === idx ? item.accent : 'rgba(17, 19, 24, 0.16)',
                    cursor: 'pointer',
                    transition: 'width 0.22s ease, background 0.22s ease'
                  }}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 3: TWO WHITE-LABEL MOBILE JOURNEYS (WITH VISUALS)
           ============================================================ */}
        <section
          style={{
            padding: 'clamp(3.75rem, 7vw, 5.5rem) 20px',
            borderTop: '1px solid rgba(17, 19, 24, 0.08)',
            borderBottom: '1px solid rgba(17, 19, 24, 0.08)'
          }}
        >
          <div style={{ maxWidth: '1120px', margin: '0 auto' }}>
            <div style={{ maxWidth: '760px', marginBottom: '40px' }}>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: '#4F46E5',
                  display: 'block',
                  marginBottom: '10px'
                }}
              >
                White-Label Platform
              </span>
              <h2
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: 'clamp(1.9rem, 3.4vw, 2.75rem)',
                  fontWeight: 600,
                  lineHeight: 1.12,
                  letterSpacing: '-0.02em',
                  color: '#111318',
                  margin: '0 0 14px 0'
                }}
              >
                License either of our two{' '}
                <em style={{ fontStyle: 'italic', color: '#E11D74' }}>mobile-first journeys</em>
              </h2>
              <p
                style={{
                  fontSize: '1rem',
                  color: '#374151',
                  lineHeight: 1.6,
                  margin: 0
                }}
              >
                Deploy under your own brand across paid social, email, QR codes and your booking site. Become your own creator without building custom mobile tech from scratch.
              </p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '24px'
              }}
            >
              {/* JOURNEY 1: VIBE MATCH */}
              <article
                style={{
                  background: '#FFFFFF',
                  border: '1px solid rgba(17, 19, 24, 0.08)',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: '0 10px 30px rgba(17, 19, 24, 0.06)'
                }}
              >
                {/* Live Split Visual Preview */}
                <div
                  style={{
                    position: 'relative',
                    height: '290px',
                    background: '#E5E7EB',
                    display: 'grid',
                    gridTemplateRows: '1fr 1fr',
                    gap: '2px'
                  }}
                >
                  <div style={{ position: 'relative', overflow: 'hidden' }}>
                    <img
                      src="/media/southbank/pull-misty-morning.jpg?v=2"
                      alt="Vibe Match Option A: Quiet sunlit riverside morning"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(180deg, rgba(17,19,24,0.08) 0%, rgba(17,19,24,0.12) 45%, rgba(17,19,24,0.78) 100%)'
                      }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        top: '14px',
                        left: '14px',
                        fontSize: '10px',
                        fontWeight: 700,
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: '#111318',
                        background: 'rgba(255, 255, 255, 0.92)',
                        padding: '4px 10px',
                        borderRadius: '999px',
                        backdropFilter: 'blur(8px)'
                      }}
                    >
                      WHITE-LABEL · 20s MATCH
                    </span>
                    <span
                      style={{
                        position: 'absolute',
                        bottom: '12px',
                        left: '16px',
                        fontSize: '13px',
                        fontWeight: 600,
                        color: '#ffffff'
                      }}
                    >
                      Sunlit 8:30am Riverside
                    </span>
                  </div>

                  <div style={{ position: 'relative', overflow: 'hidden' }}>
                    <img
                      src="/media/southbank/pull-rooftop-buzz.jpg?v=2"
                      alt="Vibe Match Option B: Candlelit rooftop dusk"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(180deg, rgba(17,19,24,0.08) 0%, rgba(17,19,24,0.78) 100%)'
                      }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        bottom: '12px',
                        left: '16px',
                        fontSize: '13px',
                        fontWeight: 600,
                        color: '#ffffff'
                      }}
                    >
                      Golden Hour Roof &amp; Views
                    </span>
                  </div>

                  {/* Centred VS Badge */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: '38px',
                      height: '38px',
                      borderRadius: '50%',
                      background: '#FFFFFF',
                      border: '1px solid rgba(17, 19, 24, 0.14)',
                      color: '#111318',
                      fontSize: '11px',
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 8px 20px rgba(17, 19, 24, 0.24)'
                    }}
                  >
                    VS
                  </div>
                </div>

                {/* Copy & CTA */}
                <div style={{ padding: '26px', display: 'flex', flexDirection: 'column', gap: '16px', flex: 1, justifyContent: 'space-between' }}>
                  <div>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 700,
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        color: '#4F46E5'
                      }}
                    >
                      Journey 01
                    </span>
                    <h3
                      style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                        fontSize: '1.75rem',
                        fontWeight: 600,
                        color: '#111318',
                        margin: '6px 0 10px 0'
                      }}
                    >
                      Vibe Match
                    </h3>
                    <p
                      style={{
                        fontSize: '0.94rem',
                        color: '#374151',
                        lineHeight: 1.6,
                        margin: 0
                      }}
                    >
                      A 20-second visual duel built for mobile. Guests tap through real local trade-offs to reveal their ideal neighbourhood rhythm, matched room or suite, curated local gems and tailored upsells.
                    </p>
                  </div>

                  <div style={{ paddingTop: '14px', borderTop: '1px solid rgba(17, 19, 24, 0.08)' }}>
                    <Link
                      to="/vibe-match/south-bank?autostart=1&ref=partner_card"
                      style={{
                        fontSize: '0.9rem',
                        fontWeight: 700,
                        color: '#4F46E5',
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                    >
                      <span>Experience Vibe Match live</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>

              {/* JOURNEY 2: VIBE WALK */}
              <article
                style={{
                  background: '#FFFFFF',
                  border: '1px solid rgba(17, 19, 24, 0.08)',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: '0 10px 30px rgba(17, 19, 24, 0.06)'
                }}
              >
                {/* Live Vibe Walk Visual Preview */}
                <div style={{ position: 'relative', height: '290px', background: '#E5E7EB', overflow: 'hidden' }}>
                  <img
                    src="/media/southbank/teleport/sea-containers_experience_5_preview.jpg"
                    alt="Vibe Walk interactive preview: Leake Street Arches and Sea Containers South Bank"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(180deg, rgba(17,19,24,0.06) 0%, rgba(17,19,24,0.12) 45%, rgba(17,19,24,0.82) 100%)'
                    }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      top: '14px',
                      left: '14px',
                      fontSize: '10px',
                      fontWeight: 700,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: '#111318',
                      background: 'rgba(255, 255, 255, 0.92)',
                      padding: '4px 10px',
                      borderRadius: '999px',
                      backdropFilter: 'blur(8px)'
                    }}
                  >
                    WHITE-LABEL · INTERACTIVE WALK
                  </span>

                  {/* Mini Stop Strip Preview */}
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '14px',
                      left: '14px',
                      right: '14px',
                      display: 'flex',
                      gap: '8px',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      background: 'rgba(255, 255, 255, 0.94)',
                      border: '1px solid rgba(17, 19, 24, 0.1)',
                      borderRadius: '14px',
                      padding: '10px 12px',
                      backdropFilter: 'blur(10px)'
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', color: '#4F46E5', textTransform: 'uppercase' }}>
                        5 Stops · Hotel + Street
                      </div>
                      <div style={{ fontSize: '13px', fontWeight: 700, color: '#111318', marginTop: '2px' }}>
                        Sea Containers &amp; Leake Street Arches
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 700,
                        background: 'linear-gradient(135deg, #FF5733 0%, #E11D74 52%, #4F46E5 100%)',
                        color: '#FFFFFF',
                        padding: '6px 11px',
                        borderRadius: '999px',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      Explore ↗
                    </span>
                  </div>
                </div>

                {/* Copy & CTA */}
                <div style={{ padding: '26px', display: 'flex', flexDirection: 'column', gap: '16px', flex: 1, justifyContent: 'space-between' }}>
                  <div>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 700,
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        color: '#E11D74'
                      }}
                    >
                      Journey 02
                    </span>
                    <h3
                      style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                        fontSize: '1.75rem',
                        fontWeight: 600,
                        color: '#111318',
                        margin: '6px 0 10px 0'
                      }}
                    >
                      Vibe Walk
                    </h3>
                    <p
                      style={{
                        fontSize: '0.94rem',
                        color: '#374151',
                        lineHeight: 1.6,
                        margin: 0
                      }}
                    >
                      Let guests step inside your property, ship or surrounding neighbourhood before they book. Pair your standout rooms, lobbies and rooftops with real local stops to build pre-booking confidence.
                    </p>
                  </div>

                  <div style={{ paddingTop: '14px', borderTop: '1px solid rgba(17, 19, 24, 0.08)' }}>
                    <a
                      href="/play/sea-containers"
                      style={{
                        fontSize: '0.9rem',
                        fontWeight: 700,
                        color: '#E11D74',
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                    >
                      <span>Experience Vibe Walk live</span>
                      <ArrowRight size={15} />
                    </a>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 4: BECOME YOUR OWN CREATOR (5 COMMERCIAL OUTCOMES CAROUSEL)
           ============================================================ */}
        <section style={{ padding: 'clamp(3.25rem, 6vw, 4.75rem) 20px' }}>
          <div style={{ maxWidth: '1120px', margin: '0 auto' }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: '16px',
                marginBottom: '28px'
              }}
            >
              <div style={{ maxWidth: '760px' }}>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: '#059669',
                    display: 'block',
                    marginBottom: '10px'
                  }}
                >
                  Become Your Own Creator
                </span>
                <h2
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: 'clamp(1.9rem, 3.4vw, 2.75rem)',
                    fontWeight: 600,
                    lineHeight: 1.12,
                    letterSpacing: '-0.02em',
                    color: '#111318',
                    margin: 0
                  }}
                >
                  Promote your brand across every channel{' '}
                  <em style={{ fontStyle: 'italic', color: '#4F46E5' }}>and convert direct</em>
                </h2>
              </div>

              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <button
                  type="button"
                  aria-label="Previous outcome"
                  onClick={() => scrollRail(outcomesRailRef, -1)}
                  style={{
                    width: '40px',
                    height: '40px',
                    minWidth: '40px',
                    minHeight: '40px',
                    padding: 0,
                    borderRadius: '50%',
                    border: '1px solid #D1D5DB',
                    background: '#FFFFFF',
                    color: '#111318',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 2px 8px rgba(17, 19, 24, 0.05)'
                  }}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  aria-label="Next outcome"
                  onClick={() => scrollRail(outcomesRailRef, 1)}
                  style={{
                    width: '40px',
                    height: '40px',
                    minWidth: '40px',
                    minHeight: '40px',
                    padding: 0,
                    borderRadius: '50%',
                    border: '1px solid #D1D5DB',
                    background: '#FFFFFF',
                    color: '#111318',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 2px 8px rgba(17, 19, 24, 0.05)'
                  }}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            <div
              ref={outcomesRailRef}
              onScroll={() => handleRailScroll(outcomesRailRef, COMMERCIAL_OUTCOMES.length, setActiveOutcomeIdx)}
              className="partner-challenges-rail"
              style={{
                display: 'flex',
                gap: '18px',
                overflowX: 'auto',
                scrollSnapType: 'x mandatory',
                WebkitOverflowScrolling: 'touch',
                scrollbarWidth: 'none',
                paddingBottom: '8px'
              }}
            >
              {COMMERCIAL_OUTCOMES.map((item) => (
                <div
                  key={item.num}
                  style={{
                    flex: '0 0 clamp(275px, 78vw, 332px)',
                    scrollSnapAlign: 'start',
                    background: '#FFFFFF',
                    border: '1px solid rgba(17, 19, 24, 0.08)',
                    borderTop: `3px solid ${item.accent}`,
                    borderRadius: '20px',
                    padding: '26px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-start',
                    boxShadow: '0 10px 30px rgba(17, 19, 24, 0.05)'
                  }}
                >
                  <div
                    style={{
                      fontSize: '12px',
                      fontWeight: 800,
                      letterSpacing: '0.14em',
                      color: item.accent,
                      marginBottom: '14px'
                    }}
                  >
                    {item.num}
                  </div>
                  <h3
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontSize: '1.25rem',
                      fontWeight: 600,
                      color: '#111318',
                      margin: '0 0 10px 0',
                      lineHeight: 1.25
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.92rem',
                      color: '#374151',
                      lineHeight: 1.6,
                      margin: 0
                    }}
                  >
                    {item.body}
                  </p>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '18px' }}>
              {COMMERCIAL_OUTCOMES.map((item, idx) => (
                <button
                  key={item.num}
                  type="button"
                  aria-label={`View outcome ${item.num}`}
                  onClick={() => scrollToCard(outcomesRailRef, idx, setActiveOutcomeIdx)}
                  style={{
                    width: activeOutcomeIdx === idx ? '22px' : '7px',
                    height: '7px',
                    minWidth: 0,
                    minHeight: 0,
                    padding: 0,
                    borderRadius: '999px',
                    border: 'none',
                    background: activeOutcomeIdx === idx ? item.accent : 'rgba(17, 19, 24, 0.16)',
                    cursor: 'pointer',
                    transition: 'width 0.22s ease, background 0.22s ease'
                  }}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 5: BUSINESS INTELLIGENCE + DEDICATED DMO TRACK
           ============================================================ */}
        <section
          style={{
            padding: 'clamp(3.75rem, 7vw, 5.5rem) 20px',
            borderTop: '1px solid rgba(17, 19, 24, 0.08)',
            borderBottom: '1px solid rgba(17, 19, 24, 0.08)'
          }}
        >
          <div
            style={{
              maxWidth: '1120px',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '24px'
            }}
          >
            {/* BUSINESS INTELLIGENCE */}
            <div
              style={{
                background: '#FFFFFF',
                border: '1px solid rgba(17, 19, 24, 0.08)',
                borderTop: '3px solid #FF5733',
                borderRadius: '24px',
                padding: 'clamp(26px, 4vw, 36px)',
                boxShadow: '0 10px 30px rgba(17, 19, 24, 0.05)'
              }}
            >
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: '#FF5733',
                  display: 'block',
                  marginBottom: '10px'
                }}
              >
                Atmosvibe Intelligence
              </span>
              <h2
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: 'clamp(1.65rem, 2.8vw, 2.15rem)',
                  fontWeight: 600,
                  lineHeight: 1.15,
                  color: '#111318',
                  margin: '0 0 22px 0'
                }}
              >
                Actionable business intelligence from every match
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                {BI_SIGNALS.map((sig) => (
                  <div
                    key={sig.title}
                    style={{
                      paddingBottom: '16px',
                      borderBottom: '1px solid rgba(17, 19, 24, 0.07)'
                    }}
                  >
                    <div
                      style={{
                        fontSize: '0.98rem',
                        fontWeight: 700,
                        color: '#111318',
                        marginBottom: '4px'
                      }}
                    >
                      {sig.title}
                    </div>
                    <p
                      style={{
                        fontSize: '0.9rem',
                        color: '#374151',
                        lineHeight: 1.55,
                        margin: 0
                      }}
                    >
                      {sig.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* FOR DMOS: DISPERSION & DATA */}
            <div
              style={{
                background: '#ECFDF5',
                border: '1px solid #6EE7B7',
                borderTop: '3px solid #059669',
                borderRadius: '24px',
                padding: 'clamp(26px, 4vw, 36px)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '24px',
                boxShadow: '0 10px 30px rgba(5, 150, 105, 0.06)'
              }}
            >
              <div>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: '#059669',
                    display: 'block',
                    marginBottom: '10px'
                  }}
                >
                  For DMOs &amp; Tourism Boards
                </span>
                <h2
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: 'clamp(1.65rem, 2.8vw, 2.15rem)',
                    fontWeight: 600,
                    lineHeight: 1.15,
                    color: '#111318',
                    margin: '0 0 16px 0'
                  }}
                >
                  Built for visitor dispersion{' '}
                  <em style={{ fontStyle: 'italic', color: '#059669' }}>and destination data</em>
                </h2>
                <p
                  style={{
                    fontSize: '0.94rem',
                    color: '#065F46',
                    lineHeight: 1.65,
                    margin: '0 0 20px 0'
                  }}
                >
                  Standard travel guides and AI answers funnel visitors into the same two crowded streets. Travelvrse helps DMOs spread footfall into adjacent neighbourhoods and independent local businesses while capturing real pre-arrival demand data.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {[
                    'Guide visitors beyond bottleneck landmarks into emerging neighbourhoods and quieter times of day',
                    'Showcase independent makers, pubs, galleries and boutique stays alongside flagship attractions',
                    'Capture live first-party mood, pace and neighbourhood demand data to guide campaigns and funding bids'
                  ].map((point) => (
                    <div key={point} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                      <Check size={16} style={{ color: '#059669', flexShrink: 0, marginTop: '3px' }} />
                      <span style={{ fontSize: '0.9rem', color: '#065F46', lineHeight: 1.55 }}>
                        {point}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ paddingTop: '16px', borderTop: '1px solid #A7F3D0' }}>
                <a
                  href="#partner-signup"
                  style={{
                    fontSize: '0.9rem',
                    fontWeight: 700,
                    color: '#059669',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <span>Discuss a DMO pilot</span>
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 6: PARTNER SIGN-UP FORM (BOTTOM CTA)
           ============================================================ */}
        <section id="partner-signup" style={{ padding: 'clamp(4rem, 7.5vw, 6rem) 20px' }}>
          <div
            style={{
              maxWidth: '1120px',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '44px',
              alignItems: 'start'
            }}
          >
            <div>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: '#4F46E5',
                  display: 'block',
                  marginBottom: '10px'
                }}
              >
                Partner With Travelvrse
              </span>
              <h2
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: 'clamp(2rem, 3.6vw, 2.9rem)',
                  fontWeight: 600,
                  lineHeight: 1.1,
                  letterSpacing: '-0.02em',
                  color: '#111318',
                  margin: '0 0 18px 0'
                }}
              >
                Sign up to become a{' '}
                <em style={{ fontStyle: 'italic', color: '#E11D74' }}>launch partner</em>
              </h2>
              <p
                style={{
                  fontSize: '0.98rem',
                  color: '#374151',
                  lineHeight: 1.65,
                  margin: '0 0 26px 0',
                  maxWidth: '480px'
                }}
              >
                Tell us a little about your hotel, tour or cruise brand or destination. Our partnerships team will reply within 24 hours with a tailored walkthrough and white-label preview.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  'White-label Vibe Match and Vibe Walk configured for your brand',
                  'Direct booking and room or excursion upsell links built in',
                  'Atmosvibe intent and neighbourhood benchmarking dashboard'
                ].map((line) => (
                  <div key={line} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Check size={15} style={{ color: '#059669', flexShrink: 0 }} />
                    <span style={{ fontSize: '0.9rem', color: '#374151', fontWeight: 500 }}>{line}</span>
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                background: '#FFFFFF',
                border: '1px solid rgba(17, 19, 24, 0.08)',
                borderTop: '3px solid #4F46E5',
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
                      color: '#4F46E5',
                      marginBottom: '8px'
                    }}
                  >
                    Applications Open · Partner Cohort
                  </div>
                  <h3
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontSize: '1.75rem',
                      fontWeight: 600,
                      color: '#111318',
                      margin: '0 0 6px 0'
                    }}
                  >
                    Become a Partner
                  </h3>
                  <p
                    style={{
                      fontSize: '0.9rem',
                      color: '#4B5563',
                      margin: '0 0 22px 0'
                    }}
                  >
                    Fill out the form below and our team will be in touch.
                  </p>

                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px' }}>
                      <input type="text" name="firstName" placeholder="First Name" required style={inputStyle} />
                      <input type="text" name="lastName" placeholder="Last Name" required style={inputStyle} />
                    </div>
                    <input type="email" name="email" placeholder="Work Email" required style={inputStyle} />
                    <input type="text" name="company" placeholder="Brand, Hotel or Destination Name" required style={inputStyle} />
                    <select name="propertyType" required style={{ ...inputStyle, background: '#F9FAFB', color: '#111318' }}>
                      <option value="">Organisation Type</option>
                      <option value="hotels">Hotel / Resort</option>
                      <option value="tour-operator">Tour Operator</option>
                      <option value="cruise">Cruise Line</option>
                      <option value="dmo">DMO / Tourism Board</option>
                      <option value="landmark">Attraction / Landmark</option>
                    </select>
                    <select name="journeyInterest" style={{ ...inputStyle, background: '#F9FAFB', color: '#111318' }}>
                      <option value="">Interested In (Optional)</option>
                      <option value="vibe-match">White-Label Vibe Match</option>
                      <option value="vibe-walk">White-Label Vibe Walk</option>
                      <option value="both-plus-bi">Both Journeys + Business Intelligence</option>
                      <option value="dmo-dispersion">DMO Dispersion &amp; Data Pilot</option>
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
                      <span>{loading ? 'Sending...' : 'Sign Up as Partner'}</span>
                      <ArrowRight size={16} />
                    </button>
                  </form>
                </>
              ) : (
                <div style={{ textAlign: 'center', padding: '2.5rem 0' }}>
                  <h3
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontSize: '1.9rem',
                      fontWeight: 600,
                      color: '#111318',
                      marginBottom: '12px'
                    }}
                  >
                    Thank you for registering
                  </h3>
                  <p style={{ color: '#4B5563', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>
                    Your enquiry has been received. Our partnerships team will be in touch within 24 hours.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 7: COMPACT COLLAPSIBLE B2B BUYER FAQ (SEO & GEO)
           ============================================================ */}
        <section
          style={{
            padding: '0 20px clamp(4rem, 7vw, 5.5rem) 20px',
            borderTop: '1px solid rgba(17, 19, 24, 0.08)'
          }}
        >
          <div style={{ maxWidth: '1120px', margin: '0 auto', paddingTop: 'clamp(3rem, 5vw, 4rem)' }}>
            <span
              style={{
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: '#4F46E5',
                display: 'block',
                marginBottom: '8px'
              }}
            >
              Partner FAQ
            </span>
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)',
                fontWeight: 600,
                color: '#111318',
                margin: '0 0 22px 0'
              }}
            >
              Common questions from travel brands &amp; DMOs
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {PARTNER_FAQS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={item.q}
                    style={{
                      background: '#FFFFFF',
                      border: '1px solid rgba(17, 19, 24, 0.08)',
                      borderRadius: '14px',
                      padding: '15px 18px',
                      boxShadow: '0 4px 14px rgba(17, 19, 24, 0.04)'
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                      style={{
                        width: '100%',
                        minHeight: 0,
                        background: 'transparent',
                        border: 'none',
                        color: '#111318',
                        textAlign: 'left',
                        fontSize: '0.96rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '14px',
                        padding: 0
                      }}
                    >
                      <span>{item.q}</span>
                      <span style={{ color: '#4F46E5', fontSize: '1.1rem', flexShrink: 0, fontWeight: 700 }}>
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && (
                      <p
                        style={{
                          margin: '10px 0 0 0',
                          fontSize: '0.92rem',
                          color: '#374151',
                          lineHeight: 1.65
                        }}
                      >
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </Layout>
  );
};

export default PartnerPage;
