import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import Footer from '../components/Footer';
import { Helmet } from 'react-helmet-async';
import {
  ArrowRight,
  BarChart3,
  Building2,
  CalendarCheck,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Flame,
  Images,
  Layers,
  Map,
  MapPin,
  Search,
  Smartphone,
  Sparkles,
  TrendingUp,
  Zap
} from 'lucide-react';
import './PartnerPage.css';

const CHALLENGES = [
  {
    num: '01',
    icon: Smartphone,
    title: 'Low mobile conversion rates',
    body: 'Over 60% of travel starts on mobile, yet direct conversion for non-OTA travel brands remains tiny compared to desktop.'
  },
  {
    num: '02',
    icon: MapPin,
    title: 'Neighbourhoods come before rooms',
    body: 'Travellers research the neighbourhood and experiences they want to have first, then choose the hotel, cruise or tour that fits.'
  },
  {
    num: '03',
    icon: Sparkles,
    title: 'AI defaults to the biggest brands',
    body: 'AI answers repeat OTAs, big chains and crowded spots. Specific local content helps distinctive brands stand out for the right trips.'
  },
  {
    num: '04',
    icon: Layers,
    title: 'Next-Gen expects interactivity',
    body: 'Modern travellers scroll straight past static room grids and text lists. They expect fast, visual, interactive discovery built for a phone screen.'
  },
  {
    num: '05',
    icon: Compass,
    title: 'No personalisation or atmosphere intent',
    body: 'Brands show every visitor the same generic page because they lack pre-booking data on the atmosphere, pace and experiences guests actually want.'
  }
];

const COMMERCIAL_OUTCOMES = [
  {
    num: '01',
    icon: Zap,
    title: 'Close the mobile conversion gap',
    body: 'Turn short mobile visits into active two-way discovery instead of bounce traffic.'
  },
  {
    num: '02',
    icon: CalendarCheck,
    title: 'Drive direct bookings',
    body: 'Convert matched guests straight inside your white-label journey on a simple licence fee, without OTA commissions.'
  },
  {
    num: '03',
    icon: TrendingUp,
    title: 'Upsell rooms, experiences and tours',
    body: 'Recommend the right room category, dining table, spa slot or excursion based on each guest\'s Vibe Match.'
  },
  {
    num: '04',
    icon: Images,
    title: 'Showcase your strongest visuals dynamically',
    body: 'Lead with the photography and scenes that match what each individual traveller cares about most.'
  },
  {
    num: '05',
    icon: Search,
    title: 'Get found in local search & AI',
    body: 'Anchor your brand as the local gateway for search and AI recommendations.'
  }
];

const BI_SIGNALS = [
  {
    icon: Compass,
    title: 'Travel intent',
    body: 'See which moods, trip styles and experience combinations travellers choose before they book.'
  },
  {
    icon: Flame,
    title: 'What\'s vibing locally',
    body: 'Track which local gems, times of day and neighbourhood angles pull the strongest engagement.'
  },
  {
    icon: BarChart3,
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
    const cardStep = Math.min(344, rail.clientWidth * 0.85);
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
    const step = rail.children[0].offsetWidth + 24;
    const idx = Math.round(rail.scrollLeft / Math.max(1, step));
    setIdx(Math.max(0, Math.min(count - 1, idx)));
  };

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
    } catch {
      alert('Connection error. Please try again later.');
    } finally {
      setLoading(false);
    }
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
        <meta property="og:image" content="https://www.travelvrse.com/media/southbank/southbank-hero-sunlit.jpg?v=3" />
        <link rel="canonical" href="https://www.travelvrse.com/partner" />
        <script type="application/ld+json">{JSON.stringify(PARTNER_JSON_LD)}</script>
      </Helmet>

      <div className="prtn-page">
        {/* ============================================================
            SECTION 1: CLEAN 2-COLUMN HERO ON PURE WHITE
           ============================================================ */}
        <section className="prtn-hero">
          <div className="prtn-container prtn-hero-grid">
            {/* LEFT COLUMN: EDITORIAL HEADLINE + HAIRLINE ICON TRACKS + CTAs */}
            <div>
              <div className="prtn-eyebrow">
                <span>For Travel Brands &amp; DMOs</span>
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
                White-label mobile discovery{' '}
                <em style={{ fontStyle: 'italic', color: '#E11D74', fontWeight: 600 }}>
                  for travel brands &amp; DMOs
                </em>
              </h1>

              <div className="prtn-tracks">
                <div className="prtn-track-row">
                  <span className="prtn-track-icon" aria-hidden="true">
                    <Building2 size={17} strokeWidth={1.85} />
                  </span>
                  <div>
                    <div style={{ fontSize: '0.96rem', fontWeight: 700, color: '#222222', marginBottom: '2px' }}>
                      Hotels, cruise &amp; tour brands
                    </div>
                    <div style={{ fontSize: '0.92rem', color: '#6A6A6A', lineHeight: 1.55 }}>
                      Personalisation, higher mobile conversion and AI visibility.
                    </div>
                  </div>
                </div>

                <div className="prtn-track-row">
                  <span className="prtn-track-icon" aria-hidden="true">
                    <Map size={17} strokeWidth={1.85} />
                  </span>
                  <div>
                    <div style={{ fontSize: '0.96rem', fontWeight: 700, color: '#222222', marginBottom: '2px' }}>
                      DMOs &amp; tourism boards
                    </div>
                    <div style={{ fontSize: '0.92rem', color: '#6A6A6A', lineHeight: 1.55 }}>
                      Visitor dispersion and live first-party destination data.
                    </div>
                  </div>
                </div>
              </div>

              <div className="prtn-cta-row">
                <a href="#partner-signup" className="prtn-btn-primary">
                  <span>Become a Partner</span>
                  <ArrowRight size={16} />
                </a>
                <Link
                  to="/vibe-match/south-bank?autostart=1&ref=partner_hero"
                  className="prtn-btn-secondary"
                >
                  <span>Try Vibe Match Live</span>
                </Link>
              </div>
            </div>

            {/* RIGHT COLUMN: BRUSHED TITANIUM MOBILE WHITE-LABEL PREVIEW */}
            <div style={{ display: 'flex', justifyContent: 'center', position: 'relative', padding: '4px 0' }}>
              <div className="prtn-iphone-chassis" aria-label="White-label mobile Vibe Match preview">
                <div className="prtn-iphone-screen">
                  {/* Dynamic Island + White-Label Brand Status Pill */}
                  <div className="prtn-iphone-island">
                    <span
                      style={{
                        fontSize: '9.5px',
                        fontWeight: 800,
                        letterSpacing: '0.1em',
                        color: '#f8fafc',
                        textTransform: 'uppercase',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      Your Brand
                    </span>
                    <span
                      style={{
                        fontSize: '8.5px',
                        fontWeight: 800,
                        letterSpacing: '0.06em',
                        color: '#06120e',
                        background: '#6ee7b7',
                        padding: '2px 7px',
                        borderRadius: '999px',
                        textTransform: 'uppercase',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      White-Label
                    </span>
                  </div>

                  {/* OLED Content Container */}
                  <div
                    style={{
                      flex: 1,
                      padding: '48px 10px 20px 10px',
                      boxSizing: 'border-box',
                      display: 'flex',
                      flexDirection: 'column',
                      background: '#080d16',
                      minHeight: 0
                    }}
                  >
                    {/* Header Strip + 4-Beat Progress */}
                    <div style={{ flexShrink: 0, padding: '2px 4px 10px 4px' }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '8px',
                          marginBottom: '7px'
                        }}
                      >
                        <span
                          style={{
                            fontSize: '10px',
                            fontWeight: 700,
                            letterSpacing: '0.07em',
                            textTransform: 'uppercase',
                            color: 'rgba(226, 232, 240, 0.8)'
                          }}
                        >
                          Richmond · Beat 01
                        </span>
                        <div style={{ display: 'flex', alignItems: 'center', flex: 1, maxWidth: '126px' }}>
                          {[1, 2, 3, 4].map((num, idx) => {
                            const isActive = idx === 0;
                            return (
                              <React.Fragment key={num}>
                                <div
                                  style={{
                                    width: isActive ? '18px' : '15px',
                                    height: isActive ? '18px' : '15px',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '9px',
                                    fontWeight: 800,
                                    background: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.08)',
                                    color: isActive ? '#04101d' : 'rgba(255, 255, 255, 0.45)',
                                    border: isActive
                                      ? '1.5px solid rgba(56, 189, 248, 0.7)'
                                      : '1px solid rgba(255, 255, 255, 0.16)'
                                  }}
                                >
                                  {num}
                                </div>
                                {idx < 3 && (
                                  <div
                                    style={{
                                      flex: 1,
                                      height: '2px',
                                      margin: '0 3px',
                                      background: 'rgba(255, 255, 255, 0.16)'
                                    }}
                                  />
                                )}
                              </React.Fragment>
                            );
                          })}
                        </div>
                      </div>
                      <div
                        style={{
                          fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                          fontSize: '14.5px',
                          fontWeight: 700,
                          color: '#ffffff',
                          lineHeight: 1.25
                        }}
                      >
                        Which pace of stay feels like you?
                      </div>
                    </div>

                    {/* Interactive Crisp Visual Duel Plates */}
                    <div
                      className="prtn-iphone-duel"
                      style={{
                        position: 'relative',
                        flex: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                        minHeight: 0
                      }}
                    >
                      <Link
                        to="/vibe-match/richmond?autostart=1&ref=partner_phone"
                        className="prtn-iphone-plate"
                      >
                        <img
                          src="/media/london/richmond/b2-right.jpg"
                          alt="White-label Vibe Match Richmond Hill and Thames golden meadows option"
                          style={{ objectPosition: 'left center' }}
                        />
                        <div
                          style={{
                            position: 'absolute',
                            inset: 0,
                            background: 'linear-gradient(180deg, rgba(5,8,15,0.04) 0%, transparent 50%, rgba(5,8,15,0.72) 100%)'
                          }}
                        />
                        <div
                          style={{
                            position: 'absolute',
                            inset: '10px 12px 11px 12px',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            pointerEvents: 'none'
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span
                              style={{
                                fontSize: '9.5px',
                                fontWeight: 700,
                                color: '#ffffff',
                                background: 'rgba(8, 12, 20, 0.52)',
                                border: '1px solid rgba(255, 255, 255, 0.18)',
                                padding: '3px 8px',
                                borderRadius: '999px',
                                backdropFilter: 'blur(8px)'
                              }}
                            >
                              Iconic · Hilltop View
                            </span>
                            <span
                              className="prtn-iphone-pick"
                              style={{
                                fontSize: '10px',
                                fontWeight: 700,
                                color: '#04101d',
                                background: '#ffffff',
                                padding: '2px 8px',
                                borderRadius: '999px'
                              }}
                            >
                              Try →
                            </span>
                          </div>
                          <div>
                            <div
                              style={{
                                fontFamily: "'Plus Jakarta Sans', sans-serif",
                                fontSize: '16px',
                                fontWeight: 700,
                                color: '#ffffff',
                                lineHeight: 1.15
                              }}
                            >
                              Richmond Hill &amp; Thames
                            </div>
                            <div style={{ fontSize: '11px', color: 'rgba(241, 245, 249, 0.92)', marginTop: '2px' }}>
                              Golden meadows, river bends &amp; hilltop views
                            </div>
                          </div>
                        </div>
                      </Link>

                      <span
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          top: '50%',
                          left: '50%',
                          transform: 'translate(-50%, -50%)',
                          zIndex: 10,
                          width: '32px',
                          height: '32px',
                          borderRadius: '50%',
                          background: '#0b1322',
                          border: '1.5px solid rgba(56, 189, 248, 0.52)',
                          color: '#ffffff',
                          fontSize: '10px',
                          fontWeight: 800,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          pointerEvents: 'none',
                          boxShadow: '0 4px 14px rgba(0, 0, 0, 0.65)'
                        }}
                      >
                        VS
                      </span>

                      <Link
                        to="/vibe-match/richmond?autostart=1&ref=partner_phone"
                        className="prtn-iphone-plate"
                      >
                        <img
                          src="/media/london/richmond/brewers-lane-tw9.jpg"
                          alt="White-label Vibe Match Richmond Georgian blossom lane option"
                        />
                        <div
                          style={{
                            position: 'absolute',
                            inset: 0,
                            background: 'linear-gradient(180deg, rgba(5,8,15,0.04) 0%, transparent 50%, rgba(5,8,15,0.72) 100%)'
                          }}
                        />
                        <div
                          style={{
                            position: 'absolute',
                            inset: '10px 12px 11px 12px',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            pointerEvents: 'none'
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span
                              style={{
                                fontSize: '9.5px',
                                fontWeight: 700,
                                color: '#ffffff',
                                background: 'rgba(8, 12, 20, 0.52)',
                                border: '1px solid rgba(255, 255, 255, 0.18)',
                                padding: '3px 8px',
                                borderRadius: '999px',
                                backdropFilter: 'blur(8px)'
                              }}
                            >
                              Insider · Village Lane
                            </span>
                            <span
                              className="prtn-iphone-pick"
                              style={{
                                fontSize: '10px',
                                fontWeight: 700,
                                color: '#04101d',
                                background: '#ffffff',
                                padding: '2px 8px',
                                borderRadius: '999px'
                              }}
                            >
                              Try →
                            </span>
                          </div>
                          <div>
                            <div
                              style={{
                                fontFamily: "'Plus Jakarta Sans', sans-serif",
                                fontSize: '16px',
                                fontWeight: 700,
                                color: '#ffffff',
                                lineHeight: 1.15
                              }}
                            >
                              Georgian Blossom Lanes
                            </div>
                            <div style={{ fontSize: '11px', color: 'rgba(241, 245, 249, 0.92)', marginTop: '2px' }}>
                              Brewers Lane boutiques &amp; independent cafés
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>

                    {/* Bottom Live Intent Signal Strip */}
                    <div style={{ paddingTop: '9px', flexShrink: 0 }}>
                      <div
                        style={{
                          background: '#111827',
                          border: '1px solid rgba(255, 255, 255, 0.12)',
                          borderRadius: '12px',
                          padding: '8px 11px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '8px'
                        }}
                      >
                        <div>
                          <div
                            style={{
                              fontSize: '8.5px',
                              fontWeight: 700,
                              letterSpacing: '0.1em',
                              textTransform: 'uppercase',
                              color: '#7dd3fc'
                            }}
                          >
                            Intent Captured
                          </div>
                          <div style={{ fontSize: '11px', fontWeight: 700, color: '#ffffff', marginTop: '1px' }}>
                            Matched Stay · Room Upsell · Local Gem
                          </div>
                        </div>
                        <span
                          style={{
                            width: '8px',
                            height: '8px',
                            borderRadius: '50%',
                            background: '#34d399',
                            boxShadow: '0 0 8px rgba(52, 211, 153, 0.85)',
                            flexShrink: 0
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Bottom iOS Home Indicator */}
                  <div className="prtn-iphone-home-bar" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 2: CHALLENGES FACING DIRECT TRAVEL BRANDS (BORDERLESS RAIL)
           ============================================================ */}
        <section className="prtn-section">
          <div className="prtn-container">
            <div className="prtn-rail-header">
              <div style={{ maxWidth: '720px' }}>
                <div className="prtn-eyebrow" style={{ marginBottom: '10px' }}>
                  The Opportunity Gap
                </div>
                <h2 className="prtn-h2">
                  Why direct travel brands lose mobile travellers
                </h2>
                <p className="prtn-lead">
                  Most travel journeys start on a phone, yet booking journeys still open with desktop filters and flat room grids.
                </p>
              </div>

              <div className="prtn-arrow-group">
                <button
                  type="button"
                  aria-label="Previous challenge"
                  onClick={() => scrollRail(challengesRailRef, -1)}
                  className="prtn-arrow-btn"
                >
                  <ChevronLeft size={17} />
                </button>
                <button
                  type="button"
                  aria-label="Next challenge"
                  onClick={() => scrollRail(challengesRailRef, 1)}
                  className="prtn-arrow-btn"
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>

            <div
              ref={challengesRailRef}
              onScroll={() => handleRailScroll(challengesRailRef, CHALLENGES.length, setActiveChallengeIdx)}
              className="prtn-rail"
            >
              {CHALLENGES.map((item) => {
                const IconComp = item.icon;
                return (
                  <article key={item.num} className="prtn-rail-item">
                    <div className="prtn-rail-meta">
                      <span className="prtn-rail-icon-wrap" aria-hidden="true">
                        <IconComp size={20} strokeWidth={1.85} />
                      </span>
                      <span className="prtn-rail-num">{item.num}</span>
                    </div>
                    <h3 className="prtn-rail-title">{item.title}</h3>
                    <p className="prtn-rail-body">{item.body}</p>
                  </article>
                );
              })}
            </div>

            <div className="prtn-dots">
              {CHALLENGES.map((item, idx) => (
                <button
                  key={item.num}
                  type="button"
                  aria-label={`View challenge ${item.num}`}
                  onClick={() => scrollToCard(challengesRailRef, idx, setActiveChallengeIdx)}
                  className={`prtn-dot ${activeChallengeIdx === idx ? 'is-active' : ''}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 3: TWO PHOTO-FIRST WHITE-LABEL MOBILE JOURNEYS
           ============================================================ */}
        <section className="prtn-section">
          <div className="prtn-container">
            <div style={{ maxWidth: '720px', marginBottom: '36px' }}>
              <div className="prtn-eyebrow" style={{ marginBottom: '10px' }}>
                White-Label Platform
              </div>
              <h2 className="prtn-h2">
                License either of our two mobile-first journeys
              </h2>
              <p className="prtn-lead">
                Deploy under your own brand across paid social, email, QR codes and your booking site without building custom mobile tech from scratch.
              </p>
            </div>

            <div className="prtn-two-col">
              {/* JOURNEY 01: VIBE MATCH */}
              <article className="prtn-journey">
                <Link
                  to="/vibe-match/copenhagen?autostart=1&ref=partner_card"
                  className="prtn-mobile-stage"
                  aria-label="Open live Copenhagen mobile Vibe Match"
                >
                  <span className="prtn-frosted-pill">White-Label · 20s Match</span>

                  <div className="prtn-stage-stack">
                    {/* Primary Foreground Portrait Mobile Screen (Copenhagen VS Duel) */}
                    <div className="prtn-app-screen is-primary">
                      <div className="prtn-app-statusbar" style={{ color: '#FFFFFF' }}>
                        <span>9:41</span>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                          <span style={{ width: '10px', height: '4px', borderRadius: '999px', background: '#38BDF8' }} />
                          <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'rgba(255,255,255,0.35)' }} />
                          <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'rgba(255,255,255,0.35)' }} />
                          <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'rgba(255,255,255,0.35)' }} />
                        </div>
                      </div>

                      <div style={{ padding: '2px 11px 6px', fontSize: '10.5px', fontWeight: 700, color: '#FFFFFF', letterSpacing: '-0.01em', flexShrink: 0 }}>
                        Copenhagen · Pick your pace
                      </div>

                      <div
                        style={{
                          position: 'relative',
                          flex: 1,
                          minHeight: 0,
                          display: 'grid',
                          gridTemplateRows: '1fr 1fr',
                          gap: '4px',
                          padding: '0 7px'
                        }}
                      >
                        <div style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden' }}>
                          <img
                            src="/media/copenhagen/nyhavn-dawn.jpg"
                            alt="Vibe Match Option A: Copenhagen Nyhavn colourful waterfront"
                            style={{ objectPosition: '50% 44%' }}
                          />
                          <div
                            style={{
                              position: 'absolute',
                              inset: 0,
                              background: 'linear-gradient(180deg, transparent 54%, rgba(5,11,20,0.68) 100%)'
                            }}
                          />
                          <span
                            style={{
                              position: 'absolute',
                              bottom: '8px',
                              left: '10px',
                              fontSize: '10.5px',
                              fontWeight: 700,
                              color: '#FFFFFF'
                            }}
                          >
                            Colourful Waterfront
                          </span>
                        </div>

                        <div style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden' }}>
                          <img
                            src="/media/copenhagen/torvehallerne.jpg"
                            alt="Vibe Match Option B: Copenhagen Torvehallerne artisan food halls and markets"
                            style={{ objectPosition: '78% 42%' }}
                          />
                          <div
                            style={{
                              position: 'absolute',
                              inset: 0,
                              background: 'linear-gradient(180deg, transparent 54%, rgba(5,11,20,0.72) 100%)'
                            }}
                          />
                          <span
                            style={{
                              position: 'absolute',
                              bottom: '8px',
                              left: '10px',
                              fontSize: '10.5px',
                              fontWeight: 700,
                              color: '#FFFFFF'
                            }}
                          >
                            Artisan Food Halls
                          </span>
                        </div>

                        {/* Centered VS Circle */}
                        <div
                          style={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            width: '28px',
                            height: '28px',
                            borderRadius: '50%',
                            background: '#FFFFFF',
                            color: '#222222',
                            fontSize: '9px',
                            fontWeight: 800,
                            letterSpacing: '0.04em',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.32)'
                          }}
                        >
                          VS
                        </div>
                      </div>

                      <div className="prtn-app-homebar" style={{ background: 'rgba(255, 255, 255, 0.36)' }} />
                    </div>

                    {/* Secondary Peeking Result Screen (Crisp White Matched Reveal) */}
                    <div className="prtn-app-screen is-secondary" aria-hidden="true">
                      <div className="prtn-app-statusbar" style={{ color: '#222222' }}>
                        <span>9:41</span>
                        <span
                          style={{
                            fontSize: '7.5px',
                            fontWeight: 800,
                            color: '#047857',
                            background: '#ECFDF5',
                            padding: '2px 6px',
                            borderRadius: '999px'
                          }}
                        >
                          Matched
                        </span>
                      </div>

                      <div style={{ padding: '4px 8px 8px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 0 }}>
                        <div style={{ position: 'relative', height: '112px', borderRadius: '12px', overflow: 'hidden' }}>
                          <img
                            src="/media/copenhagen/latin-quarter.jpg"
                            alt="Matched Copenhagen boutique neighbourhood stay preview"
                          />
                          <span
                            style={{
                              position: 'absolute',
                              top: '6px',
                              right: '6px',
                              fontSize: '8px',
                              fontWeight: 800,
                              color: '#FFFFFF',
                              background: 'rgba(4, 120, 87, 0.92)',
                              padding: '2px 6px',
                              borderRadius: '999px'
                            }}
                          >
                            97% Match
                          </span>
                        </div>

                        <div style={{ padding: '4px 4px 4px 54px', textAlign: 'right' }}>
                          <div style={{ fontSize: '10px', fontWeight: 700, color: '#222222', lineHeight: 1.2 }}>
                            Indre By Stay
                          </div>
                          <div style={{ fontSize: '8px', color: '#6A6A6A', marginTop: '3px', lineHeight: 1.35 }}>
                            Upsell · Local Gems
                          </div>
                        </div>

                        <div
                          style={{
                            alignSelf: 'flex-end',
                            background: '#222222',
                            color: '#FFFFFF',
                            fontSize: '9px',
                            fontWeight: 700,
                            padding: '6px 12px',
                            borderRadius: '999px',
                            textAlign: 'center'
                          }}
                        >
                          Book Direct →
                        </div>
                      </div>

                      <div className="prtn-app-homebar" style={{ background: 'rgba(17, 19, 24, 0.16)' }} />
                    </div>
                  </div>

                  <span className="prtn-stage-cta">Try live ↗</span>
                </Link>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div>
                    <div className="prtn-journey-kicker">Journey 01</div>
                    <h3 className="prtn-journey-title">Vibe Match</h3>
                    <p className="prtn-journey-desc">
                      A 20-second visual duel built for mobile. Guests tap through real local trade-offs to reveal their ideal neighbourhood rhythm, matched room or suite, curated local gems and tailored upsells.
                    </p>
                  </div>

                  <Link
                    to="/vibe-match/copenhagen?autostart=1&ref=partner_card"
                    className="prtn-text-link"
                  >
                    <span>Experience Vibe Match live</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </article>

              {/* JOURNEY 02: VIBE WALK */}
              <article className="prtn-journey">
                <Link
                  to="/destinations/london/south-bank#step-inside-3d"
                  className="prtn-mobile-stage"
                  aria-label="Open live South Bank 3D Vibe Walk mobile preview"
                >
                  <span className="prtn-frosted-pill">White-Label · 3D Vibe Walk</span>

                  <div className="prtn-stage-stack">
                    {/* Primary Foreground Portrait 3D Mobile Viewport */}
                    <div className="prtn-app-screen is-primary">
                      <img
                        src="/media/southbank/teleport/sea-containers_experience_2_preview.jpg?v=2"
                        alt="Mobile 3D Vibe Walk preview inside Sea Containers Nautical Lobby"
                        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectPosition: '36% center' }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          background: 'linear-gradient(180deg, rgba(5,11,20,0.48) 0%, transparent 24%, transparent 54%, rgba(5,11,20,0.86) 100%)',
                          pointerEvents: 'none'
                        }}
                      />

                      {/* Overlaid Mobile 3D Status Bar */}
                      <div
                        className="prtn-app-statusbar"
                        style={{ position: 'relative', zIndex: 2, color: '#FFFFFF' }}
                      >
                        <span>9:41</span>
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            fontSize: '7.5px',
                            fontWeight: 800,
                            color: '#FFFFFF',
                            background: 'rgba(5, 11, 20, 0.72)',
                            border: '1px solid rgba(0, 229, 255, 0.5)',
                            padding: '2px 7px',
                            borderRadius: '999px'
                          }}
                        >
                          <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#00E5FF' }} />
                          3D LIVE
                        </span>
                      </div>

                      {/* Floating Amber Hotspot Beacon */}
                      <span
                        style={{
                          position: 'absolute',
                          top: '26%',
                          right: '8px',
                          zIndex: 3,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          padding: '3px 8px',
                          borderRadius: '999px',
                          background: 'rgba(5, 11, 20, 0.78)',
                          border: '1px solid rgba(245, 158, 11, 0.7)',
                          color: '#FFFFFF',
                          fontSize: '8px',
                          fontWeight: 700,
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase',
                          pointerEvents: 'none'
                        }}
                      >
                        <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#f59e0b', boxShadow: '0 0 7px #f59e0b' }} />
                        Real Vibe · Lobby
                      </span>

                      {/* Thumb-Zone Travelvrse 3D Movement Joystick */}
                      <div
                        style={{
                          position: 'absolute',
                          bottom: '64px',
                          left: '10px',
                          zIndex: 4,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '8px',
                          pointerEvents: 'none'
                        }}
                      >
                        <div className="prtn-walk-joystick is-mobile-ui" aria-hidden="true">
                          <span className="prtn-walk-joystick-chev is-n">▲</span>
                          <span className="prtn-walk-joystick-chev is-s">▼</span>
                          <span className="prtn-walk-joystick-chev is-w">◄</span>
                          <span className="prtn-walk-joystick-chev is-e">►</span>
                          <div className="prtn-walk-joystick-knob">
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#050b14" strokeWidth="2.6">
                              <circle cx="12" cy="12" r="3" />
                              <path d="M12 2v4M12 18v4M2 12h4M18 12h4" strokeLinecap="round" />
                            </svg>
                          </div>
                        </div>
                        <span
                          className="prtn-walk-cue-pill"
                          style={{ fontSize: '8.5px', padding: '4px 8px' }}
                        >
                          <span className="prtn-walk-cue-dot" aria-hidden="true" />
                          <span>Walk in 3D</span>
                        </span>
                      </div>

                      {/* Bottom 4-Stop Mobile Thumbnail Switcher Strip */}
                      <div
                        style={{
                          position: 'absolute',
                          bottom: '14px',
                          left: '8px',
                          right: '8px',
                          zIndex: 3,
                          display: 'grid',
                          gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                          gap: '4px'
                        }}
                      >
                        {[
                          { label: '01 Lobby', img: '/media/southbank/teleport/sea-containers_experience_2_preview.jpg?v=2', active: true },
                          { label: '02 Spa', img: '/media/southbank/teleport/sea-containers_experience_4_preview.jpg?v=2' },
                          { label: '03 Tate', img: '/media/southbank/teleport/sea-containers_experience_3_preview.jpg?v=2' },
                          { label: '04 Leake', img: '/media/southbank/teleport/sea-containers_experience_5_preview.jpg?v=2' }
                        ].map((tile) => (
                          <div
                            key={tile.label}
                            style={{
                              position: 'relative',
                              height: '38px',
                              borderRadius: '7px',
                              overflow: 'hidden',
                              border: tile.active ? '1.5px solid #00E5FF' : '1px solid rgba(255,255,255,0.28)'
                            }}
                          >
                            <img src={tile.img} alt={tile.label} />
                            <span
                              style={{
                                position: 'absolute',
                                inset: 'auto 0 0 0',
                                background: 'linear-gradient(180deg, transparent 0%, rgba(5,11,20,0.86) 100%)',
                                color: '#FFFFFF',
                                fontSize: '7px',
                                fontWeight: 700,
                                padding: '5px 3px 2px',
                                textAlign: 'center',
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis'
                              }}
                            >
                              {tile.label}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div
                        className="prtn-app-homebar"
                        style={{
                          position: 'absolute',
                          bottom: '5px',
                          left: '50%',
                          transform: 'translateX(-50%)',
                          margin: 0,
                          zIndex: 4,
                          background: 'rgba(255, 255, 255, 0.36)'
                        }}
                      />
                    </div>

                    {/* Secondary Peeking Mobile Screen (Additional 3D Stops) */}
                    <div className="prtn-app-screen is-secondary is-dark" aria-hidden="true">
                      <div className="prtn-app-statusbar" style={{ color: '#FFFFFF' }}>
                        <span>9:41</span>
                        <span
                          style={{
                            fontSize: '7.5px',
                            fontWeight: 700,
                            color: '#67E8F9',
                            background: 'rgba(0, 229, 255, 0.14)',
                            border: '1px solid rgba(0, 229, 255, 0.36)',
                            padding: '2px 6px',
                            borderRadius: '999px'
                          }}
                        >
                          Stop 04
                        </span>
                      </div>

                      <div style={{ flex: 1, minHeight: 0, padding: '2px 7px 6px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                        <div style={{ position: 'relative', flex: 1, borderRadius: '10px', overflow: 'hidden' }}>
                          <img
                            src="/media/southbank/teleport/sea-containers_experience_5_preview.jpg?v=2"
                            alt="Leake Street 3D tunnel mobile preview"
                          />
                          <span
                            style={{
                              position: 'absolute',
                              bottom: '6px',
                              right: '7px',
                              fontSize: '8.5px',
                              fontWeight: 700,
                              color: '#FFFFFF',
                              background: 'rgba(5, 11, 20, 0.78)',
                              padding: '2px 7px',
                              borderRadius: '999px'
                            }}
                          >
                            Leake Street 3D
                          </span>
                        </div>

                        <div style={{ position: 'relative', flex: 1, borderRadius: '10px', overflow: 'hidden' }}>
                          <img
                            src="/media/southbank/teleport/sea-containers_experience_4_preview.jpg?v=2"
                            alt="Agua Spa 3D sanctuary mobile preview"
                          />
                          <span
                            style={{
                              position: 'absolute',
                              bottom: '6px',
                              right: '7px',
                              fontSize: '8.5px',
                              fontWeight: 700,
                              color: '#FFFFFF',
                              background: 'rgba(5, 11, 20, 0.78)',
                              padding: '2px 7px',
                              borderRadius: '999px'
                            }}
                          >
                            Agua Spa 3D
                          </span>
                        </div>

                        <div
                          style={{
                            background: 'rgba(255, 255, 255, 0.12)',
                            color: '#FFFFFF',
                            fontSize: '9px',
                            fontWeight: 700,
                            padding: '6px 10px 6px 46px',
                            borderRadius: '999px',
                            textAlign: 'center',
                            border: '1px solid rgba(255, 255, 255, 0.18)'
                          }}
                        >
                          Next Walk →
                        </div>
                      </div>

                      <div className="prtn-app-homebar" style={{ background: 'rgba(255, 255, 255, 0.34)' }} />
                    </div>
                  </div>

                  <span className="prtn-stage-cta">Explore 3D ↗</span>
                </Link>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div>
                    <div className="prtn-journey-kicker">Journey 02</div>
                    <h3 className="prtn-journey-title">Vibe Walk</h3>
                    <p className="prtn-journey-desc">
                      Let guests step inside your property, ship or surrounding neighbourhood before they book. Pair your lobbies, rooftop and standout experiences with real local stops to build pre-booking confidence.
                    </p>
                  </div>

                  <Link
                    to="/destinations/london/south-bank#step-inside-3d"
                    className="prtn-text-link"
                  >
                    <span>Experience Vibe Walk live</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 4: COMMERCIAL OUTCOMES (BORDERLESS EDITORIAL RAIL)
           ============================================================ */}
        <section className="prtn-section">
          <div className="prtn-container">
            <div className="prtn-rail-header">
              <div style={{ maxWidth: '720px' }}>
                <div className="prtn-eyebrow" style={{ marginBottom: '10px' }}>
                  Become Your Own Creator
                </div>
                <h2 className="prtn-h2">
                  Promote your brand across every channel and convert direct
                </h2>
              </div>

              <div className="prtn-arrow-group">
                <button
                  type="button"
                  aria-label="Previous outcome"
                  onClick={() => scrollRail(outcomesRailRef, -1)}
                  className="prtn-arrow-btn"
                >
                  <ChevronLeft size={17} />
                </button>
                <button
                  type="button"
                  aria-label="Next outcome"
                  onClick={() => scrollRail(outcomesRailRef, 1)}
                  className="prtn-arrow-btn"
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>

            <div
              ref={outcomesRailRef}
              onScroll={() => handleRailScroll(outcomesRailRef, COMMERCIAL_OUTCOMES.length, setActiveOutcomeIdx)}
              className="prtn-rail"
            >
              {COMMERCIAL_OUTCOMES.map((item) => {
                const IconComp = item.icon;
                return (
                  <article key={item.num} className="prtn-rail-item">
                    <div className="prtn-rail-meta">
                      <span className="prtn-rail-icon-wrap" aria-hidden="true">
                        <IconComp size={20} strokeWidth={1.85} />
                      </span>
                      <span className="prtn-rail-num">{item.num}</span>
                    </div>
                    <h3 className="prtn-rail-title">{item.title}</h3>
                    <p className="prtn-rail-body">{item.body}</p>
                  </article>
                );
              })}
            </div>

            <div className="prtn-dots">
              {COMMERCIAL_OUTCOMES.map((item, idx) => (
                <button
                  key={item.num}
                  type="button"
                  aria-label={`View outcome ${item.num}`}
                  onClick={() => scrollToCard(outcomesRailRef, idx, setActiveOutcomeIdx)}
                  className={`prtn-dot ${activeOutcomeIdx === idx ? 'is-active' : ''}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 5: ATMOSVIBE INTELLIGENCE + DMO TRACK (NEUTRAL SPLIT)
           ============================================================ */}
        <section className="prtn-section">
          <div className="prtn-container prtn-two-col" style={{ alignItems: 'start' }}>
            {/* OPEN BORDERLESS BUSINESS INTELLIGENCE COLUMN */}
            <div>
              <div className="prtn-eyebrow" style={{ marginBottom: '10px' }}>
                Intelligence
              </div>
              <h2 className="prtn-h2" style={{ marginBottom: '26px' }}>
                Actionable business intelligence from every match
              </h2>

              <div>
                {BI_SIGNALS.map((sig) => {
                  const IconComp = sig.icon;
                  return (
                    <div key={sig.title} className="prtn-bi-row">
                      <span className="prtn-bi-icon" aria-hidden="true">
                        <IconComp size={18} strokeWidth={1.85} />
                      </span>
                      <div>
                        <div style={{ fontSize: '0.98rem', fontWeight: 700, color: '#222222', marginBottom: '4px' }}>
                          {sig.title}
                        </div>
                        <p style={{ fontSize: '0.92rem', color: '#6A6A6A', lineHeight: 1.58, margin: 0 }}>
                          {sig.body}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CALM AIRBNB NEUTRAL PANEL FOR DMOS & TOURISM BOARDS */}
            <div className="prtn-dmo-panel">
              <div>
                <div className="prtn-eyebrow" style={{ marginBottom: '10px' }}>
                  For DMOs &amp; Tourism Boards
                </div>
                <h2 className="prtn-h2" style={{ marginBottom: '16px' }}>
                  Built for visitor dispersion and destination data
                </h2>
                <p style={{ fontSize: '0.95rem', color: '#484848', lineHeight: 1.64, margin: '0 0 22px 0' }}>
                  Standard travel guides and AI answers funnel visitors into the same two crowded streets. Travelvrse helps DMOs spread footfall into adjacent neighbourhoods and independent local businesses while capturing real pre-arrival demand data.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {[
                    'Guide visitors beyond bottleneck landmarks into emerging neighbourhoods and quieter times of day',
                    'Showcase independent makers, pubs, galleries and boutique stays alongside flagship attractions',
                    'Capture live first-party mood, pace and neighbourhood demand data to guide campaigns and funding bids'
                  ].map((point) => (
                    <div key={point} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                      <Check size={16} strokeWidth={2.2} style={{ color: '#222222', flexShrink: 0, marginTop: '3px' }} />
                      <span style={{ fontSize: '0.92rem', color: '#222222', lineHeight: 1.55 }}>
                        {point}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ paddingTop: '18px', borderTop: '1px solid #E5E5E5' }}>
                <a href="#partner-signup" className="prtn-btn-dark">
                  <span>Discuss a DMO pilot</span>
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 6: PARTNER SIGN-UP FORM (ELEVATED AIRBNB CARD)
           ============================================================ */}
        <section id="partner-signup" className="prtn-section">
          <div className="prtn-container prtn-signup-grid">
            <div>
              <div className="prtn-eyebrow" style={{ marginBottom: '10px' }}>
                Partner With Travelvrse
              </div>
              <h2 className="prtn-h2" style={{ marginBottom: '16px' }}>
                Sign up to become a launch partner
              </h2>
              <p
                style={{
                  fontSize: '0.98rem',
                  color: '#484848',
                  lineHeight: 1.65,
                  margin: '0 0 26px 0',
                  maxWidth: '480px'
                }}
              >
                Tell us a little about your hotel, tour or cruise brand or destination. Our partnerships team will reply within 24 hours with a tailored walkthrough and white-label preview.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '13px' }}>
                {[
                  'White-label Vibe Match and Vibe Walk configured for your brand',
                  'Direct booking and room or excursion upsell links built in',
                  'Intent and neighbourhood benchmarking dashboard'
                ].map((line) => (
                  <div key={line} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Check size={16} strokeWidth={2.2} style={{ color: '#222222', flexShrink: 0 }} />
                    <span style={{ fontSize: '0.92rem', color: '#222222', fontWeight: 500 }}>{line}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="prtn-form-card">
              {!submitted ? (
                <>
                  <div className="prtn-eyebrow" style={{ marginBottom: '6px' }}>
                    Applications Open · Partner Cohort
                  </div>
                  <h3
                    style={{
                      fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
                      fontSize: '1.45rem',
                      fontWeight: 700,
                      letterSpacing: '-0.02em',
                      color: '#222222',
                      margin: '0 0 6px 0'
                    }}
                  >
                    Become a Partner
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: '#6A6A6A', margin: '0 0 22px 0' }}>
                    Fill out the form below and our team will be in touch.
                  </p>

                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '13px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px' }}>
                      <input type="text" name="firstName" placeholder="First Name" required className="prtn-input" />
                      <input type="text" name="lastName" placeholder="Last Name" required className="prtn-input" />
                    </div>
                    <input type="email" name="email" placeholder="Work Email" required className="prtn-input" />
                    <input type="text" name="company" placeholder="Brand, Hotel or Destination Name" required className="prtn-input" />
                    <select name="propertyType" required className="prtn-input">
                      <option value="">Organisation Type</option>
                      <option value="hotels">Hotel / Resort</option>
                      <option value="tour-operator">Tour Operator</option>
                      <option value="cruise">Cruise Line</option>
                      <option value="dmo">DMO / Tourism Board</option>
                      <option value="landmark">Attraction / Landmark</option>
                    </select>
                    <select name="journeyInterest" className="prtn-input">
                      <option value="">Interested In (Optional)</option>
                      <option value="vibe-match">White-Label Vibe Match</option>
                      <option value="vibe-walk">White-Label Vibe Walk</option>
                      <option value="both-plus-bi">Both Journeys + Business Intelligence</option>
                      <option value="dmo-dispersion">DMO Dispersion &amp; Data Pilot</option>
                    </select>
                    <button
                      type="submit"
                      disabled={loading}
                      className="prtn-btn-primary"
                      style={{ marginTop: '6px', width: '100%' }}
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
                      fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
                      fontSize: '1.65rem',
                      fontWeight: 700,
                      color: '#222222',
                      marginBottom: '10px'
                    }}
                  >
                    Thank you for registering
                  </h3>
                  <p style={{ color: '#6A6A6A', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>
                    Your enquiry has been received. Our partnerships team will be in touch within 24 hours.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 7: BORDERLESS HAIRLINE ACCORDION FAQ (SEO & GEO)
           ============================================================ */}
        <section className="prtn-section" style={{ paddingBottom: 'clamp(4rem, 7vw, 6rem)' }}>
          <div className="prtn-container prtn-faq-grid">
            <div className="prtn-faq-sticky">
              <div className="prtn-eyebrow" style={{ marginBottom: '10px' }}>
                Partner FAQ
              </div>
              <h2 className="prtn-h2">
                Common Questions from Travel Brands &amp; DMOs
              </h2>
              <p className="prtn-lead">
                Everything hospitality teams and tourism boards ask before launching a white-label pilot.
              </p>
            </div>

            <div className="prtn-faq-list">
              {PARTNER_FAQS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={item.q} className="prtn-faq-item">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="prtn-faq-btn"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        size={19}
                        strokeWidth={2}
                        className={`prtn-faq-chevron ${isOpen ? 'is-open' : ''}`}
                      />
                    </button>
                    {isOpen && <p className="prtn-faq-answer">{item.a}</p>}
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
