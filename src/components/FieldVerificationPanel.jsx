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
  refreshDate = '2026-12-13'
}) {
  if (!hood) return null;
  const resolvedAddress = address || `${hood.cityName}, London`;
  const resolvedPostcode = postcode || hood.postcode;
  const resolvedAudit = auditDate || hood.lastFieldAudit || '2026-12-10';
  const atmosSignatureUrl = `https://atmosvibe.io/signatures/london/${hood.slug}`;

  return (
    <section
      aria-labelledby="field-verification-heading"
      style={{
        background: '#111419',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '16px',
        padding: '20px 22px',
        fontSize: '12.5px',
        color: 'rgba(248, 247, 244, 0.72)',
        lineHeight: 1.6
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
          <ShieldCheck size={16} color="#6ee7b7" />
          <h2 id="field-verification-heading" style={{ margin: 0, fontSize: '15px', fontWeight: 700, color: '#f8f7f4' }}>
            Editorial Independence &amp; Field Verification ({resolvedPostcode})
          </h2>
        </div>
        <span style={{ fontSize: '11px', fontWeight: 700, color: '#6ee7b7', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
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
          background: 'rgba(255, 255, 255, 0.025)',
          border: '1px solid rgba(255, 255, 255, 0.08)'
        }}
      >
        <div>
          <div style={{ fontSize: '10.5px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(248, 247, 244, 0.5)' }}>Verified by</div>
          <Link to="/scouts/alex-hurd" style={{ color: '#e6c587', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '2px' }}>
            {SCOUT_ALEX_HURD.name} ({SCOUT_ALEX_HURD.handle})
          </Link>
        </div>
        <div>
          <div style={{ fontSize: '10.5px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(248, 247, 244, 0.5)' }}>Field Audit &amp; Data Refresh</div>
          <div style={{ color: '#f8f7f4', fontWeight: 600 }}>Audited {resolvedAudit} · Refreshed {refreshDate}</div>
        </div>
        <div>
          <div style={{ fontSize: '10.5px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(248, 247, 244, 0.5)' }}>Verified Location</div>
          <div style={{ color: '#f8f7f4', fontWeight: 600 }}>{resolvedAddress}, {resolvedPostcode}</div>
        </div>
        <div>
          <div style={{ fontSize: '10.5px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(248, 247, 244, 0.5)' }}>Sensory Source</div>
          <a href={atmosSignatureUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#7dd3fc', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '2px' }}>
            Atmosvibe {hood.cityName} Dataset ↗
          </a>
        </div>
      </div>

      <p style={{ margin: '0 0 6px 0' }}>{EDITORIAL_DISCLOSURE.summary}</p>
      <p style={{ margin: 0, color: 'rgba(248, 247, 244, 0.6)' }}>
        {EDITORIAL_DISCLOSURE.affiliateNote}{' '}
        <Link to="/partner" style={{ color: '#f8f7f4', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
          Represent a property here? Partner with Travelvrse →
        </Link>
      </p>
    </section>
  );
}
