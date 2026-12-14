import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { ATMOSVIBE_SCHEMA_VERSION } from '../data/buildDestinationJsonLd';
import { EDITORIAL_DISCLOSURE, SCOUT_ALEX_HURD } from '../data/southBankCanonicalData';

export default function FieldVerificationPanel({
  hood,
  address,
  postcode,
  auditDate,
  refreshDate = '2026-12-13',
  tone = 'light',
  vibeMatchHref = null
}) {
  if (!hood) return null;
  const isLight = tone === 'light';
  const resolvedAddress = address || `${hood.cityName}, London`;
  const resolvedPostcode = postcode || hood.postcode;
  const resolvedAudit = auditDate || hood.lastFieldAudit || '2026-12-10';
  const atmosSignatureUrl = `https://atmosvibe.io/signatures/london/${hood.slug}`;

  return (
    <section
      aria-labelledby="field-verification-heading"
      style={{
        background: isLight ? '#FFFFFF' : '#111419',
        border: isLight ? '1px solid rgba(17, 19, 24, 0.08)' : '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '20px',
        padding: '20px 24px',
        fontSize: '12.5px',
        color: isLight ? '#4B5563' : 'rgba(248, 247, 244, 0.72)',
        lineHeight: 1.6,
        boxShadow: isLight ? '0 10px 30px rgba(17, 19, 24, 0.05)' : 'none'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
          <ShieldCheck size={16} color={isLight ? '#059669' : '#6ee7b7'} />
          <h2 id="field-verification-heading" style={{ margin: 0, fontSize: '15px', fontWeight: 700, color: isLight ? '#111318' : '#f8f7f4' }}>
            Editorial Independence &amp; Field Verification ({resolvedPostcode})
          </h2>
        </div>
        <span style={{ fontSize: '11px', fontWeight: 700, color: isLight ? '#059669' : '#6ee7b7', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          Verified Active · {ATMOSVIBE_SCHEMA_VERSION}
        </span>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: '10px',
          marginBottom: '12px',
          padding: '12px 14px',
          borderRadius: '12px',
          background: isLight ? '#F8FAFC' : 'rgba(255, 255, 255, 0.025)',
          border: isLight ? '1px solid rgba(17, 19, 24, 0.07)' : '1px solid rgba(255, 255, 255, 0.08)'
        }}
      >
        <div>
          <div style={{ fontSize: '10.5px', textTransform: 'uppercase', letterSpacing: '0.08em', color: isLight ? '#6B7280' : 'rgba(248, 247, 244, 0.5)' }}>Verified by</div>
          <Link to="/scouts/alex-hurd" style={{ color: isLight ? '#D97706' : '#e6c587', fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: '2px' }}>
            {SCOUT_ALEX_HURD.name} ({SCOUT_ALEX_HURD.handle})
          </Link>
        </div>
        <div>
          <div style={{ fontSize: '10.5px', textTransform: 'uppercase', letterSpacing: '0.08em', color: isLight ? '#6B7280' : 'rgba(248, 247, 244, 0.5)' }}>Field Audit &amp; Data Refresh</div>
          <div style={{ color: isLight ? '#111318' : '#f8f7f4', fontWeight: 600 }}>Audited {resolvedAudit} · Refreshed {refreshDate}</div>
        </div>
        <div>
          <div style={{ fontSize: '10.5px', textTransform: 'uppercase', letterSpacing: '0.08em', color: isLight ? '#6B7280' : 'rgba(248, 247, 244, 0.5)' }}>Verified Location</div>
          <div style={{ color: isLight ? '#111318' : '#f8f7f4', fontWeight: 600 }}>{resolvedAddress}, {resolvedPostcode}</div>
        </div>
        <div>
          <div style={{ fontSize: '10.5px', textTransform: 'uppercase', letterSpacing: '0.08em', color: isLight ? '#6B7280' : 'rgba(248, 247, 244, 0.5)' }}>Sensory Source</div>
          <a href={atmosSignatureUrl} target="_blank" rel="noopener noreferrer" style={{ color: isLight ? '#4F46E5' : '#7dd3fc', fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: '2px' }}>
            Atmosvibe {hood.cityName} Dataset ↗
          </a>
        </div>
      </div>

      <p style={{ margin: '0 0 6px 0' }}>{EDITORIAL_DISCLOSURE.summary}</p>
      <p style={{ margin: 0, color: isLight ? '#6B7280' : 'rgba(248, 247, 244, 0.6)' }}>
        {EDITORIAL_DISCLOSURE.affiliateNote}{' '}
        <Link to="/partner" style={{ color: isLight ? '#111318' : '#f8f7f4', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '2px' }}>
          Represent a property here? Partner with Travelvrse →
        </Link>
        {vibeMatchHref && (
          <>
            {' · '}
            <Link to={vibeMatchHref} style={{ color: isLight ? '#4F46E5' : '#7dd3fc', fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: '2px' }}>
              Open full-screen {hood.cityName} Vibe Match ↗
            </Link>
          </>
        )}
      </p>
    </section>
  );
}
