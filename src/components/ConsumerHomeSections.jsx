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
    badge: 'LIVE · WINTER 2026',
    isLive: true,
    photo: '/media/southbank/pull-golden-hour.jpg',
    moods: ['Riverside', 'Culture & Art'],
    tagline: 'Misty Tate mornings, Gabriel’s Wharf makers & golden-hour Thames views.',
    scout: 'Atmosvibe Verified',
    stats: '4 Curated Stays · 3D Vibe Walk',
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
    badge: 'LIVE · RIVERSIDE VILLAGE',
    isLive: true,
    photo: '/media/london/richmond.jpg',
    moods: ['Riverside', 'Village & Green'],
    tagline: 'Deer-park dawn walks, towpath pubs, Georgian lanes & slow Sunday terraces.',
    scout: 'Atmosvibe Verified',
    stats: '3 Curated Stays · 20s Match',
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
    postcode: 'London SW6 · SW15',
    badge: 'LIVE · THAMES LIFESTYLE',
    isLive: true,
    photo: '/media/london/fulham-putney.jpg',
    moods: ['Riverside', 'Food & Markets'],
    tagline: 'Rowing-club mornings, riverside dining piers, bridge sunsets & local wine bars.',
    scout: 'Atmosvibe Verified',
    stats: '2 Curated Stays · 20s Match',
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
    badge: 'LIVE · MAKERS & MARKETS',
    isLive: true,
    photo: '/media/london/borough-bermondsey.jpg',
    moods: ['Food & Markets', 'Culture & Art'],
    tagline: 'Railway-arch roasters, Borough Market buzz, Bermondsey Street galleries & craft beer mile.',
    scout: 'Atmosvibe Verified',
    stats: '2 Curated Stays · 20s Match',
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
    badge: 'LIVE · NEON & SOUND',
    isLive: true,
    photo: '/media/london/soho.jpg',
    moods: ['Late Night', 'Culture & Art'],
    tagline: 'Vinyl basements, late-night jazz bars, tucked-away courtyards & West End theatre energy.',
    scout: 'Atmosvibe Verified',
    stats: '2 Curated Stays · 20s Match',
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
    postcode: 'London E1 · E2',
    badge: 'LIVE · STREET & STUDIO',
    isLive: true,
    photo: '/media/london/shoreditch.jpg',
    moods: ['Culture & Art', 'Late Night', 'Food & Markets'],
    tagline: 'Street-art alleys, indie concept stores, rooftop decks & Brick Lane spice nights.',
    scout: 'Atmosvibe Verified',
    stats: '2 Curated Stays · 20s Match',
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
    <div style={{ background: '#050b14', color: '#f8fafc', fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* SECTION 1: SOCIAL-FIRST LONDON VIBE DROPS (ALL 6 LONDON CARDS) */}
      <section
        id="london-vibe-drops"
        style={{ padding: '44px 20px 68px 20px', maxWidth: '1160px', margin: '0 auto' }}
      >
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '16px',
          marginBottom: '20px'
        }}>
          <div>
            <span style={{
              fontSize: '11px',
              fontWeight: 800,
              letterSpacing: '1.2px',
              textTransform: 'uppercase',
              color: '#34d399'
            }}>
              London Vibe Drops
            </span>
            <h2 style={{
              fontSize: 'clamp(26px, 3.6vw, 38px)',
              fontWeight: 900,
              margin: '6px 0 0 0',
              letterSpacing: '-0.025em',
              color: '#ffffff'
            }}>
              Pick a neighbourhood. Feel it in 20 seconds.
            </h2>
          </div>

          <Link
            to="/marketplace"
            style={{
              fontSize: '13px',
              fontWeight: 800,
              color: '#7dd3fc',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px'
            }}
          >
            <span>Browse full directory</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* AIRBNB / SOCIAL MOOD FILTER RAIL */}
        <div
          style={{
            display: 'flex',
            gap: '8px',
            overflowX: 'auto',
            paddingBottom: '14px',
            marginBottom: '14px',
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
                  padding: '8px 15px',
                  borderRadius: '999px',
                  border: active ? '1px solid rgba(56, 189, 248, 0.7)' : '1px solid rgba(255, 255, 255, 0.14)',
                  background: active ? 'rgba(14, 165, 233, 0.22)' : 'rgba(15, 23, 42, 0.72)',
                  color: active ? '#7dd3fc' : '#cbd5e1',
                  fontSize: '12.5px',
                  fontWeight: 800,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                {mood}
              </button>
            );
          })}
        </div>

        {/* 6 SOCIAL 4:5 PORTRAIT NEIGHBOURHOOD CARDS */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '20px'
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
                  borderRadius: '24px',
                  overflow: 'hidden',
                  minHeight: '420px',
                  backgroundImage: `linear-gradient(180deg, rgba(5, 11, 20, 0.28) 0%, rgba(5, 11, 20, 0.12) 34%, rgba(5, 11, 20, 0.88) 74%, rgba(5, 11, 20, 0.98) 100%), url(${drop.photo})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  padding: '18px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: '0 14px 36px rgba(0, 0, 0, 0.42)'
                }}
              >
                {/* Top Status + Heart Save */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                  <span style={{
                    fontSize: '10.5px',
                    fontWeight: 800,
                    letterSpacing: '0.6px',
                    background: drop.isLive ? 'rgba(16, 185, 129, 0.24)' : 'rgba(5, 11, 20, 0.72)',
                    border: drop.isLive
                      ? '1px solid rgba(52, 211, 153, 0.55)'
                      : '1px solid rgba(255, 255, 255, 0.22)',
                    color: drop.isLive ? '#34d399' : '#e2e8f0',
                    padding: '5px 10px',
                    borderRadius: '999px',
                    backdropFilter: 'blur(8px)'
                  }}>
                    {drop.badge}
                  </span>

                  <button
                    type="button"
                    onClick={() => toggleSave(drop.id)}
                    aria-label={isSaved ? `Remove ${drop.name} from saved` : `Save ${drop.name}`}
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '50%',
                      background: 'rgba(5, 11, 20, 0.72)',
                      border: isSaved ? '1px solid rgba(244, 63, 94, 0.65)' : '1px solid rgba(255, 255, 255, 0.2)',
                      color: isSaved ? '#fb7185' : '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      backdropFilter: 'blur(8px)'
                    }}
                  >
                    <Heart size={15} fill={isSaved ? '#fb7185' : 'none'} />
                  </button>
                </div>

                {/* Bottom Editorial Content */}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                    <MapPin size={12} color="#7dd3fc" />
                    <span style={{ fontSize: '11.5px', fontWeight: 700, color: '#cbd5e1' }}>
                      {drop.postcode}
                    </span>
                    <span style={{ color: 'rgba(255,255,255,0.35)' }}>·</span>
                    <span style={{ fontSize: '11.5px', fontWeight: 700, color: '#7dd3fc' }}>
                      {drop.scout}
                    </span>
                  </div>

                  <h3 style={{
                    fontSize: '25px',
                    fontWeight: 900,
                    margin: '0 0 7px 0',
                    letterSpacing: '-0.02em',
                    color: '#ffffff'
                  }}>
                    {drop.name}
                  </h3>

                  <p style={{
                    fontSize: '13px',
                    color: '#cbd5e1',
                    lineHeight: 1.48,
                    margin: '0 0 12px 0'
                  }}>
                    {drop.tagline}
                  </p>

                  {/* Mood Pills */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '14px' }}>
                    {drop.moods.map((m) => (
                      <span
                        key={m}
                        style={{
                          fontSize: '10.5px',
                          fontWeight: 700,
                          color: '#e2e8f0',
                          background: 'rgba(255, 255, 255, 0.1)',
                          border: '1px solid rgba(255, 255, 255, 0.14)',
                          padding: '3px 9px',
                          borderRadius: '999px'
                        }}
                      >
                        {m}
                      </span>
                    ))}
                    <span style={{
                      fontSize: '10.5px',
                      fontWeight: 700,
                      color: '#94a3b8',
                      padding: '3px 4px'
                    }}>
                      {drop.stats}
                    </span>
                  </div>

                  {/* Card CTAs */}
                  {drop.isLive ? (
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <Link
                        to={drop.matchUrl}
                        style={{
                          flex: 1,
                          background: 'linear-gradient(135deg, #38bdf8, #10b981)',
                          color: '#04101d',
                          padding: '10px 12px',
                          borderRadius: '12px',
                          fontSize: '12.5px',
                          fontWeight: 900,
                          textDecoration: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '6px'
                        }}
                      >
                        <Sparkles size={14} />
                        <span>Take Vibe Match</span>
                      </Link>
                      <Link
                        to={drop.guideUrl}
                        style={{
                          background: 'rgba(15, 23, 42, 0.85)',
                          border: '1px solid rgba(255, 255, 255, 0.22)',
                          color: '#ffffff',
                          padding: '10px 13px',
                          borderRadius: '12px',
                          fontSize: '12.5px',
                          fontWeight: 700,
                          textDecoration: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '5px'
                        }}
                      >
                        <Compass size={14} color="#7dd3fc" />
                        <span>Guide</span>
                      </Link>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        type="button"
                        onClick={() => setPreviewDrop(drop)}
                        style={{
                          flex: 1,
                          background: 'rgba(255, 255, 255, 0.12)',
                          border: '1px solid rgba(255, 255, 255, 0.24)',
                          color: '#ffffff',
                          padding: '10px 12px',
                          borderRadius: '12px',
                          fontSize: '12.5px',
                          fontWeight: 800,
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '6px',
                          backdropFilter: 'blur(8px)'
                        }}
                      >
                        <Sparkles size={14} color="#7dd3fc" />
                        <span>Preview 4 Vibe Beats</span>
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* SECTION 2: 3D VIBE WALK SPOTLIGHT (THE DIFFERENTIATOR VS SOCIAL FEEDS) */}
      <section style={{ padding: '12px 20px 64px 20px', maxWidth: '1160px', margin: '0 auto' }}>
        <div
          style={{
            position: 'relative',
            borderRadius: '28px',
            overflow: 'hidden',
            border: '1px solid rgba(167, 139, 250, 0.35)',
            backgroundImage: 'linear-gradient(95deg, rgba(5, 11, 20, 0.96) 0%, rgba(15, 23, 42, 0.86) 52%, rgba(5, 11, 20, 0.45) 100%), url(/media/southbank/queens-walk.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            padding: 'clamp(24px, 4vw, 40px)'
          }}
        >
          <div style={{ marginBottom: '22px' }}>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '11px',
              fontWeight: 800,
              letterSpacing: '1px',
              textTransform: 'uppercase',
              color: '#c4b5fd',
              background: 'rgba(139, 92, 246, 0.18)',
              border: '1px solid rgba(167, 139, 250, 0.4)',
              padding: '5px 11px',
              borderRadius: '999px',
              marginBottom: '14px'
            }}>
              <Box size={13} /> SOUTH BANK VIBE WALK · LIVE FLAGSHIP
            </span>

            <h2 style={{
              fontSize: 'clamp(24px, 3.2vw, 36px)',
              fontWeight: 900,
              lineHeight: 1.12,
              margin: '0 0 10px 0',
              letterSpacing: '-0.02em'
            }}>
              Don’t just scroll photos. Walk the hotel &amp; street
            </h2>

            <p style={{ fontSize: '14.5px', color: '#cbd5e1', lineHeight: 1.6, margin: 0, maxWidth: '660px' }}>
              Step inside the <strong style={{ color: '#ffffff' }}>South Bank neighbourhood</strong> and actually see what’s trending — explore <strong style={{ color: '#ffffff' }}>Sea Containers London</strong> and 5 real stops along the river before you book.
            </p>
          </div>

          {/* 5 REAL SOUTH BANK VIBE WALK STOPS (CLEAN 5-COL DESKTOP / SCROLL-SNAP MOBILE) */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, minmax(170px, 1fr))',
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            gap: '12px',
            marginBottom: '22px',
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
                  height: '136px',
                  scrollSnapAlign: 'start',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  border: '1px solid rgba(255, 255, 255, 0.14)',
                  backgroundImage: `linear-gradient(180deg, rgba(5,11,20,0.18) 0%, rgba(5,11,20,0.92) 100%), url(${stop.img})`,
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
                  fontWeight: 900,
                  color: '#7dd3fc',
                  background: 'rgba(5, 11, 20, 0.78)',
                  border: '1px solid rgba(56, 189, 248, 0.35)',
                  padding: '2px 7px',
                  borderRadius: '999px'
                }}>
                  STOP {stop.num}
                </span>
                <div>
                  <div style={{ fontSize: '13.5px', fontWeight: 900, color: '#ffffff', lineHeight: 1.2 }}>{stop.name}</div>
                  <div style={{ fontSize: '11px', color: '#cbd5e1', marginTop: '2px' }}>{stop.note}</div>
                </div>
              </a>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <a
              href="/play/sea-containers"
              style={{
                background: 'linear-gradient(135deg, #8b5cf6, #38bdf8)',
                color: '#ffffff',
                padding: '12px 20px',
                borderRadius: '12px',
                fontSize: '13.5px',
                fontWeight: 900,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <Box size={16} />
              <span>Start South Bank Vibe Walk</span>
              <ArrowRight size={15} />
            </a>
            <Link
              to="/destinations/london/south-bank"
              style={{
                background: 'rgba(15, 23, 42, 0.82)',
                border: '1px solid rgba(255, 255, 255, 0.22)',
                color: '#ffffff',
                padding: '12px 18px',
                borderRadius: '12px',
                fontSize: '13.5px',
                fontWeight: 700,
                textDecoration: 'none'
              }}
            >
              See All 4 South Bank Stays
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 3: COMPACT CREATOR & PARTNER STRIP */}
      <section style={{ padding: '0 20px 76px 20px', maxWidth: '1160px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '18px' }}>
          <div style={{
            background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.92), rgba(30, 27, 75, 0.65))',
            border: '1px solid rgba(167, 139, 250, 0.3)',
            borderRadius: '22px',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '14px'
          }}>
            <div>
              <span style={{ fontSize: '11px', fontWeight: 800, color: '#c4b5fd', letterSpacing: '1px', textTransform: 'uppercase', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Users size={13} /> For Local Scouts &amp; Creators
              </span>
              <h3 style={{ fontSize: '21px', fontWeight: 900, margin: '8px 0 6px 0' }}>
                Turn your neighbourhood taste into a live Vibe Match.
              </h3>
              <p style={{ fontSize: '13px', color: '#cbd5e1', lineHeight: 1.55, margin: 0 }}>
                Curate local trade-offs, attach your handle to real stays and gems, and earn when travellers match and book through your drop.
              </p>
            </div>
            <Link to="/creator" style={{ fontSize: '13px', fontWeight: 800, color: '#c4b5fd', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <span>Explore Creator Program</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.92), rgba(6, 78, 59, 0.42))',
            border: '1px solid rgba(52, 211, 153, 0.3)',
            borderRadius: '22px',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '14px'
          }}>
            <div>
              <span style={{ fontSize: '11px', fontWeight: 800, color: '#6ee7b7', letterSpacing: '1px', textTransform: 'uppercase', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Building2 size={13} /> For Travel Brands &amp; DMOs
              </span>
              <h3 style={{ fontSize: '21px', fontWeight: 900, margin: '8px 0 6px 0' }}>
                Turn local sensory discovery into direct bookings.
              </h3>
              <p style={{ fontSize: '13px', color: '#cbd5e1', lineHeight: 1.55, margin: 0 }}>
                Showcase your property in 3D, capture verified Atmosvibe demand signals, and guide high-intent guests straight to your direct booking flow.
              </p>
            </div>
            <Link to="/partner" style={{ fontSize: '13px', fontWeight: 800, color: '#6ee7b7', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <span>Partner With TravelVRSE</span>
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
              background: '#0b1220',
              border: '1px solid rgba(56, 189, 248, 0.35)',
              boxShadow: '0 24px 64px rgba(0, 0, 0, 0.72)'
            }}
          >
            <div style={{
              position: 'relative',
              height: '180px',
              backgroundImage: `linear-gradient(180deg, rgba(5,11,20,0.2) 0%, rgba(11,18,32,0.96) 100%), url(${previewDrop.photo})`,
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
                  fontWeight: 800,
                  color: '#7dd3fc',
                  background: 'rgba(5, 11, 20, 0.78)',
                  border: '1px solid rgba(56, 189, 248, 0.35)',
                  padding: '4px 10px',
                  borderRadius: '999px'
                }}>
                  {previewDrop.postcode} · {previewDrop.badge}
                </span>
                <button
                  type="button"
                  onClick={() => setPreviewDrop(null)}
                  aria-label="Close preview"
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'rgba(5, 11, 20, 0.78)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    color: '#ffffff',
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
                <h3 style={{ margin: 0, fontSize: '24px', fontWeight: 900, color: '#ffffff' }}>
                  {previewDrop.name}
                </h3>
                <p style={{ margin: '4px 0 0 0', fontSize: '12.5px', color: '#cbd5e1' }}>
                  {previewDrop.tagline}
                </p>
              </div>
            </div>

            <div style={{ padding: '18px 20px 22px 20px' }}>
              <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.9px', textTransform: 'uppercase', color: '#7dd3fc', marginBottom: '10px' }}>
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
                      border: '1px solid rgba(255, 255, 255, 0.09)',
                      borderRadius: '12px',
                      padding: '10px 12px',
                      fontSize: '12.5px',
                      fontWeight: 800,
                      color: '#f8fafc'
                    }}
                  >
                    <span style={{ color: '#38bdf8', fontSize: '11px' }}>0{idx + 1}</span>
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
                      ? 'rgba(244, 63, 94, 0.18)'
                      : 'rgba(255, 255, 255, 0.08)',
                    border: savedIds.includes(previewDrop.id)
                      ? '1px solid rgba(244, 63, 94, 0.55)'
                      : '1px solid rgba(255, 255, 255, 0.2)',
                    color: savedIds.includes(previewDrop.id) ? '#fda4af' : '#ffffff',
                    padding: '11px 14px',
                    borderRadius: '12px',
                    fontSize: '12.5px',
                    fontWeight: 800,
                    cursor: 'pointer'
                  }}
                >
                  {savedIds.includes(previewDrop.id) ? '♥ Saved to My Drops' : '♡ Save This Drop'}
                </button>
                <Link
                  to="/vibe-match/southbank"
                  onClick={() => setPreviewDrop(null)}
                  style={{
                    flex: 1,
                    background: 'linear-gradient(135deg, #38bdf8, #10b981)',
                    color: '#04101d',
                    padding: '11px 14px',
                    borderRadius: '12px',
                    fontSize: '12.5px',
                    fontWeight: 900,
                    textDecoration: 'none',
                    textAlign: 'center'
                  }}
                >
                  Try South Bank Live →
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
