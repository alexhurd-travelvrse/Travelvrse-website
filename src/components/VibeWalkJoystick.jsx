import React, { useCallback, useEffect, useRef, useState } from 'react';

const HINT_SEEN_KEY = 'tv_vibewalk_joystick_hint_seen';

export default function VibeWalkJoystick({
  size = 114,
  color = '#00e5ff',
  isMobile = false,
  hidden = false,
  onMove,
  onEnd,
  onRecentre
}) {
  const [stickPos, setStickPos] = useState({ x: 0, y: 0 });
  const [isActive, setIsActive] = useState(false);
  const [isKeyDriven, setIsKeyDriven] = useState(false);
  const [hasMoved, setHasMoved] = useState(() => {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      return Boolean(window.sessionStorage.getItem(HINT_SEEN_KEY));
    }
    return false;
  });

  const containerRef = useRef(null);
  const touchIdRef = useRef(null);
  const dragDistanceRef = useRef(0);
  const touchStartTimeRef = useRef(0);
  const activeKeysRef = useRef(new Set());

  const onMoveRef = useRef(onMove);
  const onEndRef = useRef(onEnd);
  const onRecentreRef = useRef(onRecentre);
  useEffect(() => {
    onMoveRef.current = onMove;
  }, [onMove]);
  useEffect(() => {
    onEndRef.current = onEnd;
  }, [onEnd]);
  useEffect(() => {
    onRecentreRef.current = onRecentre;
  }, [onRecentre]);

  const markMoved = useCallback(() => {
    setHasMoved((prev) => {
      if (!prev && typeof window !== 'undefined' && window.sessionStorage) {
        try {
          window.sessionStorage.setItem(HINT_SEEN_KEY, 'true');
        } catch {}
      }
      return true;
    });
  }, []);

  const triggerRecentre = useCallback((e) => {
    if (e) {
      e.stopPropagation();
      e.preventDefault();
    }
    onRecentreRef.current?.();
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('force-camera-reset'));
      if (navigator.vibrate) {
        try {
          navigator.vibrate([15, 30]);
        } catch {}
      }
    }
  }, []);

  // Keyboard visual deflection & action-gated hint dismissal
  useEffect(() => {
    const maxRadius = (size / 2) * 0.72;

    const updateStickFromKeys = () => {
      const keys = activeKeysRef.current;
      let dx = 0;
      let dy = 0;
      if (keys.has('KeyA')) dx -= 1;
      if (keys.has('KeyD')) dx += 1;
      if (keys.has('ArrowLeft')) dx -= 0.7;
      if (keys.has('ArrowRight')) dx += 0.7;
      if (keys.has('ArrowUp') || keys.has('KeyW')) dy -= 1;
      if (keys.has('ArrowDown') || keys.has('KeyS')) dy += 1;

      if (dx !== 0 || dy !== 0) {
        const len = Math.sqrt(dx * dx + dy * dy);
        setStickPos({
          x: (dx / len) * maxRadius,
          y: (dy / len) * maxRadius
        });
        setIsKeyDriven(true);
      } else {
        setStickPos({ x: 0, y: 0 });
        setIsKeyDriven(false);
      }
    };

    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target?.tagName)) return;
      const code = e.code;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(code)) {
        activeKeysRef.current.add(code);
        markMoved();
        updateStickFromKeys();
      }
    };

    const handleKeyUp = (e) => {
      const code = e.code;
      if (activeKeysRef.current.has(code)) {
        activeKeysRef.current.delete(code);
        updateStickFromKeys();
      }
    };

    const handleBlur = () => {
      activeKeysRef.current.clear();
      updateStickFromKeys();
    };

    const handleExternalMove = () => markMoved();

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);
    window.addEventListener('scene-orbit-start', handleExternalMove);
    window.addEventListener('player-moved', handleExternalMove);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('scene-orbit-start', handleExternalMove);
      window.removeEventListener('player-moved', handleExternalMove);
    };
  }, [size, markMoved]);

  const processPointerCoords = useCallback((clientX, clientY) => {
    if (!containerRef.current || typeof clientX !== 'number' || typeof clientY !== 'number') return;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    let deltaX = clientX - centerX;
    let deltaY = clientY - centerY;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    dragDistanceRef.current = Math.max(dragDistanceRef.current, distance);
    const maxRadius = rect.width / 2 || size / 2;

    if (distance > maxRadius) {
      deltaX *= maxRadius / distance;
      deltaY *= maxRadius / distance;
    }

    setStickPos({ x: deltaX, y: deltaY });

    const normalizedX = deltaX / maxRadius;
    const normalizedY = deltaY / maxRadius;

    onMoveRef.current?.({ x: normalizedX, y: normalizedY });
    window.dispatchEvent(
      new CustomEvent('joystick-move', {
        detail: { x: normalizedX, y: normalizedY }
      })
    );
  }, [size]);

  const handleMove = useCallback(
    (e) => {
      let clientX = e.clientX;
      let clientY = e.clientY;

      if (e.touches) {
        let touch = null;
        if (touchIdRef.current !== null) {
          for (let i = 0; i < e.touches.length; i += 1) {
            if (e.touches[i].identifier === touchIdRef.current) {
              touch = e.touches[i];
              break;
            }
          }
        }
        if (!touch) touch = e.touches[0];
        if (!touch) return;
        clientX = touch.clientX;
        clientY = touch.clientY;
        if (e.cancelable) e.preventDefault();
      }

      processPointerCoords(clientX, clientY);
    },
    [processPointerCoords]
  );

  const handleEnd = useCallback(
    (e) => {
      if (e?.changedTouches && touchIdRef.current !== null) {
        const matched = Array.from(e.changedTouches).some((t) => t.identifier === touchIdRef.current);
        if (!matched) return;
      }

      const duration = Date.now() - touchStartTimeRef.current;
      if (dragDistanceRef.current < 12 && duration < 350) {
        triggerRecentre();
      }

      touchIdRef.current = null;
      setIsActive(false);
      setStickPos({ x: 0, y: 0 });
      onEndRef.current?.();
      window.dispatchEvent(new CustomEvent('joystick-end'));
    },
    [triggerRecentre]
  );

  const handleStart = (e) => {
    if (e.target?.closest?.('[data-joystick-recentre="true"]')) return;
    e.stopPropagation();
    if (e.cancelable && e.type === 'touchstart') {
      e.preventDefault();
    }
    setIsActive(true);
    markMoved();
    dragDistanceRef.current = 0;
    touchStartTimeRef.current = Date.now();
    window.dispatchEvent(new CustomEvent('joystick-activated'));
    if (e.touches && e.touches.length > 0) {
      touchIdRef.current = e.touches[e.touches.length - 1].identifier;
    }
    handleMove(e);
  };

  useEffect(() => {
    if (!isActive) return undefined;
    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseup', handleEnd);
    window.addEventListener('touchmove', handleMove, { passive: false });
    window.addEventListener('touchend', handleEnd);
    window.addEventListener('touchcancel', handleEnd);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', handleEnd);
      window.removeEventListener('touchmove', handleMove);
      window.removeEventListener('touchend', handleEnd);
      window.removeEventListener('touchcancel', handleEnd);
    };
  }, [isActive, handleMove, handleEnd]);

  return (
    <div
      ref={containerRef}
      className="joystick-container no-camera-drag"
      data-testid="vibe-walk-joystick"
      onMouseDown={handleStart}
      onTouchStart={handleStart}
      style={{
        position: 'fixed',
        bottom: isMobile ? '22px' : '24px',
        left: isMobile ? '16px' : '20px',
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: '50%',
        background: 'rgba(5, 15, 30, 0.78)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: `2px solid ${color}aa`,
        boxShadow:
          isActive || isKeyDriven
            ? `0 0 28px ${color}88, 0 8px 32px rgba(0, 0, 0, 0.75), inset 0 0 20px ${color}55`
            : `0 8px 32px rgba(0, 0, 0, 0.6), inset 0 0 16px ${color}33`,
        zIndex: 25,
        touchAction: 'none',
        pointerEvents: hidden ? 'none' : 'auto',
        cursor: isActive ? 'grabbing' : 'grab',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: hidden ? 0 : isActive || isKeyDriven ? 1 : 0.92,
        transform: hidden ? 'scale(0.88)' : 'scale(1)',
        transition: 'opacity 0.22s ease, transform 0.22s ease, box-shadow 0.2s ease',
        userSelect: 'none',
        WebkitUserSelect: 'none'
      }}
    >
      {/* Directional chevrons */}
      <span style={{ position: 'absolute', top: '7px', left: '50%', transform: 'translateX(-50%)', fontSize: '9px', color: `${color}99`, pointerEvents: 'none', lineHeight: 1 }}>▲</span>
      <span style={{ position: 'absolute', bottom: '7px', left: '50%', transform: 'translateX(-50%)', fontSize: '9px', color: `${color}99`, pointerEvents: 'none', lineHeight: 1 }}>▼</span>
      <span style={{ position: 'absolute', left: '7px', top: '50%', transform: 'translateY(-50%)', fontSize: '9px', color: `${color}99`, pointerEvents: 'none', lineHeight: 1 }}>◄</span>
      <span style={{ position: 'absolute', right: '7px', top: '50%', transform: 'translateY(-50%)', fontSize: '9px', color: `${color}99`, pointerEvents: 'none', lineHeight: 1 }}>►</span>

      {/* Satellite Re-Centre Pill */}
      <button
        type="button"
        data-joystick-recentre="true"
        data-testid="vibe-walk-recentre-btn"
        onClick={triggerRecentre}
        onMouseDown={(e) => e.stopPropagation()}
        onTouchStart={(e) => e.stopPropagation()}
        onTouchEnd={(e) => {
          e.stopPropagation();
          triggerRecentre(e);
        }}
        title="Re-centre Camera"
        aria-label="Re-centre Camera"
        style={{
          position: 'absolute',
          top: '-11px',
          right: '-10px',
          minHeight: 0,
          background: 'rgba(8, 20, 42, 0.96)',
          border: `1.5px solid ${color}`,
          borderRadius: '14px',
          padding: '3px 8px',
          color: '#ffffff',
          fontSize: '9px',
          fontWeight: 900,
          letterSpacing: '0.4px',
          fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          boxShadow: `0 0 12px ${color}66, 0 4px 12px rgba(0, 0, 0, 0.8)`,
          cursor: 'pointer',
          zIndex: 3,
          pointerEvents: hidden ? 'none' : 'auto',
          whiteSpace: 'nowrap'
        }}
      >
        <span style={{ fontSize: '10px' }}>🎯</span>
        <span>RE-CENTRE</span>
      </button>

      {/* Action-Gated Hint Above Joystick */}
      {!hidden && !hasMoved ? (
        <div
          style={{
            position: 'absolute',
            bottom: 'calc(100% + 14px)',
            left: '0',
            background: 'rgba(5, 11, 20, 0.94)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            border: `1.5px solid ${color}cc`,
            borderRadius: '20px',
            padding: '6px 12px',
            whiteSpace: 'nowrap',
            fontSize: '11px',
            fontWeight: 800,
            letterSpacing: '0.3px',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            boxShadow: `0 8px 24px rgba(0, 0, 0, 0.75), 0 0 18px ${color}66`,
            pointerEvents: 'none',
            zIndex: 2
          }}
        >
          <span style={{ fontSize: '12px' }}>{isMobile ? '🕹️' : '🖱️'}</span>
          <span>{isMobile ? 'Move to explore' : 'Drag or ⌨️ Arrows / WASD to explore'}</span>
        </div>
      ) : !hidden && !isMobile ? (
        <div
          style={{
            position: 'absolute',
            bottom: 'calc(100% + 12px)',
            left: '0',
            background: 'rgba(5, 11, 20, 0.78)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            borderRadius: '14px',
            padding: '4px 10px',
            whiteSpace: 'nowrap',
            fontSize: '10px',
            fontWeight: 700,
            letterSpacing: '0.2px',
            color: 'rgba(255, 255, 255, 0.82)',
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            pointerEvents: 'none',
            zIndex: 2
          }}
        >
          <span>🖱️ Drag</span>
          <span style={{ opacity: 0.45 }}>•</span>
          <span>⌨️ WASD / Arrows</span>
        </div>
      ) : null}

      {/* Thumb Handle */}
      <div
        className="joystick-handle"
        style={{
          width: `${size / 2}px`,
          height: `${size / 2}px`,
          borderRadius: '50%',
          background: `radial-gradient(circle at 35% 35%, #ffffff 0%, ${color} 72%)`,
          boxShadow: `0 0 20px ${color}88, inset 0 2px 4px rgba(255, 255, 255, 0.8)`,
          transform: `translate(${stickPos.x}px, ${stickPos.y}px)`,
          transition: isActive ? 'none' : 'transform 0.12s ease-out',
          pointerEvents: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#031020" strokeWidth="2.5">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="3" />
          <line x1="12" y1="2" x2="12" y2="6" />
          <line x1="12" y1="18" x2="12" y2="22" />
          <line x1="2" y1="12" x2="6" y2="12" />
          <line x1="18" y1="12" x2="22" y2="12" />
        </svg>
      </div>
    </div>
  );
}
