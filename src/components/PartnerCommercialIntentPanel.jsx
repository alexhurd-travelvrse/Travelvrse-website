import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  RefreshCw,
  Trash2,
  ExternalLink,
  TrendingUp,
  Building2,
  Sparkles,
  CheckCircle2,
  Calendar,
  BedDouble,
  MousePointerClick,
  ArrowLeftRight,
  Heart
} from 'lucide-react';
import {
  fetchAtmosvibeLiveRecords,
  computePartnerFlywheelMetrics,
  clearLocalAtmosvibeStream
} from '../services/atmosvibeIntentService';
import { HYPE_VS_INTENT_QUADRANTS, VIBE_TAG_BY_ID } from '../data/atmosvibeTrendTaxonomy';

const QUADRANT_STYLES = {
  proven_demand: {
    color: '#34d399',
    bg: 'rgba(16, 185, 129, 0.14)',
    border: 'rgba(16, 185, 129, 0.35)',
    short: 'Proven Demand'
  },
  hype_without_conversion: {
    color: '#fb7185',
    bg: 'rgba(251, 113, 133, 0.14)',
    border: 'rgba(251, 113, 133, 0.35)',
    short: 'Hype Without Conversion'
  },
  under_the_radar: {
    color: '#38bdf8',
    bg: 'rgba(56, 189, 248, 0.14)',
    border: 'rgba(56, 189, 248, 0.35)',
    short: 'Under-the-Radar Demand'
  },
  weak_demand: {
    color: '#94a3b8',
    bg: 'rgba(148, 163, 184, 0.12)',
    border: 'rgba(148, 163, 184, 0.25)',
    short: 'Weak Demand'
  },
  awaiting_live_intent: {
    color: '#64748b',
    bg: 'rgba(51, 65, 85, 0.25)',
    border: 'rgba(71, 85, 105, 0.35)',
    short: 'Awaiting Live Intent'
  }
};

const EVENT_LABELS = {
  vibe_tile_select: { label: 'Vibe Tile Tap', level: 'L1 · CVIS', color: '#94a3b8' },
  card_swap: { label: 'Card Swap (X beats Y)', level: 'L2 · CVIS', color: '#38bdf8' },
  card_like: { label: 'Card Like', level: 'L3 · CVIS', color: '#fb7185' },
  inline_vibe_match_complete: { label: 'Vibe Match Complete', level: 'L3 · CVIS', color: '#a78bfa' },
  vibe_match_complete: { label: 'Vibe Match Complete', level: 'L3 · CVIS', color: '#a78bfa' },
  card_save: { label: 'Saved Ritual', level: 'L4 · CVIS', color: '#34d399' },
  add_dates: { label: 'Add Dates', level: 'L5 · CIS', color: '#fbbf24' },
  view_availability: { label: 'Photos & Room Drawer', level: 'L6 · CIS', color: '#f59e0b' },
  booking_click: { label: 'Continue to Book', level: 'L7 · CIS', color: '#10b981' },
  completed_booking: { label: 'Completed Booking', level: 'L8 · CIS', color: '#34d399' }
};

export default function PartnerCommercialIntentPanel({ selectedSlug, destinationName }) {
  const [records, setRecords] = useState([]);
  const [storageMode, setStorageMode] = useState('local_browser');
  const [loading, setLoading] = useState(true);
  const [onlyActiveTags, setOnlyActiveTags] = useState(false);

  const loadLiveStream = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchAtmosvibeLiveRecords(selectedSlug);
      setRecords(Array.isArray(res?.records) ? res.records : []);
      setStorageMode(res?.storageMode || 'local_browser');
    } finally {
      setLoading(false);
    }
  }, [selectedSlug]);

  useEffect(() => {
    loadLiveStream();
  }, [loadLiveStream]);

  const metrics = useMemo(
    () => computePartnerFlywheelMetrics(selectedSlug, records),
    [selectedSlug, records]
  );

  const displayedTags = useMemo(() => {
    if (!onlyActiveTags) return metrics.tagMetrics;
    return metrics.tagMetrics.filter((t) => t.totalTagEvents > 0);
  }, [metrics.tagMetrics, onlyActiveTags]);

  const handleResetLocal = () => {
    clearLocalAtmosvibeStream(selectedSlug);
    loadLiveStream();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

      {/* Live Stream Status & Controls */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px',
        padding: '16px 18px',
        borderRadius: '14px',
        background: 'rgba(15, 23, 42, 0.72)',
        border: '1px solid rgba(16, 185, 129, 0.25)'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '4px' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 700, color: '#34d399' }}>
              <Activity size={14} /> Live Captured Flywheel Stream
            </span>
            <span style={{ fontSize: '11px', padding: '2px 8px', borderRadius: '999px', background: 'rgba(148, 163, 184, 0.12)', color: '#cbd5e1' }}>
              {storageMode === 'upstash_redis' ? 'Upstash Redis (Persistent)' : storageMode === 'edge_memory' ? 'Vercel Edge + Local Mirror' : 'Local Browser Stream'}
            </span>
          </div>
          <div style={{ fontSize: '13px', color: '#94a3b8' }}>
            <strong style={{ color: '#f8fafc' }}>{metrics.totalEvents}</strong> live events ·{' '}
            <strong style={{ color: '#f8fafc' }}>{metrics.uniqueSessions}</strong> {metrics.uniqueSessions === 1 ? 'session' : 'sessions'} ·{' '}
            <strong style={{ color: '#fbbf24' }}>{metrics.commercialEventsTotal}</strong> commercial signals (Levels 5–8) in {destinationName}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          <Link
            to={`/destinations/london/${selectedSlug}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 14px',
              borderRadius: '10px',
              background: 'rgba(245, 158, 11, 0.16)',
              border: '1px solid rgba(245, 158, 11, 0.5)',
              color: '#fde68a',
              fontSize: '12px',
              fontWeight: 700,
              textDecoration: 'none'
            }}
          >
            Test on {destinationName} Page <ExternalLink size={13} />
          </Link>

          <button
            onClick={loadLiveStream}
            disabled={loading}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 12px',
              borderRadius: '10px',
              background: 'rgba(30, 41, 59, 0.7)',
              border: '1px solid rgba(148, 163, 184, 0.22)',
              color: '#e2e8f0',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            <RefreshCw size={13} /> Refresh
          </button>

          {metrics.totalEvents > 0 && (
            <button
              onClick={handleResetLocal}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 12px',
                borderRadius: '10px',
                background: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid rgba(239, 68, 68, 0.25)',
                color: '#fca5a5',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              <Trash2 size={13} /> Reset Local
            </button>
          )}
        </div>
      </div>

      {/* Empty State Helper Banner when 0 live events captured yet */}
      {metrics.totalEvents === 0 && (
        <div style={{
          padding: '18px 20px',
          borderRadius: '14px',
          background: 'rgba(56, 189, 248, 0.08)',
          border: '1px dashed rgba(56, 189, 248, 0.35)',
          color: '#e2e8f0',
          fontSize: '13px',
          lineHeight: 1.6
        }}>
          <strong style={{ color: '#bae6fd' }}>Zero live events captured for {destinationName} yet</strong> (we never show fake counts). To test the flywheel end to end right now, click{' '}
          <Link to={`/destinations/london/${selectedSlug}`} style={{ color: '#fde68a', fontWeight: 700 }}>
            Test on {destinationName} Page
          </Link>
          , tap 2 Vibe Story Tiles, swap a stay, click <em>Photos &amp; Room</em> or <em>Add Dates</em>, then return here — every signal will populate live below.
        </div>
      )}

      {/* 8-Level Behavioural Evidence Funnel Strip */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(145px, 1fr))',
        gap: '10px'
      }}>
        {[
          { label: 'L1 · Vibe Taps', value: metrics.funnel.vibeTileSelects, tag: 'CVIS', color: '#94a3b8', icon: Sparkles },
          { label: 'L2 · Card Swaps', value: metrics.funnel.swaps, tag: 'CVIS', color: '#38bdf8', icon: ArrowLeftRight },
          { label: 'L3 · Likes', value: metrics.funnel.likes, tag: 'CVIS', color: '#fb7185', icon: Heart },
          { label: 'L3 · Vibe Match', value: metrics.funnel.vibeMatchCompletions, tag: 'CVIS', color: '#a78bfa', icon: CheckCircle2 },
          { label: 'L5 · Add Dates', value: metrics.funnel.addDates, tag: 'CIS · 0.65', color: '#fbbf24', icon: Calendar },
          { label: 'L6 · Room Views', value: metrics.funnel.roomViews, tag: 'CIS · 0.75', color: '#f59e0b', icon: BedDouble },
          { label: 'L7 · Book Clicks', value: metrics.funnel.bookingClicks, tag: 'CIS · 0.85', color: '#10b981', icon: MousePointerClick },
          { label: 'L8 · Bookings', value: metrics.funnel.completedBookings, tag: 'CIS · 1.00', color: '#34d399', icon: TrendingUp }
        ].map((item) => {
          const Icon = item.icon;
          const isCis = item.tag.startsWith('CIS');
          return (
            <div
              key={item.label}
              style={{
                padding: '13px 14px',
                borderRadius: '12px',
                background: isCis ? 'rgba(16, 185, 129, 0.07)' : 'rgba(15, 23, 42, 0.68)',
                border: `1px solid ${isCis ? 'rgba(16, 185, 129, 0.22)' : 'rgba(148, 163, 184, 0.14)'}`
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                <Icon size={14} style={{ color: item.color }} />
                <span style={{ fontSize: '10px', fontWeight: 700, color: isCis ? '#6ee7b7' : '#94a3b8' }}>
                  {item.tag}
                </span>
              </div>
              <div style={{ fontSize: '24px', fontWeight: 800, color: item.value > 0 ? '#f8fafc' : '#475569', lineHeight: 1.1 }}>
                {item.value}
              </div>
              <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '4px' }}>
                {item.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* Hype vs. Intent 2x2 Quadrant Matrix */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '12px'
      }}>
        {['proven_demand', 'hype_without_conversion', 'under_the_radar', 'weak_demand'].map((qKey) => {
          const def = HYPE_VS_INTENT_QUADRANTS[qKey];
          const st = QUADRANT_STYLES[qKey];
          const items = metrics.quadrants[qKey] || [];
          return (
            <div
              key={qKey}
              style={{
                padding: '15px 16px',
                borderRadius: '14px',
                background: 'rgba(15, 23, 42, 0.72)',
                border: `1px solid ${st.border}`
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '12px', fontWeight: 700, color: st.color }}>
                  {def.label}
                </span>
                <span style={{ fontSize: '12px', fontWeight: 800, color: '#f8fafc' }}>
                  {items.length}
                </span>
              </div>
              <p style={{ fontSize: '11px', color: '#94a3b8', margin: '0 0 10px 0', lineHeight: 1.45 }}>
                {def.action}
              </p>
              {items.length > 0 ? (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                  {items.map((t) => (
                    <span
                      key={t.tagId}
                      style={{
                        fontSize: '11px',
                        fontWeight: 600,
                        padding: '3px 8px',
                        borderRadius: '999px',
                        background: st.bg,
                        color: st.color
                      }}
                    >
                      {t.label} (CIS {t.cisScore ?? '–'})
                    </span>
                  ))}
                </div>
              ) : (
                <div style={{ fontSize: '11px', color: '#475569' }}>
                  No vibes in this quadrant yet.
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Vibes Ranked by Commercial Intent (CAS x CVIS x CIS) */}
      <div style={{
        borderRadius: '16px',
        background: 'rgba(15, 23, 42, 0.72)',
        border: '1px solid rgba(148, 163, 184, 0.14)',
        overflow: 'hidden'
      }}>
        <div style={{
          padding: '14px 18px',
          borderBottom: '1px solid rgba(148, 163, 184, 0.12)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          background: 'rgba(7, 11, 20, 0.5)'
        }}>
          <div>
            <h2 style={{ fontSize: '16px', fontWeight: 700, margin: 0, color: '#f8fafc' }}>
              Which Vibes Generate Commercial Intent (CAS × CVIS × CIS)
            </h2>
            <p style={{ fontSize: '12px', color: '#94a3b8', margin: '3px 0 0 0' }}>
              Comparing external cultural attention (CAS) against live first-party vibe preference (CVIS) and commercial booking signals (CIS).
            </p>
          </div>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#cbd5e1', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={onlyActiveTags}
              onChange={(e) => setOnlyActiveTags(e.target.checked)}
            />
            Show only vibes with live signals
          </label>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '780px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.14)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#94a3b8' }}>
                <th style={{ textAlign: 'left', padding: '11px 16px' }}>Vibe Tag</th>
                <th style={{ textAlign: 'center', padding: '11px 10px' }}>External CAS</th>
                <th style={{ textAlign: 'center', padding: '11px 10px' }}>Live CVIS</th>
                <th style={{ textAlign: 'center', padding: '11px 10px', color: '#34d399' }}>Live CIS</th>
                <th style={{ textAlign: 'center', padding: '11px 10px' }}>Dates / Rooms / Book</th>
                <th style={{ textAlign: 'center', padding: '11px 10px' }}>Commercial Rate</th>
                <th style={{ textAlign: 'left', padding: '11px 16px' }}>Hype vs. Intent Quadrant</th>
              </tr>
            </thead>
            <tbody>
              {displayedTags.map((t) => {
                const qStyle = QUADRANT_STYLES[t.quadrant] || QUADRANT_STYLES.awaiting_live_intent;
                return (
                  <tr key={t.tagId} style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.08)' }}>
                    <td style={{ padding: '11px 16px' }}>
                      <div style={{ fontSize: '13px', fontWeight: 700, color: '#f8fafc' }}>{t.label}</div>
                      <div style={{ fontSize: '11px', color: '#64748b' }}>
                        {t.type === 'pulse' ? 'Dec Pulse' : 'Core DNA'} · {t.totalTagEvents} live {t.totalTagEvents === 1 ? 'event' : 'events'}
                      </div>
                    </td>
                    <td style={{ textAlign: 'center', padding: '11px 10px', fontSize: '13px', fontWeight: 700, color: '#cbd5e1' }}>
                      {t.casScore}
                    </td>
                    <td style={{ textAlign: 'center', padding: '11px 10px', fontSize: '13px', fontWeight: 700, color: t.cvisScore !== null ? '#38bdf8' : '#475569' }}>
                      {t.cvisScore !== null ? t.cvisScore : '–'}
                    </td>
                    <td style={{ textAlign: 'center', padding: '11px 10px', fontSize: '14px', fontWeight: 800, color: t.cisScore !== null ? '#34d399' : '#475569' }}>
                      {t.cisScore !== null ? t.cisScore : '–'}
                    </td>
                    <td style={{ textAlign: 'center', padding: '11px 10px', fontSize: '12px', color: '#cbd5e1' }}>
                      {t.addDates} / {t.roomViews} / {t.bookingClicks + t.completedBookings}
                    </td>
                    <td style={{ textAlign: 'center', padding: '11px 10px', fontSize: '12px', fontWeight: 700, color: t.commercialRatePct ? '#fde68a' : '#475569' }}>
                      {t.commercialRatePct !== null ? `${t.commercialRatePct}%` : '–'}
                    </td>
                    <td style={{ padding: '11px 16px' }}>
                      <span style={{
                        fontSize: '11px',
                        fontWeight: 600,
                        padding: '3px 9px',
                        borderRadius: '999px',
                        background: qStyle.bg,
                        border: `1px solid ${qStyle.border}`,
                        color: qStyle.color,
                        whiteSpace: 'nowrap'
                      }}>
                        {qStyle.short}
                      </span>
                    </td>
                  </tr>
                );
              })}
              {displayedTags.length === 0 && (
                <tr>
                  <td colSpan={7} style={{ padding: '24px', textAlign: 'center', fontSize: '13px', color: '#64748b' }}>
                    No vibes have live signals yet. Interact on the {destinationName} page to populate this table.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Hotel Partner Stay Swap Win/Loss & Commercial Matrix */}
      <div style={{
        borderRadius: '16px',
        background: 'rgba(15, 23, 42, 0.72)',
        border: '1px solid rgba(148, 163, 184, 0.14)',
        overflow: 'hidden'
      }}>
        <div style={{
          padding: '14px 18px',
          borderBottom: '1px solid rgba(148, 163, 184, 0.12)',
          background: 'rgba(7, 11, 20, 0.5)'
        }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#fbbf24', fontWeight: 700, marginBottom: '3px' }}>
            <Building2 size={13} /> Hotel Partner Commercial Intelligence
          </div>
          <h3 style={{ fontSize: '16px', fontWeight: 700, margin: 0, color: '#f8fafc' }}>
            Stay Share of Intent, Swap Win/Loss &amp; Top Converting Vibe
          </h3>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '720px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.14)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#94a3b8' }}>
                <th style={{ textAlign: 'left', padding: '11px 16px' }}>Property</th>
                <th style={{ textAlign: 'center', padding: '11px 10px' }}>Likes</th>
                <th style={{ textAlign: 'center', padding: '11px 10px' }}>Swaps Won / Lost</th>
                <th style={{ textAlign: 'center', padding: '11px 10px' }}>Room Views</th>
                <th style={{ textAlign: 'center', padding: '11px 10px' }}>Add Dates</th>
                <th style={{ textAlign: 'center', padding: '11px 10px', color: '#34d399' }}>Book Clicks</th>
                <th style={{ textAlign: 'left', padding: '11px 16px' }}>Top Converting Vibe</th>
              </tr>
            </thead>
            <tbody>
              {metrics.stayMatrix.map((s) => (
                <tr key={s.id} style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.08)' }}>
                  <td style={{ padding: '11px 16px', fontSize: '13px', fontWeight: 700, color: '#f8fafc' }}>
                    {s.name}
                  </td>
                  <td style={{ textAlign: 'center', padding: '11px 10px', fontSize: '13px', color: s.likes > 0 ? '#fb7185' : '#475569', fontWeight: 700 }}>
                    {s.likes}
                  </td>
                  <td style={{ textAlign: 'center', padding: '11px 10px', fontSize: '12px', color: '#cbd5e1' }}>
                    {s.swapsTo}W / {s.swapsAway}L
                    {s.netSwapWinPct !== null && (
                      <span style={{ marginLeft: '6px', color: s.netSwapWinPct >= 50 ? '#34d399' : '#fb7185', fontWeight: 700 }}>
                        ({s.netSwapWinPct}%)
                      </span>
                    )}
                  </td>
                  <td style={{ textAlign: 'center', padding: '11px 10px', fontSize: '13px', color: s.roomViews > 0 ? '#fbbf24' : '#475569', fontWeight: 700 }}>
                    {s.roomViews}
                  </td>
                  <td style={{ textAlign: 'center', padding: '11px 10px', fontSize: '13px', color: s.addDates > 0 ? '#f59e0b' : '#475569', fontWeight: 700 }}>
                    {s.addDates}
                  </td>
                  <td style={{ textAlign: 'center', padding: '11px 10px', fontSize: '13px', color: s.bookingClicks + s.completedBookings > 0 ? '#34d399' : '#475569', fontWeight: 800 }}>
                    {s.bookingClicks + s.completedBookings}
                  </td>
                  <td style={{ padding: '11px 16px', fontSize: '12px', color: s.topVibeTag ? '#bae6fd' : '#475569', fontWeight: 600 }}>
                    {s.topVibeTag || '–'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Live Beat 04 Split + Recent Captured Events Audit Trail */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
        {/* Beat 04 Split */}
        <div style={{
          padding: '16px 18px',
          borderRadius: '14px',
          background: 'rgba(15, 23, 42, 0.72)',
          border: '1px solid rgba(148, 163, 184, 0.14)'
        }}>
          <h4 style={{ fontSize: '14px', fontWeight: 700, margin: '0 0 10px 0', color: '#f8fafc' }}>
            Beat 04 Live Seasonal Showdown Split
          </h4>
          {metrics.beat4Split.total > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {metrics.beat4Split.picks.map((p) => (
                <div key={p.label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
                    <span style={{ color: '#e2e8f0', fontWeight: 600 }}>{p.label}</span>
                    <span style={{ color: '#fde68a', fontWeight: 700 }}>{p.pct}% ({p.count})</span>
                  </div>
                  <div style={{ height: '7px', borderRadius: '999px', background: 'rgba(148, 163, 184, 0.14)', overflow: 'hidden' }}>
                    <div style={{ width: `${p.pct}%`, height: '100%', background: '#f59e0b', borderRadius: '999px' }} />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ fontSize: '12px', color: '#64748b', margin: 0 }}>
              Complete the 4-beat Vibe Match on {destinationName} to record live Beat 04 head-to-head preferences.
            </p>
          )}
        </div>

        {/* Recent Live Events Audit Trail */}
        <div style={{
          padding: '16px 18px',
          borderRadius: '14px',
          background: 'rgba(15, 23, 42, 0.72)',
          border: '1px solid rgba(148, 163, 184, 0.14)'
        }}>
          <h4 style={{ fontSize: '14px', fontWeight: 700, margin: '0 0 10px 0', color: '#f8fafc' }}>
            Recent Live Captured Events ({metrics.recentEvents.length})
          </h4>
          {metrics.recentEvents.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', maxHeight: '220px', overflowY: 'auto' }}>
              {metrics.recentEvents.map((ev) => {
                const meta = EVENT_LABELS[ev.eventType] || { label: ev.eventType || 'Event', level: 'Signal', color: '#94a3b8' };
                const tagId = ev.activeTrendTag || ev.interaction?.activeTrendTag;
                const tagLabel = tagId ? (VIBE_TAG_BY_ID[tagId]?.label || tagId) : null;
                const entityName = ev.entityName || ev.interaction?.entityName;
                const fromName = ev.fromEntityName || ev.interaction?.fromEntityName;
                return (
                  <div
                    key={ev.eventId}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '8px',
                      fontSize: '11.5px',
                      padding: '6px 9px',
                      borderRadius: '8px',
                      background: 'rgba(7, 11, 20, 0.6)',
                      border: '1px solid rgba(148, 163, 184, 0.1)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '7px', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '10px', fontWeight: 700, color: meta.color }}>
                        {meta.level}
                      </span>
                      <span style={{ color: '#f8fafc', fontWeight: 600 }}>{meta.label}</span>
                      {entityName && (
                        <span style={{ color: '#cbd5e1' }}>
                          {fromName ? `${fromName} → ${entityName}` : entityName}
                        </span>
                      )}
                      {tagLabel && (
                        <span style={{ fontSize: '10px', padding: '1px 6px', borderRadius: '999px', background: 'rgba(56, 189, 248, 0.12)', color: '#bae6fd' }}>
                          {tagLabel}
                        </span>
                      )}
                    </div>
                    <span style={{ fontSize: '10px', color: '#64748b', whiteSpace: 'nowrap' }}>
                      {ev.timestamp ? new Date(ev.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : ''}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <p style={{ fontSize: '12px', color: '#64748b', margin: 0 }}>
              Live events appear here instantly as travellers interact with the destination deck.
            </p>
          )}
        </div>
      </div>

    </div>
  );
}
