import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, FileText, ShieldCheck, Sparkles, X } from 'lucide-react';

export default function VibeWalkTermsModal({
  isOpen = false,
  onClose,
  propertyName = 'Sea Containers London'
}) {
  if (!isOpen) return null;

  return (
    <div
      className="no-camera-drag"
      role="dialog"
      aria-modal="true"
      aria-label="Vibe Walk Stylized 3D Terms and Disclosure"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100035,
        pointerEvents: 'auto',
        background: 'rgba(2, 6, 18, 0.86)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        boxSizing: 'border-box',
        fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif"
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '480px',
          maxHeight: '86dvh',
          overflowY: 'auto',
          background: 'linear-gradient(145deg, rgba(8, 20, 42, 0.98) 0%, rgba(4, 10, 24, 0.99) 100%)',
          border: '1.5px solid rgba(103, 232, 249, 0.45)',
          borderRadius: '22px',
          padding: '22px 20px',
          boxShadow: '0 24px 68px rgba(0, 0, 0, 0.92), 0 0 32px rgba(0, 229, 255, 0.18)',
          color: '#ffffff',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
          boxSizing: 'border-box'
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '12px',
                background: 'rgba(0, 229, 255, 0.16)',
                border: '1.4px solid #67e8f9',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
            >
              <ShieldCheck size={19} color="#67e8f9" />
            </div>
            <div>
              <div style={{ fontSize: '10px', fontWeight: 800, color: '#67e8f9', letterSpacing: '0.09em', textTransform: 'uppercase' }}>
                Disclosure · Vibe Walk · Stylized 3D
              </div>
              <h2 style={{ margin: '2px 0 0 0', fontSize: '16px', fontWeight: 800, color: '#ffffff', lineHeight: 1.25 }}>
                Atmospheric 3D Preview Notice
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Disclosure"
            style={{
              width: '32px',
              height: '32px',
              minHeight: 0,
              minWidth: 0,
              padding: 0,
              borderRadius: '999px',
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              color: '#ffffff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0
            }}
          >
            <X size={15} />
          </button>
        </div>

        {/* 1. Artistic Spatial Reconstruction */}
        <div
          style={{
            background: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '14px',
            padding: '12px 14px',
            display: 'flex',
            flexDirection: 'column',
            gap: '5px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 800, color: '#38bdf8' }}>
            <Sparkles size={14} color="#38bdf8" />
            <span>1. Stylized 3D Spatial Preview</span>
          </div>
          <p style={{ margin: 0, fontSize: '12.5px', color: 'rgba(226, 232, 240, 0.88)', lineHeight: 1.5 }}>
            Vibe Walk 3D scenes are stylized Gaussian Splat reconstructions created to help you feel the social energy, sightlines, and street atmosphere before visiting. They are not architectural floor plans, CAD measurements, or exact physical replicas.
          </p>
        </div>

        {/* 2. On-Foot Scout Notes & 2D Reality Snapshots */}
        <div
          style={{
            background: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '14px',
            padding: '12px 14px',
            display: 'flex',
            flexDirection: 'column',
            gap: '5px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 800, color: '#f59e0b' }}>
            <Camera size={14} color="#f59e0b" />
            <span>2. Field-Checked Scout Notes &amp; 2D Reality Photos</span>
          </div>
          <p style={{ margin: 0, fontSize: '12.5px', color: 'rgba(226, 232, 240, 0.88)', lineHeight: 1.5 }}>
            Scout Pins surface practical arrival, entrance, noise, and timing notes recorded on foot. Tap <strong>2D Reality Photo</strong> inside any Scout Pin at any time to compare directly with verified photography.
          </p>
        </div>

        {/* 3. Verified Booking Specs */}
        <div
          style={{
            background: 'rgba(16, 185, 129, 0.08)',
            border: '1px solid rgba(16, 185, 129, 0.35)',
            borderRadius: '14px',
            padding: '12px 14px',
            display: 'flex',
            flexDirection: 'column',
            gap: '5px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 800, color: '#6ee7b7' }}>
            <FileText size={14} color="#6ee7b7" />
            <span>3. Verified Room Specifications &amp; Member Rates</span>
          </div>
          <p style={{ margin: 0, fontSize: '12.5px', color: 'rgba(241, 245, 249, 0.9)', lineHeight: 1.5 }}>
            No hotel bedrooms are shown in 3D splats. Any accommodation reservation is governed strictly by the verified 2D photography, official room description, and live Nuitee Member Rate displayed on the Stay page. Travelvrse is independent of {propertyName} unless stated.
          </p>
        </div>

        {/* Partner Claim & Upgrade CTA */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            flexWrap: 'wrap',
            padding: '10px 12px',
            borderRadius: '12px',
            background: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            fontSize: '11.5px',
            color: 'rgba(226, 232, 240, 0.85)'
          }}
        >
          <span>Represent or own this venue?</span>
          <Link
            to="/partner"
            onClick={onClose}
            style={{ color: '#67e8f9', fontWeight: 800, textDecoration: 'underline', textUnderlineOffset: '2px' }}
          >
            Claim &amp; Upgrade Official Edition →
          </Link>
        </div>

        <button
          type="button"
          onClick={onClose}
          style={{
            width: '100%',
            padding: '12px',
            borderRadius: '14px',
            border: 'none',
            background: 'linear-gradient(135deg, #00e5ff 0%, #0284c7 100%)',
            color: '#041022',
            fontSize: '13.5px',
            fontWeight: 800,
            cursor: 'pointer'
          }}
        >
          Got It
        </button>
      </div>
    </div>
  );
}
