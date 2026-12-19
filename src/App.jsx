import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Hero from './components/Hero';
import ConsumerHomeSections from './components/ConsumerHomeSections';
import Footer from './components/Footer';
import MarketplacePage from './pages/MarketplacePage';
import PartnerPage from './pages/PartnerPage';
import PartnerTrendsPage from './pages/PartnerTrendsPage';
import AboutPage from './pages/AboutPage';
import CreatorPage from './pages/CreatorPage';
import BarcelonaPage from './pages/BarcelonaPage';
import PrivateDemoPage from './pages/PrivateDemoPage';
import PrivateBookPage from './pages/PrivateBookPage';
import VibeDirectoryPage from './pages/VibeDirectoryPage';
import LondonNeighbourhoodPage from './pages/LondonNeighbourhoodPage';
import LondonStayPage from './pages/LondonStayPage';
import LondonPlacePage from './pages/LondonPlacePage';
import LondonNonTouristyZonesPage from './pages/LondonNonTouristyZonesPage';
import PhotoCreditsPage from './pages/PhotoCreditsPage';
import CompareHotelsPage from './pages/CompareHotelsPage';
import ScoutProfilePage from './pages/ScoutProfilePage';
import BookingConfirmPage from './pages/BookingConfirmPage';
import CookiePolicyPage from './pages/CookiePolicyPage';
import { trackAiSearchReferrer } from './services/vibeIntentTelemetry';
import { syncClarityConsent, tagClarityRoute } from './services/clarityService';
import CookieConsentBanner from './components/CookieConsentBanner';
import PersistentSpotifyDock from './components/PersistentSpotifyDock';
import { SpotifyPlayerProvider } from './context/SpotifyPlayerContext';
import { TripBackpackProvider } from './context/TripBackpackContext';
import FlyToBackpackOverlay from './components/FlyToBackpackOverlay';
import TripBackpackDrawer from './components/TripBackpackDrawer';
import MobileSimulatorWrapper from './components/MobileSimulatorWrapper';
import LightweightMobileChallengeDemo from './components/LightweightMobileChallengeDemo';
import MobileVibePullChallenge from './components/MobileVibePullChallenge';
import LiveMobileSimulatorPage from './pages/LiveMobileSimulatorPage';
import PresenterPhoneHubPage from './pages/PresenterPhoneHubPage';
import RevenueSection from './components/RevenueSection';
import { HelmetProvider } from 'react-helmet-async';
import { Analytics } from '@vercel/analytics/react';

// Deduplicate static prerendered [data-rh="true"] tags once React 19 Helmet hoists live route tags
function dedupeHeadMetadata() {
  if (typeof document === 'undefined' || !document.head) return;
  const dedupeGroup = (nodes) => {
    if (nodes.length <= 1) return;
    const hasManagedReplacement = nodes.some((el) => !el.hasAttribute('data-rh'));
    if (hasManagedReplacement) {
      nodes.forEach((el) => {
        if (el.hasAttribute('data-rh')) el.remove();
      });
    } else {
      nodes.slice(0, -1).forEach((el) => el.remove());
    }
  };

  dedupeGroup([...document.head.querySelectorAll('title')]);
  dedupeGroup([...document.head.querySelectorAll('link[rel="canonical"]')]);
  dedupeGroup([...document.head.querySelectorAll('meta[name="description"]')]);
  dedupeGroup([...document.head.querySelectorAll('meta[name="robots"]')]);
  dedupeGroup([...document.querySelectorAll('script[type="application/ld+json"]')]);

  const byAttr = (selector, attr) => {
    const groups = new Map();
    document.head.querySelectorAll(selector).forEach((el) => {
      const k = el.getAttribute(attr);
      if (!k) return;
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(el);
    });
    groups.forEach((nodes) => dedupeGroup(nodes));
  };
  byAttr('meta[property^="og:"]', 'property');
  byAttr('meta[name^="twitter:"]', 'name');
}

// ScrollToTop component ensures we start at the top when navigating between pages (or scroll smoothly to a hash section)
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  React.useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo(0, 0);
    }
    trackAiSearchReferrer(pathname);
    tagClarityRoute(pathname);
    const raf = window.requestAnimationFrame(() => dedupeHeadMetadata());
    const t = window.setTimeout(dedupeHeadMetadata, 100);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(t);
    };
  }, [pathname, hash]);
  return null;
};

const OwnerModeBanner = () => {
  const location = useLocation();
  const [showModal, setShowModal] = React.useState(false);
  const [isBlocked, setIsBlocked] = React.useState(true);

  React.useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (
      params.get('ignore_analytics') === 'true' ||
      params.get('ignore') === 'me' ||
      params.get('ignore') === 'true' ||
      params.get('me') === 'true' ||
      params.get('notrack') === 'true'
    ) {
      if (typeof window.__setVercelAnalyticsIgnore === 'function') {
        window.__setVercelAnalyticsIgnore(true);
      } else {
        localStorage.setItem('ignore_analytics', 'true');
        document.cookie = 'ignore_analytics=true; path=/; max-age=315360000; SameSite=Lax';
      }
      syncClarityConsent();
      setIsBlocked(true);
      setShowModal(true);
    } else if (params.get('ignore_analytics') === 'false') {
      if (typeof window.__setVercelAnalyticsIgnore === 'function') {
        window.__setVercelAnalyticsIgnore(false);
      } else {
        localStorage.removeItem('ignore_analytics');
        document.cookie = 'ignore_analytics=; path=/; max-age=0; SameSite=Lax';
      }
      syncClarityConsent();
      setIsBlocked(false);
      setShowModal(true);
    }
  }, [location.search]);

  if (!showModal) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 999999, background: 'rgba(7, 9, 14, 0.88)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <div style={{ maxWidth: '520px', width: '100%', background: 'rgba(15, 23, 42, 0.98)', border: `1px solid ${isBlocked ? 'rgba(16, 185, 129, 0.5)' : 'rgba(239, 68, 68, 0.5)'}`, borderRadius: '16px', padding: '32px', textAlign: 'center', boxShadow: '0 20px 50px rgba(0,0,0,0.7)', color: '#f8fafc' }}>
        <div style={{ fontSize: '42px', marginBottom: '12px' }}>{isBlocked ? '🛡️' : '📡'}</div>
        <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '10px', color: '#f8fafc' }}>
          {isBlocked ? 'Owner Mode Active: Your Traffic Is Blocked' : 'Analytics Tracking Re-Enabled'}
        </h2>
        <p style={{ fontSize: '14px', color: '#94a3b8', lineHeight: 1.6, marginBottom: '24px' }}>
          {isBlocked
            ? 'This browser is now permanently excluded from Vercel Analytics and Microsoft Clarity across both root and www domains (via 10-year root-domain cookie + localStorage + network beacon interceptor).'
            : 'This browser will now be counted in Vercel Analytics and Microsoft Clarity like a standard visitor.'}
        </p>
        <button
          onClick={() => setShowModal(false)}
          style={{ padding: '10px 24px', borderRadius: '8px', background: '#10b981', color: '#052e16', fontWeight: 700, border: 'none', cursor: 'pointer', fontSize: '14px' }}
        >
          Got It, Continue →
        </button>
      </div>
    </div>
  );
};

const AUTOMATED_UA_RE = /(headlesschrome|phantomjs|playwright|puppeteer|selenium|webdriver|lighthouse|pagespeed|ptst|bot|crawler|spider|scrapy|curl|wget|python-requests|httpclient|gptbot|oai-searchbot|perplexitybot|claudebot|anthropic-ai)/i;

const isAutomatedBrowser = () => {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false;
  try {
    if (navigator.webdriver === true) return true;
    const ua = String(navigator.userAgent || '');
    if (!ua || AUTOMATED_UA_RE.test(ua)) return true;
    if (
      window.__playwright ||
      window.__pw_manual ||
      window.__nightmare ||
      window._phantom ||
      window.callPhantom ||
      window.domAutomation ||
      window.domAutomationController
    ) {
      return true;
    }
    if (window.outerWidth === 0 && window.outerHeight === 0) return true;
  } catch {
    return false;
  }
  return false;
};

const shouldDropAnalyticsEvent = () => {
  if (typeof window === 'undefined') return false;
  if (isAutomatedBrowser()) return true;
  const hostname = (window.location.hostname || '').toLowerCase();
  if (
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname === '0.0.0.0' ||
    hostname.includes('trycloudflare.com') ||
    hostname.includes('ngrok') ||
    hostname.includes('loca.lt') ||
    hostname.endsWith('.local')
  ) {
    return true;
  }
  if (typeof window.__shouldBlockVercelAnalytics === 'function') {
    return window.__shouldBlockVercelAnalytics();
  }
  const urlParams = new URLSearchParams(window.location.search);
  const path = window.location.pathname || '';
  if (
    urlParams.get('ignore_analytics') === 'true' ||
    urlParams.get('ignore') === 'me' ||
    urlParams.get('ignore') === 'true' ||
    urlParams.get('me') === 'true' ||
    urlParams.get('admin') === 'true' ||
    urlParams.get('presenter') === 'true' ||
    path === '/ignore-me' ||
    path === '/notrack' ||
    path.startsWith('/presenter')
  ) {
    localStorage.setItem('ignore_analytics', 'true');
    localStorage.setItem('is_owner', 'true');
    sessionStorage.setItem('ignore_analytics', 'true');
    return true;
  } else if (urlParams.get('ignore_analytics') === 'false') {
    localStorage.removeItem('ignore_analytics');
    localStorage.removeItem('is_owner');
    sessionStorage.removeItem('ignore_analytics');
  }
  if (
    localStorage.getItem('travelvrse_cookie_consent') === 'rejected' ||
    localStorage.getItem('ignore_analytics') === 'true' ||
    localStorage.getItem('is_owner') === 'true' ||
    sessionStorage.getItem('ignore_analytics') === 'true' ||
    document.cookie.includes('ignore_analytics=true') ||
    document.cookie.includes('is_owner=true')
  ) {
    return true;
  }
  const ua = navigator.userAgent || '';
  if (
    navigator.webdriver === true ||
    /HeadlessChrome|PhantomJS|Playwright|Puppeteer|Slurp|bingbot|AhrefsBot|SemrushBot|Bytespider|GPTBot|ClaudeBot|PerplexityBot|OAI-SearchBot|YandexBot|Baiduspider|DotBot|MJ12bot|Prerender|vercel-screenshot|Lighthouse|PageSpeed/i.test(ua)
  ) {
    return true;
  }
  if (
    ua.includes('Linux x86_64') &&
    ((window.outerWidth === 0 && window.outerHeight === 0) || !navigator.languages || navigator.languages.length === 0)
  ) {
    return true;
  }
  return false;
};

const IgnoreAnalyticsPage = () => {
  const [isBlocked, setIsBlocked] = React.useState(true);

  React.useEffect(() => {
    if (typeof window.__setVercelAnalyticsIgnore === 'function') {
      window.__setVercelAnalyticsIgnore(true);
    } else {
      localStorage.setItem('ignore_analytics', 'true');
      document.cookie = 'ignore_analytics=true; path=/; max-age=315360000; SameSite=Lax';
    }
    syncClarityConsent();
    setIsBlocked(true);
  }, []);

  const toggleBlock = (enable) => {
    if (typeof window.__setVercelAnalyticsIgnore === 'function') {
      window.__setVercelAnalyticsIgnore(enable);
    } else if (enable) {
      localStorage.setItem('ignore_analytics', 'true');
      document.cookie = 'ignore_analytics=true; path=/; max-age=315360000; SameSite=Lax';
    } else {
      localStorage.removeItem('ignore_analytics');
      document.cookie = 'ignore_analytics=; path=/; max-age=0; SameSite=Lax';
    }
    syncClarityConsent();
    setIsBlocked(enable);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#07090e', color: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <div style={{ maxWidth: '520px', width: '100%', background: 'rgba(15, 23, 42, 0.9)', border: `1px solid ${isBlocked ? 'rgba(16, 185, 129, 0.4)' : 'rgba(239, 68, 68, 0.4)'}`, borderRadius: '16px', padding: '32px', textAlign: 'center', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}>
        <div style={{ fontSize: '42px', marginBottom: '12px' }}>{isBlocked ? '🛡️' : '📡'}</div>
        <h1 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '10px' }}>
          {isBlocked ? 'Owner Mode Active: Your Traffic Is Blocked' : 'Analytics Tracking Re-Enabled'}
        </h1>
        <p style={{ fontSize: '14px', color: '#94a3b8', lineHeight: 1.6, marginBottom: '24px' }}>
          {isBlocked
            ? 'This browser is now permanently excluded from Vercel Analytics and Microsoft Clarity across both root and www domains (via 10-year root-domain cookie + localStorage + network beacon interceptor).'
            : 'This browser will now be counted in Vercel Analytics and Microsoft Clarity like a standard visitor.'}
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="/" style={{ padding: '10px 20px', borderRadius: '8px', background: '#10b981', color: '#052e16', fontWeight: 700, textDecoration: 'none', fontSize: '14px' }}>
            Return to Homepage →
          </a>
          <button
            onClick={() => toggleBlock(!isBlocked)}
            style={{ padding: '10px 18px', borderRadius: '8px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.15)', color: '#cbd5e1', cursor: 'pointer', fontSize: '13px' }}
          >
            {isBlocked ? 'Re-enable tracking on this device' : 'Block my traffic again'}
          </button>
        </div>
      </div>
    </div>
  );
};

const ConsumerHome = () => {
  return (
    <Layout>
      <Hero />
      <ConsumerHomeSections />
      <Footer />
    </Layout>
  );
};

const App = () => {
  React.useEffect(() => {
    syncClarityConsent();
    tagClarityRoute(window.location.pathname || '/');

    const handleStorage = (event) => {
      if (
        !event.key ||
        event.key === 'travelvrse_cookie_consent' ||
        event.key === 'ignore_analytics' ||
        event.key === 'is_owner'
      ) {
        syncClarityConsent();
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  return (
    <HelmetProvider>
      <TripBackpackProvider>
      <SpotifyPlayerProvider>
      <Router>
        <ScrollToTop />
        <OwnerModeBanner />
        <CookieConsentBanner />
        <MobileSimulatorWrapper>
          <Routes>
            <Route path="/" element={<ConsumerHome />} />
            <Route path="/ignore-me" element={<IgnoreAnalyticsPage />} />
            <Route path="/notrack" element={<IgnoreAnalyticsPage />} />
            <Route path="/cookies" element={<CookiePolicyPage />} />
            <Route path="/cookie-policy" element={<CookiePolicyPage />} />
            <Route path="/privacy" element={<Navigate to="/cookies" replace />} />
            <Route path="/privacy-policy" element={<Navigate to="/cookies" replace />} />
            <Route path="/credits" element={<PhotoCreditsPage />} />
            {/* Public Canonical SEO & GEO Destination Hubs, Comparisons & Verified Scouts */}
            {/* Canonical Public Destination Guides — Unified Richmond Template across ALL 6 London Neighbourhoods */}
            <Route path="/destinations/london/:slug" element={<LondonNeighbourhoodPage />} />
            <Route path="/destinations/london/:slug/non-touristy-zones" element={<LondonNonTouristyZonesPage />} />
            <Route path="/destinations/london/:slug/stays/:stayId" element={<LondonStayPage />} />
            <Route path="/destinations/london/:slug/places/:gemId" element={<LondonPlacePage />} />
            <Route path="/compare/sea-containers-vs-bankside-hotel" element={<CompareHotelsPage />} />
            <Route path="/compare/:comparisonSlug" element={<CompareHotelsPage />} />
            <Route path="/scouts/alex-hurd" element={<ScoutProfilePage />} />
            <Route path="/booking/confirm" element={<BookingConfirmPage />} />
            {/* Private Password-Gated Nuitée Booking Desk */}
            <Route path="/book" element={<PrivateBookPage />} />
            {/* Private Password-Gated Demo & Vibe Directory */}
            <Route path="/demo" element={<PrivateDemoPage />} />
            <Route path="/demo/southbank" element={<PrivateDemoPage />} />
            <Route path="/vibe" element={<Navigate to="/demo" replace />} />
            <Route path="/vibe-radar" element={<Navigate to="/demo" replace />} />
            <Route path="/vibe/southbank" element={<Navigate to="/demo" replace />} />
            <Route path="/mobile" element={<LiveMobileSimulatorPage />} />
            <Route path="/simulator" element={<LiveMobileSimulatorPage />} />
            <Route path="/live-mobile" element={<LiveMobileSimulatorPage />} />
            <Route path="/pull" element={<MobileVibePullChallenge initialCity="southbank" />} />
            <Route path="/pull/southbank" element={<MobileVibePullChallenge initialCity="southbank" />} />
            <Route path="/pull/copenhagen" element={<MobileVibePullChallenge initialCity="copenhagen" />} />
            <Route path="/pull/:slug" element={<MobileVibePullChallenge />} />
            <Route path="/vibe-match" element={<MobileVibePullChallenge initialCity="southbank" />} />
            <Route path="/vibe-match/southbank" element={<MobileVibePullChallenge initialCity="southbank" />} />
            <Route path="/vibe-match/south-bank" element={<MobileVibePullChallenge initialCity="southbank" />} />
            <Route path="/vibe-match/copenhagen" element={<MobileVibePullChallenge initialCity="copenhagen" />} />
            <Route path="/vibe-match/:slug" element={<MobileVibePullChallenge />} />
            <Route path="/presenter" element={<PresenterPhoneHubPage />} />
            <Route path="/demo-hub" element={<PresenterPhoneHubPage />} />
            <Route path="/play/mobile-demo" element={<LightweightMobileChallengeDemo />} />
            <Route path="/challenge/mobile" element={<LightweightMobileChallengeDemo />} />
            <Route path="/demo/joystick" element={<LightweightMobileChallengeDemo />} />
            <Route path="/marketplace" element={<MarketplacePage />} />
            <Route path="/partner" element={<PartnerPage />} />
            <Route path="/partner/trends" element={<PartnerTrendsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/creator" element={<CreatorPage />} />
            <Route path="/creator-portal" element={<Navigate to="/" replace />} />
            <Route path="/barcelona" element={<BarcelonaPage />} />
            <Route path="/contact" element={<Navigate to="/partner#partner-signup" replace />} />
            <Route path="/pricing" element={<Navigate to="/partner" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </MobileSimulatorWrapper>
        <PersistentSpotifyDock />
        <FlyToBackpackOverlay />
        <TripBackpackDrawer />
      </Router>
      </SpotifyPlayerProvider>
      </TripBackpackProvider>
      {typeof window !== 'undefined' && !['localhost', '127.0.0.1'].includes(window.location.hostname) && (
        <Analytics
          beforeSend={(event) => {
            if (shouldDropAnalyticsEvent()) {
              return null;
            }
            return event;
          }}
        />
      )}
    </HelmetProvider>
  );
};

export default App;
