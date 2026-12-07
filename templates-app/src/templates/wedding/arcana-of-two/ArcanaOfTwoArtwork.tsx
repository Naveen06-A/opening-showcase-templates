import React from 'react';

export const SunMoonTarotCrest: React.FC<{ className?: string }> = ({
  className = 'h-14 w-14',
}) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <circle
      cx="40"
      cy="40"
      r="36"
      stroke="#E0B866"
      strokeWidth="1"
      strokeDasharray="2 3"
      opacity="0.72"
    />
    <circle cx="40" cy="40" r="28" stroke="#E0B866" strokeWidth="1.2" opacity="0.9" />
    {/* Sunburst rays on right half */}
    {[ -60, -35, -10, 15, 40, 65 ].map((deg) => (
      <line
        key={deg}
        x1="40"
        y1="40"
        x2={40 + Math.cos((deg * Math.PI) / 180) * 33}
        y2={40 + Math.sin((deg * Math.PI) / 180) * 33}
        stroke="#F0CE84"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.85"
      />
    ))}
    {/* Full celestial disc */}
    <circle cx="40" cy="40" r="15" fill="#230F2C" stroke="#E0B866" strokeWidth="1.4" />
    {/* Crescent Moon on left */}
    <path
      d="M40 25 A15 15 0 1 0 40 55 A11 11 0 1 1 40 25 Z"
      fill="#F2D28B"
    />
    {/* 4-point star */}
    <path
      d="M47 34 L48.3 38.7 L53 40 L48.3 41.3 L47 46 L45.7 41.3 L41 40 L45.7 38.7 Z"
      fill="#FAF0DC"
    />
  </svg>
);

export const LunarPhaseDivider: React.FC<{ className?: string }> = ({
  className = 'mx-auto h-5 w-48',
}) => (
  <svg
    viewBox="0 0 220 24"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <line
      x1="8"
      y1="12"
      x2="66"
      y2="12"
      stroke="#E0B866"
      strokeWidth="0.9"
      opacity="0.65"
    />
    <line
      x1="154"
      y1="12"
      x2="212"
      y2="12"
      stroke="#E0B866"
      strokeWidth="0.9"
      opacity="0.65"
    />
    {/* Left waning crescent */}
    <path
      d="M82 6.5 A5.5 5.5 0 1 0 82 17.5 A4.2 4.2 0 1 1 82 6.5 Z"
      fill="#E0B866"
      opacity="0.85"
    />
    {/* Center full moon + star */}
    <circle cx="110" cy="12" r="5.8" fill="#F2D28B" />
    <circle
      cx="110"
      cy="12"
      r="9"
      stroke="#E0B866"
      strokeWidth="0.8"
      opacity="0.6"
    />
    {/* Right waxing crescent */}
    <path
      d="M138 6.5 A5.5 5.5 0 1 1 138 17.5 A4.2 4.2 0 1 0 138 6.5 Z"
      fill="#E0B866"
      opacity="0.85"
    />
    {/* Flanking tiny stars */}
    <circle cx="96" cy="12" r="1.4" fill="#FAF0DC" />
    <circle cx="124" cy="12" r="1.4" fill="#FAF0DC" />
  </svg>
);

export const TarotArcanaSymbol: React.FC<{
  kind: 'lovers' | 'sun' | 'star';
  className?: string;
}> = ({ kind, className = 'h-12 w-12' }) => {
  if (kind === 'sun') {
    return (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i * 30 * Math.PI) / 180;
          const r1 = 15;
          const r2 = i % 2 === 0 ? 28 : 22;
          return (
            <line
              key={i}
              x1={32 + Math.cos(angle) * r1}
              y1={32 + Math.sin(angle) * r1}
              x2={32 + Math.cos(angle) * r2}
              y2={32 + Math.sin(angle) * r2}
              stroke="#E8C270"
              strokeWidth={i % 2 === 0 ? '1.6' : '1.1'}
              strokeLinecap="round"
            />
          );
        })}
        <circle cx="32" cy="32" r="12" fill="#2A1335" stroke="#F0CE84" strokeWidth="1.5" />
        <circle cx="32" cy="32" r="6" fill="#F2D28B" opacity="0.85" />
      </svg>
    );
  }
  if (kind === 'star') {
    return (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
        <path
          d="M32 6 L35.5 26.5 L56 32 L35.5 37.5 L32 58 L28.5 37.5 L8 32 L28.5 26.5 Z"
          fill="#F0CE84"
          stroke="#FAF0DC"
          strokeWidth="0.8"
        />
        <path
          d="M32 16 L34.2 28.8 L47 32 L34.2 35.2 L32 48 L29.8 35.2 L17 32 L29.8 28.8 Z"
          fill="#240F2E"
        />
        <circle cx="32" cy="32" r="3.5" fill="#FAF0DC" />
        <circle cx="16" cy="16" r="1.8" fill="#E8C270" />
        <circle cx="48" cy="16" r="1.8" fill="#E8C270" />
        <circle cx="16" cy="48" r="1.8" fill="#E8C270" />
        <circle cx="48" cy="48" r="1.8" fill="#E8C270" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <circle cx="25" cy="32" r="14" stroke="#E8C270" strokeWidth="1.4" />
      <circle cx="39" cy="32" r="14" stroke="#F4D78E" strokeWidth="1.4" />
      <path
        d="M32 14 L33.8 21.2 L41 23 L33.8 24.8 L32 32 L30.2 24.8 L23 23 L30.2 21.2 Z"
        fill="#FAF0DC"
      />
      <circle cx="32" cy="46" r="2.2" fill="#E8C270" />
    </svg>
  );
};
