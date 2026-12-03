import React, { useMemo, useState } from 'react';
import { Check, Clock, Copy, MapPin, RefreshCw, Sparkles } from 'lucide-react';
import { rankChecklistForUser } from '../data/atmosvibeChecklists';

const STORAGE_PREFIX = 'travelvrse_vibe_checklist_v1_';

function loadChecked(neighbourhoodId) {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_PREFIX + neighbourhoodId);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function VibeChecklistCard({
  neighbourhoodId = 'southbank',
  neighbourhoodName = 'South Bank',
  pickIds = []
}) {
  const rankedPool = useMemo(
    () => rankChecklistForUser(neighbourhoodId, pickIds),
    [neighbourhoodId, pickIds]
  );

  const [checkedIds, setCheckedIds] = useState(() => loadChecked(neighbourhoodId));
  const [swappedOffset, setSwappedOffset] = useState(0);
  const [copied, setCopied] = useState(false);

  const visibleItems = useMemo(() => {
    if (rankedPool.length <= 5) return rankedPool;
    const base = rankedPool.slice(0, 5);
    if (swappedOffset === 0) return base;
    const extras = rankedPool.slice(5);
    const rotated = [...base];
    const replaceIdx = swappedOffset % rotated.length;
    rotated[replaceIdx] = extras[(swappedOffset - 1) % extras.length];
    return rotated;
  }, [rankedPool, swappedOffset]);

  const toggleItem = (id) => {
    setCheckedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        window.localStorage.setItem(STORAGE_PREFIX + neighbourhoodId, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleCopyChecklist = () => {
    const chosen = visibleItems.filter((item) => checkedIds.includes(item.id));
    const listToShare = chosen.length > 0 ? chosen : visibleItems;
    const lines = [
      `My ${neighbourhoodName} Vibe Checklist (Travelvrse Â· Powered by Atmosvibe)`,
      '',
      ...listToShare.map(
        (item, idx) => `${idx + 1}. [${checkedIds.includes(item.id) ? 'x' : ' '}] ${item.title} (${item.timeWindow} Â· ${item.walkFromAnchor})\n   ${item.why}`
      ),
      '',
      `Full guide: https://www.travelvrse.com/destinations/london/${neighbourhoodId === 'southbank' ? 'south-bank' : neighbourhoodId}`
    ];
    try {
      navigator.clipboard?.writeText(lines.join('\n'));
    } catch {}
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const tickedCount = visibleItems.filter((i) => checkedIds.includes(i.id)).length;

  return (
    <section
      aria-label={`${neighbourhoodName} Non-Bookable Vibe Checklist`}
      style={{
        background: 'linear-gradient(145deg, rgba(11, 19, 36, 0.96) 0%, rgba(7, 17, 32, 0.96) 100%)',
        border: '1px solid rgba(52, 211, 153, 0.28)',
        borderRadius: '20px',
        padding: '20px 22px',
        marginBottom: '26px'
      }}
    >
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px',
        marginBottom: '14px'
      }}>
        <div>
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '10.5px',
            fontWeight: 800,
            letterSpacing: '0.9px',
            textTransform: 'uppercase',
            color: '#34d399',
            marginBottom: '4px'
          }}>
            <Sparkles size={12} /> Free &amp; Non-Bookable Moments Â· Not On Any OTA
          </span>
          <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 900, color: '#ffffff' }}>
            Your {neighbourhoodName} Vibe Checklist ({tickedCount}/{visibleItems.length} saved)
          </h2>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {rankedPool.length > 5 && (
            <button
              type="button"
              onClick={() => setSwappedOffset((prev) => prev + 1)}
              style={{
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.16)',
                color: '#e2e8f0',
                borderRadius: '10px',
                padding: '8px 12px',
                fontSize: '12px',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px'
              }}
            >
              <RefreshCw size={12} />
              <span>Swap a Moment</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleCopyChecklist}
            style={{
              background: copied ? 'rgba(16, 185, 129, 0.24)' : 'linear-gradient(135deg, #38bdf8, #10b981)',
              border: copied ? '1px solid rgba(52, 211, 153, 0.55)' : 'none',
              color: copied ? '#6ee7b7' : '#04101d',
              borderRadius: '10px',
              padding: '8px 14px',
              fontSize: '12px',
              fontWeight: 900,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Copy size={13} />
            <span>{copied ? 'Copied for Notes / WhatsApp âœ“' : 'Copy to Notes / WhatsApp'}</span>
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gap: '10px' }}>
        {visibleItems.map((item) => {
          const isChecked = checkedIds.includes(item.id);
          return (
            <div
              key={item.id}
              onClick={() => toggleItem(item.id)}
              role="checkbox"
              aria-checked={isChecked}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleItem(item.id);
                }
              }}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
                background: isChecked ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255, 255, 255, 0.03)',
                border: isChecked ? '1px solid rgba(52, 211, 153, 0.45)' : '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '14px',
                padding: '12px 14px',
                cursor: 'pointer',
                transition: 'all 0.18s ease'
              }}
            >
              <div style={{
                width: '22px',
                height: '22px',
                borderRadius: '7px',
                flexShrink: 0,
                marginTop: '2px',
                background: isChecked ? '#10b981' : 'rgba(255, 255, 255, 0.06)',
                border: isChecked ? '1px solid #34d399' : '1px solid rgba(255, 255, 255, 0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#04101d'
              }}>
                {isChecked && <Check size={14} strokeWidth={3} />}
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '7px', marginBottom: '4px' }}>
                  <span style={{
                    fontSize: '10px',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.6px',
                    color: '#34d399',
                    background: 'rgba(16, 185, 129, 0.14)',
                    padding: '2px 7px',
                    borderRadius: '999px'
                  }}>
                    {item.slot} Â· Free
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: '#7dd3fc', fontWeight: 700 }}>
                    <Clock size={11} /> {item.timeWindow}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: '#94a3b8', fontWeight: 600 }}>
                    <MapPin size={11} /> {item.walkFromAnchor}
                  </span>
                </div>

                <div style={{ fontSize: '14.5px', fontWeight: 800, color: '#ffffff', marginBottom: '3px', lineHeight: 1.3 }}>
                  {item.title}
                </div>
                <p style={{ margin: 0, fontSize: '12.5px', color: '#cbd5e1', lineHeight: 1.45 }}>
                  {item.why}{' '}
                  <span style={{ color: '#64748b', fontSize: '11px', fontWeight: 700 }}>Â· Scout {item.nominatedBy}</span>
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
