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

                {/* RIGHT COLUMN: SLEEK EDITORIAL SPLIT-PLATE BEAT 1 CARD */}
                <div
                    className="hero-beat1-card"
                    style={{ display: 'flex', flexDirection: 'column', padding: '12px' }}
                    aria-label="Interactive Beat 1 Vibe Match: Tate Modern & Riverfront vs Leake Street Arches"
                >
                    {/* Minimal Editorial Header */}
                    <div style={{
                        flexShrink: 0,
                        padding: '4px 6px 12px 6px',
                        zIndex: 20
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginBottom: '8px' }}>
                            <div style={{ display: 'flex', gap: '4px', flex: 1, maxWidth: '112px' }}>
                                {[0, 1, 2, 3].map((i) => (
                                    <div
                                        key={i}
                                        style={{
                                            height: '2px',
                                            flex: 1,
                                            borderRadius: '999px',
                                            background: i === 0 ? '#ffffff' : 'rgba(255,255,255,0.2)'
                                        }}
                                    />
                                ))}
                            </div>
                            <span style={{
                                fontSize: '11px',
                                fontWeight: 600,
                                letterSpacing: '0.04em',
                                color: 'rgba(226, 232, 240, 0.72)'
                            }}>
                                South Bank · 1 of 4
                            </span>
                        </div>
                        <div style={{ fontSize: '15px', fontWeight: 600, color: '#ffffff', letterSpacing: '-0.01em', lineHeight: 1.3 }}>
                            {pickedSide
                                ? (pickedSide === 'left'
                                    ? 'Turbine Hall-scale art, with the Thames at the door.'
                                    : 'Spray paint, late-night bars, a tunnel that keeps changing.')
                                : 'Which side of South Bank draws you in?'}
                        </div>
                    </div>

                    {/* Two Clean Magazine Plates Separated by a Crisp 8px Matte Gap */}
                    <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', gap: pickedSide ? '0px' : '8px', overflow: 'hidden' }}>
                        {/* TOP PLATE: TATE MODERN & RIVERFRONT */}
                        <button
                            type="button"
                            className="hero-beat1-plate"
                            onClick={() => handleBeat1Pick('left')}
                            style={{
                                flex: pickedSide ? (pickedSide === 'left' ? '1 1 100%' : '0 0 0%') : '1 1 50%',
                                opacity: pickedSide && pickedSide !== 'left' ? 0 : 1,
                                transition: 'flex 0.34s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease'
                            }}
                        >
                            <div
                                className="hero-beat1-photo"
                                style={{
                                    position: 'absolute',
                                    inset: 0,
                                    backgroundImage: 'url(/media/southbank/tate-modern.jpg)',
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    transform: pickedSide === 'left' ? 'scale(1.04)' : undefined
                                }}
                            />
                            <div style={{
                                position: 'absolute',
                                inset: 0,
                                background: 'linear-gradient(180deg, rgba(5,8,15,0.12) 0%, rgba(5,8,15,0.02) 42%, rgba(5,8,15,0.82) 100%)',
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
                                    fontSize: '10px',
                                    fontWeight: 600,
                                    letterSpacing: '0.04em',
                                    color: 'rgba(255, 255, 255, 0.92)',
                                    background: 'rgba(8, 12, 20, 0.54)',
                                    backdropFilter: 'blur(10px)',
                                    WebkitBackdropFilter: 'blur(10px)',
                                    border: '1px solid rgba(255, 255, 255, 0.14)',
                                    padding: '4px 10px',
                                    borderRadius: '999px'
                                }}>
                                    Winter 2026 · Iconic Riverfront
                                </span>
                                <div>
                                    <div style={{ fontSize: '18px', fontWeight: 700, color: '#ffffff', letterSpacing: '-0.015em', lineHeight: 1.18, textShadow: '0 2px 12px rgba(0,0,0,0.65)', marginBottom: '3px' }}>
                                        Tate Modern &amp; Riverfront
                                    </div>
                                    <div style={{ fontSize: '12px', fontWeight: 400, color: 'rgba(241, 245, 249, 0.86)', lineHeight: 1.35, textShadow: '0 1px 8px rgba(0,0,0,0.75)' }}>
                                        Turbine Hall exhibitions &amp; glowing St Paul’s views
                                    </div>
                                </div>
                            </div>
                        </button>

                        {/* MINIMAL FROSTED GLASS "OR" BADGE */}
                        {!pickedSide && (
                            <span style={{
                                position: 'absolute',
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                                zIndex: 18,
                                width: '30px',
                                height: '30px',
                                borderRadius: '50%',
                                background: 'rgba(8, 13, 22, 0.9)',
                                border: '1px solid rgba(255, 255, 255, 0.18)',
                                color: 'rgba(255, 255, 255, 0.82)',
                                fontSize: '10px',
                                fontWeight: 600,
                                letterSpacing: '0.03em',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                pointerEvents: 'none',
                                boxShadow: '0 4px 14px rgba(0,0,0,0.5)'
                            }}>
                                or
                            </span>
                        )}

                        {/* BOTTOM PLATE: LEAKE STREET ARCHES */}
                        <button
                            type="button"
                            className="hero-beat1-plate"
                            onClick={() => handleBeat1Pick('right')}
                            style={{
                                flex: pickedSide ? (pickedSide === 'right' ? '1 1 100%' : '0 0 0%') : '1 1 50%',
                                opacity: pickedSide && pickedSide !== 'right' ? 0 : 1,
                                transition: 'flex 0.34s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease'
                            }}
                        >
                            <div
                                className="hero-beat1-photo"
                                style={{
                                    position: 'absolute',
                                    inset: 0,
                                    backgroundImage: 'url(/media/southbank/pull-hidden-walls.jpg)',
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    transform: pickedSide === 'right' ? 'scale(1.04)' : undefined
                                }}
                            />
                            <div style={{
                                position: 'absolute',
                                inset: 0,
                                background: 'linear-gradient(180deg, rgba(5,8,15,0.12) 0%, rgba(5,8,15,0.02) 42%, rgba(5,8,15,0.84) 100%)',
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
                                    fontSize: '10px',
                                    fontWeight: 600,
                                    letterSpacing: '0.04em',
                                    color: 'rgba(255, 255, 255, 0.92)',
                                    background: 'rgba(8, 12, 20, 0.54)',
                                    backdropFilter: 'blur(10px)',
                                    WebkitBackdropFilter: 'blur(10px)',
                                    border: '1px solid rgba(255, 255, 255, 0.14)',
                                    padding: '4px 10px',
                                    borderRadius: '999px'
                                }}>
                                    Changes Weekly · 300m Tunnel
                                </span>
                                <div>
                                    <div style={{ fontSize: '18px', fontWeight: 700, color: '#ffffff', letterSpacing: '-0.015em', lineHeight: 1.18, textShadow: '0 2px 12px rgba(0,0,0,0.65)', marginBottom: '3px' }}>
                                        Leake Street Arches
                                    </div>
                                    <div style={{ fontSize: '12px', fontWeight: 400, color: 'rgba(241, 245, 249, 0.86)', lineHeight: 1.35, textShadow: '0 1px 8px rgba(0,0,0,0.75)' }}>
                                        Live street-art murals &amp; vault bars under Waterloo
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
