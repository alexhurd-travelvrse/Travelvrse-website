import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Cookie, X, Check, Shield } from 'lucide-react';
import { syncClarityConsent } from '../services/clarityService';
import './CookieConsentBanner.css';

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
    syncClarityConsent();
    setIsVisible(false);
  };

  const handleDeclineNonEssential = () => {
    localStorage.setItem('travelvrse_cookie_consent', 'rejected');
    syncClarityConsent();
    setIsVisible(false);
  };

  if (isSimulatorRoute || !isVisible) return null;

  return (
    <div className="tv-cookie-banner" role="dialog" aria-label="Cookie and Privacy Notice">
      <div className="tv-cookie-inner">
        <div className="tv-cookie-icon" aria-hidden="true">
          <Cookie size={20} />
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="tv-cookie-head">
            <h3 className="tv-cookie-title">Cookie &amp; Privacy Notice</h3>
            <button
              type="button"
              onClick={handleDeclineNonEssential}
              aria-label="Dismiss and use essential only"
              className="tv-cookie-dismiss"
            >
              <X size={16} />
            </button>
          </div>

          <p className="tv-cookie-copy">
            We use essential cookies and anonymous analytics (including UX heatmaps) to improve our guides, never cross-site ad trackers.{' '}
            <Link to="/cookies" style={{ color: '#4F46E5', textDecoration: 'underline', fontWeight: 600 }}>
              Cookie Policy
            </Link>
            .
          </p>

          <div className="tv-cookie-actions">
            <button
              type="button"
              onClick={handleAcceptAll}
              className="tv-cookie-btn-accept"
            >
              <Check size={13} /> Accept All
            </button>

            <button
              type="button"
              onClick={handleDeclineNonEssential}
              className="tv-cookie-btn-essential"
            >
              <Shield size={13} /> Essential Only
            </button>

            <Link to="/cookies" className="tv-cookie-customize">
              Customize &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieConsentBanner;
