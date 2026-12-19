import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import Footer from '../components/Footer';
import { Helmet } from 'react-helmet-async';
import { Shield, Cookie, CheckCircle2, XCircle, Sliders, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { syncClarityConsent } from '../services/clarityService';

const CookiePolicyPage = () => {
  const [consentStatus, setConsentStatus] = useState('unset');
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('travelvrse_cookie_consent');
    if (saved === 'accepted' || saved === 'rejected') {
      setConsentStatus(saved);
    } else {
      setConsentStatus('unset');
    }
  }, []);

  const updateConsent = (status) => {
    localStorage.setItem('travelvrse_cookie_consent', status);
    setConsentStatus(status);
    syncClarityConsent();
    if (status === 'rejected') {
      setToastMessage('Vercel Analytics and Microsoft Clarity tracking disabled on this browser.');
    } else {
      setToastMessage('Analytics cookies (Vercel Analytics and Microsoft Clarity) enabled on this browser.');
    }
    setTimeout(() => setToastMessage(''), 4000);
  };

  return (
    <Layout>
      <Helmet>
        <title>Cookie Policy | Travelvrse</title>
        <meta
          name="description"
          content="Learn about how Travelvrse uses cookies, local storage, and anonymous telemetry to enhance your pre-trip discovery and protect your privacy."
        />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
      </Helmet>

      <section
        style={{
          background: '#FAF9F6',
          color: '#111318',
          padding: '60px 20px 100px 20px',
          minHeight: '85vh',
          fontFamily: "'Plus Jakarta Sans', Inter, system-ui, sans-serif"
        }}
      >
        <div style={{ maxWidth: '880px', margin: '0 auto' }}>
          {/* Breadcrumb / Return */}
          <div style={{ marginBottom: '32px' }}>
            <Link
              to="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                color: '#4F46E5',
                textDecoration: 'none',
                fontSize: '14px',
                fontWeight: 700
              }}
            >
              <ArrowLeft size={16} /> Return to Home
            </Link>
          </div>

          {/* Header */}
          <div style={{ marginBottom: '48px', borderBottom: '1px solid rgba(17, 19, 24, 0.1)', paddingBottom: '32px' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
                borderRadius: '999px',
                background: '#EEF2FF',
                border: '1px solid #C7D2FE',
                color: '#4F46E5',
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                marginBottom: '16px'
              }}
            >
              <Cookie size={15} /> Compliance &amp; Privacy Transparency
            </div>
            <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '40px', fontWeight: 700, letterSpacing: '-0.025em', margin: '0 0 12px 0', color: '#111318', textWrap: 'balance' }}>
              Travelvrse Cookie Policy
            </h1>
            <p style={{ color: '#6B7280', fontSize: '15px', margin: 0 }}>
              Last updated: December 2026 &bull; Compliant with UK PECR, UK GDPR &amp; EU ePrivacy Directive
            </p>
          </div>

          {/* Interactive Consent Management Box */}
          <div
            style={{
              background: '#FFFFFF',
              border: '1px solid #C7D2FE',
              borderRadius: '20px',
              padding: '24px 28px',
              marginBottom: '48px',
              boxShadow: '0 10px 30px rgba(79, 70, 229, 0.06)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <Sliders size={22} color="#4F46E5" />
              <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '21px', fontWeight: 600, margin: 0, color: '#111318' }}>Your Current Preference</h2>
            </div>
            <p style={{ color: '#374151', fontSize: '14px', lineHeight: 1.6, margin: '0 0 20px 0' }}>
              You have full control over non-essential performance tracking on this device. Essential cookies required
              for security and demo authentication remain active.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
              <button
                onClick={() => updateConsent('accepted')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 20px',
                  borderRadius: '999px',
                  background: consentStatus === 'accepted' ? '#059669' : '#FFFFFF',
                  color: consentStatus === 'accepted' ? '#FFFFFF' : '#374151',
                  border: consentStatus === 'accepted' ? '1px solid #059669' : '1px solid #D1D5DB',
                  fontWeight: 700,
                  fontSize: '14px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                <CheckCircle2 size={16} /> Accept All (Recommended)
              </button>

              <button
                onClick={() => updateConsent('rejected')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 20px',
                  borderRadius: '999px',
                  background: consentStatus === 'rejected' ? '#BE123C' : '#FFFFFF',
                  color: consentStatus === 'rejected' ? '#FFFFFF' : '#374151',
                  border: consentStatus === 'rejected' ? '1px solid #BE123C' : '1px solid #D1D5DB',
                  fontWeight: 700,
                  fontSize: '14px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                <XCircle size={16} /> Essential Only (Decline Analytics)
              </button>

              <span style={{ fontSize: '13px', color: '#4B5563' }}>
                Status:{' '}
                <strong
                  style={{
                    color:
                      consentStatus === 'accepted'
                        ? '#059669'
                        : consentStatus === 'rejected'
                          ? '#BE123C'
                          : '#4F46E5'
                  }}
                >
                  {consentStatus === 'accepted'
                    ? 'All Analytics Accepted'
                    : consentStatus === 'rejected'
                      ? 'Essential Only (Analytics Blocked)'
                      : 'Cookieless Mode Only (No Analytics Cookies Set)'}
                </strong>
              </span>
            </div>

            {toastMessage && (
              <div
                style={{
                  marginTop: '16px',
                  padding: '10px 16px',
                  borderRadius: '10px',
                  background: '#EEF2FF',
                  border: '1px solid #C7D2FE',
                  color: '#4F46E5',
                  fontSize: '13px',
                  fontWeight: 600
                }}
              >
                {toastMessage}
              </div>
            )}
          </div>

          {/* Section 1: Introduction */}
          <div style={{ marginBottom: '40px', lineHeight: 1.7, fontSize: '15px', color: '#374151' }}>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '25px', fontWeight: 600, color: '#111318', marginBottom: '14px' }}>
              1. What Are Cookies and Local Storage?
            </h2>
            <p>
              Cookies are small data files placed on your browser or device when you visit a website. In addition to
              traditional HTTP cookies, modern web applications make use of browser storage technologies such as{' '}
              <strong style={{ color: '#111318' }}>HTML5 LocalStorage</strong> and{' '}
              <strong style={{ color: '#111318' }}>SessionStorage</strong> to store user preferences, state, and security
              tokens safely on your local device.
            </p>
            <p>
              Travelvrse ("we", "our", or "us") respects your privacy. We strictly minimize the data we store on your
              device and do not use invasive third-party cross-site advertising cookies.
            </p>
          </div>

          {/* Section 2: Categories */}
          <div style={{ marginBottom: '40px', lineHeight: 1.7, fontSize: '15px', color: '#374151' }}>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '25px', fontWeight: 600, color: '#111318', marginBottom: '14px' }}>
              2. How Travelvrse Uses Storage Technologies
            </h2>
            <p>We classify the storage mechanisms used on this site into the following categories:</p>

            <div style={{ display: 'grid', gap: '16px', marginTop: '20px' }}>
              <div
                style={{
                  background: '#FFFFFF',
                  border: '1px solid rgba(17, 19, 24, 0.08)',
                  borderRadius: '16px',
                  padding: '20px',
                  boxShadow: '0 6px 20px rgba(17, 19, 24, 0.04)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                  <Shield size={18} color="#059669" />
                  <h3 style={{ fontSize: '17px', fontWeight: 700, color: '#111318', margin: 0 }}>
                    A. Strictly Necessary (Essential)
                  </h3>
                </div>
                <p style={{ margin: 0, fontSize: '14px', color: '#4B5563' }}>
                  These storage elements are essential for the website to function securely and cannot be disabled in our
                  systems. For example, when accessing client or investor preview portals (such as the South Bank 3D
                  destination challenge), session storage verifies authorized access without transmitting personal credentials.
                </p>
              </div>

              <div
                style={{
                  background: '#FFFFFF',
                  border: '1px solid rgba(17, 19, 24, 0.08)',
                  borderRadius: '16px',
                  padding: '20px',
                  boxShadow: '0 6px 20px rgba(17, 19, 24, 0.04)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                  <Cookie size={18} color="#4F46E5" />
                  <h3 style={{ fontSize: '17px', fontWeight: 700, color: '#111318', margin: 0 }}>
                    B. Performance &amp; Analytics (Non-Essential)
                  </h3>
                </div>
                <p style={{ margin: 0, fontSize: '14px', color: '#4B5563' }}>
                  We utilize lightweight performance telemetry provided by <strong style={{ color: '#111318' }}>Vercel Analytics</strong> to
                  measure Core Web Vitals (speed, page load latency, layout stability) and aggregate page impressions. We also use{' '}
                  <strong style={{ color: '#111318' }}>Microsoft Clarity</strong> to capture anonymous behavioral signals (clicks, taps,
                  scroll depth, viewport and device details, and pages visited) for site optimisation, UX heatmaps, session replay, and
                  bot or security filtering. Sensitive form inputs are masked automatically by default. Advertising storage (<code style={{ color: '#4F46E5', background: '#EEF2FF', padding: '1px 5px', borderRadius: '4px' }}>ad_Storage</code>) is always disabled with no cross-site ad profiling. Using Microsoft Clarity Consent API v2, Clarity operates strictly in cookieless mode until you click <strong style={{ color: '#111318' }}>Accept All</strong>, and clicking <strong style={{ color: '#111318' }}>Essential Only</strong> blocks Clarity completely. See the{' '}
                  <a
                    href="https://privacy.microsoft.com/en-gb/privacystatement"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: '#4F46E5', fontWeight: 600, textDecoration: 'underline' }}
                  >
                    Microsoft Privacy Statement
                  </a>{' '}
                  for further details. You can opt out at any time using the toggle above or the banner.
                </p>
              </div>

              <div
                style={{
                  background: '#FFFFFF',
                  border: '1px solid rgba(17, 19, 24, 0.08)',
                  borderRadius: '16px',
                  padding: '20px',
                  boxShadow: '0 6px 20px rgba(17, 19, 24, 0.04)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                  <Sliders size={18} color="#7C3AED" />
                  <h3 style={{ fontSize: '17px', fontWeight: 700, color: '#111318', margin: 0 }}>
                    C. Anonymous Local Intent Telemetry (Client-Side)
                  </h3>
                </div>
                <p style={{ margin: 0, fontSize: '14px', color: '#4B5563' }}>
                  To deliver tailored pre-trip atmospheric gem recommendations and simulate footfall dispersal for destination
                  management organizations, anonymous intent interactions (such as vibe card clicks) may be stored locally
                  in your browser's local storage (<code style={{ color: '#4F46E5', background: '#EEF2FF', padding: '1px 5px', borderRadius: '4px' }}>travelvrse_vibe_intent_telemetry_v1</code>). This
                  telemetry is tied solely to your local session and contains no personal identity data.
                </p>
              </div>
            </div>
          </div>

          {/* Section 3: Cookie Inventory Table */}
          <div style={{ marginBottom: '40px', lineHeight: 1.7, fontSize: '15px', color: '#374151' }}>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '25px', fontWeight: 600, color: '#111318', marginBottom: '14px' }}>
              3. Inventory of Cookies and Local Storage
            </h2>

            <div style={{ overflowX: 'auto', borderRadius: '16px', border: '1px solid rgba(17, 19, 24, 0.08)', background: '#FFFFFF', boxShadow: '0 6px 20px rgba(17, 19, 24, 0.04)' }}>
              <table
                style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  textAlign: 'left',
                  fontSize: '13px',
                  background: '#FFFFFF'
                }}
              >
                <thead>
                  <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E5E7EB' }}>
                    <th style={{ padding: '14px 16px', color: '#111318', fontWeight: 700 }}>Identifier</th>
                    <th style={{ padding: '14px 16px', color: '#111318', fontWeight: 700 }}>Provider</th>
                    <th style={{ padding: '14px 16px', color: '#111318', fontWeight: 700 }}>Category</th>
                    <th style={{ padding: '14px 16px', color: '#111318', fontWeight: 700 }}>Purpose</th>
                    <th style={{ padding: '14px 16px', color: '#111318', fontWeight: 700 }}>Duration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid rgba(17, 19, 24, 0.07)' }}>
                    <td style={{ padding: '14px 16px', fontFamily: 'monospace', color: '#4F46E5', fontWeight: 600 }}>travelvrse_authorized</td>
                    <td style={{ padding: '14px 16px', color: '#111318' }}>Travelvrse</td>
                    <td style={{ padding: '14px 16px', color: '#374151' }}>Strictly Necessary</td>
                    <td style={{ padding: '14px 16px', color: '#4B5563' }}>Maintains session state when accessing password-gated demo hubs.</td>
                    <td style={{ padding: '14px 16px', color: '#374151' }}>Session (Cleared on browser close)</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid rgba(17, 19, 24, 0.07)' }}>
                    <td style={{ padding: '14px 16px', fontFamily: 'monospace', color: '#4F46E5', fontWeight: 600 }}>travelvrse_cookie_consent</td>
                    <td style={{ padding: '14px 16px', color: '#111318' }}>Travelvrse</td>
                    <td style={{ padding: '14px 16px', color: '#374151' }}>Preferences</td>
                    <td style={{ padding: '14px 16px', color: '#4B5563' }}>Stores your acceptance or rejection of analytics cookies.</td>
                    <td style={{ padding: '14px 16px', color: '#374151' }}>1 Year (LocalStorage)</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid rgba(17, 19, 24, 0.07)' }}>
                    <td style={{ padding: '14px 16px', fontFamily: 'monospace', color: '#4F46E5', fontWeight: 600 }}>ignore_analytics</td>
                    <td style={{ padding: '14px 16px', color: '#111318' }}>Travelvrse</td>
                    <td style={{ padding: '14px 16px', color: '#374151' }}>Preferences</td>
                    <td style={{ padding: '14px 16px', color: '#4B5563' }}>Allows developers and testers to permanently block self-traffic from telemetry.</td>
                    <td style={{ padding: '14px 16px', color: '#374151' }}>10 Years (Cookie &amp; LocalStorage)</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid rgba(17, 19, 24, 0.07)' }}>
                    <td style={{ padding: '14px 16px', fontFamily: 'monospace', color: '#4F46E5', fontWeight: 600 }}>travelvrse_vibe_intent_telemetry_v1</td>
                    <td style={{ padding: '14px 16px', color: '#111318' }}>Travelvrse</td>
                    <td style={{ padding: '14px 16px', color: '#374151' }}>Functionality</td>
                    <td style={{ padding: '14px 16px', color: '#4B5563' }}>Anonymous local storage recording vibe selections to tune local gem recommendations.</td>
                    <td style={{ padding: '14px 16px', color: '#374151' }}>Persistent (LocalStorage)</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid rgba(17, 19, 24, 0.07)' }}>
                    <td style={{ padding: '14px 16px', fontFamily: 'monospace', color: '#4F46E5', fontWeight: 600 }}>_vercel_insights</td>
                    <td style={{ padding: '14px 16px', color: '#111318' }}>Vercel Inc.</td>
                    <td style={{ padding: '14px 16px', color: '#374151' }}>Analytics</td>
                    <td style={{ padding: '14px 16px', color: '#4B5563' }}>Aggregated page metrics and Core Web Vitals telemetry. No cross-site profiling.</td>
                    <td style={{ padding: '14px 16px', color: '#374151' }}>Per Session Beacon</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid rgba(17, 19, 24, 0.07)' }}>
                    <td style={{ padding: '14px 16px', fontFamily: 'monospace', color: '#4F46E5', fontWeight: 600 }}>_clck</td>
                    <td style={{ padding: '14px 16px', color: '#111318' }}>Microsoft Clarity</td>
                    <td style={{ padding: '14px 16px', color: '#374151' }}>Analytics</td>
                    <td style={{ padding: '14px 16px', color: '#4B5563' }}>Persists anonymous Clarity user ID for this site only when Analytics cookies are accepted.</td>
                    <td style={{ padding: '14px 16px', color: '#374151' }}>1 Year (Cookie)</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '14px 16px', fontFamily: 'monospace', color: '#4F46E5', fontWeight: 600 }}>_clsk</td>
                    <td style={{ padding: '14px 16px', color: '#111318' }}>Microsoft Clarity</td>
                    <td style={{ padding: '14px 16px', color: '#374151' }}>Analytics</td>
                    <td style={{ padding: '14px 16px', color: '#4B5563' }}>Connects multiple page views into a single Clarity session recording only when Analytics cookies are accepted.</td>
                    <td style={{ padding: '14px 16px', color: '#374151' }}>1 Day (Cookie)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Section 4: Managing Through Browsers */}
          <div style={{ marginBottom: '40px', lineHeight: 1.7, fontSize: '15px', color: '#374151' }}>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '25px', fontWeight: 600, color: '#111318', marginBottom: '14px' }}>
              4. How to Manage Cookies in Your Browser
            </h2>
            <p>
              In addition to using our preference manager above, most web browsers allow you to control cookies through their
              settings. You can set your browser to notify you when you receive a cookie, or to reject cookies altogether.
            </p>
            <ul style={{ paddingLeft: '24px', display: 'grid', gap: '8px' }}>
              <li>
                <a
                  href="https://support.google.com/chrome/answer/95647"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#4F46E5', fontWeight: 600, textDecoration: 'none' }}
                >
                  Manage cookies in Google Chrome &rarr;
                </a>
              </li>
              <li>
                <a
                  href="https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#4F46E5', fontWeight: 600, textDecoration: 'none' }}
                >
                  Manage cookies in Apple Safari &rarr;
                </a>
              </li>
              <li>
                <a
                  href="https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#4F46E5', fontWeight: 600, textDecoration: 'none' }}
                >
                  Manage cookies in Mozilla Firefox &rarr;
                </a>
              </li>
              <li>
                <a
                  href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#4F46E5', fontWeight: 600, textDecoration: 'none' }}
                >
                  Manage cookies in Microsoft Edge &rarr;
                </a>
              </li>
            </ul>
          </div>

          {/* Section 5: Contact */}
          <div
            style={{
              background: '#FFFFFF',
              border: '1px solid rgba(17, 19, 24, 0.08)',
              borderRadius: '20px',
              padding: '28px',
              fontSize: '15px',
              color: '#4B5563',
              boxShadow: '0 6px 20px rgba(17, 19, 24, 0.04)'
            }}
          >
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '21px', fontWeight: 600, color: '#111318', marginBottom: '10px' }}>
              5. Questions or Inquiries
            </h2>
            <p style={{ margin: '0 0 12px 0' }}>
              If you have any questions regarding this Cookie Policy or our data handling practices, please contact:
            </p>
            <p style={{ margin: 0, color: '#374151' }}>
              <strong style={{ color: '#111318' }}>Travelvrse Data Privacy Officer</strong><br />
              Email:{' '}
              <a href="mailto:privacy@travelvrse.com" style={{ color: '#4F46E5', fontWeight: 600, textDecoration: 'none' }}>
                privacy@travelvrse.com
              </a>
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </Layout>
  );
};

export default CookiePolicyPage;
