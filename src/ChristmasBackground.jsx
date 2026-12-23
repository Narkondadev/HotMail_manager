import React from 'react';

export function ChristmasHeader() {
  return (
    <div className="christmas-header" aria-hidden="true">
      <div className="christmas-header-top">
        {/* Left tiny circle + 8-point starburst + 4-point star */}
        <svg className="christmas-header-accent-left" viewBox="0 0 64 48" fill="none">
          <circle cx="48" cy="10" r="2.2" stroke="#8a968e" strokeWidth="1.1" />
          <path d="M24 14V30M16 22H32M18.5 16.5L29.5 27.5M29.5 16.5L18.5 27.5" stroke="#b9985e" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M8 32L9.5 36.5L14 38L9.5 39.5L8 44L6.5 39.5L2 38L6.5 36.5L8 32Z" fill="#b9985e" />
        </svg>

        {/* Center ribbon bow */}
        <svg className="christmas-bow" viewBox="0 0 56 26" fill="none">
          <path d="M28 13 C19 3, 6 5, 8 13 C10 20, 21 17, 28 13 Z" stroke="#3c4640" strokeWidth="1.4" />
          <path d="M28 13 C37 3, 50 5, 48 13 C46 20, 35 17, 28 13 Z" stroke="#3c4640" strokeWidth="1.4" />
          <circle cx="28" cy="13" r="2" fill="#3c4640" />
          <path d="M27 14 L18 24 M29 14 L38 24" stroke="#3c4640" strokeWidth="1.3" strokeLinecap="round" />
        </svg>

        {/* Right 8-point starburst */}
        <svg className="christmas-header-accent-right" viewBox="0 0 40 36" fill="none">
          <path d="M16 6V22M8 14H24M10.5 8.5L21.5 19.5M21.5 8.5L10.5 19.5" stroke="#b9985e" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </div>

      <h2 className="christmas-title">MERRY CHRISTMAS</h2>

      <div className="christmas-subtitle-row">
        <p className="christmas-subtitle">Wishing you a peaceful holiday season</p>
        {/* Small pine/fern sprig + tiny circle to the right of subtitle */}
        <svg className="christmas-sprig" viewBox="0 0 46 38" fill="none">
          <circle cx="24" cy="6" r="2.2" stroke="#8a968e" strokeWidth="1.1" />
          <path d="M6 34 C14 27, 24 20, 36 14" stroke="#5c7065" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M12 29 L10 22 M12 29 L18 30 M18 25 L16 18 M18 25 L24 26 M24 21 L22 14 M24 21 L30 22 M30 17 L28 11 M30 17 L36 18" stroke="#5c7065" strokeWidth="1.15" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}

function DetailedSnowflake({ className }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none">
      <g stroke="#7a8d84" strokeWidth="1.35" strokeLinecap="round">
        <path d="M32 6V58M6 32H58M13.6 13.6L50.4 50.4M50.4 13.6L13.6 50.4" />
        {/* Branch ticks on vertical/horizontal */}
        <path d="M26 14L32 20L38 14M26 50L32 44L38 50M14 26L20 32L14 38M50 26L44 32L50 38" />
        {/* Branch ticks on diagonals */}
        <path d="M15 22L21 21L22 15M42 15L43 21L49 22M15 42L21 43L22 49M42 49L43 43L49 42" />
      </g>
    </svg>
  );
}

export default function ChristmasBackground() {
  return (
    <div className="christmas-bg-layer" aria-hidden="true">
      {/* Top-left double swooping string lights */}
      <svg className="christmas-lights-left" viewBox="0 0 360 150" fill="none">
        <path d="M-10 38 Q 75 95, 165 48 Q 225 18, 255 -5" stroke="#d5bfa0" strokeWidth="1.4" />
        <path d="M140 -5 Q 195 36, 265 18 Q 305 6, 330 -5" stroke="#d5bfa0" strokeWidth="1.2" />
        {/* Left bulbs with caps */}
        <g>
          <rect x="24" y="55" width="6" height="4" rx="1" fill="#8b968d" />
          <ellipse cx="27" cy="66" rx="5.5" ry="7.5" fill="#d9ceba" />
          <rect x="70" y="69" width="6" height="4" rx="1" fill="#8b968d" />
          <ellipse cx="73" cy="80" rx="5.5" ry="7.5" fill="#c9d5cd" />
          <rect x="116" y="63" width="6" height="4" rx="1" fill="#8b968d" />
          <ellipse cx="119" cy="74" rx="5.5" ry="7.5" fill="#e2d1b3" />
          <rect x="161" y="47" width="6" height="4" rx="1" fill="#8b968d" />
          <ellipse cx="164" cy="58" rx="5.5" ry="7.5" fill="#c9d5cd" />
          <rect x="206" y="25" width="6" height="4" rx="1" fill="#8b968d" />
          <ellipse cx="209" cy="36" rx="5.5" ry="7.5" fill="#e2d1b3" />
          <rect x="246" y="12" width="5" height="3.5" rx="1" fill="#8b968d" />
          <ellipse cx="248.5" cy="21" rx="4.5" ry="6.5" fill="#d9ceba" />
        </g>
      </svg>

      {/* Top-right double swooping string lights */}
      <svg className="christmas-lights-right" viewBox="0 0 360 150" fill="none">
        <path d="M105 -5 Q 135 18, 195 48 Q 285 95, 370 38" stroke="#d5bfa0" strokeWidth="1.4" />
        <path d="M30 -5 Q 55 6, 95 18 Q 165 36, 220 -5" stroke="#d5bfa0" strokeWidth="1.2" />
        {/* Right bulbs with caps */}
        <g>
          <rect x="108" y="12" width="5" height="3.5" rx="1" fill="#8b968d" />
          <ellipse cx="110.5" cy="21" rx="4.5" ry="6.5" fill="#d9ceba" />
          <rect x="148" y="25" width="6" height="4" rx="1" fill="#8b968d" />
          <ellipse cx="151" cy="36" rx="5.5" ry="7.5" fill="#e2d1b3" />
          <rect x="193" y="47" width="6" height="4" rx="1" fill="#8b968d" />
          <ellipse cx="196" cy="58" rx="5.5" ry="7.5" fill="#c9d5cd" />
          <rect x="238" y="63" width="6" height="4" rx="1" fill="#8b968d" />
          <ellipse cx="241" cy="74" rx="5.5" ry="7.5" fill="#e2d1b3" />
          <rect x="284" y="69" width="6" height="4" rx="1" fill="#8b968d" />
          <ellipse cx="287" cy="80" rx="5.5" ry="7.5" fill="#c9d5cd" />
          <rect x="330" y="55" width="6" height="4" rx="1" fill="#8b968d" />
          <ellipse cx="333" cy="66" rx="5.5" ry="7.5" fill="#d9ceba" />
        </g>
      </svg>

      {/* Left decorations */}
      <svg className="christmas-deco christmas-deco-left-star" viewBox="0 0 32 32" fill="none">
        <path d="M16 3L18.5 13.5L29 16L18.5 18.5L16 29L13.5 18.5L3 16L13.5 13.5L16 3Z" stroke="#c3a472" strokeWidth="1.25" />
      </svg>
      <svg className="christmas-deco christmas-deco-left-spark" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10L12 2Z" fill="#c3a472" />
      </svg>
      <DetailedSnowflake className="christmas-deco christmas-snowflake-left" />

      {/* Right decorations */}
      <DetailedSnowflake className="christmas-deco christmas-snowflake-right" />
      <svg className="christmas-deco christmas-deco-right-star" viewBox="0 0 32 32" fill="none">
        <path d="M16 3L18.5 13.5L29 16L18.5 18.5L16 29L13.5 18.5L3 16L13.5 13.5L16 3Z" stroke="#c3a472" strokeWidth="1.25" />
      </svg>
      <svg className="christmas-deco christmas-deco-right-burst" viewBox="0 0 32 32" fill="none">
        <path d="M16 4V28M4 16H28M7.5 7.5L24.5 24.5M24.5 7.5L7.5 24.5" stroke="#c3a472" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
      <svg className="christmas-deco christmas-deco-right-spark" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10L12 2Z" fill="#c3a472" />
      </svg>

      {/* Subtle scattered dots matching screenshot */}
      <span className="christmas-dot" style={{ top: '16%', left: '28%', backgroundColor: '#e0cfa9', width: '6px', height: '6px' }} />
      <span className="christmas-dot" style={{ top: '43%', left: '4.7%', backgroundColor: '#8d9b92', width: '6px', height: '6px' }} />
      <span className="christmas-dot" style={{ top: '76%', left: '18.5%', backgroundColor: '#e0cfa9', width: '6px', height: '6px' }} />
      <span className="christmas-dot" style={{ top: '16%', right: '28.5%', backgroundColor: '#e0cfa9', width: '6px', height: '6px' }} />
      <span className="christmas-dot" style={{ top: '34.5%', right: '9.5%', backgroundColor: '#8d9b92', width: '5px', height: '5px' }} />
      <span className="christmas-dot" style={{ top: '73%', right: '5%', backgroundColor: '#e0cfa9', width: '7px', height: '7px' }} />
    </div>
  );
}
