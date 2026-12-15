import React from 'react';
import { useTripBackpack } from '../context/TripBackpackContext';
import './TripBackpack.css';

export default function FlyToBackpackOverlay() {
  const backpack = useTripBackpack();
  const flyingItems = backpack?.flyingItems || [];

  if (flyingItems.length === 0) return null;

  return (
    <div className="tv-fly-overlay" aria-hidden="true">
      {flyingItems.map((item) => {
        const midX = item.startX + (item.endX - item.startX) * 0.45;
        const midY = Math.min(item.startY, item.endY) - 65;
        return (
          <div
            key={item.id}
            className="tv-fly-token"
            style={{
              '--start-x': `${item.startX}px`,
              '--start-y': `${item.startY}px`,
              '--mid-x': `${midX}px`,
              '--mid-y': `${midY}px`,
              '--end-x': `${item.endX}px`,
              '--end-y': `${item.endY}px`
            }}
          >
            <div className="tv-fly-orb">
              <span>{item.emoji || '✨'}</span>
            </div>
            <span className="tv-fly-label">+1 {item.label}</span>
          </div>
        );
      })}
    </div>
  );
}
