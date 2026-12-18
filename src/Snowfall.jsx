import React from 'react';

const FLAKES = Array.from({ length: 32 }, (_, i) => {
  const left = ((i * 37 + 11) % 98) + 1;
  const size = 10 + ((i * 7) % 10);
  const duration = 8 + ((i * 5) % 9);
  const delay = -((i * 1.7) % 12);
  const drift = ((i % 2 === 0 ? 1 : -1) * (15 + (i * 3) % 25));
  const opacity = 0.45 + ((i * 3) % 4) * 0.1;
  return { id: i, left, size, duration, delay, drift, opacity };
});

export default function Snowfall() {
  return (
    <div className="snowfall-overlay" aria-hidden="true">
      {FLAKES.map((flake) => (
        <span
          key={flake.id}
          className="snowflake"
          style={{
            left: `${flake.left}%`,
            fontSize: `${flake.size}px`,
            opacity: flake.opacity,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
            '--snow-drift': `${flake.drift}px`,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}

