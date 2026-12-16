import React from 'react';
import { Link } from 'react-router-dom';
import './QuickAnswerFitStrip.css';

export default function QuickAnswerFitStrip({
  loveThisIf = '',
  skipThisIf = '',
  nonTouristyZones = null,
  compact = false,
  tone = 'light',
  variant = 'editorial',
  swipeOnMobile = false
}) {
  const hasZones = Boolean(nonTouristyZones?.items?.length);
  if (!loveThisIf && !skipThisIf && !hasZones) return null;
  const isLight = tone === 'light';
  const isEditorial = isLight && variant === 'editorial';

  return (
    <div
      className={`qafs-grid ${hasZones ? 'has-zones' : ''} ${swipeOnMobile ? 'is-mobile-swipe' : ''}`}
      style={{
        gap: isEditorial ? '8px' : '10px',
        marginTop: compact ? (isEditorial ? '6px' : '10px') : '12px',
        marginBottom: compact ? '0px' : '16px',
        maxWidth: hasZones || swipeOnMobile ? '100%' : (compact ? '780px' : '880px')
      }}
    >
      {loveThisIf && (
        <div
          className="qafs-card"
          style={{
            background: isEditorial
              ? 'rgba(255, 255, 255, 0.82)'
              : isLight
                ? '#ECFDF5'
                : 'rgba(16, 185, 129, 0.07)',
            border: isEditorial
              ? '1px solid rgba(17, 19, 24, 0.07)'
              : isLight
                ? '1px solid #6EE7B7'
                : '1px solid rgba(110, 231, 183, 0.22)',
            borderLeft: isEditorial ? '3px solid #10B981' : undefined,
            borderRadius: '12px',
            padding: isEditorial ? '8px 12px' : '10px 13px',
            fontSize: '12.5px',
            color: isLight ? '#1F2937' : 'rgba(248, 247, 244, 0.86)',
            lineHeight: 1.48
          }}
        >
          <strong style={{ color: isLight ? '#065F46' : '#6ee7b7' }}>Love this if:</strong> {loveThisIf}
        </div>
      )}
      {skipThisIf && (
        <div
          className="qafs-card"
          style={{
            background: isEditorial
              ? 'rgba(255, 255, 255, 0.82)'
              : isLight
                ? '#FFFBEB'
                : 'rgba(245, 158, 11, 0.07)',
            border: isEditorial
              ? '1px solid rgba(17, 19, 24, 0.07)'
              : isLight
                ? '1px solid #FCD34D'
                : '1px solid rgba(251, 191, 36, 0.22)',
            borderLeft: isEditorial ? '3px solid #F59E0B' : undefined,
            borderRadius: '12px',
            padding: isEditorial ? '8px 12px' : '10px 13px',
            fontSize: '12.5px',
            color: isLight ? '#1F2937' : 'rgba(248, 247, 244, 0.84)',
            lineHeight: 1.48
          }}
        >
          <strong style={{ color: isLight ? '#92400E' : '#fbbf24' }}>Skip if:</strong> {skipThisIf}
        </div>
      )}
      {hasZones && (
        <div
          className="qafs-card"
          style={{
            background: isEditorial
              ? 'rgba(255, 255, 255, 0.82)'
              : isLight
                ? '#EEF2FF'
                : 'rgba(79, 70, 229, 0.14)',
            border: isEditorial
              ? '1px solid rgba(17, 19, 24, 0.07)'
              : isLight
                ? '1px solid #C7D2FE'
                : '1px solid rgba(129, 140, 248, 0.3)',
            borderLeft: isEditorial ? '3px solid #4F46E5' : undefined,
            borderRadius: '12px',
            padding: isEditorial ? '8px 12px' : '10px 13px',
            fontSize: '12.5px',
            color: isLight ? '#1F2937' : 'rgba(248, 247, 244, 0.88)',
            lineHeight: 1.42,
            display: 'flex',
            flexDirection: 'column',
            gap: '5px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
            <strong style={{ color: isLight ? '#3730A3' : '#a5b4fc' }}>Non-Touristy Zones</strong>
            {nonTouristyZones.guideUrl && (
              <Link
                to={nonTouristyZones.guideUrl}
                style={{
                  fontSize: '11.5px',
                  fontWeight: 700,
                  color: isLight ? '#4F46E5' : '#7dd3fc',
                  textDecoration: 'underline',
                  textUnderlineOffset: '2px',
                  whiteSpace: 'nowrap'
                }}
              >
                Full Vibe Guide →
              </Link>
            )}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {nonTouristyZones.items.map((z) => (
              <Link
                key={z.id}
                to={z.href}
                style={{
                  fontSize: '12px',
                  fontWeight: 600,
                  color: isLight ? '#1E1B4B' : '#e0e7ff',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  gap: '8px'
                }}
              >
                <span style={{ textDecoration: 'underline', textDecorationColor: isLight ? 'rgba(79, 70, 229, 0.35)' : 'rgba(165, 180, 252, 0.4)', textUnderlineOffset: '2px' }}>
                  {z.name}
                </span>
                <span style={{ fontSize: '11px', color: isLight ? '#4F46E5' : '#a5b4fc', fontWeight: 700, whiteSpace: 'nowrap' }}>
                  {z.walkFromPeak} →
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
