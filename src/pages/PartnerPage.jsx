import React, { useState } from 'react';
import Layout from '../components/Layout';
import BlogJournal from '../components/BlogJournal';
import TeamSection from '../components/TeamSection';
import Footer from '../components/Footer';
import { Helmet } from 'react-helmet-async';
import { ShieldCheck, TrendingUp, Users, ArrowRight } from 'lucide-react';

const PartnerPage = () => {
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData(e.target);
        
        try {
            const response = await fetch("https://formspree.io/f/xaqlrjor", {
                method: "POST",
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                setSubmitted(true);
            } else {
                alert("Something went wrong. Please try again.");
            }
        } catch (error) {
            alert("Connection error. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Layout>
            <section className="section-padding" style={{ background: '#0b0d10', minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
                <div className="container">
                    <Helmet>
                        <title>TravelVRSE | For Travel Brands &amp; DMOs — The Vibe-First Travel Guide</title>
                        <meta name="description" content="Partner with TravelVRSE, the Vibe-First Travel Guide powered by Atmosvibe. Hotels, cruise lines, tour operators and DMOs can claim Verified Vibe Signatures, license Vibe Matches and Vibe Walks, boost AI search visibility (GEO), and drive direct bookings." />
                    </Helmet>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '50px', alignItems: 'center' }}>
                         <div className="animate-fade-up">
                            <div style={{ marginBottom: '1.15rem', display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                                <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(248, 247, 244, 0.56)' }}>FOR TRAVEL BRANDS &amp; DMOS</span>
                                <span style={{ color: 'rgba(248, 247, 244, 0.25)' }}>·</span>
                                <a
                                    href="https://atmosvibe.io"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(248, 247, 244, 0.85)', textDecoration: 'underline', textUnderlineOffset: '3px' }}
                                >
                                    POWERED BY ATMOSVIBE ↗
                                </a>
                            </div>

                            <h1 style={{ fontFamily: "var(--font-display)", fontSize: 'clamp(2.3rem, 3.9vw, 3.4rem)', fontWeight: 500, marginBottom: '1.25rem', lineHeight: '1.1', letterSpacing: '-0.02em', color: '#f8f7f4' }}>
                                Turn Your Atmosphere Into <span className="text-gold">Direct Bookings &amp; AI Visibility</span>
                            </h1>
                            <p style={{ fontSize: '1.05rem', color: 'rgba(248, 247, 244, 0.76)', marginBottom: '2.5rem', maxWidth: '600px', lineHeight: '1.65' }}>
                                TravelVRSE is the Vibe-First Travel Guide, powered by Atmosvibe. Claim your Verified Vibe Signature and license whitelabel Vibe Matches and Vibe Walks to win AI search recommendations (GEO) and convert guests directly.
                            </p>
                            
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
                                <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                                    <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.14)', color: '#f8f7f4', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                        <ShieldCheck size={19} />
                                    </div>
                                    <div>
                                        <h4 style={{ fontFamily: 'var(--font-main)', color: '#f8f7f4', marginBottom: '4px', fontSize: '1.05rem', fontWeight: 600 }}>Verified Vibe Signature (SEO &amp; GEO)</h4>
                                        <p style={{ color: 'rgba(248, 247, 244, 0.68)', fontSize: '0.94rem', lineHeight: 1.55, margin: 0 }}>Independent third-party sensory verification on TravelVRSE plus an on-domain JSON-LD badge so ChatGPT, Perplexity and Google recommend you for the right guests</p>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                                    <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.14)', color: '#f8f7f4', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                        <TrendingUp size={19} />
                                    </div>
                                    <div>
                                        <h4 style={{ fontFamily: 'var(--font-main)', color: '#f8f7f4', marginBottom: '4px', fontSize: '1.05rem', fontWeight: 600 }}>Whitelabel Vibe Match &amp; Vibe Walks</h4>
                                        <p style={{ color: 'rgba(248, 247, 244, 0.68)', fontSize: '0.94rem', lineHeight: 1.55, margin: 0 }}>Let guests feel your neighbourhood and walk your property before booking direct — increasing dwell time and cutting OTA commission drag</p>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                                    <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.14)', color: '#f8f7f4', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                        <Users size={19} />
                                    </div>
                                    <div>
                                        <h4 style={{ fontFamily: 'var(--font-main)', color: '#f8f7f4', marginBottom: '4px', fontSize: '1.05rem', fontWeight: 600 }}>Live Pre-Stay Demand Intelligence</h4>
                                        <p style={{ color: 'rgba(248, 247, 244, 0.68)', fontSize: '0.94rem', lineHeight: 1.55, margin: 0 }}>See what travellers actually want before they arrive — enabling smarter room upsells, seasonal offers and neighbourhood dispersion</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="glass-card animate-fade-up delay-1" style={{ padding: '2.5rem', borderRadius: '22px' }}>
                            {!submitted ? (
                                <>
                                    <div style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(248, 247, 244, 0.52)', marginBottom: '0.75rem' }}>
                                        APPLICATIONS OPEN · BETA COHORT
                                    </div>
                                    <h3 style={{ fontFamily: "var(--font-display)", fontSize: '1.75rem', fontWeight: 500, marginBottom: '0.5rem', color: '#f8f7f4' }}>Become a Partner</h3>
                                    <p style={{ color: 'rgba(248, 247, 244, 0.68)', marginBottom: '1.75rem', fontSize: '0.94rem' }}>Fill out the form below and our partnerships team will be in touch</p>
                                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '15px' }}>
                                                <input type="text" name="firstName" placeholder="First Name" required className="form-input-premium" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)', padding: '12px 16px', borderRadius: '8px', color: 'white' }} />
                                                <input type="text" name="lastName" placeholder="Last Name" required className="form-input-premium" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)', padding: '12px 16px', borderRadius: '8px', color: 'white' }} />
                                            </div>
                                            <input type="email" name="email" placeholder="Work Email" required style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)', padding: '12px 16px', borderRadius: '8px', color: 'white' }} />
                                            <input type="text" name="company" placeholder="Company Name" required style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)', padding: '12px 16px', borderRadius: '8px', color: 'white' }} />
                                            <select name="propertyType" required style={{ background: '#0a192f', border: '1px solid rgba(255,255,255,0.12)', padding: '12px 16px', borderRadius: '8px', color: 'white' }}>
                                                <option value="">Property Type</option>
                                                <option value="hotels">Hotels</option>
                                                <option value="hostels">Hostels</option>
                                                <option value="resorts">Resorts</option>
                                                <option value="cruise">Cruise Operator</option>
                                                <option value="landmark">Landmark</option>
                                            </select>
                                            <button className="hero-search-btn" type="submit" disabled={loading} style={{ marginTop: '10px', width: '100%', justifyContent: 'center' }}>
                                                <span>{loading ? 'Sending...' : 'Register Interest'}</span>
                                                <ArrowRight size={18} />
                                            </button>
                                        </form>
                                </>
                            ) : (
                                <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                                    <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
                                    <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>Thank You!</h3>
                                    <p style={{ color: 'rgba(255,255,255,0.6)' }}>Your lead has been captured. Our partnership team will reach out within 24 hours.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>
            <BlogJournal />
            <TeamSection />
            <Footer />
        </Layout>
    );
};

export default PartnerPage;
