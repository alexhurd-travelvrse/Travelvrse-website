import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    const colTitleStyle = {
        fontSize: '11px',
        fontWeight: 800,
        letterSpacing: '0.9px',
        textTransform: 'uppercase',
        color: '#7dd3fc',
        marginBottom: '12px'
    };
    const linkListStyle = {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
    };
    const itemLinkStyle = {
        fontSize: '13px',
        color: '#cbd5e1',
        textDecoration: 'none',
        fontWeight: 500
    };

    return (
        <footer className="footer-section" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', background: '#040912', padding: '52px 20px 32px 20px' }}>
            <div style={{ maxWidth: '1160px', margin: '0 auto' }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
                    gap: '32px',
                    paddingBottom: '36px',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
                }}>
                    {/* Col 1: Brand */}
                    <div>
                        <div style={{ fontSize: '18px', fontWeight: 900, color: '#ffffff', marginBottom: '8px', letterSpacing: '-0.02em' }}>
                            TravelVRSE
                        </div>
                        <p style={{ margin: '0 0 12px 0', fontSize: '12.5px', color: '#94a3b8', lineHeight: 1.55 }}>
                            The Vibe-First Travel Guide. Feel the neighbourhood in 20 seconds, walk it before you book, and discover independent local spots.
                        </p>
                        <a
                            href="https://atmosvibe.io"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ fontSize: '12px', fontWeight: 700, color: '#34d399', textDecoration: 'none' }}
                        >
                            Powered by Atmosvibe ↗
                        </a>
                    </div>

                    {/* Col 2: London Neighbourhoods */}
                    <div>
                        <div style={colTitleStyle}>London Guides</div>
                        <div style={linkListStyle}>
                            <Link to="/destinations/london/south-bank" style={itemLinkStyle}>South Bank (SE1)</Link>
                            <Link to="/destinations/london/richmond" style={itemLinkStyle}>Richmond (TW9)</Link>
                            <Link to="/destinations/london/fulham-putney" style={itemLinkStyle}>Fulham Pier &amp; Putney</Link>
                            <Link to="/destinations/london/borough-bermondsey" style={itemLinkStyle}>Borough &amp; Bermondsey</Link>
                            <Link to="/destinations/london/soho" style={itemLinkStyle}>Soho (W1)</Link>
                            <Link to="/destinations/london/shoreditch" style={itemLinkStyle}>Shoreditch (E1 / E2)</Link>
                        </div>
                    </div>

                    {/* Col 3: Vibe Match & Walks */}
                    <div>
                        <div style={colTitleStyle}>Interactive</div>
                        <div style={linkListStyle}>
                            <Link to="/vibe-match/southbank?autostart=1" style={itemLinkStyle}>South Bank Vibe Match</Link>
                            <a href="/play/sea-containers" style={itemLinkStyle}>South Bank Vibe Walk</a>
                            <Link to="/compare/sea-containers-vs-bankside-hotel" style={itemLinkStyle}>Sea Containers vs Bankside</Link>
                            <Link to="/marketplace" style={itemLinkStyle}>All Destinations &amp; Walks</Link>
                        </div>
                    </div>

                    {/* Col 4: Creators, Travel Brands & Legal */}
                    <div>
                        <div style={colTitleStyle}>Ecosystem &amp; Trust</div>
                        <div style={linkListStyle}>
                            <Link to="/creator" style={itemLinkStyle}>For Local Scouts &amp; Creators</Link>
                            <Link to="/partner" style={itemLinkStyle}>For Travel Brands &amp; DMOs</Link>
                            <Link to="/scouts/alex-hurd" style={itemLinkStyle}>Field Verification &amp; Scouts</Link>
                            <Link to="/credits" style={itemLinkStyle}>Photo Credits &amp; Licences</Link>
                            <Link to="/cookies" style={itemLinkStyle}>Cookie &amp; Privacy Policy</Link>
                        </div>
                    </div>
                </div>

                {/* Bottom Copyright Strip */}
                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    paddingTop: '20px',
                    fontSize: '12px',
                    color: '#64748b'
                }}>
                    <span>&copy; {new Date().getFullYear()} TravelVRSE. All rights reserved.</span>
                    <span>Independent field audits &amp; Verified Vibe Signatures by Atmosvibe</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
