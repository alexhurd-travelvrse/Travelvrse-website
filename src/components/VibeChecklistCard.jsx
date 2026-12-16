import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Backpack, Check, Clock, MapPin, RefreshCw, Sparkles } from 'lucide-react';
import { rankChecklistForUser } from '../data/atmosvibeChecklists';
import { extractCoordsFromEvent, useTripBackpack } from '../context/TripBackpackContext';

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
  hubSlug = null,
  pickIds = [],
  bestTimeOfDay = null,
  timeOfDayShift = null,
  tone = 'light'
}) {
  const isLight = tone === 'light';
  const hasDayTiming = Boolean(bestTimeOfDay || timeOfDayShift);
  const resolvedSlug = hubSlug || (neighbourhoodId === 'southbank' ? 'south-bank' : neighbourhoodId);
  const rankedPool = useMemo(
    () => rankChecklistForUser(neighbourhoodId, pickIds),
    [neighbourhoodId, pickIds]
  );

  const backpack = useTripBackpack();
  const [checkedIds, setCheckedIds] = useState(() => loadChecked(neighbourhoodId));
  const [swappedOffset, setSwappedOffset] = useState(0);

  const visibleItems = useMemo(() => {
    if (swappedOffset === 0 || rankedPool.length <= 1) return rankedPool;
    const shift = swappedOffset % rankedPool.length;
    return [...rankedPool.slice(shift), ...rankedPool.slice(0, shift)];
  }, [rankedPool, swappedOffset]);

  const toggleItem = (item, event = null) => {
    const id = typeof item === 'string' ? item : item?.id;
    if (!id) return;
    const wasChecked = checkedIds.includes(id);
    setCheckedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        window.localStorage.setItem(STORAGE_PREFIX + neighbourhoodId, JSON.stringify(next));
      } catch {}
      return next;
    });
    if (backpack && typeof item === 'object') {
      const packId = `move:${resolvedSlug}:${item.id}`;
      if (!wasChecked) {
        backpack.packItem(
          {
            id: packId,
            type: 'move',
            shortLabel: item.title,
            title: item.title,
            subtitle: `${item.timeWindow} · ${item.walkFromAnchor}`,
            hoodSlug: resolvedSlug,
            hoodName: neighbourhoodName,
            href: item.placeSlug
              ? `/destinations/london/${resolvedSlug}/places/${item.placeSlug}`
              : `/destinations/london/${resolvedSlug}`,
            emoji: '🥾'
          },
          extractCoordsFromEvent(event)
        );
      } else {
        backpack.unpackItem(packId);
      }
    }
  };

  const tickedCount = visibleItems.filter((i) => checkedIds.includes(i.id)).length;
  const shiftSlots = timeOfDayShift
    ? [
        timeOfDayShift.morning && {
          key: 'morning',
          label: 'Morning',
          text: timeOfDayShift.morning,
          accentColor: '#10B981',
          bg: isLight ? 'rgba(255, 255, 255, 0.85)' : 'rgba(16, 185, 129, 0.1)',
          border: isLight ? 'rgba(17, 19, 24, 0.08)' : 'rgba(52, 211, 153, 0.35)',
          labelColor: isLight ? '#065F46' : '#6EE7B7'
        },
        timeOfDayShift.goldenHour && {
          key: 'goldenHour',
          label: 'Golden Hour',
          text: timeOfDayShift.goldenHour,
          accentColor: '#F59E0B',
          bg: isLight ? 'rgba(255, 255, 255, 0.85)' : 'rgba(245, 158, 11, 0.1)',
          border: isLight ? 'rgba(17, 19, 24, 0.08)' : 'rgba(251, 191, 36, 0.35)',
          labelColor: isLight ? '#B45309' : '#FCD34D'
        },
        timeOfDayShift.afterDark && {
          key: 'afterDark',
          label: 'After Dark',
          text: timeOfDayShift.afterDark,
          accentColor: '#4F46E5',
          bg: isLight ? 'rgba(255, 255, 255, 0.85)' : 'rgba(99, 102, 241, 0.14)',
          border: isLight ? 'rgba(17, 19, 24, 0.08)' : 'rgba(129, 140, 248, 0.35)',
          labelColor: isLight ? '#3730A3' : '#A5B4FC'
        }
      ].filter(Boolean)
    : [];

  return (
    <section
      aria-label={`${neighbourhoodName} Local Rituals & Vibe Checklist`}
      style={{
        background: isLight ? 'transparent' : 'linear-gradient(145deg, rgba(11, 19, 36, 0.96) 0%, rgba(7, 17, 32, 0.96) 100%)',
        border: isLight ? 'none' : '1px solid rgba(52, 211, 153, 0.28)',
        borderTop: isLight ? '1px solid rgba(17, 19, 24, 0.09)' : undefined,
        borderRadius: isLight ? '0px' : '20px',
        padding: isLight ? '24px 0 0 0' : '22px 24px',
        marginBottom: isLight ? '0px' : '26px'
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
            fontSize: '11px',
            fontWeight: 800,
            letterSpacing: '0.9px',
            textTransform: 'uppercase',
            color: isLight ? '#059669' : '#34d399',
            marginBottom: '4px'
          }}>
            <Sparkles size={12} /> {hasDayTiming ? 'Morning · Golden Hour · After Dark · Free Local Walk' : 'No Ticket Needed · Local Rituals'}
          </span>
          <h2 style={{ margin: 0, fontFamily: "'Playfair Display', Georgia, serif", fontSize: '21px', fontWeight: 600, color: isLight ? '#111318' : '#ffffff' }}>
            {hasDayTiming ? (
              <>
                How to Time Your Day in {neighbourhoodName}{' '}
                <span style={{ fontSize: '13.5px', fontWeight: 600, color: isLight ? '#059669' : '#34d399', fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif", marginLeft: '6px', whiteSpace: 'nowrap' }}>
                  ({tickedCount}/{visibleItems.length} free moves ticked)
                </span>
              </>
            ) : (
              <>Today’s Free {neighbourhoodName} Walk ({tickedCount}/{visibleItems.length} ticked)</>
            )}
          </h2>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {rankedPool.length > 5 && (
            <button
              type="button"
              onClick={() => setSwappedOffset((prev) => prev + 1)}
              style={{
                background: isLight ? '#F3F4F6' : 'rgba(255, 255, 255, 0.06)',
                border: isLight ? '1px solid #E5E7EB' : '1px solid rgba(255, 255, 255, 0.16)',
                color: isLight ? '#111318' : '#e2e8f0',
                borderRadius: '999px',
                padding: '8px 14px',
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
            onClick={() => backpack?.openDrawer()}
            style={{
              background: 'linear-gradient(135deg, #059669, #4F46E5)',
              border: 'none',
              color: '#FFFFFF',
              borderRadius: '999px',
              padding: '8px 15px',
              fontSize: '12px',
              fontWeight: 800,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Backpack size={13} />
            <span>Open My Backpack ({backpack?.count || 0})</span>
          </button>
        </div>
      </div>

      {bestTimeOfDay && (
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '8px',
            background: isLight ? '#F8FAFC' : 'rgba(255, 255, 255, 0.04)',
            border: isLight ? '1px solid rgba(17, 19, 24, 0.08)' : '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '12px',
            padding: '10px 14px',
            marginBottom: shiftSlots.length > 0 ? '10px' : '14px',
            fontSize: '12.5px',
            color: isLight ? '#1F2937' : '#e2e8f0',
            lineHeight: 1.5
          }}
        >
          <Clock size={14} style={{ color: isLight ? '#4F46E5' : '#7dd3fc', flexShrink: 0, marginTop: '2px' }} />
          <span>
            <strong style={{ color: isLight ? '#111318' : '#ffffff' }}>Best windows:</strong> {bestTimeOfDay}
          </span>
        </div>
      )}

      {shiftSlots.length > 0 && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '10px',
            marginBottom: '14px'
          }}
        >
          {shiftSlots.map((slot) => (
            <div
              key={slot.key}
              style={{
                background: slot.bg,
                border: `1px solid ${slot.border}`,
                borderLeft: isLight ? `3px solid ${slot.accentColor}` : `1px solid ${slot.border}`,
                borderRadius: '12px',
                padding: '10px 13px'
              }}
            >
              <div
                style={{
                  fontSize: '10.5px',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.09em',
                  color: slot.labelColor,
                  marginBottom: '4px'
                }}
              >
                {slot.label}
              </div>
              <p style={{ margin: 0, fontSize: '12px', color: isLight ? '#1F2937' : '#e2e8f0', lineHeight: 1.5 }}>
                {slot.text}
              </p>
            </div>
          ))}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '10px' }}>
        {visibleItems.map((item) => {
          const isChecked = checkedIds.includes(item.id);
          const spotHref = item.placeSlug ? `/destinations/london/${resolvedSlug}/places/${item.placeSlug}` : null;
          return (
            <div
              key={item.id}
              onClick={(e) => toggleItem(item, e)}
              role="checkbox"
              aria-checked={isChecked}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleItem(item, e);
                }
              }}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '11px',
                background: isChecked
                  ? (isLight ? 'rgba(236, 253, 245, 0.72)' : 'rgba(16, 185, 129, 0.1)')
                  : (isLight ? '#FFFFFF' : 'rgba(255, 255, 255, 0.03)'),
                border: isChecked
                  ? (isLight ? '1px solid #6EE7B7' : '1px solid rgba(52, 211, 153, 0.45)')
                  : (isLight ? '1px solid rgba(17, 19, 24, 0.08)' : '1px solid rgba(255, 255, 255, 0.08)'),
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
                background: isChecked ? '#059669' : (isLight ? '#FFFFFF' : 'rgba(255, 255, 255, 0.06)'),
                border: isChecked ? '1px solid #059669' : (isLight ? '1px solid #D1D5DB' : '1px solid rgba(255, 255, 255, 0.25)'),
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF'
              }}>
                {isChecked && <Check size={14} strokeWidth={3} />}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px', marginBottom: '5px' }}>
                  <span style={{
                    fontSize: '10px',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.6px',
                    color: isLight ? '#065F46' : '#34d399',
                    background: isLight ? '#D1FAE5' : 'rgba(16, 185, 129, 0.14)',
                    padding: '2px 8px',
                    borderRadius: '999px'
                  }}>
                    {item.slot} · Free
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: isLight ? '#4F46E5' : '#7dd3fc', fontWeight: 700 }}>
                    <Clock size={11} /> {item.timeWindow}
                  </span>
                </div>

                <div style={{ fontSize: '14px', fontWeight: 700, color: isLight ? '#111318' : '#ffffff', marginBottom: '5px', lineHeight: 1.32 }}>
                  {item.title}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '11.5px', color: isLight ? '#6B7280' : '#94a3b8', fontWeight: 600 }}>
                    <MapPin size={11} /> {item.walkFromAnchor}
                  </span>
                  {spotHref && (
                    <Link
                      to={spotHref}
                      onClick={(e) => e.stopPropagation()}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '11.5px',
                        fontWeight: 700,
                        color: isLight ? '#4F46E5' : '#7dd3fc',
                        textDecoration: 'none'
                      }}
                    >
                      <span>Spot Guide</span>
                      <ArrowRight size={12} />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
