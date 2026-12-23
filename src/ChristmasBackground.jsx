import React from 'react';

export function ChristmasHeader() {
  return (
    <div className="christmas-header" aria-hidden="true">
      <svg className="christmas-bow" viewBox="0 0 44 24" fill="none">
        <path d="M22 12 C14 4, 4 6, 6 12 C8 18, 16 16, 22 12 Z" stroke="#4a5550" strokeWidth="1.3" />
        <path d="M22 12 C30 4, 40 6, 38 12 C36 18, 28 16, 22 12 Z" stroke="#4a5550" strokeWidth="1.3" />
        <path d="M22 12 L15 22 M22 12 L29 22" stroke="#4a5550" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
      <h2 className="christmas-title">MERRY CHRISTMAS</h2>
      <p className="christmas-subtitle">Wishing you a peaceful holiday season</p>
    </div>
  );
}

export default function ChristmasBackground() {
  return (
    <div className="christmas-bg-layer" aria-hidden="true">
      {/* Top-left string lights */}
      <svg className="christmas-lights-left" viewBox="0 0 320 140" fill="none">
        <path
          d="M-10 10 Q 90 95, 220 35 Q 275 10, 315 -5"
          stroke="#d8c3a5"
          strokeWidth="1.5"
        />
        <circle cx="28" cy="36" r="5.5" fill="#e6d5b8" />
        <circle cx="78" cy="56" r="6" fill="#d9e2dc" />
        <circle cx="132" cy="56" r="5.5" fill="#ead2ac" />
        <circle cx="185" cy="44" r="6" fill="#e6d5b8" />
        <circle cx="238" cy="26" r="5" fill="#d9e2dc" />
        <circle cx="282" cy="8" r="5.5" fill="#ead2ac" />
      </svg>

      {/* Top-right string lights */}
      <svg className="christmas-lights-right" viewBox="0 0 320 140" fill="none">
        <path
          d="M5 -5 Q 45 10, 100 35 Q 230 95, 330 10"
          stroke="#d8c3a5"
          strokeWidth="1.5"
        />
        <circle cx="38" cy="8" r="5.5" fill="#ead2ac" />
        <circle cx="82" cy="26" r="5" fill="#d9e2dc" />
        <circle cx="135" cy="44" r="6" fill="#e6d5b8" />
        <circle cx="188" cy="56" r="5.5" fill="#ead2ac" />
        <circle cx="242" cy="56" r="6" fill="#d9e2dc" />
        <circle cx="292" cy="36" r="5.5" fill="#e6d5b8" />
      </svg>

      {/* Left snowflakes & sparkles */}
      <svg className="christmas-deco christmas-deco-1" viewBox="0 0 40 40" fill="none">
        <path d="M20 4V36M4 20H36M9 9L31 31M31 9L9 31" stroke="#9aa8a1" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M16 8L20 12L24 8M16 32L20 28L24 32M8 16L12 20L8 24M32 16L28 20L32 24" stroke="#9aa8a1" strokeWidth="1.1" strokeLinecap="round" />
      </svg>

      <svg className="christmas-deco christmas-deco-2" viewBox="0 0 32 32" fill="none">
        <path d="M16 2L18.5 13.5L30 16L18.5 18.5L16 30L13.5 18.5L2 16L13.5 13.5L16 2Z" stroke="#c7a97b" strokeWidth="1.2" />
      </svg>

      {/* Right snowflakes & sparkles */}
      <svg className="christmas-deco christmas-deco-3" viewBox="0 0 40 40" fill="none">
        <path d="M20 4V36M4 20H36M9 9L31 31M31 9L9 31" stroke="#9aa8a1" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M16 8L20 12L24 8M16 32L20 28L24 32M8 16L12 20L8 24M32 16L28 20L32 24" stroke="#9aa8a1" strokeWidth="1.1" strokeLinecap="round" />
      </svg>

      <svg className="christmas-deco christmas-deco-4" viewBox="0 0 32 32" fill="none">
        <path d="M16 2L18.5 13.5L30 16L18.5 18.5L16 30L13.5 18.5L2 16L13.5 13.5L16 2Z" stroke="#c7a97b" strokeWidth="1.2" />
      </svg>

      <svg className="christmas-deco christmas-deco-5" viewBox="0 0 28 28" fill="none">
        <path d="M14 2V26M2 14H26M6 6L22 22M22 6L6 22" stroke="#c7a97b" strokeWidth="1.2" strokeLinecap="round" />
      </svg>

      {/* Subtle scattered dots */}
      <span className="christmas-dot" style={{ top: '26%', left: '10%', backgroundColor: '#c7a97b' }} />
      <span className="christmas-dot" style={{ top: '42%', left: '4.5%', width: '6px', height: '6px', backgroundColor: '#9aa8a1' }} />
      <span className="christmas-dot" style={{ top: '76%', left: '18%', backgroundColor: '#e0cfa9' }} />
      <span className="christmas-dot" style={{ top: '16%', right: '26%', backgroundColor: '#e0cfa9' }} />
      <span className="christmas-dot" style={{ top: '34%', right: '9.5%', width: '6px', height: '6px', backgroundColor: '#9aa8a1' }} />
      <span className="christmas-dot" style={{ top: '72%', right: '5%', backgroundColor: '#e0cfa9' }} />
      <span className="christmas-dot" style={{ bottom: '11%', right: '9.5%', width: '6px', height: '6px', backgroundColor: '#c7a97b' }} />
    </div>
  );
}
