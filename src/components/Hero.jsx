import React, { useState } from 'react';
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { triggerVibeHaptic } from '../services/vibeSoundtrackService';
import './Hero.css';

const Hero = () => {
    const navigate = useNavigate();
    const [pickedSide, setPickedSide] = useState(null);

    const handleBeat1Pick = (side) => {
        if (pickedSide) return;
        triggerVibeHaptic('tap');
        setPickedSide(side);
        setTimeout(() => {
            navigate(`/vibe-match/southbank?ref=home_beat1&entry=${side}`);
        }, 320);
    };

    return (
        <section className="hero-section">
            <Helmet>
                <title>TravelVRSE | The Vibe-First Travel Guide — Step Into the Vibe Before You Book</title>
                <meta
                    name="description"
                    content="TravelVRSE is the Vibe-First Travel Guide, powered by Atmosvibe. See what's trending in London neighbourhoods right now, Vibe Match it to your mood in 20 seconds, and book with confidence with a Vibe Walk."
                />
            </Helmet>

            <div className="hero-bg-container">
                <video
                    src="/models/Generic_Luxury_Travel_Video_Creation.mp4"
                    className="hero-video"
                    autoPlay
                    muted
                    playsInline
                    loop
                />
                <div className="hero-overlay" />
            </div>

            <div className="hero-split-grid">
                {/* LEFT COLUMN: CONSUMER HEADLINE + ACTIONS */}
                <div className="hero-copy-col">
                    <div className="hero-executive-badge">
                        <span className="badge-status-dot" />
                        <span className="badge-text">THE VIBE-FIRST TRAVEL GUIDE · 6 LONDON NEIGHBOURHOODS</span>
                    </div>

                    <h1 className="hero-headline">
                        Step into the vibe before you book
                    </h1>

                    <p className="hero-subheadline">
                        See what’s trending in the neighbourhood right now, Vibe Match it to your mood in 20 seconds, then book with confidence with a Vibe Walk
                    </p>

                    <div className="hero-cta-row">
                        <Link to="/vibe-match/southbank?autostart=1&ref=home_cta" className="hero-search-btn">
                            <Sparkles size={16} />
                            <span>Start 20s Vibe Match</span>
                            <ArrowRight size={17} />
                        </Link>

                        <a href="#london-vibe-drops" className="hero-secondary-btn">
                            <span>Explore 6 London Vibes</span>
                            <ArrowDown size={15} color="#7dd3fc" />
                        </a>
                    </div>

                    <div className="hero-proof-row">
                        <span>
                            Powered by{' '}
                            <a
                                href="https://atmosvibe.io"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ color: '#e2e8f0', fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: '3px' }}
                            >
                                Atmosvibe
                            </a>{' '}
                            ·
                        </span>
                        <Link
                            to="/partner"
                            style={{ color: '#7dd3fc', fontWeight: 700, textDecoration: 'none' }}
                        >
                            For Travel Brands &amp; DMOs →
                        </Link>
                    </div>
                </div>

                {/* RIGHT COLUMN: LIVE TOP / BOTTOM CINEMATIC BEAT 1 CARD (MATCHES VIBE MATCH 1:1) */}
                <div
                    className="hero-beat1-card"
                    style={{ display: 'flex', flexDirection: 'column' }}
                    aria-label="Interactive Beat 1 Vibe Match: Tate Modern & Riverfront vs Leake Street Arches"
                >
                    {/* Compact Top Header Strip */}
                    <div style={{
                        flexShrink: 0,
                        padding: '13px 15px 10px 15px',
                        background: '#050811',
                        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                        zIndex: 20
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '7px' }}>
                            <div style={{ display: 'flex', gap: '5px', flex: 1, maxWidth: '135px' }}>
                                {[0, 1, 2, 3].map((i) => (
                                    <div
                                        key={i}
                                        style={{
                                            height: '4px',
                                            flex: 1,
                                            borderRadius: '999px',
                                            background: i === 0 ? '#ffffff' : 'rgba(255,255,255,0.22)'
                                        }}
                                    />
                                ))}
                            </div>
                            <span style={{
                                fontSize: '10.5px',
                                fontWeight: 800,
                                letterSpacing: '0.6px',
                                color: '#7dd3fc'
                            }}>
                                South Bank · 1/4
                            </span>
                        </div>
                        <div style={{ fontSize: '14.5px', fontWeight: 900, color: '#ffffff', lineHeight: 1.25 }}>
                            {pickedSide
                                ? (pickedSide === 'left'
                                    ? 'Turbine Hall-scale art, with the Thames at the door.'
                                    : 'Spray paint, late-night bars, a tunnel that keeps changing.')
                                : 'Which side of South Bank draws you in?'}
                        </div>
                    </div>

                    {/* Stacked Full-Width Cinematic Frames */}
                    <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                        {/* TOP FRAME: TATE MODERN & RIVERFRONT */}
                        <button
                            type="button"
                            onClick={() => handleBeat1Pick('left')}
                            style={{
                                position: 'relative',
                                flex: pickedSide ? (pickedSide === 'left' ? '1 1 100%' : '0 0 0%') : '1 1 50%',
                                width: '100%',
                                padding: 0,
                                border: 'none',
                                overflow: 'hidden',
                                cursor: 'pointer',
                                textAlign: 'left',
                                background: '#070d19',
                                opacity: pickedSide && pickedSide !== 'left' ? 0 : 1,
                                transition: 'flex 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease'
                            }}
                        >
                            <div style={{
                                position: 'absolute',
                                inset: 0,
                                backgroundImage: 'url(/media/southbank/tate-modern.jpg)',
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                filter: 'contrast(1.06) saturate(1.12)',
                                transform: pickedSide === 'left' ? 'scale(1.04)' : 'scale(1)',
                                transition: 'transform 0.35s ease'
                            }} />
                            <div style={{
                                position: 'absolute',
                                inset: 0,
                                background: 'linear-gradient(180deg, rgba(5,8,17,0.22) 0%, rgba(5,8,17,0.08) 38%, rgba(5,8,17,0.9) 100%)',
                                pointerEvents: 'none'
                            }} />
                            <div style={{
                                position: 'absolute',
                                inset: '11px 14px 13px 14px',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                pointerEvents: 'none'
                            }}>
                                <span style={{
                                    alignSelf: 'flex-start',
                                    fontSize: '9.5px',
                                    fontWeight: 900,
                                    letterSpacing: '0.7px',
                                    textTransform: 'uppercase',
                                    color: '#34d399',
                                    background: 'rgba(5, 11, 20, 0.82)',
                                    border: '1px solid rgba(52, 211, 153, 0.48)',
                                    padding: '3px 9px',
                                    borderRadius: '999px'
                                }}>
                                    TRENDING · WINTER 2026
                                </span>
                                <div>
                                    <div style={{ fontSize: '18.5px', fontWeight: 900, color: '#ffffff', lineHeight: 1.12, textShadow: '0 2px 10px rgba(0,0,0,0.9)', marginBottom: '3px' }}>
                                        Tate Modern &amp; Riverfront
                                    </div>
                                    <div style={{ fontSize: '11.5px', fontWeight: 600, color: '#e2e8f0', lineHeight: 1.35, textShadow: '0 1px 6px rgba(0,0,0,0.95)' }}>
                                        Turbine Hall-scale exhibitions + glowing St Paul’s views
                                    </div>
                                </div>
                            </div>
                        </button>

                        {/* HORIZONTAL GLOWING SEAM + OR PILL */}
                        {!pickedSide && (
                            <div style={{
                                position: 'relative',
                                height: '2px',
                                background: 'linear-gradient(90deg, rgba(56,189,248,0.3), rgba(255,255,255,0.85), rgba(52,211,153,0.3))',
                                zIndex: 15,
                                flexShrink: 0
                            }}>
                                <span style={{
                                    position: 'absolute',
                                    top: '50%',
                                    left: '50%',
                                    transform: 'translate(-50%, -50%)',
                                    background: '#050811',
                                    border: '1px solid rgba(255,255,255,0.28)',
                                    color: '#7dd3fc',
                                    fontSize: '9.5px',
                                    fontWeight: 900,
                                    letterSpacing: '0.8px',
                                    padding: '2px 9px',
                                    borderRadius: '999px'
                                }}>
                                    OR
                                </span>
                            </div>
                        )}

                        {/* BOTTOM FRAME: LEAKE STREET ARCHES */}
                        <button
                            type="button"
                            onClick={() => handleBeat1Pick('right')}
                            style={{
                                position: 'relative',
                                flex: pickedSide ? (pickedSide === 'right' ? '1 1 100%' : '0 0 0%') : '1 1 50%',
                                width: '100%',
                                padding: 0,
                                border: 'none',
                                overflow: 'hidden',
                                cursor: 'pointer',
                                textAlign: 'left',
                                background: '#070d19',
                                opacity: pickedSide && pickedSide !== 'right' ? 0 : 1,
                                transition: 'flex 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease'
                            }}
                        >
                            <div style={{
                                position: 'absolute',
                                inset: 0,
                                backgroundImage: 'url(/media/southbank/pull-hidden-walls.jpg)',
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                filter: 'contrast(1.06) saturate(1.12)',
                                transform: pickedSide === 'right' ? 'scale(1.04)' : 'scale(1)',
                                transition: 'transform 0.35s ease'
                            }} />
                            <div style={{
                                position: 'absolute',
                                inset: 0,
                                background: 'linear-gradient(180deg, rgba(5,8,17,0.24) 0%, rgba(5,8,17,0.08) 38%, rgba(5,8,17,0.92) 100%)',
                                pointerEvents: 'none'
                            }} />
                            <div style={{
                                position: 'absolute',
                                inset: '12px 14px 14px 14px',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                pointerEvents: 'none'
                            }}>
                                <span style={{
                                    alignSelf: 'flex-start',
                                    fontSize: '9.5px',
                                    fontWeight: 900,
                                    letterSpacing: '0.7px',
                                    textTransform: 'uppercase',
                                    color: '#fbbf24',
                                    background: 'rgba(5, 11, 20, 0.82)',
                                    border: '1px solid rgba(251, 191, 36, 0.48)',
                                    padding: '3px 9px',
                                    borderRadius: '999px'
                                }}>
                                    CHANGES WEEKLY · 300M TUNNEL
                                </span>
                                <div>
                                    <div style={{ fontSize: '18.5px', fontWeight: 900, color: '#ffffff', lineHeight: 1.12, textShadow: '0 2px 10px rgba(0,0,0,0.9)', marginBottom: '3px' }}>
                                        Leake Street Arches
                                    </div>
                                    <div style={{ fontSize: '11.5px', fontWeight: 600, color: '#e2e8f0', lineHeight: 1.35, textShadow: '0 1px 6px rgba(0,0,0,0.95)' }}>
                                        Live spray-paint murals &amp; late-night vault bars under Waterloo
                                    </div>
                                </div>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
