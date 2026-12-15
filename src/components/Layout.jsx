import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { Backpack, Menu, X } from 'lucide-react';
import { useTripBackpack } from '../context/TripBackpackContext';
import './Layout.css';
import './TripBackpack.css';


const Layout = ({ children }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const backpack = useTripBackpack();

    const handleExploreClick = (e) => {
        e.preventDefault();
        setIsMenuOpen(false);
        if (location.pathname === '/') {
            const el = document.getElementById('london-vibe-drops');
            if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                return;
            }
        }
        navigate('/#london-vibe-drops');
    };

    const isConsumerDirectoryRoute =
        location.pathname.startsWith('/destinations') ||
        location.pathname.startsWith('/compare') ||
        location.pathname.startsWith('/scouts') ||
        location.pathname.startsWith('/booking');

    return (
        <>
            <header className="main-header">
                <div className="container header-content">
                    <Link to="/" className="logo" onClick={() => setIsMenuOpen(false)} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                        <img
                            src="/models/travelvrse_logo_main.svg"
                            alt="Travelvrse"
                            className="nav-logo"
                        />
                        <span style={{
                            fontSize: '10px',
                            fontWeight: 600,
                            letterSpacing: '0.12em',
                            color: 'rgba(248, 247, 244, 0.72)',
                            background: 'rgba(255, 255, 255, 0.06)',
                            border: '1px solid rgba(255, 255, 255, 0.16)',
                            borderRadius: '999px',
                            padding: '2px 8px',
                            textTransform: 'uppercase'
                        }}>
                            BETA
                        </span>
                    </Link>

                    <div className="header-right-group">
                        <nav className={`header-nav ${isMenuOpen ? 'open' : ''}`}>
                            <a href="/#london-vibe-drops" className="nav-link" onClick={handleExploreClick}>EXPLORE</a>
                            <Link to="/creator" className="nav-link" onClick={() => setIsMenuOpen(false)}>CREATORS</Link>
                            <Link to="/partner" className="nav-link" onClick={() => setIsMenuOpen(false)}>FOR TRAVEL BRANDS &amp; DMOS</Link>
                            <Link to="/about" className="nav-link" onClick={() => setIsMenuOpen(false)}>ABOUT</Link>
                        </nav>

                        {backpack && (
                            <button
                                id="travelvrse-backpack-btn"
                                type="button"
                                className={`tv-backpack-header-btn ${(backpack.count || 0) > 0 ? 'has-items' : ''} ${backpack.landedPulse ? 'is-bouncing' : ''}`}
                                onClick={() => {
                                    setIsMenuOpen(false);
                                    backpack.openDrawer();
                                }}
                                aria-label={`Open My Backpack (${backpack.count || 0} saved items)`}
                            >
                                <Backpack size={15} />
                                <span className="tv-backpack-header-label">My Backpack</span>
                                <span className="tv-backpack-count-pill">{backpack.count || 0}</span>
                            </button>
                        )}

                        {/* Mobile Menu Button */}
                        <button
                            className="mobile-menu-btn"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            {isMenuOpen ? <X size={30} /> : <Menu size={30} />}
                        </button>
                    </div>
                </div>
            </header>

            <main className="main-content" style={{ marginTop: '80px' }}>
                {children}
            </main>
        </>
    );
};

export default Layout;
