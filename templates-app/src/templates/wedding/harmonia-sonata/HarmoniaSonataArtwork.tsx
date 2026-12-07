import React from 'react';

interface SvgProps {
  className?: string;
}

/**
 * Miniature 24k Gold Concert Harp & Vermilion Lily Crest.
 */
export const GoldenHarpCrest: React.FC<SvgProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 88 88"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="hs-gold" x1="16" y1="12" x2="72" y2="76" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F3D695" />
        <stop offset="50%" stopColor="#C99648" />
        <stop offset="100%" stopColor="#8E5F24" />
      </linearGradient>
      <linearGradient id="hs-lily" x1="20" y1="20" x2="66" y2="66" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#E4693E" />
        <stop offset="100%" stopColor="#A93418" />
      </linearGradient>
    </defs>

    {/* Harp Pillar, Neck & Soundboard */}
    <path
      d="M30 20 L30 70 M25 70 H60 M30 20 C42 18 52 28 62 24 C56 44 50 58 34 70"
      stroke="url(#hs-gold)"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Resonant Harp Strings */}
    <path
      d="M36 23 V66 M42 25 V62 M48 27 V56 M54 27 V48"
      stroke="url(#hs-gold)"
      strokeWidth="0.9"
      opacity="0.82"
    />
    {/* Crimson Lily Crown Blossom */}
    <path
      d="M30 20 C24 14 23 11 27 11 C31 12 31 16 30 20 Z"
      fill="url(#hs-lily)"
    />
    <path
      d="M30 20 C35 13 38 12 39 16 C37 19 33 20 30 20 Z"
      fill="url(#hs-lily)"
      opacity="0.9"
    />
    <circle cx="30" cy="20" r="2.2" fill="#FFF7E2" />
  </svg>
);

/**
 * Flowing Golden Musical Stave & Eighth-Note Divider.
 */
export const MusicalStaveDivider: React.FC<SvgProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 220 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M8 9 C52 4 82 14 110 12 C138 10 168 20 212 15"
      stroke="#C99648"
      strokeWidth="1.05"
      opacity="0.82"
    />
    <path
      d="M8 14 C52 9 82 19 110 17 C138 15 168 25 212 20"
      stroke="#D4A662"
      strokeWidth="0.8"
      opacity="0.6"
    />
    <ellipse cx="106" cy="15.5" rx="3.2" ry="2.2" transform="rotate(-18 106 15.5)" fill="#B94726" />
    <path d="M108.8 14.8 V5.5 L116 3.5 V12.5" stroke="#B94726" strokeWidth="1.25" strokeLinecap="round" />
    <ellipse cx="113.2" cy="13.2" rx="3.1" ry="2.1" transform="rotate(-18 113.2 13.2)" fill="#B94726" />
  </svg>
);

/**
 * 3D Ascending Golden Musical Notes & Shimmering Champagne Motes.
 */
export const HarmoniaMusicalDriftLayer: React.FC = () => {
  const notes = [
    { left: '14%', top: '76%', delay: '0s', duration: '7.4s', drift: '14px', symbol: '♪' },
    { left: '80%', top: '74%', delay: '1.2s', duration: '6.8s', drift: '-14px', symbol: '♫' },
    { left: '24%', top: '84%', delay: '2.1s', duration: '8.1s', drift: '10px', symbol: '✦' },
    { left: '72%', top: '82%', delay: '0.6s', duration: '7.2s', drift: '-12px', symbol: '♪' },
    { left: '50%', top: '86%', delay: '1.7s', duration: '6.4s', drift: '8px', symbol: '✦' },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {notes.map((n, idx) => (
        <span
          key={`harmonia-note-${idx}`}
          className="animate-musical-note absolute font-editorial text-sm font-semibold text-[#C99648] [text-shadow:0_0_12px_rgba(243,214,149,0.9)]"
          style={
            {
              left: n.left,
              top: n.top,
              '--note-delay': n.delay,
              '--note-duration': n.duration,
              '--note-drift-x': n.drift,
            } as React.CSSProperties
          }
        >
          {n.symbol}
        </span>
      ))}
    </div>
  );
};
