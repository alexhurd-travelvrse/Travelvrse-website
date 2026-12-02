import React, { useState } from 'react';
import { ArrowDown, ArrowRight, Sparkles, Music, Play, Pause } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { triggerVibeHaptic } from '../services/vibeSoundtrackService';
import { useSpotifyPlayer } from '../context/SpotifyPlayerContext';
import './Hero.css';

const Hero = () => {
    const navigate = useNavigate();
    const spotifyPlayer = useSpotifyPlayer();
    const [pickedSide, setPickedSide] = useState(null);

    const handleBeat1Pick = (side) => {
        if (pickedSide) return;
        triggerVibeHaptic('tap');
        setPickedSide(side);
        setTimeout(() => {
            navigate(`/vibe-match/southbank?ref=home_beat1&entry=${side}`);
        }, 320);
    };

    const handleHeroSpotifyTap = () => {
        triggerVibeHaptic('tap');
        if (!spotifyPlayer) return;
        if (spotifyPlayer.activeCityKey !== 'southbank') {
            spotifyPlayer.activateNeighbourhood('southbank', { autoOpenDesktop: true });
            spotifyPlayer.openDock({ manual: true });
        } else if (spotifyPlayer.hasStartedPlayback) {
            spotifyPlayer.togglePlay();
        } else {
            spotifyPlayer.openDock({ manual: true });
        }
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
                        <span className="badge-text">THE VIBE-FIRST TRAVEL GUIDE</span>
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
                            <span>Explore London Vibes</span>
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

                {/* RIGHT COLUMN: GAMIFIED BEAT 1 DUEL CARD + SEPARATED SPOTIFY CAPSULE */}
                <div style={{ width: '100%', maxWidth: '416px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <style>{`
                        .hero-vibe-duel:hover .hero-beat1-plate:not(:hover) { opacity: 0.74 !important; }
                        .hero-beat1-plate { transition: flex 0.34s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease, border-color 0.22s ease, transform 0.16s ease, box-shadow 0.22s ease; }
                        .hero-beat1-plate:hover { border-color: rgba(255, 255, 255, 0.44) !important; box-shadow: 0 10px 28px rgba(0, 0, 0, 0.55); }
                        .hero-beat1-plate:active { transform: scale(0.985); }
                        .hero-pick-cue { opacity: 0; transform: translateX(-4px); transition: opacity 0.2s ease, transform 0.2s ease; }
                        .hero-beat1-plate:hover .hero-pick-cue { opacity: 1; transform: translateX(0); }
                    `}</style>
                    <div
                        className="hero-beat1-card"
                        style={{ display: 'flex', flexDirection: 'column', padding: '12px', margin: 0 }}
                        aria-label="Interactive Beat 1 Vibe Match: Tate Modern & Riverfront vs Leake Street Arches"
                    >
                        {/* Gamified 4-Node Vibe Stepper Header (Matches Vibe Match 1:1) */}
                        <div style={{
                            flexShrink: 0,
                            padding: '2px 4px 11px 4px',
                            zIndex: 20
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '9px' }}>
                                <span style={{
                                    fontSize: '10.5px',
                                    fontWeight: 700,
                                    letterSpacing: '0.06em',
                                    textTransform: 'uppercase',
                                    color: 'rgba(226, 232, 240, 0.78)',
                                    whiteSpace: 'nowrap'
                                }}>
                                    South Bank
                                </span>

                                {/* 4-Node Connected Gamified Stepper */}
                                <div style={{ display: 'flex', alignItems: 'center', flex: 1, maxWidth: '175px' }}>
                                    {[1, 2, 3, 4].map((num, idx) => {
                                        const isActive = idx === 0;
                                        return (
                                            <React.Fragment key={num}>
                                                <div style={{
                                                    width: isActive ? '21px' : '17px',
                                                    height: isActive ? '21px' : '17px',
                                                    borderRadius: '50%',
                                                    flexShrink: 0,
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    fontSize: '10px',
                                                    fontWeight: 700,
                                                    background: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.08)',
                                                    color: isActive ? '#04101d' : 'rgba(255, 255, 255, 0.45)',
                                                    border: isActive ? '2px solid rgba(56, 189, 248, 0.65)' : '1px solid rgba(255, 255, 255, 0.16)',
                                                    boxShadow: isActive ? '0 0 12px rgba(255, 255, 255, 0.35)' : 'none'
                                                }}>
                                                    {num}
                                                </div>
                                                {idx < 3 && (
                                                    <div style={{
                                                        flex: 1,
                                                        height: '2px',
                                                        margin: '0 4px',
                                                        borderRadius: '999px',
                                                        background: 'rgba(255, 255, 255, 0.14)'
                                                    }} />
                                                )}
                                            </React.Fragment>
                                        );
                                    })}
                                </div>

                                {/* Exact Vibe Challenge Unlock Pill */}
                                <div style={{
                                    padding: '4px 9px',
                                    borderRadius: '9px',
                                    border: '1px solid rgba(245, 158, 11, 0.35)',
                                    background: 'linear-gradient(135deg, rgba(20, 14, 5, 0.65) 0%, rgba(10, 10, 10, 0.55) 100%)',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '4px',
                                    flexShrink: 0
                                }}>
                                    <span style={{ fontSize: '10.5px', lineHeight: 1 }}>🔒</span>
                                    <span style={{
                                        color: '#fbbf24',
                                        fontSize: '10px',
                                        letterSpacing: '0.6px',
                                        fontWeight: 800,
                                        textTransform: 'uppercase',
                                        fontFamily: "'Outfit', Inter, sans-serif"
                                    }}>
                                        VIBE
                                    </span>
                                </div>
                            </div>

                            <div style={{ fontFamily: "'Outfit', Inter, system-ui, sans-serif", fontSize: '15.5px', fontWeight: 600, color: '#ffffff', letterSpacing: '-0.015em', lineHeight: 1.28 }}>
                                {pickedSide
                                    ? (pickedSide === 'left'
                                        ? 'Turbine Hall-scale art, with the Thames at the door.'
                                        : 'Spray paint, late-night bars, a tunnel that keeps changing.')
                                    : 'Which side of South Bank draws you in?'}
                            </div>
                        </div>

                        {/* Two Game-Like Head-to-Head Plates */}
                        <div className="hero-vibe-duel" style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', gap: pickedSide ? '0px' : '9px', overflow: 'hidden' }}>
                            {/* TOP PLATE: TATE MODERN & RIVERFRONT */}
                            <button
                                type="button"
                                className="hero-beat1-plate"
                                onClick={() => handleBeat1Pick('left')}
                                style={{
                                    flex: pickedSide ? (pickedSide === 'left' ? '1 1 100%' : '0 0 0%') : '1 1 50%',
                                    minHeight: 0,
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                    opacity: pickedSide && pickedSide !== 'left' ? 0 : 1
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
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                                        <span style={{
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
                                        <span className="hero-pick-cue" style={{ fontSize: '10.5px', fontWeight: 700, color: '#04101d', background: '#ffffff', padding: '3px 9px', borderRadius: '999px' }}>
                                            Pick →
                                        </span>
                                    </div>
                                    <div>
                                        <div style={{ fontFamily: "'Outfit', Inter, system-ui, sans-serif", fontSize: '18.5px', fontWeight: 700, color: '#ffffff', letterSpacing: '-0.015em', lineHeight: 1.16, textShadow: '0 2px 12px rgba(0,0,0,0.65)', marginBottom: '3px' }}>
                                            Tate Modern &amp; Riverfront
                                        </div>
                                        <div style={{ fontSize: '12px', fontWeight: 400, color: 'rgba(241, 245, 249, 0.86)', lineHeight: 1.35, textShadow: '0 1px 8px rgba(0,0,0,0.75)' }}>
                                            Turbine Hall exhibitions &amp; glowing St Paul’s views
                                        </div>
                                    </div>
                                </div>
                            </button>

                            {/* PLAYFUL HEAD-TO-HEAD "VS" DUEL EMBLEM */}
                            {!pickedSide && (
                                <span style={{
                                    position: 'absolute',
                                    top: '50%',
                                    left: '50%',
                                    transform: 'translate(-50%, -50%)',
                                    zIndex: 18,
                                    width: '34px',
                                    height: '34px',
                                    borderRadius: '50%',
                                    background: 'linear-gradient(135deg, #0b1322 0%, #111c33 100%)',
                                    border: '1.5px solid rgba(56, 189, 248, 0.45)',
                                    color: '#ffffff',
                                    fontFamily: "'Outfit', Inter, system-ui, sans-serif",
                                    fontSize: '10.5px',
                                    fontWeight: 800,
                                    letterSpacing: '0.06em',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    pointerEvents: 'none',
                                    boxShadow: '0 6px 18px rgba(0,0,0,0.65), 0 0 14px rgba(56, 189, 248, 0.25)'
                                }}>
                                    VS
                                </span>
                            )}

                            {/* BOTTOM PLATE: LEAKE STREET ARCHES */}
                            <button
                                type="button"
                                className="hero-beat1-plate"
                                onClick={() => handleBeat1Pick('right')}
                                style={{
                                    flex: pickedSide ? (pickedSide === 'right' ? '1 1 100%' : '0 0 0%') : '1 1 50%',
                                    minHeight: 0,
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                    opacity: pickedSide && pickedSide !== 'right' ? 0 : 1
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
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                                        <span style={{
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
                                        <span className="hero-pick-cue" style={{ fontSize: '10.5px', fontWeight: 700, color: '#04101d', background: '#ffffff', padding: '3px 9px', borderRadius: '999px' }}>
                                            Pick →
                                        </span>
                                    </div>
                                    <div>
                                        <div style={{ fontFamily: "'Outfit', Inter, system-ui, sans-serif", fontSize: '18.5px', fontWeight: 700, color: '#ffffff', letterSpacing: '-0.015em', lineHeight: 1.16, textShadow: '0 2px 12px rgba(0,0,0,0.65)', marginBottom: '3px' }}>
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

                    {/* SEPARATED FLOATING SPOTIFY SOUNDTRACK CAPSULE BELOW HERO CARD */}
                    <button
                        type="button"
                        onClick={handleHeroSpotifyTap}
                        style={{
                            width: '100%',
                            minHeight: 0,
                            height: '44px',
                            padding: '0 14px',
                            borderRadius: '999px',
                            background: 'rgba(10, 17, 30, 0.9)',
                            backdropFilter: 'blur(14px)',
                            WebkitBackdropFilter: 'blur(14px)',
                            border: '1px solid rgba(30, 215, 96, 0.36)',
                            boxShadow: '0 12px 28px rgba(0, 0, 0, 0.45)',
                            color: '#f8fafc',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '10px',
                            cursor: 'pointer'
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '9px', minWidth: 0 }}>
                            <span style={{
                                width: '26px',
                                height: '26px',
                                borderRadius: '50%',
                                background: '#1ed760',
                                color: '#04101d',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0
                            }}>
                                {spotifyPlayer?.isPlaying && spotifyPlayer?.activeCityKey === 'southbank'
                                    ? <Pause size={12} strokeWidth={2.8} />
                                    : <Play size={12} strokeWidth={2.8} style={{ marginLeft: '1px' }} />}
                            </span>
                            <span style={{ fontSize: '12px', fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {spotifyPlayer?.isPlaying && spotifyPlayer?.activeCityKey === 'southbank'
                                    ? 'Playing South Bank (SE1) Soundtrack'
                                    : 'Play South Bank (SE1) Soundtrack'}
                            </span>
                        </div>
                        <span style={{ fontSize: '10.5px', fontWeight: 700, color: '#4ade80', display: 'inline-flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
                            <Music size={11} />
                            <span>Spotify</span>
                        </span>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
