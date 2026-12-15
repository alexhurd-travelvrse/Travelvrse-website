import React from 'react';
import { Link } from 'react-router-dom';
import { LONDON_COMPARISONS } from '../data/londonComparisons';
import './Footer.css';

const Footer = () => {
    const colTitleStyle = {
        fontSize: '11px',
        fontWeight: 600,
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        color: 'rgba(248, 247, 244, 0.48)',
        marginBottom: '14px'
    };
    const linkListStyle = {
        display: 'flex',
        flexDirection: 'column',
        gap: '9px'
    };
    const itemLinkStyle = {
        fontSize: '13.5px',
        color: 'rgba(248, 247, 244, 0.76)',
        textDecoration: 'none',
        fontWeight: 500
    };

    return (
        <footer className="footer-section" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', background: '#080a0d', padding: '56px 20px 36px 20px', fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif" }}>
            <div style={{ maxWidth: '1160px', margin: '0 auto' }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                    gap: '32px',
                    paddingBottom: '38px',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
                }}>
                    {/* Col 1: Brand */}
                    <div>
                        <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '21px', fontWeight: 500, color: '#f8f7f4', marginBottom: '10px', letterSpacing: '-0.02em' }}>
                            Travelvrse
                        </div>
                        <p style={{ margin: '0 0 14px 0', fontSize: '13px', color: 'rgba(248, 247, 244, 0.58)', lineHeight: 1.6 }}>
                            The Vibe-First Travel Guide. Feel the neighbourhood in 20 seconds, walk it before you book, and discover independent local spots.
                        </p>
                        <a
                            href="https://atmosvibe.io"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ fontSize: '12.5px', fontWeight: 600, color: 'rgba(248, 247, 244, 0.85)', textDecoration: 'underline', textUnderlineOffset: '3px' }}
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

                    {/* Col 3: Compare Hotels */}
                    <div>
                        <div style={colTitleStyle}>Compare Hotels</div>
                        <div style={linkListStyle}>
                            {LONDON_COMPARISONS.map((c) => (
                                <Link key={c.slug} to={`/compare/${c.slug}`} style={itemLinkStyle}>
                                    {c.headline.split(':')[0]}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Col 4: Vibe Match & Walks */}
                    <div>
                        <div style={colTitleStyle}>Interactive</div>
                        <div style={linkListStyle}>
                            <Link to="/vibe-match/south-bank" style={itemLinkStyle}>South Bank Vibe Match</Link>
                            <Link to="/destinations/london/south-bank#step-inside-3d" style={itemLinkStyle}>South Bank 3D Vibe Walk</Link>
                            <Link to="/vibe-match/richmond" style={itemLinkStyle}>Richmond Vibe Match</Link>
                            <Link to="/vibe-match/soho" style={itemLinkStyle}>Soho Vibe Match</Link>
                            <Link to="/marketplace" style={itemLinkStyle}>All Destinations &amp; Walks</Link>
                        </div>
                    </div>

                    {/* Col 5: Creators, Travel Brands & Legal */}
                    <div>
                        <div style={colTitleStyle}>Ecosystem &amp; Trust</div>
                        <div style={linkListStyle}>
                            <Link to="/about" style={itemLinkStyle}>About Us &amp; Journal</Link>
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
                    <span>&copy; {new Date().getFullYear()} Travelvrse. All rights reserved.</span>
                    <span>Independent field audits &amp; Verified Vibe Signatures by Atmosvibe</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
