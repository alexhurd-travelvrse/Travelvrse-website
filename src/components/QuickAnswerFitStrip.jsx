import React from 'react';

export default function QuickAnswerFitStrip({ loveThisIf = '', skipThisIf = '', compact = false }) {
  if (!loveThisIf && !skipThisIf) return null;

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
            background: 'rgba(16, 185, 129, 0.07)',
            border: '1px solid rgba(110, 231, 183, 0.22)',
            borderRadius: '10px',
            padding: '10px 12px',
            fontSize: '12.5px',
            color: 'rgba(248, 247, 244, 0.86)',
            lineHeight: 1.5
          }}
        >
          <strong style={{ color: '#6ee7b7' }}>Love this if:</strong> {loveThisIf}
        </div>
      )}
      {skipThisIf && (
        <div
          style={{
            background: 'rgba(245, 158, 11, 0.07)',
            border: '1px solid rgba(251, 191, 36, 0.22)',
            borderRadius: '10px',
            padding: '10px 12px',
            fontSize: '12.5px',
            color: 'rgba(248, 247, 244, 0.84)',
            lineHeight: 1.5
          }}
        >
          <strong style={{ color: '#fbbf24' }}>Skip if:</strong> {skipThisIf}
        </div>
      )}
    </div>
  );
}
