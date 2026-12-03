import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Box,
  Building2,
  CheckCircle2,
  Compass,
  Heart,
  MapPin,
  Sparkles,
  Users,
  X
} from 'lucide-react';

const LONDON_DROPS = [
  {
    id: 'south-bank',
    name: 'South Bank',
    postcode: 'London SE1',
    badge: 'LIVE Â· WINTER 2026',
    isLive: true,
    photo: '/media/southbank/southbank-hero-sunlit.jpg',
    moods: ['Riverside', 'Culture & Art'],
    tagline: 'Misty Tate mornings, Gabrielâ€™s Wharf makers & golden-hour Thames views.',
    scout: 'Atmosvibe Verified',
    stats: '4 Curated Stays Â· Vibe Walk',
    matchUrl: '/vibe-match/southbank?autostart=1&ref=home_card',
    guideUrl: '/destinations/london/south-bank',
    previewBeats: [
      'BIG ART vs HIDDEN WALLS',
      'MISTY 8:30 vs WINTER LIGHT 6PM',
      'HIDDEN LANES vs WINTER MARKET',
      'QUIET & FILM vs FIRESIDE & BAR'
    ]
  },
  {
    id: 'richmond',
    name: 'Richmond',
    postcode: 'London TW9',
    badge: 'LIVE Â· RIVERSIDE VILLAGE',
    isLive: true,
    photo: '/media/london/richmond.jpg',
    moods: ['Riverside', 'Village & Green'],
    tagline: 'Deer-park dawn walks, towpath pubs, Georgian lanes & slow Sunday terraces.',
    scout: 'Atmosvibe Verified',
    stats: '3 Curated Stays Â· 20s Match',
    matchUrl: '/vibe-match/richmond?autostart=1&ref=home_card',
    guideUrl: '/destinations/london/richmond',
    previewBeats: [
      'DEER PARK vs GEORGIAN GREEN',
      'TOWPATH 8:30 vs HILLTOP DUSK',
      'HIDDEN ALLEY vs RIVER TERRACES',
      'GARDEN & CALM vs FIRESIDE PUB'
    ]
  },
  {
    id: 'fulham-putney',
    name: 'Fulham Pier & Putney',
    postcode: 'London SW6 Â· SW15',
    badge: 'LIVE Â· THAMES LIFESTYLE',
    isLive: true,
    photo: '/media/london/fulham-putney.jpg',
    moods: ['Riverside', 'Food & Markets'],
    tagline: 'Rowing-club mornings, riverside dining piers, bridge sunsets & local wine bars.',
    scout: 'Atmosvibe Verified',
    stats: '2 Curated Stays Â· 20s Match',
    matchUrl: '/vibe-match/fulham-putney?autostart=1&ref=home_card',
    guideUrl: '/destinations/london/fulham-putney',
    previewBeats: [
      'ROWING CLUBS vs WALLED GARDENS',
      'PIER ESPRESSO vs BRIDGE SUNSET',
      'PALACE COURTYARD vs RIVERSIDE PIER',
      'RIVER CALM vs BOATHOUSE BAR'
    ]
  },
  {
    id: 'borough-bermondsey',
    name: 'Borough & Bermondsey',
    postcode: 'London SE1',
    badge: 'LIVE Â· MAKERS & MARKETS',
    isLive: true,
    photo: '/media/london/borough-bermondsey.jpg',
    moods: ['Food & Markets', 'Culture & Art'],
    tagline: 'Railway-arch roasters, Borough Market buzz, Bermondsey Street galleries & craft beer mile.',
    scout: 'Atmosvibe Verified',
    stats: '2 Curated Stays Â· 20s Match',
    matchUrl: '/vibe-match/borough-bermondsey?autostart=1&ref=home_card',
    guideUrl: '/destinations/london/borough-bermondsey',
    previewBeats: [
      'MARKET BUZZ vs GALLERY STREET',
      'ROASTERY 8:30 vs SKYLINE DUSK',
      'RAILWAY ARCHES vs CLASSIC STALLS',
      'LOFT & QUIET vs TAPROOM & WINE'
    ]
  },
  {
    id: 'soho',
    name: 'Soho',
    postcode: 'London W1',
    badge: 'LIVE Â· NEON & SOUND',
    isLive: true,
    photo: '/media/london/soho.jpg',
    moods: ['Late Night', 'Culture & Art'],
    tagline: 'Vinyl basements, late-night jazz bars, tucked-away courtyards & West End theatre energy.',
    scout: 'Atmosvibe Verified',
    stats: '2 Curated Stays Â· 20s Match',
    matchUrl: '/vibe-match/soho?autostart=1&ref=home_card',
    guideUrl: '/destinations/london/soho',
    previewBeats: [
      'VINYL & INDIE vs STAGE & LIGHTS',
      'QUIET SQUARE vs NEON DUSK',
      'COURTYARD DINING vs LANTERN LANES',
      'BASEMENT JAZZ vs NEON NIGHTCAP'
    ]
  },
  {
    id: 'shoreditch',
    name: 'Shoreditch',
    postcode: 'London E1 Â· E2',
    badge: 'LIVE Â· STREET & STUDIO',
    isLive: true,
    photo: '/media/london/shoreditch.jpg',
    moods: ['Culture & Art', 'Late Night', 'Food & Markets'],
    tagline: 'Street-art alleys, indie concept stores, rooftop decks & Brick Lane spice nights.',
    scout: 'Atmosvibe Verified',
    stats: '2 Curated Stays Â· 20s Match',
    matchUrl: '/vibe-match/shoreditch?autostart=1&ref=home_card',
    guideUrl: '/destinations/london/shoreditch',
    previewBeats: [
      'STREET MURALS vs DESIGN STUDIOS',
      'FLOWER MORNING vs EAST END DUSK',
      'INDIE MAKERS vs BRICK LANE BUZZ',
      'QUIET CIRCUS vs LISTENING BAR'
    ]
  }
];

const MOOD_FILTERS = ['All London (6)', 'Riverside', 'Culture & Art', 'Food & Markets', 'Late Night', 'Village & Green'];

export default function ConsumerHomeSections() {
  const [selectedMood, setSelectedMood] = useState('All London (6)');
  const [savedIds, setSavedIds] = useState(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = window.localStorage.getItem('travelvrse_saved_london_drops_v1');
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [previewDrop, setPreviewDrop] = useState(null);

  const visibleDrops = selectedMood === 'All London (6)'
    ? LONDON_DROPS
    : LONDON_DROPS.filter((drop) => drop.moods.includes(selectedMood));

  const toggleSave = (id) => {
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try { window.localStorage.setItem('travelvrse_saved_london_drops_v1', JSON.stringify(next)); } catch {}
      return next;
    });
  };

  return (
    <div style={{ background: '#0b0d10', color: '#f8f7f4', fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif" }}>
      {/* SECTION 1: EDITORIAL LONDON NEIGHBOURHOOD DROPS (ALL 6 LONDON CARDS) */}
      <section
        id="london-vibe-drops"
        style={{ padding: '48px 20px 72px 20px', maxWidth: '1160px', margin: '0 auto' }}
      >
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '16px',
          marginBottom: '22px'
        }}>
          <div>
            <span style={{
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'rgba(248, 247, 244, 0.54)'
            }}>
              London Neighbourhoods
            </span>
            <h2 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(28px, 3.6vw, 42px)',
              fontWeight: 500,
              margin: '8px 0 0 0',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              color: '#f8f7f4'
            }}>
              Pick a neighbourhood. <em style={{ fontStyle: 'italic' }}>Feel it in 20 seconds.</em>
            </h2>
          </div>

          <Link
            to="/marketplace"
            style={{
              fontSize: '13px',
              fontWeight: 600,
              color: 'rgba(248, 247, 244, 0.78)',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <span>Browse full directory</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* MONOCHROME MOOD FILTER RAIL */}
        <div
          style={{
            display: 'flex',
            gap: '8px',
            overflowX: 'auto',
            paddingBottom: '14px',
            marginBottom: '16px',
            scrollbarWidth: 'none'
          }}
        >
          {MOOD_FILTERS.map((mood) => {
            const active = selectedMood === mood;
            return (
              <button
                key={mood}
                type="button"
                onClick={() => setSelectedMood(mood)}
                style={{
                  flexShrink: 0,
                  padding: '8px 16px',
                  borderRadius: '999px',
                  border: active ? '1px solid #ffffff' : '1px solid rgba(255, 255, 255, 0.12)',
                  background: active ? '#ffffff' : 'rgba(255, 255, 255, 0.03)',
                  color: active ? '#0b0d10' : 'rgba(248, 247, 244, 0.72)',
                  fontSize: '12.5px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                {mood}
              </button>
            );
          })}
        </div>

        {/* 6 SLEEK EDITORIAL NEIGHBOURHOOD CARDS (UNOBSTRUCTED PHOTO + CLEAN BODY) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))',
            gap: '22px'
          }}
        >
          {visibleDrops.map((drop) => {
            const isSaved = savedIds.includes(drop.id);
            return (
              <article
                key={drop.id}
                className="london-drop-card"
                style={{
                  position: 'relative',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  background: '#111419',
                  border: '1px solid rgba(255, 255, 255, 0.09)',
                  display: 'flex',
                  flexDirection: 'column',
                  boxShadow: '0 16px 40px rgba(0, 0, 0, 0.4)',
                  transition: 'transform 0.28s ease, border-color 0.28s ease'
                }}
              >
                {/* Unobstructed Top Editorial Photograph */}
                <Link
                  to={drop.matchUrl}
                  style={{
                    position: 'relative',
                    display: 'block',
                    height: '236px',
                    overflow: 'hidden',
                    background: '#171b22',
                    textDecoration: 'none'
                  }}
                >
                  <img
                    src={drop.photo}
                    alt={`${drop.name}, ${drop.postcode}`}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                      transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)'
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, rgba(11,13,16,0.24) 0%, rgba(11,13,16,0) 42%, rgba(17,20,25,0.45) 100%)',
                    pointerEvents: 'none'
                  }} />

                  {/* Whisper-Quiet Top-Left Postcode Pill */}
                  <span style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    fontSize: '10.5px',
                    fontWeight: 600,
                    letterSpacing: '0.06em',
                    background: 'rgba(11, 13, 16, 0.62)',
                    border: '1px solid rgba(255, 255, 255, 0.14)',
                    color: 'rgba(248, 247, 244, 0.92)',
                    padding: '4px 10px',
                    borderRadius: '999px',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    display: 'inline-flex',
                    alignItems: 'center'
                  }}>
                    {drop.postcode}
                  </span>
                </Link>

                {/* Minimal Frosted Heart Save */}
                <button
                  type="button"
                  onClick={() => toggleSave(drop.id)}
                  aria-label={isSaved ? `Remove ${drop.name} from saved` : `Save ${drop.name}`}
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    width: '34px',
                    height: '34px',
                    minHeight: 0,
                    minWidth: 0,
                    padding: 0,
                    borderRadius: '50%',
                    background: 'rgba(11, 13, 16, 0.62)',
                    border: isSaved ? '1px solid rgba(251, 113, 133, 0.6)' : '1px solid rgba(255, 255, 255, 0.16)',
                    color: isSaved ? '#fb7185' : 'rgba(248, 247, 244, 0.9)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    zIndex: 5
                  }}
                >
                  <Heart size={14} fill={isSaved ? '#fb7185' : 'none'} />
                </button>

                {/* Sleek Editorial Body Below Photo */}
                <div style={{
                  padding: '18px 20px 18px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  flex: 1,
                  justifyContent: 'space-between'
                }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '8px', marginBottom: '6px' }}>
                      <h3 style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                        fontSize: '22px',
                        fontWeight: 500,
                        margin: 0,
                        letterSpacing: '-0.015em',
                        color: '#f8f7f4'
                      }}>
                        {drop.name}
                      </h3>
                      <span style={{ fontSize: '11px', fontWeight: 500, color: 'rgba(248, 247, 244, 0.48)', whiteSpace: 'nowrap' }}>
                        {drop.stats.split('Â·')[0].trim()}
                      </span>
                    </div>

                    <p style={{
                      fontSize: '13.5px',
                      color: 'rgba(248, 247, 244, 0.68)',
                      lineHeight: 1.55,
                      margin: '0 0 18px 0'
                    }}>
                      {drop.tagline}
                    </p>
                  </div>

                  {/* Clean Single Action Bar */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                    paddingTop: '14px',
                    borderTop: '1px solid rgba(255, 255, 255, 0.08)'
                  }}>
                    <Link
                      to={drop.matchUrl}
                      style={{
                        background: '#ffffff',
                        color: '#0b0d10',
                        padding: '9px 16px',
                        borderRadius: '999px',
                        fontSize: '12.5px',
                        fontWeight: 600,
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        transition: 'opacity 0.2s ease'
                      }}
                    >
                      <span>Vibe Match</span>
                      <ArrowRight size={13} />
                    </Link>

                    <Link
                      to={drop.guideUrl}
                      style={{
                        color: 'rgba(248, 247, 244, 0.72)',
                        fontSize: '12.5px',
                        fontWeight: 500,
                        textDecoration: 'none',
                        padding: '6px 4px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      <span>Explore guide</span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* SECTION 2: VIBE WALK SPOTLIGHT */}
      <section style={{ padding: '12px 20px 68px 20px', maxWidth: '1160px', margin: '0 auto' }}>
        <div
          style={{
            position: 'relative',
            borderRadius: '24px',
            overflow: 'hidden',
            border: '1px solid rgba(255, 255, 255, 0.11)',
            backgroundImage: 'linear-gradient(95deg, rgba(11, 13, 16, 0.96) 0%, rgba(17, 20, 25, 0.88) 54%, rgba(11, 13, 16, 0.52) 100%), url(/media/southbank/queens-walk.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            padding: 'clamp(28px, 4.5vw, 44px)'
          }}
        >
          <div style={{ marginBottom: '26px' }}>
            <span style={{
              display: 'inline-block',
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'rgba(248, 247, 244, 0.58)',
              marginBottom: '12px'
            }}>
              South Bank Vibe Walk Â· Live Flagship
            </span>

            <h2 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(26px, 3.4vw, 38px)',
              fontWeight: 500,
              lineHeight: 1.1,
              margin: '0 0 12px 0',
              letterSpacing: '-0.02em',
              color: '#f8f7f4'
            }}>
              Donâ€™t just scroll photos. <em style={{ fontStyle: 'italic' }}>Walk the hotel &amp; street.</em>
            </h2>

            <p style={{ fontSize: '14.5px', color: 'rgba(248, 247, 244, 0.74)', lineHeight: 1.6, margin: 0, maxWidth: '640px' }}>
              Step inside the <strong style={{ color: '#f8f7f4', fontWeight: 600 }}>South Bank neighbourhood</strong> and actually see whatâ€™s trending â€” explore <strong style={{ color: '#f8f7f4', fontWeight: 600 }}>Sea Containers London</strong> and 5 real stops along the river before you book.
            </p>
          </div>

          {/* 5 REAL SOUTH BANK VIBE WALK STOPS */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, minmax(170px, 1fr))',
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            gap: '12px',
            marginBottom: '24px',
            paddingBottom: '4px'
          }}>
            {[
              { num: '01', name: 'Room With a View', note: 'Sea Containers balcony', img: '/media/southbank/teleport/sea-containers_experience_1_preview.jpg' },
              { num: '02', name: 'Nautical Lobby', note: 'Tom Dixon hull & bar', img: '/media/southbank/teleport/sea-containers_experience_2_preview.jpg' },
              { num: '03', name: 'Tate Modern', note: 'Turbine Hall & river', img: '/media/southbank/teleport/sea-containers_experience_3_preview.jpg' },
              { num: '04', name: 'Agua Spa', note: 'Calm sanctuary', img: '/media/southbank/teleport/sea-containers_experience_4_preview.jpg' },
              { num: '05', name: 'Leake Street Arches', note: 'Legal street-art tunnel', img: '/media/southbank/teleport/sea-containers_experience_5_preview.jpg' }
            ].map((stop) => (
              <a
                key={stop.num}
                href="/play/sea-containers"
                className="vibe-stop-card"
                style={{
                  position: 'relative',
                  height: '140px',
                  scrollSnapAlign: 'start',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  backgroundImage: `linear-gradient(180deg, rgba(11,13,16,0.16) 0%, rgba(11,13,16,0.92) 100%), url(${stop.img})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  padding: '10px 12px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  textDecoration: 'none'
                }}
              >
                <span style={{
                  alignSelf: 'flex-start',
                  fontSize: '10px',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  color: 'rgba(248, 247, 244, 0.88)',
                  background: 'rgba(11, 13, 16, 0.72)',
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                  padding: '2px 8px',
                  borderRadius: '999px'
                }}>
                  {stop.num}
                </span>
                <div>
                  <div style={{ fontSize: '13.5px', fontWeight: 600, color: '#f8f7f4', lineHeight: 1.25 }}>{stop.name}</div>
                  <div style={{ fontSize: '11.5px', color: 'rgba(248, 247, 244, 0.68)', marginTop: '2px' }}>{stop.note}</div>
                </div>
              </a>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <a
              href="/play/sea-containers"
              style={{
                background: '#ffffff',
                color: '#0b0d10',
                padding: '12px 22px',
                borderRadius: '999px',
                fontSize: '13.5px',
                fontWeight: 600,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <span>Start South Bank Vibe Walk</span>
              <ArrowRight size={15} />
            </a>
            <Link
              to="/destinations/london/south-bank"
              style={{
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(248, 247, 244, 0.22)',
                color: '#f8f7f4',
                padding: '12px 20px',
                borderRadius: '999px',
                fontSize: '13.5px',
                fontWeight: 500,
                textDecoration: 'none'
              }}
            >
              See All 4 South Bank Stays
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 3: COMPACT CREATOR & PARTNER STRIP */}
      <section style={{ padding: '0 20px 80px 20px', maxWidth: '1160px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          <div style={{
            background: '#111419',
            border: '1px solid rgba(255, 255, 255, 0.09)',
            borderRadius: '20px',
            padding: '28px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '18px'
          }}>
            <div>
              <span style={{ fontSize: '11px', fontWeight: 600, color: 'rgba(248, 247, 244, 0.52)', letterSpacing: '0.14em', textTransform: 'uppercase', display: 'inline-block' }}>
                For Local Scouts &amp; Creators
              </span>
              <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '24px', fontWeight: 500, margin: '10px 0 8px 0', color: '#f8f7f4', lineHeight: 1.2 }}>
                Turn your neighbourhood taste into a live Vibe Match.
              </h3>
              <p style={{ fontSize: '13.5px', color: 'rgba(248, 247, 244, 0.68)', lineHeight: 1.6, margin: 0 }}>
                Curate local trade-offs, attach your handle to real stays and gems, and earn when travellers match and book through your drop.
              </p>
            </div>
            <Link to="/creator" style={{ fontSize: '13px', fontWeight: 600, color: '#f8f7f4', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <span>Explore Creator Program</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div style={{
            background: '#111419',
            border: '1px solid rgba(255, 255, 255, 0.09)',
            borderRadius: '20px',
            padding: '28px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '18px'
          }}>
            <div>
              <span style={{ fontSize: '11px', fontWeight: 600, color: 'rgba(248, 247, 244, 0.52)', letterSpacing: '0.14em', textTransform: 'uppercase', display: 'inline-block' }}>
                For Travel Brands &amp; DMOs
              </span>
              <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '24px', fontWeight: 500, margin: '10px 0 8px 0', color: '#f8f7f4', lineHeight: 1.2 }}>
                Turn local sensory discovery into direct bookings.
              </h3>
              <p style={{ fontSize: '13.5px', color: 'rgba(248, 247, 244, 0.68)', lineHeight: 1.6, margin: 0 }}>
                Showcase your property with a Vibe Walk, capture verified Atmosvibe demand signals, and guide high-intent guests straight to your direct booking flow.
              </p>
            </div>
            <Link to="/partner" style={{ fontSize: '13px', fontWeight: 600, color: '#f8f7f4', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <span>Partner With Travelvrse</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* INLINE PREVIEW MODAL FOR UPCOMING LONDON NEIGHBOURHOODS (NO BACKEND REQUIRED) */}
      {previewDrop && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${previewDrop.name} Vibe Match Preview`}
          onClick={() => setPreviewDrop(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'rgba(2, 6, 23, 0.82)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '440px',
              borderRadius: '24px',
              overflow: 'hidden',
              background: '#111419',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              boxShadow: '0 24px 64px rgba(0, 0, 0, 0.72)'
            }}
          >
            <div style={{
              position: 'relative',
              height: '180px',
              backgroundImage: `linear-gradient(180deg, rgba(11,13,16,0.2) 0%, rgba(17,20,25,0.96) 100%), url(${previewDrop.photo})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{
                  fontSize: '10.5px',
                  fontWeight: 600,
                  letterSpacing: '0.06em',
                  color: 'rgba(248, 247, 244, 0.9)',
                  background: 'rgba(11, 13, 16, 0.74)',
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                  padding: '4px 10px',
                  borderRadius: '999px'
                }}>
                  {previewDrop.postcode} Â· {previewDrop.badge}
                </span>
                <button
                  type="button"
                  onClick={() => setPreviewDrop(null)}
                  aria-label="Close preview"
                  style={{
                    width: '32px',
                    height: '32px',
                    minHeight: 0,
                    minWidth: 0,
                    padding: 0,
                    borderRadius: '50%',
                    background: 'rgba(11, 13, 16, 0.74)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    color: '#f8f7f4',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                  }}
                >
                  <X size={16} />
                </button>
              </div>
              <div>
                <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", margin: 0, fontSize: '26px', fontWeight: 500, color: '#f8f7f4' }}>
                  {previewDrop.name}
                </h3>
                <p style={{ margin: '4px 0 0 0', fontSize: '12.5px', color: 'rgba(248, 247, 244, 0.72)' }}>
                  {previewDrop.tagline}
                </p>
              </div>
            </div>

            <div style={{ padding: '18px 20px 22px 20px' }}>
              <div style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(248, 247, 244, 0.52)', marginBottom: '10px' }}>
                4 Planned Vibe Match Beats
              </div>
              <div style={{ display: 'grid', gap: '8px', marginBottom: '18px' }}>
                {previewDrop.previewBeats.map((beat, idx) => (
                  <div
                    key={beat}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      borderRadius: '12px',
                      padding: '10px 12px',
                      fontSize: '12.5px',
                      fontWeight: 600,
                      color: '#f8f7f4'
                    }}
                  >
                    <span style={{ color: 'rgba(248, 247, 244, 0.45)', fontSize: '11px' }}>0{idx + 1}</span>
                    <span>{beat}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => toggleSave(previewDrop.id)}
                  style={{
                    flex: 1,
                    background: savedIds.includes(previewDrop.id)
                      ? 'rgba(244, 63, 94, 0.16)'
                      : 'rgba(255, 255, 255, 0.06)',
                    border: savedIds.includes(previewDrop.id)
                      ? '1px solid rgba(244, 63, 94, 0.5)'
                      : '1px solid rgba(255, 255, 255, 0.18)',
                    color: savedIds.includes(previewDrop.id) ? '#fda4af' : '#f8f7f4',
                    padding: '11px 14px',
                    borderRadius: '999px',
                    fontSize: '12.5px',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  {savedIds.includes(previewDrop.id) ? 'â™¥ Saved to My Drops' : 'â™¡ Save This Drop'}
                </button>
                <Link
                  to="/vibe-match/southbank"
                  onClick={() => setPreviewDrop(null)}
                  style={{
                    flex: 1,
                    background: '#ffffff',
                    color: '#0b0d10',
                    padding: '11px 14px',
                    borderRadius: '999px',
                    fontSize: '12.5px',
                    fontWeight: 600,
                    textDecoration: 'none',
                    textAlign: 'center'
                  }}
                >
                  Try South Bank Live â†’
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
