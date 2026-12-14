import React from 'react';

export default function QuickAnswerFitStrip({ loveThisIf = '', skipThisIf = '', compact = false, tone = 'light' }) {
  if (!loveThisIf && !skipThisIf) return null;
  const isLight = tone === 'light';

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '10px',
        marginTop: compact ? '10px' : '12px',
        marginBottom: compact ? '0px' : '16px',
        maxWidth: compact ? '780px' : '880px'
      }}
    >
      {loveThisIf && (
        <div
          style={{
            background: isLight ? '#ECFDF5' : 'rgba(16, 185, 129, 0.07)',
            border: isLight ? '1px solid #6EE7B7' : '1px solid rgba(110, 231, 183, 0.22)',
            borderRadius: '12px',
            padding: '10px 13px',
            fontSize: '12.5px',
            color: isLight ? '#1F2937' : 'rgba(248, 247, 244, 0.86)',
            lineHeight: 1.5
          }}
        >
          <strong style={{ color: isLight ? '#065F46' : '#6ee7b7' }}>Love this if:</strong> {loveThisIf}
        </div>
      )}
      {skipThisIf && (
        <div
          style={{
            background: isLight ? '#FFFBEB' : 'rgba(245, 158, 11, 0.07)',
            border: isLight ? '1px solid #FCD34D' : '1px solid rgba(251, 191, 36, 0.22)',
            borderRadius: '12px',
            padding: '10px 13px',
            fontSize: '12.5px',
            color: isLight ? '#1F2937' : 'rgba(248, 247, 244, 0.84)',
            lineHeight: 1.5
          }}
        >
          <strong style={{ color: isLight ? '#92400E' : '#fbbf24' }}>Skip if:</strong> {skipThisIf}
        </div>
      )}
    </div>
  );
}
