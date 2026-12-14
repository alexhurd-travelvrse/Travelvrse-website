import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Cookie, X, Check, Shield } from 'lucide-react';

const CookieConsentBanner = () => {
  const [isVisible, setIsVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Check if user has already made a consent choice
    const consent = localStorage.getItem('travelvrse_cookie_consent');
    if (!consent) {
      // Small timeout so it doesn't jarringly flash immediately on page render
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 700);
      return () => clearTimeout(timer);
    }
  }, []);

  const isSimulatorRoute = 
    location.pathname.startsWith('/simulator') || 
    location.pathname.startsWith('/mobile') || 
    location.pathname.startsWith('/live-mobile') || 
    location.pathname.startsWith('/presenter') || 
    location.pathname.startsWith('/demo-hub') ||
    location.pathname.startsWith('/play') ||
    location.pathname.startsWith('/pull');

  const handleAcceptAll = () => {
    localStorage.setItem('travelvrse_cookie_consent', 'accepted');
    setIsVisible(false);
  };

  const handleDeclineNonEssential = () => {
    localStorage.setItem('travelvrse_cookie_consent', 'rejected');
    if (typeof window.__setVercelAnalyticsIgnore === 'function') {
      window.__setVercelAnalyticsIgnore(true);
    }
    setIsVisible(false);
  };

  if (isSimulatorRoute || !isVisible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '24px',
        left: '20px',
        right: '20px',
        maxWidth: '680px',
        margin: '0 auto',
        zIndex: 99990,
        background: 'rgba(255, 255, 255, 0.96)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid rgba(17, 19, 24, 0.12)',
        borderRadius: '20px',
        padding: '20px 24px',
        boxShadow: '0 20px 50px rgba(17, 19, 24, 0.16)',
        color: '#111318',
        fontFamily: "'Plus Jakarta Sans', Inter, system-ui, sans-serif",
        animation: 'slideUp 0.3s ease-out'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
        <div
          style={{
            padding: '10px',
            borderRadius: '12px',
            background: '#EEF2FF',
            color: '#4F46E5',
            flexShrink: 0
          }}
        >
          <Cookie size={24} />
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 700, margin: 0, color: '#111318' }}>
              Cookie &amp; Privacy Notice
            </h3>
            <button
              onClick={handleDeclineNonEssential}
              aria-label="Dismiss and use essential only"
              style={{
                background: 'transparent',
                border: 'none',
                color: '#6B7280',
                cursor: 'pointer',
                padding: '4px',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <X size={18} />
            </button>
          </div>

          <p style={{ fontSize: '13px', color: '#4B5563', lineHeight: 1.55, margin: '0 0 16px 0' }}>
            We use essential cookies and analytics to personalise destination discovery and measure anonymous, aggregated
            neighbourhood trend insights. We never sell personally identifiable data or deploy cross-site advertising trackers. Read our{' '}
            <Link to="/cookies" style={{ color: '#4F46E5', textDecoration: 'underline', fontWeight: 600 }}>
              Cookie Policy
            </Link>
            .
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <button
              onClick={handleAcceptAll}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '9px 18px',
                borderRadius: '999px',
                background: 'linear-gradient(135deg, #FF5733 0%, #E11D74 52%, #4F46E5 100%)',
                color: '#ffffff',
                fontWeight: 800,
                fontSize: '13px',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 6px 16px rgba(225, 29, 116, 0.25)',
                transition: 'opacity 0.2s'
              }}
            >
              <Check size={15} /> Accept All
            </button>

            <button
              onClick={handleDeclineNonEssential}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '9px 16px',
                borderRadius: '999px',
                background: '#F3F4F6',
                color: '#111318',
                fontWeight: 700,
                fontSize: '13px',
                border: '1px solid #D1D5DB',
                cursor: 'pointer',
                transition: 'background 0.2s'
              }}
            >
              <Shield size={14} /> Essential Only
            </button>

            <Link
              to="/cookies"
              style={{
                fontSize: '12px',
                color: '#6B7280',
                fontWeight: 600,
                textDecoration: 'none',
                marginLeft: 'auto',
                padding: '6px 8px'
              }}
            >
              Customize &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieConsentBanner;
