import React, { useState, useEffect } from 'react';
import { ArrowDown, ArrowRight, Sparkles, Music, Play, Pause, Heart, RefreshCw, Box, Compass } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { triggerVibeHaptic } from '../services/vibeSoundtrackService';
import { useSpotifyPlayer } from '../context/SpotifyPlayerContext';
import { SOUTH_BANK_EXPLORE_SCENES } from '../data/southBankScoutPins';
import StepInside3DModal from './StepInside3DModal';
import { trackStepInside3DEvent } from '../services/vibeIntentTelemetry';
import './Hero.css';

const SCREEN_DURATION_MS = 3600; // Equal 3.6s rotation across all 4 screens

const Hero = () => {
    const navigate = useNavigate();
    const spotifyPlayer = useSpotifyPlayer();
    const [pickedSide, setPickedSide] = useState(null);
    // 4 equal-duration rotating screens inside the Titanium iPhone:
    // 0 = Sunlit South Bank (@AlexCulture)
    // 1 = Live Vibe Match Beat 1 (VS Duel)
    // 2 = Vibe Walk: Leake Street Arches (+ interactive +25 Vibe Pts beacon)
    // 3 = Sea Containers 4-Card Confirmation Deck
    const [heroStage, setHeroStage] = useState(0);
    const [isStagePaused, setIsStagePaused] = useState(false);
    const [walkBeaconScouted, setWalkBeaconScouted] = useState(false);
    const [stayHearted, setStayHearted] = useState(false);
    const [hero3DModalOpen, setHero3DModalOpen] = useState(false);

    useEffect(() => {
        if (isStagePaused || pickedSide) return;
        const timer = setTimeout(() => {
            setHeroStage((prev) => (prev + 1) % 4);
        }, SCREEN_DURATION_MS);
        return () => clearTimeout(timer);
    }, [heroStage, isStagePaused, pickedSide]);

    const handleBeat1Pick = (side) => {
        if (pickedSide) return;
        triggerVibeHaptic('tap');
        setPickedSide(side);
        setTimeout(() => {
            navigate(`/vibe-match/south-bank?ref=home_beat1&entry=${side}`);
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
        <section className="hero-section hero-theme-3">
            <Helmet>
                <title>Travelvrse | Vibe-First Travel Guide — London Hotels &amp; Walks</title>
                <meta
                    name="description"
                    content="The Vibe-First Travel Guide, powered by Atmosvibe. Match London neighbourhoods to your mood in 20 seconds, compare verified hotels and explore Vibe Walks."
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
                {/* LEFT COLUMN: HUMAN-CRAFTED EDITORIAL HEADLINE + 01/02/03 STEPS */}
                <div className="hero-copy-col">
                    <div className="hero-eyebrow-plain">
                        The Vibe-First Travel Guide
                    </div>

                    <h1 className="hero-headline">
                        Feel the <em style={{ fontStyle: 'italic', fontWeight: 600, color: '#E11D74' }}>neighbourhood</em> before you book
                    </h1>

                    <ul style={{
                        listStyle: 'none',
                        padding: 0,
                        margin: '4px 0 8px 0',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '11px',
                        maxWidth: '500px',
                        textAlign: 'left'
                    }}>
                        {[
                            { num: '01', bold: 'See what’s trending', rest: 'in London’s best neighbourhoods right now' },
                            { num: '02', bold: 'Match it to your mood', rest: 'in 20 seconds — local gems, stays & soundtrack' },
                            { num: '03', bold: 'Walk it before you book', rest: 'with interactive street & hotel previews' }
                        ].map((item) => (
                            <li key={item.num} style={{
                                display: 'flex',
                                alignItems: 'baseline',
                                gap: '12px',
                                fontFamily: "'Plus Jakarta Sans', Inter, system-ui, sans-serif",
                                fontSize: 'clamp(0.94rem, 1.12vw, 1.03rem)',
                                lineHeight: 1.5,
                                color: '#374151'
                            }}>
                                <span style={{
                                    fontSize: '0.72rem',
                                    fontWeight: 700,
                                    letterSpacing: '0.08em',
                                    color: '#4F46E5',
                                    flexShrink: 0
                                }}>
                                    {item.num}
                                </span>
                                <span>
                                    <strong style={{ color: '#111318', fontWeight: 700 }}>{item.bold}</strong> {item.rest}
                                </span>
                            </li>
                        ))}
                    </ul>

                    <div className="hero-cta-row">
                        <Link to="/vibe-match/south-bank?autostart=1&ref=home_cta" className="hero-cta-solid">
                            <span>Start 20s Match</span>
                            <ArrowRight size={16} />
                        </Link>

                        <a href="#london-vibe-drops" className="hero-cta-ghost">
                            <span>Explore London</span>
                            <ArrowDown size={14} />
                        </a>
                    </div>

                    <div className="hero-proof-row" style={{ color: '#6B7280' }}>
                        <span>
                            Powered by{' '}
                            <a
                                href="https://atmosvibe.io"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ color: '#111318', fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: '3px' }}
                            >
                                Atmosvibe
                            </a>{' '}
                            ·
                        </span>
                        <Link
                            to="/partner"
                            style={{ color: '#4F46E5', fontWeight: 700, textDecoration: 'none' }}
                        >
                            For Travel Brands &amp; DMOs →
                        </Link>
                    </div>
                </div>

                {/* RIGHT COLUMN: OPTION 1 BRUSHED TITANIUM iPHONE ON DESKTOP -> FRAMELESS NATIVE CARD ON MOBILE */}
                <div
                    onMouseEnter={() => setIsStagePaused(true)}
                    onMouseLeave={() => setIsStagePaused(false)}
                    onTouchStart={() => setIsStagePaused(true)}
                    style={{ width: '100%', maxWidth: '344px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '12px' }}
                >
                    <style>{`
                        .hero-vibe-duel:hover .hero-beat1-plate:not(:hover) { opacity: 0.74 !important; }
                        .hero-beat1-plate { transition: flex 0.34s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease, border-color 0.22s ease, transform 0.16s ease, box-shadow 0.22s ease; }
                        .hero-beat1-plate:hover { border-color: rgba(255, 255, 255, 0.44) !important; box-shadow: 0 10px 28px rgba(0, 0, 0, 0.55); }
                        .hero-beat1-plate:active { transform: scale(0.985); }
                        .hero-pick-cue { opacity: 0; transform: translateX(-4px); transition: opacity 0.2s ease, transform 0.2s ease; }
                        .hero-beat1-plate:hover .hero-pick-cue { opacity: 1; transform: translateX(0); }
                    `}</style>

                    <div className="hero-iphone-chassis" aria-label="Travelvrse iPhone interactive preview">
                        <div className="hero-iphone-screen">
                            {/* Interactive Spotify Dynamic Island Live Activity (Desktop) */}
                            <button
                                type="button"
                                onClick={handleHeroSpotifyTap}
                                className={`hero-dynamic-island ${spotifyPlayer?.isPlaying && spotifyPlayer?.activeCityKey === 'southbank' ? 'is-playing' : ''}`}
                                aria-label="Play South Bank Spotify Soundtrack"
                                title="Play South Bank (SE1) Spotify Soundtrack"
                            >
                                <span style={{
                                    width: '18px',
                                    height: '18px',
                                    borderRadius: '50%',
                                    background: '#1ed760',
                                    color: '#04101d',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexShrink: 0
                                }}>
                                    {spotifyPlayer?.isPlaying && spotifyPlayer?.activeCityKey === 'southbank'
                                        ? <Pause size={9} strokeWidth={3} />
                                        : <Play size={9} strokeWidth={3} style={{ marginLeft: '1px' }} />}
                                </span>
                                <span style={{
                                    fontSize: '10px',
                                    fontWeight: 700,
                                    color: '#f8fafc',
                                    letterSpacing: '0.01em',
                                    whiteSpace: 'nowrap',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                    flex: 1,
                                    textAlign: 'left'
                                }}>
                                    {spotifyPlayer?.isPlaying && spotifyPlayer?.activeCityKey === 'southbank' ? 'SE1 Playing' : 'SE1 Spotify'}
                                </span>
                                <span style={{ display: 'inline-flex', alignItems: 'flex-end', gap: '2px', height: '11px', flexShrink: 0 }}>
                                    <span style={{
                                        width: '2px',
                                        height: '6px',
                                        background: '#1ed760',
                                        borderRadius: '1px',
                                        animation: spotifyPlayer?.isPlaying && spotifyPlayer?.activeCityKey === 'southbank' ? 'heroIslandEq1 0.7s ease-in-out infinite' : 'none'
                                    }} />
                                    <span style={{
                                        width: '2px',
                                        height: '10px',
                                        background: '#1ed760',
                                        borderRadius: '1px',
                                        animation: spotifyPlayer?.isPlaying && spotifyPlayer?.activeCityKey === 'southbank' ? 'heroIslandEq2 0.6s ease-in-out infinite' : 'none'
                                    }} />
                                    <span style={{
                                        width: '2px',
                                        height: '5px',
                                        background: '#1ed760',
                                        borderRadius: '1px',
                                        animation: spotifyPlayer?.isPlaying && spotifyPlayer?.activeCityKey === 'southbank' ? 'heroIslandEq3 0.8s ease-in-out infinite' : 'none'
                                    }} />
                                </span>
                            </button>

                            {/* 4-Screen Equal Story Progress Bars (Clickable to jump to any screen) */}
                            <div className="hero-stage-bars">
                                {[0, 1, 2, 3].map((idx) => (
                                    <button
                                        key={idx}
                                        type="button"
                                        aria-label={`Preview screen ${idx + 1} of 4`}
                                        onClick={() => {
                                            triggerVibeHaptic('tap');
                                            setHeroStage(idx);
                                            setIsStagePaused(true);
                                        }}
                                        style={{
                                            minHeight: 0,
                                            height: '12px',
                                            padding: '4.5px 0',
                                            background: 'transparent',
                                            border: 'none',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        <div style={{
                                            width: '100%',
                                            height: '3px',
                                            borderRadius: '999px',
                                            background: 'rgba(255, 255, 255, 0.22)',
                                            overflow: 'hidden'
                                        }}>
                                            {idx < heroStage && (
                                                <div style={{ width: '100%', height: '100%', background: '#ffffff' }} />
                                            )}
                                            {idx === heroStage && (
                                                <div
                                                    key={`fill-${heroStage}-${isStagePaused}`}
                                                    className={!isStagePaused && !pickedSide ? 'hero-stage-bar-fill' : ''}
                                                    style={{
                                                        width: isStagePaused || pickedSide ? '100%' : undefined,
                                                        height: '100%',
                                                        background: 'linear-gradient(90deg, #38bdf8, #34d399)'
                                                    }}
                                                />
                                            )}
                                        </div>
                                    </button>
                                ))}
                            </div>

                            {/* ========================================================
                                SCREEN 1 OF 4: SUNLIT SOUTH BANK COVER (@ALEXCULTURE)
                               ======================================================== */}
                            {heroStage === 0 && (
                                <button
                                    key="screen-0"
                                    type="button"
                                    className="hero-stage-anim"
                                    onClick={() => {
                                        triggerVibeHaptic('tap');
                                        setHeroStage(1);
                                        setIsStagePaused(true);
                                    }}
                                    style={{
                                        position: 'relative',
                                        width: '100%',
                                        height: '100%',
                                        padding: 0,
                                        border: 'none',
                                        background: '#060b14',
                                        cursor: 'pointer',
                                        textAlign: 'left',
                                        minHeight: 0
                                    }}
                                >
                                    <div
                                        className="hero-cover-photo"
                                        style={{
                                            position: 'absolute',
                                            inset: 0,
                                            backgroundImage: 'url(/media/southbank/southbank-hero-sunlit.jpg?v=3)',
                                            backgroundSize: 'cover',
                                            backgroundPosition: 'center'
                                        }}
                                    />
                                    <div style={{
                                        position: 'absolute',
                                        inset: 0,
                                        background: 'linear-gradient(180deg, rgba(5,10,20,0.52) 0%, rgba(5,10,20,0.06) 40%, rgba(5,10,20,0.92) 100%)'
                                    }} />

                                    <div className="hero-screen-pad" style={{
                                        position: 'relative',
                                        zIndex: 2,
                                        height: '100%',
                                        padding: '60px 18px 26px 18px',
                                        boxSizing: 'border-box',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'space-between'
                                    }}>
                                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                                            <div style={{
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '7px',
                                                background: 'rgba(8, 12, 20, 0.65)',
                                                backdropFilter: 'blur(12px)',
                                                border: '1px solid rgba(255, 255, 255, 0.16)',
                                                padding: '4px 10px 4px 5px',
                                                borderRadius: '999px'
                                            }}>
                                                <img
                                                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=160"
                                                    alt="@AlexCulture"
                                                    style={{ width: '22px', height: '22px', borderRadius: '50%', objectFit: 'cover', border: '1.5px solid #38bdf8' }}
                                                />
                                                <span style={{ fontSize: '11px', fontWeight: 700, color: '#ffffff' }}>@AlexCulture</span>
                                                <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#34d399' }} />
                                            </div>

                                            <span style={{
                                                fontSize: '10px',
                                                fontWeight: 700,
                                                letterSpacing: '0.06em',
                                                textTransform: 'uppercase',
                                                color: 'rgba(255,255,255,0.9)',
                                                background: 'rgba(8, 12, 20, 0.58)',
                                                border: '1px solid rgba(255,255,255,0.14)',
                                                padding: '4px 9px',
                                                borderRadius: '999px',
                                                backdropFilter: 'blur(10px)'
                                            }}>
                                                South Bank · SE1
                                            </span>
                                        </div>

                                        <div>
                                            <div style={{ fontSize: '10.5px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#7dd3fc', marginBottom: '6px' }}>
                                                Curated by @AlexCulture
                                            </div>
                                            <div style={{
                                                fontFamily: "'Outfit', Inter, system-ui, sans-serif",
                                                fontSize: '25px',
                                                fontWeight: 800,
                                                color: '#ffffff',
                                                lineHeight: 1.12,
                                                letterSpacing: '-0.02em',
                                                marginBottom: '8px',
                                                textShadow: '0 2px 14px rgba(0,0,0,0.75)'
                                            }}>
                                                Unlock your personalised vibe guide
                                            </div>
                                            <p style={{ margin: '0 0 14px 0', fontSize: '12.5px', color: 'rgba(226,232,240,0.88)', lineHeight: 1.45 }}>
                                                Match your mood in 4 visual beats, step into a Vibe Walk, and unlock your stay.
                                            </p>
                                            <span style={{
                                                background: '#ffffff',
                                                color: '#070d19',
                                                padding: '8px 14px',
                                                borderRadius: '999px',
                                                fontSize: '12px',
                                                fontWeight: 800,
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '6px'
                                            }}>
                                                <span>Start Vibe Match</span>
                                                <ArrowRight size={13} />
                                            </span>
                                        </div>
                                    </div>
                                </button>
                            )}

                            {/* ========================================================
                                SCREEN 2 OF 4: LIVE INTERACTIVE VIBE MATCH (VS DUEL)
                               ======================================================== */}
                            {heroStage === 1 && (
                                <div
                                    key="screen-1"
                                    className="hero-stage-anim hero-screen-pad"
                                    style={{
                                        height: '100%',
                                        padding: '56px 10px 22px 10px',
                                        boxSizing: 'border-box',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        background: '#080d16'
                                    }}
                                >
                                    <div style={{ flexShrink: 0, padding: '2px 4px 10px 4px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '8px' }}>
                                            <span style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'rgba(226,232,240,0.78)' }}>
                                                South Bank
                                            </span>
                                            <div style={{ display: 'flex', alignItems: 'center', flex: 1, maxWidth: '148px' }}>
                                                {[1, 2, 3, 4].map((num, idx) => {
                                                    const isActive = idx === 0;
                                                    return (
                                                        <React.Fragment key={num}>
                                                            <div style={{
                                                                width: isActive ? '20px' : '16px',
                                                                height: isActive ? '20px' : '16px',
                                                                borderRadius: '50%',
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                justifyContent: 'center',
                                                                fontSize: '9.5px',
                                                                fontWeight: 700,
                                                                background: isActive ? '#ffffff' : 'rgba(255,255,255,0.08)',
                                                                color: isActive ? '#04101d' : 'rgba(255,255,255,0.45)',
                                                                border: isActive ? '2px solid rgba(56,189,248,0.65)' : '1px solid rgba(255,255,255,0.16)'
                                                            }}>
                                                                {num}
                                                            </div>
                                                            {idx < 3 && <div style={{ flex: 1, height: '2px', margin: '0 3px', background: 'rgba(255,255,255,0.14)' }} />}
                                                        </React.Fragment>
                                                    );
                                                })}
                                            </div>
                                            <div style={{
                                                padding: '3px 7px',
                                                borderRadius: '8px',
                                                border: '1px solid rgba(245, 158, 11, 0.35)',
                                                background: 'rgba(20, 14, 5, 0.65)',
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '3px'
                                            }}>
                                                <span style={{ fontSize: '9.5px' }}>🔒</span>
                                                <span style={{ color: '#fbbf24', fontSize: '9.5px', fontWeight: 800, fontFamily: "'Outfit', sans-serif" }}>VIBE</span>
                                            </div>
                                        </div>
                                        <div style={{ fontFamily: "'Outfit', Inter, sans-serif", fontSize: '14.5px', fontWeight: 600, color: '#ffffff', lineHeight: 1.25 }}>
                                            Which side of South Bank draws you in?
                                        </div>
                                    </div>

                                    <div className="hero-vibe-duel" style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', gap: '8px', overflow: 'hidden' }}>
                                        <button
                                            type="button"
                                            className="hero-beat1-plate"
                                            onClick={() => handleBeat1Pick('left')}
                                            style={{ flex: '1 1 50%', minHeight: 0, border: '1px solid rgba(255,255,255,0.1)' }}
                                        >
                                            <div className="hero-beat1-photo" style={{ position: 'absolute', inset: 0, backgroundImage: 'url(/media/southbank/tate-modern.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
                                            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,8,15,0.15) 0%, transparent 40%, rgba(5,8,15,0.85) 100%)' }} />
                                            <div style={{ position: 'absolute', inset: '10px 12px 12px 12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', pointerEvents: 'none' }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                    <span style={{ fontSize: '9.5px', fontWeight: 600, color: '#fff', background: 'rgba(8,12,20,0.58)', border: '1px solid rgba(255,255,255,0.14)', padding: '3px 8px', borderRadius: '999px', backdropFilter: 'blur(8px)' }}>
                                                        Winter 2026 · Riverfront
                                                    </span>
                                                    <span className="hero-pick-cue" style={{ fontSize: '10px', fontWeight: 700, color: '#04101d', background: '#fff', padding: '2px 8px', borderRadius: '999px' }}>Pick →</span>
                                                </div>
                                                <div>
                                                    <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: '17px', fontWeight: 700, color: '#fff', lineHeight: 1.15 }}>Tate Modern &amp; Riverfront</div>
                                                    <div style={{ fontSize: '11px', color: 'rgba(241,245,249,0.85)' }}>Turbine Hall art &amp; glowing St Paul’s views</div>
                                                </div>
                                            </div>
                                        </button>

                                        <span style={{
                                            position: 'absolute',
                                            top: '50%',
                                            left: '50%',
                                            transform: 'translate(-50%, -50%)',
                                            zIndex: 18,
                                            width: '32px',
                                            height: '32px',
                                            borderRadius: '50%',
                                            background: '#0b1322',
                                            border: '1.5px solid rgba(56, 189, 248, 0.48)',
                                            color: '#ffffff',
                                            fontFamily: "'Outfit', sans-serif",
                                            fontSize: '10px',
                                            fontWeight: 800,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            pointerEvents: 'none',
                                            boxShadow: '0 4px 14px rgba(0,0,0,0.65)'
                                        }}>
                                            VS
                                        </span>

                                        <button
                                            type="button"
                                            className="hero-beat1-plate"
                                            onClick={() => handleBeat1Pick('right')}
                                            style={{ flex: '1 1 50%', minHeight: 0, border: '1px solid rgba(255,255,255,0.1)' }}
                                        >
                                            <div className="hero-beat1-photo" style={{ position: 'absolute', inset: 0, backgroundImage: 'url(/media/southbank/pull-hidden-walls.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
                                            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,8,15,0.15) 0%, transparent 40%, rgba(5,8,15,0.88) 100%)' }} />
                                            <div style={{ position: 'absolute', inset: '10px 12px 12px 12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', pointerEvents: 'none' }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                    <span style={{ fontSize: '9.5px', fontWeight: 600, color: '#fff', background: 'rgba(8,12,20,0.58)', border: '1px solid rgba(255,255,255,0.14)', padding: '3px 8px', borderRadius: '999px', backdropFilter: 'blur(8px)' }}>
                                                        Changes Weekly · 300m
                                                    </span>
                                                    <span className="hero-pick-cue" style={{ fontSize: '10px', fontWeight: 700, color: '#04101d', background: '#fff', padding: '2px 8px', borderRadius: '999px' }}>Pick →</span>
                                                </div>
                                                <div>
                                                    <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: '17px', fontWeight: 700, color: '#fff', lineHeight: 1.15 }}>Leake Street Arches</div>
                                                    <div style={{ fontSize: '11px', color: 'rgba(241,245,249,0.85)' }}>Live street-art murals &amp; vault bars</div>
                                                </div>
                                            </div>
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* ========================================================
                                SCREEN 3 OF 4: VIBE WALK — LEAKE STREET ARCHES + GAMIFICATION
                               ======================================================== */}
                            {heroStage === 2 && (
                                <div
                                    key="screen-2"
                                    className="hero-stage-anim"
                                    style={{ position: 'relative', width: '100%', height: '100%', background: '#060b14' }}
                                >
                                    <div
                                        className="hero-cover-photo"
                                        style={{
                                            position: 'absolute',
                                            inset: 0,
                                            backgroundImage: 'url(/media/southbank/leake-street.jpg)',
                                            backgroundSize: 'cover',
                                            backgroundPosition: 'center',
                                            filter: 'contrast(1.06) saturate(1.08)'
                                        }}
                                    />
                                    <div style={{
                                        position: 'absolute',
                                        inset: 0,
                                        background: 'linear-gradient(180deg, rgba(5,10,20,0.62) 0%, rgba(5,10,20,0.12) 42%, rgba(5,10,20,0.92) 100%)'
                                    }} />

                                    <div className="hero-screen-pad" style={{
                                        position: 'relative',
                                        zIndex: 2,
                                        height: '100%',
                                        padding: '60px 16px 26px 16px',
                                        boxSizing: 'border-box',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'space-between'
                                    }}>
                                        {/* Top Vibe Walk Gamified HUD */}
                                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                                            <span style={{
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '5px',
                                                fontSize: '10px',
                                                fontWeight: 800,
                                                letterSpacing: '0.06em',
                                                textTransform: 'uppercase',
                                                color: '#7dd3fc',
                                                background: 'rgba(8, 12, 20, 0.72)',
                                                border: '1px solid rgba(56, 189, 248, 0.4)',
                                                padding: '5px 10px',
                                                borderRadius: '999px',
                                                backdropFilter: 'blur(10px)'
                                            }}>
                                                <Compass size={11} />
                                                <span>Vibe Walk · Stop 5</span>
                                            </span>

                                            <div style={{
                                                padding: '5px 10px',
                                                borderRadius: '10px',
                                                border: walkBeaconScouted ? '1px solid rgba(52, 211, 153, 0.5)' : '1px solid rgba(245, 158, 11, 0.42)',
                                                background: 'rgba(10, 14, 22, 0.78)',
                                                backdropFilter: 'blur(10px)',
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '5px'
                                            }}>
                                                <span style={{ fontSize: '11px' }}>{walkBeaconScouted ? '🔓' : '🔒'}</span>
                                                <span style={{
                                                    color: walkBeaconScouted ? '#34d399' : '#fbbf24',
                                                    fontSize: '10px',
                                                    fontWeight: 800,
                                                    fontFamily: "'Outfit', sans-serif",
                                                    letterSpacing: '0.05em'
                                                }}>
                                                    {walkBeaconScouted ? '5/5 UNLOCKED' : '4/5 STOPS'}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Center Interactive Pulsing Gamification Hotspot */}
                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                            <button
                                                type="button"
                                                className={!walkBeaconScouted ? 'hero-walk-beacon' : ''}
                                                onClick={() => {
                                                    triggerVibeHaptic('complete');
                                                    setWalkBeaconScouted(true);
                                                    setIsStagePaused(true);
                                                }}
                                                style={{
                                                    minHeight: 0,
                                                    padding: '10px 16px',
                                                    borderRadius: '999px',
                                                    background: walkBeaconScouted
                                                        ? 'rgba(16, 185, 129, 0.92)'
                                                        : 'rgba(8, 14, 26, 0.84)',
                                                    border: walkBeaconScouted
                                                        ? '1.5px solid #6ee7b7'
                                                        : '1.5px solid #34d399',
                                                    color: walkBeaconScouted ? '#04101d' : '#ffffff',
                                                    fontSize: '12px',
                                                    fontWeight: 800,
                                                    cursor: 'pointer',
                                                    backdropFilter: 'blur(10px)',
                                                    display: 'inline-flex',
                                                    alignItems: 'center',
                                                    gap: '7px'
                                                }}
                                            >
                                                <span>{walkBeaconScouted ? '✓' : '◉'}</span>
                                                <span>{walkBeaconScouted ? 'Mural Scouted · Stop 5' : 'Tap Hotspot · Scout Mural'}</span>
                                            </button>
                                            <span style={{
                                                fontSize: '10.5px',
                                                fontWeight: 600,
                                                color: 'rgba(241, 245, 249, 0.85)',
                                                background: 'rgba(5, 8, 17, 0.65)',
                                                padding: '3px 10px',
                                                borderRadius: '999px'
                                            }}>
                                                Drag &amp; explore before you book
                                            </span>
                                        </div>

                                        {/* Bottom Walk Scene Caption + Launch CTA */}
                                        <div>
                                            <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: '21px', fontWeight: 800, color: '#ffffff', lineHeight: 1.15, marginBottom: '4px' }}>
                                                Leake Street Arches
                                            </div>
                                            <p style={{ margin: '0 0 12px 0', fontSize: '12px', color: 'rgba(226,232,240,0.86)', lineHeight: 1.4 }}>
                                                Step inside London’s 300m legal street-art tunnel and feel the atmosphere before you book.
                                            </p>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    triggerVibeHaptic('tap');
                                                    trackStepInside3DEvent('step_inside_open', {
                                                        hoodSlug: 'south-bank',
                                                        sceneId: 'leake-street',
                                                        context: 'place',
                                                        source: 'home_hero_phone'
                                                    });
                                                    setHero3DModalOpen(true);
                                                }}
                                                style={{
                                                    width: '100%',
                                                    height: '40px',
                                                    borderRadius: '12px',
                                                    background: '#ffffff',
                                                    color: '#070d19',
                                                    fontSize: '12.5px',
                                                    fontWeight: 800,
                                                    border: 'none',
                                                    display: 'inline-flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    gap: '6px',
                                                    cursor: 'pointer',
                                                    fontFamily: 'inherit'
                                                }}
                                            >
                                                <Box size={14} />
                                                <span>Step Inside 3D Preview</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* ========================================================
                                SCREEN 4 OF 4: VIBE-FIRST CONFIRMATION DECK (LOCAL GEMS + 12TH KNOT STAY PEEK)
                               ======================================================== */}
                            {heroStage === 3 && (
                                <div
                                    key="screen-3"
                                    className="hero-stage-anim hero-screen-pad"
                                    style={{
                                        height: '100%',
                                        padding: '56px 0 22px 0',
                                        boxSizing: 'border-box',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        background: '#050b14'
                                    }}
                                >
                                    {/* Sticky 4-Tab Segmented Pill Bar — 1. Vibe Active! */}
                                    <div style={{ padding: '0 12px 10px 12px', flexShrink: 0 }}>
                                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '7px' }}>
                                            <span style={{ fontSize: '12px', fontWeight: 800, color: '#ffffff' }}>South Bank (SE1)</span>
                                            <span style={{ fontSize: '10px', fontWeight: 800, color: '#6ee7b7', background: 'rgba(16,185,129,0.18)', border: '1px solid rgba(52,211,153,0.45)', padding: '2px 8px', borderRadius: '999px' }}>
                                                Saved ({stayHearted ? 2 : 1})
                                            </span>
                                        </div>
                                        <div style={{
                                            display: 'grid',
                                            gridTemplateColumns: 'repeat(4, 1fr)',
                                            gap: '3px',
                                            height: '28px',
                                            background: 'rgba(15, 23, 42, 0.92)',
                                            border: '1px solid rgba(255, 255, 255, 0.08)',
                                            borderRadius: '999px',
                                            padding: '2px',
                                            boxSizing: 'border-box'
                                        }}>
                                            {['1. Vibe', '2. Stay', '3. Tour', '4. Music'].map((lbl, idx) => (
                                                <div
                                                    key={lbl}
                                                    style={{
                                                        borderRadius: '999px',
                                                        background: idx === 0 ? '#ffffff' : 'transparent',
                                                        color: idx === 0 ? '#070d19' : '#94a3b8',
                                                        fontSize: '9.5px',
                                                        fontWeight: 800,
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center'
                                                    }}
                                                >
                                                    {lbl}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* 85% Card 1 (Vibe-First Local Gems) + Right Peek of Card 2 (12th Knot Hotel Rooftop Scene) */}
                                    <div style={{ flex: 1, display: 'flex', gap: '10px', paddingLeft: '12px', overflow: 'hidden' }}>
                                        {/* Active Card 1: Vibe-First Local Gem Recommendation */}
                                        <div style={{
                                            flex: '0 0 85%',
                                            background: '#0b1322',
                                            border: '1px solid rgba(255, 255, 255, 0.12)',
                                            borderRadius: '18px',
                                            overflow: 'hidden',
                                            display: 'flex',
                                            flexDirection: 'column'
                                        }}>
                                            <div style={{ position: 'relative', height: '196px', flexShrink: 0 }}>
                                                <img
                                                    src="/media/southbank/pull-hidden-lanes.jpg?v=2"
                                                    alt="Gabriel's Wharf Makers Courtyard"
                                                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                                                />
                                                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,11,20,0.42) 0%, transparent 45%, rgba(11,19,34,0.88) 100%)' }} />
                                                {/* Stories photo segments */}
                                                <div style={{ position: 'absolute', top: '7px', left: '10px', right: '10px', display: 'flex', gap: '3px' }}>
                                                    {[0, 1, 2].map((s) => (
                                                        <div key={s} style={{ flex: 1, height: '2px', borderRadius: '999px', background: s === 0 ? '#ffffff' : 'rgba(255,255,255,0.3)' }} />
                                                    ))}
                                                </div>
                                                <span style={{
                                                    position: 'absolute',
                                                    top: '15px',
                                                    left: '10px',
                                                    fontSize: '9.5px',
                                                    fontWeight: 800,
                                                    letterSpacing: '0.05em',
                                                    color: '#34d399',
                                                    background: 'rgba(5,11,20,0.78)',
                                                    border: '1px solid rgba(255,255,255,0.16)',
                                                    padding: '3px 8px',
                                                    borderRadius: '999px'
                                                }}>
                                                    LOCAL GEM · #1 MATCH
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        triggerVibeHaptic('tap');
                                                        setStayHearted((p) => !p);
                                                        setIsStagePaused(true);
                                                    }}
                                                    aria-label="Like local gem"
                                                    style={{
                                                        position: 'absolute',
                                                        top: '13px',
                                                        right: '9px',
                                                        width: '32px',
                                                        height: '32px',
                                                        minHeight: 0,
                                                        minWidth: 0,
                                                        padding: 0,
                                                        borderRadius: '50%',
                                                        background: stayHearted ? 'rgba(244,63,94,0.92)' : 'rgba(5,11,20,0.72)',
                                                        border: '1px solid rgba(255,255,255,0.22)',
                                                        color: '#fff',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        cursor: 'pointer'
                                                    }}
                                                >
                                                    <Heart size={14} fill={stayHearted ? '#ffffff' : 'none'} />
                                                </button>
                                            </div>

                                            <div style={{ flex: 1, padding: '11px 12px 12px 12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                                <div>
                                                    <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: '17px', fontWeight: 800, color: '#ffffff', lineHeight: 1.18 }}>
                                                        Gabriel’s Wharf Makers
                                                    </div>
                                                    <div style={{
                                                        fontSize: '11.5px',
                                                        fontWeight: 600,
                                                        lineHeight: 1.38,
                                                        color: '#e2e8f0',
                                                        borderLeft: '2px solid #34d399',
                                                        paddingLeft: '8px',
                                                        margin: '6px 0 7px 0'
                                                    }}>
                                                        Chosen for your Hidden Lanes + Quiet Morning picks — independent printmakers &amp; cafés 2 min off the strip.
                                                    </div>
                                                    <div style={{ fontSize: '11.5px', color: '#94a3b8' }}>
                                                        Zero-chain courtyard · <strong style={{ color: '#ffffff' }}>Local gem</strong>
                                                    </div>
                                                </div>

                                                <div style={{ display: 'flex', gap: '6px', marginTop: '8px' }}>
                                                    <Link
                                                        to="/destinations/london/south-bank"
                                                        style={{
                                                            height: '36px',
                                                            padding: '0 10px',
                                                            borderRadius: '10px',
                                                            background: 'rgba(255,255,255,0.08)',
                                                            border: '1px solid rgba(255,255,255,0.16)',
                                                            color: '#e2e8f0',
                                                            fontSize: '11px',
                                                            fontWeight: 700,
                                                            textDecoration: 'none',
                                                            display: 'inline-flex',
                                                            alignItems: 'center',
                                                            gap: '4px'
                                                        }}
                                                    >
                                                        <RefreshCw size={11} />
                                                        <span>Next</span>
                                                    </Link>
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            triggerVibeHaptic('complete');
                                                            setStayHearted((p) => !p);
                                                            setIsStagePaused(true);
                                                        }}
                                                        style={{
                                                            flex: 1,
                                                            minHeight: 0,
                                                            height: '36px',
                                                            borderRadius: '10px',
                                                            background: stayHearted ? '#f43f5e' : '#ffffff',
                                                            border: 'none',
                                                            color: stayHearted ? '#ffffff' : '#070d19',
                                                            fontSize: '11.5px',
                                                            fontWeight: 800,
                                                            cursor: 'pointer',
                                                            display: 'inline-flex',
                                                            alignItems: 'center',
                                                            justifyContent: 'center',
                                                            gap: '5px'
                                                        }}
                                                    >
                                                        <Heart size={12} fill={stayHearted ? '#ffffff' : '#070d19'} />
                                                        <span>{stayHearted ? 'Liked · Saved' : 'Like this Vibe'}</span>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Right-hand Peek of Card 2 (Stay — 12th Knot Rooftop Scene, not a bedroom) */}
                                        <div style={{
                                            flex: '0 0 22%',
                                            background: '#0b1322',
                                            border: '1px solid rgba(251, 191, 36, 0.28)',
                                            borderRadius: '18px 0 0 18px',
                                            overflow: 'hidden',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            opacity: 0.82
                                        }}>
                                            <div style={{ position: 'relative', height: '196px', backgroundImage: 'url(/media/southbank/pull-rooftop-buzz.jpg?v=2)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
                                                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,11,20,0.45) 0%, transparent 50%, rgba(11,19,34,0.85) 100%)' }} />
                                                <span style={{
                                                    position: 'absolute',
                                                    top: '15px',
                                                    left: '6px',
                                                    fontSize: '8.5px',
                                                    fontWeight: 800,
                                                    color: '#fbbf24',
                                                    background: 'rgba(5,11,20,0.78)',
                                                    padding: '2px 5px',
                                                    borderRadius: '999px'
                                                }}>
                                                    STAY
                                                </span>
                                            </div>
                                            <div style={{ padding: '10px 8px' }}>
                                                <div style={{ fontSize: '12px', fontWeight: 800, color: '#ffffff', whiteSpace: 'nowrap' }}>12th Knot</div>
                                                <div style={{ fontSize: '10px', color: '#94a3b8', whiteSpace: 'nowrap' }}>Sea Cont…</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Mobile-Only Compact Spotify Bar Inside Bottom of Card (replaces Dynamic Island on real phones) */}
                            <button
                                type="button"
                                onClick={handleHeroSpotifyTap}
                                className="hero-mobile-spotify-bar"
                                style={{
                                    position: 'absolute',
                                    left: 0,
                                    right: 0,
                                    bottom: 0,
                                    zIndex: 38,
                                    minHeight: 0,
                                    height: '38px',
                                    padding: '0 14px',
                                    border: 'none',
                                    borderTop: '1px solid rgba(30, 215, 96, 0.32)',
                                    background: 'rgba(7, 14, 26, 0.92)',
                                    backdropFilter: 'blur(12px)',
                                    color: '#f8fafc',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    gap: '8px',
                                    cursor: 'pointer'
                                }}
                            >
                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', fontSize: '11.5px', fontWeight: 700 }}>
                                    <span style={{ width: '20px', height: '20px', borderRadius: '50%', background: '#1ed760', color: '#04101d', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                                        {spotifyPlayer?.isPlaying && spotifyPlayer?.activeCityKey === 'southbank' ? <Pause size={10} strokeWidth={2.8} /> : <Play size={10} strokeWidth={2.8} style={{ marginLeft: '1px' }} />}
                                    </span>
                                    <span>{spotifyPlayer?.isPlaying && spotifyPlayer?.activeCityKey === 'southbank' ? 'Playing South Bank (SE1)' : 'Play South Bank (SE1) Soundtrack'}</span>
                                </span>
                                <span style={{ fontSize: '10px', fontWeight: 700, color: '#4ade80', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                                    <Music size={10} /> Spotify
                                </span>
                            </button>

                            {/* Realistic iOS Home Indicator */}
                            <div className="hero-home-indicator" />
                        </div>
                    </div>
                </div>
            </div>
            <StepInside3DModal
                isOpen={hero3DModalOpen}
                scene={SOUTH_BANK_EXPLORE_SCENES['leake-street']}
                context="place"
                hoodSlug="south-bank"
                hoodName="South Bank"
                onClose={() => setHero3DModalOpen(false)}
            />
        </section>
    );
};

export default Hero;
