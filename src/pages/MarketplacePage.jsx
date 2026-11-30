import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import Footer from '../components/Footer';
import { Helmet } from 'react-helmet-async';
import { Smartphone, QrCode, Copy, Check, ExternalLink, X, ArrowRight, Share2, Lock } from 'lucide-react';
import PasswordGate from '../components/PasswordGate';

const cities = [
  { 
    name: 'Copenhagen',
    vibe: 'Indre By',
    img: '/assets/vinylroom.jpg',
    desc: 'Vibrant Scandinavian design and cozy vinyl vibes',
    shortUrl: 'https://www.travelvrse.com/play/25-hours',
    canonicalUrl: 'https://www.travelvrse.com/vibe/copenhagen/indre-by/25-hours-copenhagen',
    url: 'https://www.travelvrse.com/play/25-hours',
    geoScore: 91.6,
    atmosphereScore: 91.4,
    gemProximityScore: 91.9,
    topLocalGem: 'Rundetaarn (4.6★ • 1m walk) & TorvehallerneKBH (4.6★ • 6m walk)'
  },
  { 
    name: 'London',
    vibe: 'South Bank',
    img: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=800',
    desc: 'Curated hotels, zero-chain local gems & live vibe matching',
    shortUrl: 'https://www.travelvrse.com/destinations/london/south-bank',
    canonicalUrl: 'https://www.travelvrse.com/destinations/london/south-bank',
    url: '/destinations/london/south-bank',
    openDirect: true,
    ctaLabel: 'Explore South Bank Hub',
    ctaSublabel: 'Desktop & mobile • Live rates, 3D tour & local gems',
    geoScore: 91.3,
    atmosphereScore: 91.4,
    gemProximityScore: 90.8,
    topLocalGem: 'Tate Modern (4.6★ • 4m walk) & BFI Southbank (4.7★ • 4m walk)'
  },
  { 
    name: 'London',
    vibe: 'Ted Lasso, Richmond',
    img: '/assets/richmond_ted_lasso.jpg',
    desc: 'Explore the charming neighborhood of Richmond',
    shortUrl: 'https://www.travelvrse.com/play/ted-lasso',
    canonicalUrl: 'https://www.travelvrse.com/vibe/london/richmond/ted-lasso',
    url: 'https://www.travelvrse.com/play/ted-lasso',
    geoScore: 93.8,
    atmosphereScore: 94.3,
    gemProximityScore: 93.1,
    topLocalGem: "The Prince's Head (4.6★ • 1m walk) & Paved Court (4.8★ • 2m walk)"
  },
  { 
    name: 'Las Vegas',
    vibe: 'East of the Strip',
    img: 'https://images.unsplash.com/photo-1605833556294-ea5c7a74f57d?auto=format&fit=crop&q=80&w=800',
    desc: 'Iconic entertainment and luxury at the Virgin Hotel',
    shortUrl: 'https://www.travelvrse.com/play/virgin-vegas',
    canonicalUrl: 'https://www.travelvrse.com/vibe/las-vegas/the-strip/virgin-hotel-las-vegas',
    url: 'https://www.travelvrse.com/play/virgin-vegas',
    geoScore: 89.7,
    atmosphereScore: 89.6,
    gemProximityScore: 90.4,
    topLocalGem: 'The Theater (4.6★ • 1m walk) & Kassi Beach House (4.5★ • 1m walk)'
  },
  { 
    name: 'Barcelona',
    vibe: 'Cruise',
    img: 'https://images.pexels.com/photos/1388030/pexels-photo-1388030.jpeg?auto=compress&cs=tinysrgb&w=800',
    desc: 'Setting sail from the heart of Catalonia',
    shortUrl: 'https://www.travelvrse.com/play/msc',
    canonicalUrl: 'https://www.travelvrse.com/vibe/mediterranean/cruise/msc-europa',
    url: 'https://www.travelvrse.com/play/msc',
    geoScore: 89.8,
    atmosphereScore: 90.1,
    gemProximityScore: 89.4,
    topLocalGem: "Chef's Garden Kitchen (4.7★) & La Barceloneta Tapas (4.6★)",
    isProtected: true
  },
  { 
    name: 'Seoul',
    vibe: 'Namdaemun & ENA Suite',
    img: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&q=80&w=800',
    desc: 'Modern luxury suites, 600-year market heritage, and mountain summit vistas',
    shortUrl: 'https://www.travelvrse.com/play/seoul',
    canonicalUrl: 'https://www.travelvrse.com/vibe/seoul/namdaemun/ena-suite-seoul',
    url: 'https://www.travelvrse.com/play/seoul',
    geoScore: 90.2,
    atmosphereScore: 91.5,
    gemProximityScore: 92.8,
    topLocalGem: 'Deoksugung Stone Wall Rd (4.7★ • 2m walk) & SeMA (4.6★ • 3m walk)'
  },
  { 
    name: 'Manchester', 
    vibe: 'Northern Quarter',
    img: 'https://images.pexels.com/photos/2884144/pexels-photo-2884144.jpeg?auto=compress&cs=tinysrgb&w=800',
    desc: 'The heart of British industrial heritage'
  },
  { 
    name: 'London',
    vibe: 'Fulham Pier',
    img: '/assets/putney_riverside.jpg',
    desc: 'Thames riverfront destination, luxury wellness, and terrace dining'
  },
  { 
    name: 'Dubai',
    vibe: 'Jumeirah Beach',
    img: 'https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&q=80&w=800',
    desc: 'Iconic Arabian Gulf coastline, beach clubs, and ultra-luxury hospitality'
  },
  { 
    name: 'Chichester',
    vibe: 'The Witterings',
    img: 'https://images.unsplash.com/photo-1509233725247-49e657c54213?auto=format&fit=crop&q=80&w=800',
    desc: 'Pristine coastal dunes, golden sandbars, and quintessential English surf culture'
  }
];

const MarketplacePage = () => {
    const navigate = useNavigate();
    const [selectedModalCity, setSelectedModalCity] = useState(null);
    const [showGateForCity, setShowGateForCity] = useState(null);
    const [copied, setCopied] = useState(false);

    // Close modal on Escape key
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setSelectedModalCity(null);
                setShowGateForCity(null);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const launchCityExperience = (city, e) => {
        if (city.openDirect) {
            e?.preventDefault();
            navigate(city.url);
            return;
        }
        const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth < 768;
        if (isMobileDevice) {
            window.open(city.url, '_blank');
        } else {
            e?.preventDefault();
            setSelectedModalCity(city);
            setCopied(false);
        }
    };

    const handleExperienceClick = (city, e) => {
        if (!city.url) return;

        // Check password protection for gated experiences
        if (city.isProtected) {
            const isAuth = sessionStorage.getItem('travelvrse_authorized') === 'true';
            if (!isAuth) {
                e?.preventDefault();
                setShowGateForCity(city);
                return;
            }
        }
        
        launchCityExperience(city, e);
    };

    const handleCopyLink = () => {
        if (!selectedModalCity?.url) return;
        navigator.clipboard.writeText(selectedModalCity.url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
    };

    return (
        <Layout>
            <div className="marketplace-page" style={{ 
                background: 'var(--color-navy-deep, #050B14)', 
                minHeight: '100vh',
                paddingTop: '48px',
                paddingBottom: '100px',
                position: 'relative'
            }}>
                <div className="container">
                    <Helmet>
                        <title>All Destinations &amp; Vibe Walks | The Vibe-First Travel Guide | TravelVRSE</title>
                        <meta name="description" content="Explore Vibe Matches, Vibe Walks and Atmosvibe-verified local guides across London, Copenhagen, Las Vegas, Barcelona, Seoul and Dubai." />
                        <link rel="canonical" href="https://www.travelvrse.com/marketplace" />
                        <script type="application/ld+json">
                            {JSON.stringify({
                                '@context': 'https://schema.org',
                                '@type': 'CollectionPage',
                                '@id': 'https://www.travelvrse.com/marketplace#collection',
                                'name': 'TravelVRSE — All Destinations & Vibe Walks',
                                'url': 'https://www.travelvrse.com/marketplace',
                                'isBasedOn': { '@id': 'https://atmosvibe.io/#dataset' },
                                'mainEntity': {
                                    '@type': 'ItemList',
                                    'itemListElement': cities.filter(c => c.canonicalUrl).map((c, idx) => ({
                                        '@type': 'ListItem',
                                        'position': idx + 1,
                                        'name': `${c.name} — ${c.vibe}`,
                                        'url': c.canonicalUrl,
                                        'item': {
                                            '@type': 'TouristAttraction',
                                            'name': `${c.name} — ${c.vibe}`,
                                            'description': `${c.desc}. Verified Local Gems: ${c.topLocalGem}. Composite GEO Authority Score: ${c.geoScore}/100 (Atmosphere DNA: ${c.atmosphereScore}/100, Local Gem Proximity: ${c.gemProximityScore}/100).`,
                                            'url': c.canonicalUrl,
                                            'sameAs': c.shortUrl
                                        }
                                    }))
                                }
                            })}
                        </script>
                    </Helmet>

                    <div style={{ textAlign: 'center', marginBottom: '70px' }}>
                        <div className="hero-executive-badge animate-fade-up" style={{ marginBottom: '1.25rem' }}>
                            <span className="badge-status-dot"></span>
                            <span className="badge-tag">EXPLORE</span>
                            <span className="badge-divider"></span>
                            <span className="badge-text">THE VIBE-FIRST TRAVEL GUIDE</span>
                            <span className="badge-beta-pill">BETA</span>
                        </div>

                        <h1 className="hero-title animate-fade-up delay-1" style={{ 
                            fontFamily: "'Outfit', system-ui, -apple-system, sans-serif",
                            fontSize: 'clamp(2.6rem, 5.5vw, 4.2rem)', 
                            fontWeight: '800',
                            letterSpacing: '-0.02em',
                            lineHeight: '1.1',
                            marginBottom: '20px',
                            color: '#ffffff',
                            textShadow: '0 4px 20px rgba(0,0,0,0.5)'
                        }}>
                            <span className="text-gradient">All Destinations &amp; Vibe Walks</span>
                        </h1>

                        <p className="animate-fade-up delay-2" style={{ 
                            color: 'rgba(230, 241, 255, 0.85)', 
                            fontSize: 'clamp(1rem, 1.4vw, 1.2rem)', 
                            maxWidth: '750px', 
                            margin: '0 auto',
                            lineHeight: '1.6'
                        }}>
                            Explore neighbourhoods, stays, cruises and local walks paired with Atmosvibe-verified local trends
                        </p>
                    </div>

                    {/* SYNCED 6 LIVE LONDON NEIGHBOURHOODS (MATCHES HOMEPAGE) */}
                    <div style={{ marginBottom: '52px' }}>
                        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
                            <div>
                                <span style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase', color: '#34d399' }}>
                                    Live Now · Atmosvibe Verified
                                </span>
                                <h2 style={{ fontSize: '24px', fontWeight: 900, margin: '4px 0 0 0', color: '#ffffff' }}>
                                    6 London Neighbourhood Guides
                                </h2>
                            </div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '16px' }}>
                            {[
                                { name: 'South Bank', postcode: 'SE1', photo: '/media/southbank/pull-golden-hour.jpg', matchUrl: '/vibe-match/southbank?autostart=1', guideUrl: '/destinations/london/south-bank' },
                                { name: 'Richmond', postcode: 'TW9', photo: '/media/london/richmond.jpg', matchUrl: '/vibe-match/richmond?autostart=1', guideUrl: '/destinations/london/richmond' },
                                { name: 'Fulham Pier & Putney', postcode: 'SW6 / SW15', photo: '/media/london/fulham-putney.jpg', matchUrl: '/vibe-match/fulham-putney?autostart=1', guideUrl: '/destinations/london/fulham-putney' },
                                { name: 'Borough & Bermondsey', postcode: 'SE1', photo: '/media/london/borough-bermondsey.jpg', matchUrl: '/vibe-match/borough-bermondsey?autostart=1', guideUrl: '/destinations/london/borough-bermondsey' },
                                { name: 'Soho', postcode: 'W1', photo: '/media/london/soho.jpg', matchUrl: '/vibe-match/soho?autostart=1', guideUrl: '/destinations/london/soho' },
                                { name: 'Shoreditch', postcode: 'E1 / E2', photo: '/media/london/shoreditch.jpg', matchUrl: '/vibe-match/shoreditch?autostart=1', guideUrl: '/destinations/london/shoreditch' }
                            ].map((hood) => (
                                <div
                                    key={hood.name}
                                    className="london-drop-card"
                                    style={{
                                        borderRadius: '20px',
                                        overflow: 'hidden',
                                        minHeight: '220px',
                                        backgroundImage: `linear-gradient(180deg, rgba(5,11,20,0.22) 0%, rgba(5,11,20,0.94) 100%), url(${hood.photo})`,
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'center',
                                        padding: '16px',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'space-between'
                                    }}
                                >
                                    <span style={{ alignSelf: 'flex-start', fontSize: '10px', fontWeight: 800, color: '#34d399', background: 'rgba(16, 185, 129, 0.22)', border: '1px solid rgba(52, 211, 153, 0.45)', padding: '3px 9px', borderRadius: '999px' }}>
                                        LIVE · {hood.postcode}
                                    </span>
                                    <div>
                                        <h3 style={{ margin: '0 0 10px 0', fontSize: '20px', fontWeight: 900, color: '#ffffff' }}>{hood.name}</h3>
                                        <div style={{ display: 'flex', gap: '8px' }}>
                                            <Link to={hood.matchUrl} style={{ flex: 1, background: 'linear-gradient(135deg, #38bdf8, #10b981)', color: '#04101d', padding: '9px 10px', borderRadius: '10px', fontSize: '12px', fontWeight: 900, textDecoration: 'none', textAlign: 'center' }}>
                                                Take Vibe Match
                                            </Link>
                                            <Link to={hood.guideUrl} style={{ background: 'rgba(15,23,42,0.85)', border: '1px solid rgba(255,255,255,0.22)', color: '#ffffff', padding: '9px 12px', borderRadius: '10px', fontSize: '12px', fontWeight: 700, textDecoration: 'none' }}>
                                                Guide
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center', 
                        padding: '0 12px 16px 12px',
                        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                        marginBottom: '28px',
                        flexWrap: 'wrap',
                        gap: '12px'
                    }}>
                        <div>
                            <h2 style={{ fontSize: '20px', fontWeight: 700, margin: '0 0 4px 0', color: '#ffffff' }}>
                                All Global Destinations &amp; Verified Stays
                            </h2>
                            <p style={{ margin: 0, fontSize: '13px', color: '#94a3b8' }}>
                                Launch mobile 3D spatial challenges to claim direct rate credits
                            </p>
                        </div>
                    </div>

                    <div style={{ 
                        display: 'grid', 
                        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
                        gap: '35px',
                        padding: '10px'
                    }}>
                        {cities.map((city, index) => (
                            <div 
                                key={`${city.name}-${city.vibe || 'base'}`} 
                                className={`glass-card animate-fade-up delay-${(index % 3) + 1}`}
                                style={{ 
                                    padding: '0',
                                    borderRadius: '24px', 
                                    overflow: 'hidden',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    background: 'rgba(10, 18, 30, 0.75)',
                                    backdropFilter: 'blur(16px)',
                                    border: '1px solid rgba(255, 255, 255, 0.12)',
                                    boxShadow: '0 16px 40px rgba(0, 0, 0, 0.4)',
                                    transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                                    cursor: city.url ? 'pointer' : 'default'
                                }}
                                onClick={(e) => handleExperienceClick(city, e)}
                                onMouseOver={(e) => {
                                    if (city.url) {
                                        e.currentTarget.style.transform = 'translateY(-8px)';
                                        e.currentTarget.style.boxShadow = '0 25px 50px rgba(0, 229, 255, 0.22), 0 0 25px rgba(255, 215, 0, 0.15)';
                                        e.currentTarget.style.borderColor = 'rgba(255, 215, 0, 0.35)';
                                    }
                                }}
                                onMouseOut={(e) => {
                                    if (city.url) {
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        e.currentTarget.style.boxShadow = '0 16px 40px rgba(0, 0, 0, 0.4)';
                                        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)';
                                    }
                                }}
                            >
                                <div style={{ height: '300px', position: 'relative', overflow: 'hidden' }}>
                                    {city.isProtected && (
                                        <div style={{
                                            position: 'absolute',
                                            top: '16px',
                                            right: '16px',
                                            background: 'rgba(5, 11, 20, 0.88)',
                                            border: '1px solid rgba(255, 215, 0, 0.5)',
                                            color: '#ffd700',
                                            fontSize: '0.72rem',
                                            fontWeight: '800',
                                            letterSpacing: '0.08em',
                                            padding: '4px 12px',
                                            borderRadius: '999px',
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: '5px',
                                            backdropFilter: 'blur(10px)',
                                            boxShadow: '0 4px 15px rgba(0,0,0,0.5)',
                                            zIndex: 2
                                        }}>
                                            <Lock size={11} />
                                            <span>EXCLUSIVE ACCESS</span>
                                        </div>
                                    )}
                                    <img 
                                        src={city.img} 
                                        alt={city.name} 
                                        style={{ 
                                            width: '100%', 
                                            height: '100%', 
                                            objectFit: 'cover',
                                            transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
                                        }} 
                                        className="city-image"
                                    />
                                    <div style={{ 
                                        position: 'absolute', 
                                        inset: 0, 
                                        background: 'linear-gradient(to top, rgba(5, 11, 20, 0.95) 0%, rgba(5, 11, 20, 0.4) 50%, transparent 100%)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'flex-end',
                                        alignItems: 'center',
                                        textAlign: 'center',
                                        padding: '28px'
                                    }}>
                                        <h3 style={{ 
                                            fontFamily: "'Outfit', system-ui, -apple-system, sans-serif",
                                            color: '#ffffff', 
                                            margin: 0, 
                                            fontSize: '2rem',
                                            fontWeight: '800',
                                            letterSpacing: '-0.02em',
                                            textShadow: '0 2px 10px rgba(0,0,0,0.6)'
                                        }}>
                                            {city.name}
                                        </h3>

                                        <div style={{ 
                                            color: 'var(--color-gold-champagne, #FFD700)', 
                                            fontWeight: '700', 
                                            fontSize: '0.95rem', 
                                            textTransform: 'uppercase', 
                                            letterSpacing: '0.08em', 
                                            marginTop: '6px',
                                            minHeight: '1.4rem',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}>
                                            {city.vibe || '\u00A0'}
                                        </div>

                                        <p style={{ 
                                            color: 'rgba(230, 241, 255, 0.78)', 
                                            margin: '6px 0 0', 
                                            fontSize: '0.94rem',
                                            lineHeight: '1.45',
                                            minHeight: '2.8rem',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}>
                                            {city.desc}
                                        </p>
                                    </div>
                                </div>

                                {/* Compact 25% smaller Try on Mobile action container */}
                                <div style={{ padding: '16px 24px', flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', gap: '6px' }}>
                                    {city.url ? (
                                        city.openDirect ? (
                                            <>
                                                <Link
                                                    to={city.url}
                                                    onClick={(e) => e.stopPropagation()}
                                                    className="btn btn-primary"
                                                    style={{
                                                        width: 'auto',
                                                        minWidth: '220px',
                                                        display: 'inline-flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        gap: '8px',
                                                        padding: '0.58rem 1.3rem',
                                                        fontSize: '0.84rem',
                                                        fontWeight: '800',
                                                        borderRadius: '999px',
                                                        textDecoration: 'none'
                                                    }}
                                                >
                                                    <span>{city.ctaLabel || 'Explore Hub'}</span>
                                                    <ArrowRight size={14} />
                                                </Link>
                                                <span style={{
                                                    textAlign: 'center',
                                                    fontSize: '0.67rem',
                                                    color: 'rgba(230, 241, 255, 0.55)',
                                                    fontWeight: '600',
                                                    letterSpacing: '0.03em'
                                                }}>
                                                    {city.ctaSublabel || 'Open live destination hub'}
                                                </span>
                                            </>
                                        ) : (
                                        <>
                                            <button 
                                                className="btn btn-primary" 
                                                style={{ 
                                                    width: 'auto',
                                                    minWidth: '220px',
                                                    display: 'inline-flex', 
                                                    alignItems: 'center', 
                                                    justifyContent: 'center', 
                                                    gap: '8px',
                                                    padding: '0.58rem 1.3rem',
                                                    fontSize: '0.84rem',
                                                    fontWeight: '800',
                                                    borderRadius: '999px',
                                                    ...(city.isProtected ? {
                                                        background: 'linear-gradient(135deg, #ffd700 0%, #ffb300 100%)',
                                                        color: '#050b14',
                                                        border: 'none',
                                                        boxShadow: '0 4px 20px rgba(255, 215, 0, 0.3)'
                                                    } : {})
                                                }}
                                            >
                                                {city.isProtected ? <Lock size={14} /> : <Smartphone size={14} />}
                                                <span>{city.isProtected ? 'Exclusive Access' : 'Try on Mobile'}</span>
                                                <QrCode size={13} style={{ opacity: 0.8 }} />
                                            </button>
                                            <span style={{ 
                                                textAlign: 'center', 
                                                fontSize: '0.67rem', 
                                                color: 'rgba(230, 241, 255, 0.55)',
                                                fontWeight: '600',
                                                letterSpacing: '0.03em'
                                            }}>
                                                {city.isProtected ? 'Password protected • Scan QR or tap to launch' : 'Scan QR on desktop or tap to launch'}
                                            </span>
                                        </>
                                        )
                                    ) : (
                                        <button className="btn btn-outline" style={{ width: 'auto', minWidth: '180px', opacity: '0.5', cursor: 'not-allowed', borderStyle: 'dashed', borderRadius: '999px', padding: '0.58rem 1.3rem', fontSize: '0.84rem' }}>
                                            Coming Soon
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Option A: Desktop-to-Mobile QR Handoff Modal */}
            {selectedModalCity && (
                <div 
                    style={{
                        position: 'fixed',
                        inset: 0,
                        backgroundColor: 'rgba(5, 11, 20, 0.88)',
                        backdropFilter: 'blur(16px)',
                        WebkitBackdropFilter: 'blur(16px)',
                        zIndex: 9999,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '20px'
                    }}
                    onClick={() => setSelectedModalCity(null)}
                >
                    <div 
                        style={{
                            background: 'rgba(10, 18, 30, 0.95)',
                            backdropFilter: 'blur(24px)',
                            border: '1px solid rgba(255, 215, 0, 0.3)',
                            borderRadius: '22px',
                            maxWidth: '350px',
                            width: '100%',
                            padding: '24px 20px',
                            position: 'relative',
                            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.85), 0 0 35px rgba(0, 229, 255, 0.12)',
                            textAlign: 'center',
                            animation: 'modalSlideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close button */}
                        <button 
                            onClick={() => setSelectedModalCity(null)}
                            style={{
                                position: 'absolute',
                                top: '14px',
                                right: '14px',
                                background: 'rgba(255, 255, 255, 0.08)',
                                border: '1px solid rgba(255, 255, 255, 0.15)',
                                color: '#ffffff',
                                width: '30px',
                                height: '30px',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease'
                            }}
                            onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)'}
                            onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)'}
                            aria-label="Close"
                        >
                            <X size={15} />
                        </button>

                        {/* Eyebrow Badge */}
                        <div className="hero-executive-badge" style={{ marginBottom: '0.75rem', padding: '3px 12px' }}>
                            <span className="badge-status-dot"></span>
                            <span className="badge-tag" style={{ fontSize: '0.65rem' }}>MOBILE-FIRST</span>
                            <span className="badge-divider"></span>
                            <span className="badge-text" style={{ fontSize: '0.67rem' }}>{selectedModalCity.name}</span>
                        </div>

                        {/* Title & Vibe */}
                        <h2 style={{
                            fontFamily: "'Outfit', system-ui, -apple-system, sans-serif",
                            fontSize: '1.45rem',
                            fontWeight: '800',
                            color: '#ffffff',
                            margin: '0 0 4px 0',
                            lineHeight: '1.2'
                        }}>
                            {selectedModalCity.name} Vibe Challenge
                        </h2>

                        <div style={{
                            color: 'var(--color-gold-champagne, #FFD700)',
                            fontWeight: '700',
                            fontSize: '0.8rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.06em',
                            marginBottom: '10px'
                        }}>
                            {selectedModalCity.vibe}
                        </div>

                        <p style={{
                            color: 'rgba(230, 241, 255, 0.8)',
                            fontSize: '0.82rem',
                            lineHeight: '1.45',
                            margin: '0 auto 16px auto',
                            maxWidth: '300px'
                        }}>
                            Optimised for smartphone spatial audio, motion gyro &amp; touch interaction. Point your phone camera to launch instantly:
                        </p>

                        {/* QR Code Container */}
                        <div style={{
                            display: 'inline-flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            background: '#ffffff',
                            padding: '10px',
                            borderRadius: '16px',
                            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.5), 0 0 20px rgba(255, 215, 0, 0.25)',
                            border: '2.5px solid var(--color-gold, #FFD700)',
                            marginBottom: '16px'
                        }}>
                            <img 
                                src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&margin=3&color=050B14&bgcolor=FFFFFF&data=${encodeURIComponent(selectedModalCity.url)}`}
                                alt={`QR Code for ${selectedModalCity.name}`}
                                style={{ width: '145px', height: '145px', display: 'block' }}
                            />
                        </div>

                        {/* Action buttons */}
                        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginBottom: '14px' }}>
                            <button
                                onClick={handleCopyLink}
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                    padding: '6px 13px',
                                    background: copied ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255, 255, 255, 0.08)',
                                    border: `1px solid ${copied ? 'rgba(16, 185, 129, 0.5)' : 'rgba(255, 255, 255, 0.18)'}`,
                                    color: copied ? '#10b981' : '#ffffff',
                                    borderRadius: '999px',
                                    fontSize: '0.78rem',
                                    fontWeight: '700',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease'
                                }}
                            >
                                {copied ? <Check size={13} /> : <Copy size={13} />}
                                <span>{copied ? 'Link Copied!' : 'Copy Link'}</span>
                            </button>

                            <a
                                href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`Check out the ${selectedModalCity.name} Vibe Challenge on Travelvrse: ` + selectedModalCity.url)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                    padding: '6px 13px',
                                    background: 'rgba(37, 211, 102, 0.15)',
                                    border: '1px solid rgba(37, 211, 102, 0.4)',
                                    color: '#25D366',
                                    borderRadius: '999px',
                                    fontSize: '0.78rem',
                                    fontWeight: '700',
                                    textDecoration: 'none',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease'
                                }}
                            >
                                <Share2 size={13} />
                                <span>WhatsApp</span>
                            </a>
                        </div>

                        {/* Desktop Fallback Option */}
                        <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '14px' }}>
                            <a
                                href={selectedModalCity.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                    color: 'rgba(230, 241, 255, 0.65)',
                                    fontSize: '0.82rem',
                                    fontWeight: '500',
                                    textDecoration: 'none',
                                    transition: 'color 0.2s ease'
                                }}
                                onMouseOver={(e) => e.currentTarget.style.color = '#ffffff'}
                                onMouseOut={(e) => e.currentTarget.style.color = 'rgba(230, 241, 255, 0.65)'}
                            >
                                <span>Or open preview in desktop browser anyway</span>
                                <ExternalLink size={12} />
                            </a>
                        </div>
                    </div>
                </div>
            )}

            {/* Password Gate Modal for Protected Experiences */}
            {showGateForCity && (
                <PasswordGate 
                    onClose={() => setShowGateForCity(null)}
                    onSuccess={() => {
                        const targetCity = showGateForCity;
                        setShowGateForCity(null);
                        if (targetCity) {
                            launchCityExperience(targetCity);
                        }
                    }}
                />
            )}

            <Footer />
        </Layout>
    );
};

export default MarketplacePage;
