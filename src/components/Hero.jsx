import React, { useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import './Hero.css';

const Hero = () => {
    const navigate = useNavigate();
    const [hoverSide, setHoverSide] = useState(null);
    const [pickedSide, setPickedSide] = useState(null);
    const pointerStartX = useRef(null);

    const splitPct = pickedSide === 'left'
        ? 86
        : pickedSide === 'right'
            ? 14
            : hoverSide === 'left'
                ? 64
                : hoverSide === 'right'
                    ? 36
                    : 50;

    const handleBeat1Pick = (side) => {
        if (pickedSide) return;
        setPickedSide(side);
        setTimeout(() => {
            navigate(`/vibe-match/southbank?ref=home_beat1&entry=${side}`);
        }, 260);
    };

    return (
        <section className="hero-section">
            <Helmet>
                <title>TravelVRSE | The Vibe-First Travel Guide — Feel the Place Before You Book It</title>
                <meta
                    name="description"
                    content="TravelVRSE is the Vibe-First Travel Guide, powered by Atmosvibe. Take a 20-second Vibe Match across London neighbourhoods, explore hotels in interactive 3D Vibe Walks, and book stays that fit your mood."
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
                        <span style={{
                            fontSize: '0.62rem',
                            fontWeight: 800,
                            letterSpacing: '0.06em',
                            color: '#ffd700',
                            background: 'rgba(255, 215, 0, 0.12)',
                            border: '1px solid rgba(255, 215, 0, 0.32)',
                            borderRadius: '999px',
                            padding: '1px 7px',
                            textTransform: 'uppercase'
                        }}>
                            BETA
                        </span>
                    </div>

                    <h1 className="hero-headline">
                        Feel the place before you book it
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

                {/* RIGHT COLUMN: LIVE INTERACTIVE BEAT 1 CARD */}
                <div
                    className="hero-beat1-card"
                    onMouseLeave={() => setHoverSide(null)}
                    onPointerDown={(e) => { pointerStartX.current = e.clientX; }}
                    onPointerUp={(e) => {
                        if (pointerStartX.current == null) return;
                        const dx = e.clientX - pointerStartX.current;
                        pointerStartX.current = null;
                        if (dx <= -28) {
                            handleBeat1Pick('left');
                        } else if (dx >= 28) {
                            handleBeat1Pick('right');
                        }
                    }}
                    aria-label="Interactive Beat 1 Vibe Match preview: Iconic Culture vs Hidden Energy"
                >
                    {/* Right Photo Layer: HIDDEN WALLS */}
                    <div
                        style={{
                            position: 'absolute',
                            inset: 0,
                            backgroundImage: 'url(/media/southbank/pull-hidden-walls.jpg)',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            filter: 'contrast(1.06) saturate(1.12)'
                        }}
                    />

                    {/* Left Photo Layer (Clipped): BIG ART */}
                    <div
                        style={{
                            position: 'absolute',
                            inset: 0,
                            backgroundImage: 'url(/media/southbank/tate-modern.jpg)',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            filter: 'contrast(1.06) saturate(1.12)',
                            clipPath: `inset(0 ${100 - splitPct}% 0 0)`,
                            transition: 'clip-path 0.3s cubic-bezier(0.22, 1, 0.36, 1)'
                        }}
                    />

                    {/* Editorial Vignette */}
                    <div
                        style={{
                            position: 'absolute',
                            inset: 0,
                            background: 'linear-gradient(180deg, rgba(5,11,20,0.72) 0%, rgba(5,11,20,0.08) 32%, rgba(5,11,20,0.12) 58%, rgba(5,11,20,0.92) 100%)',
                            pointerEvents: 'none',
                            zIndex: 5
                        }}
                    />

                    {/* Glowing Vertical Seam */}
                    <div
                        style={{
                            position: 'absolute',
                            top: 0,
                            bottom: 0,
                            left: `${splitPct}%`,
                            width: '2px',
                            background: 'rgba(255, 255, 255, 0.88)',
                            boxShadow: '0 0 18px rgba(56, 189, 248, 0.95)',
                            pointerEvents: 'none',
                            zIndex: 10,
                            transition: 'left 0.3s cubic-bezier(0.22, 1, 0.36, 1)'
                        }}
                    />

                    {/* Top Progress + Beat 1 Prompt */}
                    <div
                        style={{
                            position: 'absolute',
                            top: '16px',
                            left: '16px',
                            right: '16px',
                            zIndex: 15,
                            pointerEvents: 'none'
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '12px' }}>
                            <div style={{ display: 'flex', gap: '5px', flex: 1, maxWidth: '140px' }}>
                                {[0, 1, 2, 3].map((i) => (
                                    <div
                                        key={i}
                                        style={{
                                            height: '4px',
                                            flex: 1,
                                            borderRadius: '999px',
                                            background: i === 0 ? '#ffffff' : 'rgba(255,255,255,0.28)'
                                        }}
                                    />
                                ))}
                            </div>
                            <span style={{
                                fontSize: '10px',
                                fontWeight: 800,
                                letterSpacing: '0.8px',
                                textTransform: 'uppercase',
                                color: '#7dd3fc',
                                background: 'rgba(5, 11, 20, 0.78)',
                                border: '1px solid rgba(56, 189, 248, 0.35)',
                                padding: '4px 9px',
                                borderRadius: '999px'
                            }}>
                                YOUR SOUTH BANK · 1 / 4
                            </span>
                        </div>

                        <div style={{
                            textAlign: 'center',
                            fontSize: '14.5px',
                            fontWeight: 800,
                            color: '#ffffff',
                            textShadow: '0 2px 10px rgba(0,0,0,0.9)'
                        }}>
                            {pickedSide
                                ? (pickedSide === 'left'
                                    ? 'Turbine Hall-scale art, with the Thames at the door.'
                                    : 'Spray paint, late-night bars, a tunnel that keeps changing.')
                                : 'Which side of South Bank draws you in?'}
                        </div>
                    </div>

                    {/* Bottom Labels */}
                    <div
                        style={{
                            position: 'absolute',
                            bottom: '76px',
                            left: '16px',
                            right: '16px',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'flex-end',
                            pointerEvents: 'none',
                            zIndex: 15
                        }}
                    >
                        <div style={{
                            opacity: hoverSide === 'right' ? 0.5 : 1,
                            transition: 'opacity 0.2s ease'
                        }}>
                            <div style={{
                                fontSize: '19px',
                                fontWeight: 900,
                                letterSpacing: '-0.02em',
                                color: '#ffffff',
                                textShadow: hoverSide === 'left' ? '0 0 20px #38bdf8' : '0 2px 12px rgba(0,0,0,0.9)',
                                lineHeight: 1.08
                            }}>
                                ICONIC CULTURE
                            </div>
                            <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#cbd5e1', marginTop: '3px', textShadow: '0 1px 6px rgba(0,0,0,0.9)' }}>
                                Tate Modern
                            </div>
                        </div>
                        <div style={{
                            textAlign: 'right',
                            opacity: hoverSide === 'left' ? 0.5 : 1,
                            transition: 'opacity 0.2s ease'
                        }}>
                            <div style={{
                                fontSize: '19px',
                                fontWeight: 900,
                                letterSpacing: '-0.02em',
                                color: '#ffffff',
                                textShadow: hoverSide === 'right' ? '0 0 20px #f59e0b' : '0 2px 12px rgba(0,0,0,0.9)',
                                lineHeight: 1.08
                            }}>
                                HIDDEN ENERGY
                            </div>
                            <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#cbd5e1', marginTop: '3px', textShadow: '0 1px 6px rgba(0,0,0,0.9)' }}>
                                Leake Street
                            </div>
                        </div>
                    </div>

                    {/* Bottom Hint Bar */}
                    <div
                        style={{
                            position: 'absolute',
                            bottom: '18px',
                            left: '16px',
                            right: '16px',
                            textAlign: 'center',
                            zIndex: 15,
                            pointerEvents: 'none'
                        }}
                    >
                        <span style={{
                            display: 'inline-block',
                            fontSize: '11.5px',
                            fontWeight: 700,
                            color: '#e2e8f0',
                            background: 'rgba(5, 11, 20, 0.78)',
                            border: '1px solid rgba(255,255,255,0.16)',
                            padding: '6px 12px',
                            borderRadius: '999px'
                        }}>
                            Tap or swipe toward the feeling you prefer
                        </span>
                    </div>

                    {/* Interactive Left / Right Tap Targets */}
                    <button
                        type="button"
                        className="hero-beat1-half hero-beat1-half-left"
                        aria-label="Pick Big Art and launch South Bank Vibe Match"
                        onMouseEnter={() => setHoverSide('left')}
                        onClick={() => handleBeat1Pick('left')}
                    />
                    <button
                        type="button"
                        className="hero-beat1-half hero-beat1-half-right"
                        aria-label="Pick Hidden Walls and launch South Bank Vibe Match"
                        onMouseEnter={() => setHoverSide('right')}
                        onClick={() => handleBeat1Pick('right')}
                    />
                </div>
            </div>
        </section>
    );
};

export default Hero;
