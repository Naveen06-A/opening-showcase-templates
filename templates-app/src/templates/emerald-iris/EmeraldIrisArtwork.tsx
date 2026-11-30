import React from 'react';

/**
 * Imperial Emerald & 24k Gold Sculpted Rosette Crest
 * Echoes the central mechanical iris medallion from the opening animation.
 */
export const ImperialFiligreeCrest: React.FC<{ className?: string }> = ({
  className = 'h-14 w-14',
}) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="eiGoldGrad" x1="12" y1="12" x2="108" y2="108" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F5DFA0" />
        <stop offset="48%" stopColor="#CFA449" />
        <stop offset="100%" stopColor="#8F6A20" />
      </linearGradient>
      <radialGradient id="eiEmeraldGem" cx="50%" cy="42%" r="58%">
        <stop offset="0%" stopColor="#266B4F" />
        <stop offset="55%" stopColor="#123D2B" />
        <stop offset="100%" stopColor="#082016" />
      </radialGradient>
    </defs>

    {/* Outer scalloped filigree bezel */}
    <circle cx="60" cy="60" r="54" stroke="url(#eiGoldGrad)" strokeWidth="1.6" strokeDasharray="3 3" opacity="0.85" />
    <circle cx="60" cy="60" r="46" stroke="url(#eiGoldGrad)" strokeWidth="2.2" />
    <circle cx="60" cy="60" r="39" fill="url(#eiEmeraldGem)" stroke="url(#eiGoldGrad)" strokeWidth="1.4" />

    {/* 8 sculptural baroque petals radiating from center */}
    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
      <g key={deg} transform={`rotate(${deg} 60 60)`}>
        <path
          d="M60 24C64 32 65 40 60 48C55 40 56 32 60 24Z"
          fill="url(#eiGoldGrad)"
          opacity={deg % 90 === 0 ? 0.96 : 0.68}
        />
        <circle cx="60" cy="14" r={deg % 90 === 0 ? 2.4 : 1.5} fill="url(#eiGoldGrad)" />
      </g>
    ))}

    {/* Center sculpted gold cabochon */}
    <circle cx="60" cy="60" r="11" fill="url(#eiGoldGrad)" />
    <circle cx="60" cy="60" r="6" fill="url(#eiEmeraldGem)" stroke="#F5DFA0" strokeWidth="1" />
    <circle cx="60" cy="60" r="2.2" fill="#FFF7DE" />
  </svg>
);

/**
 * Horizontal Florentine Baroque Lily & Gold Filigree Divider
 */
export const EmeraldLilyDivider: React.FC<{
  className?: string;
  variant?: 'dark' | 'light';
}> = ({ className = 'h-4 w-48', variant = 'light' }) => {
  const strokeMain = variant === 'dark' ? '#E4C374' : '#B58D3D';
  const accentPetal = variant === 'dark' ? '#FAF3E1' : '#164632';

  return (
    <svg
      viewBox="0 0 240 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M8 12H88" stroke={strokeMain} strokeWidth="0.9" strokeLinecap="round" opacity="0.72" />
      <path d="M152 12H232" stroke={strokeMain} strokeWidth="0.9" strokeLinecap="round" opacity="0.72" />
      <path
        d="M84 12C92 7 100 7 106 12C100 17 92 17 84 12Z"
        stroke={strokeMain}
        strokeWidth="1"
        fill={accentPetal}
        fillOpacity="0.18"
      />
      <path
        d="M156 12C148 7 140 7 134 12C140 17 148 17 156 12Z"
        stroke={strokeMain}
        strokeWidth="1"
        fill={accentPetal}
        fillOpacity="0.18"
      />
      {/* Central diamond lily finial */}
      <path
        d="M120 3L126 12L120 21L114 12L120 3Z"
        fill={strokeMain}
      />
      <circle cx="120" cy="12" r="2.5" fill={variant === 'dark' ? '#0E3424' : '#FAF5EA'} />
      <circle cx="72" cy="12" r="1.5" fill={strokeMain} opacity="0.85" />
      <circle cx="168" cy="12" r="1.5" fill={strokeMain} opacity="0.85" />
    </svg>
  );
};

/**
 * Corner Antique Gold Baroque Scroll & Porcelain Lily Sprig
 */
export const BotanicalCornerOrnament: React.FC<{
  corner: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
  tone?: 'gold' | 'emerald';
}> = ({ corner, className = 'h-12 w-12', tone = 'gold' }) => {
  const transformMap = {
    'top-left': '',
    'top-right': 'scale(-1, 1)',
    'bottom-left': 'scale(1, -1)',
    'bottom-right': 'scale(-1, -1)',
  } as const;

  const gold = tone === 'gold' ? '#D6B05B' : '#B28A39';
  const leaf = tone === 'gold' ? '#6D9277' : '#2E624A';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g transform={transformMap[corner]} style={{ transformOrigin: '32px 32px' }}>
        <path
          d="M6 52V14C6 9.58 9.58 6 14 6H52"
          stroke={gold}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M12 38V16C12 13.8 13.8 12 16 12H38"
          stroke={gold}
          strokeWidth="0.9"
          opacity="0.7"
        />
        {/* Sculpted white lily blossom */}
        <path
          d="M14 14C17 8 24 8 26 14C20 16 16 16 14 14Z"
          fill="#FBF6EA"
          stroke={gold}
          strokeWidth="0.8"
        />
        <path
          d="M14 14C8 17 8 24 14 26C16 20 16 16 14 14Z"
          fill="#FBF6EA"
          stroke={gold}
          strokeWidth="0.8"
        />
        <path
          d="M14 14C20 16 23 20 22 25C17 24 15 20 14 14Z"
          fill="#F5EBD6"
          stroke={gold}
          strokeWidth="0.8"
        />
        {/* Emerald sage leaf accents */}
        <path
          d="M27 11C33 9 37 11 40 14C34 15 30 14 27 11Z"
          fill={leaf}
          opacity="0.78"
        />
        <path
          d="M11 27C9 33 11 37 14 40C15 34 14 30 11 27Z"
          fill={leaf}
          opacity="0.78"
        />
        <circle cx="15" cy="15" r="2.2" fill={gold} />
      </g>
    </svg>
  );
};

/**
 * Celestial Brass Astrolabe Ring used around chronometer & iris dials
 */
export const AstrolabeRingSvg: React.FC<{ className?: string }> = ({
  className = 'h-full w-full',
}) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="60" cy="60" r="56" stroke="#E4C476" strokeWidth="1" strokeDasharray="2 5" opacity="0.75" />
    <circle cx="60" cy="60" r="50" stroke="#C9A048" strokeWidth="1.2" opacity="0.85" />
    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
      <line
        key={angle}
        x1="60"
        y1="6"
        x2="60"
        y2={angle % 90 === 0 ? '13' : '10'}
        stroke="#F2D98D"
        strokeWidth={angle % 90 === 0 ? '1.6' : '0.9'}
        transform={`rotate(${angle} 60 60)`}
      />
    ))}
  </svg>
);

const EMERALD_POLLEN_MOTES = [
  { id: 'em-1', left: '12%', top: '76%', size: 4.5, duration: '6.8s', delay: '0s', drift: '10px' },
  { id: 'em-2', left: '26%', top: '58%', size: 3.5, duration: '8.1s', delay: '1.1s', drift: '-12px' },
  { id: 'em-3', left: '42%', top: '82%', size: 5, duration: '7.4s', delay: '0.5s', drift: '14px' },
  { id: 'em-4', left: '61%', top: '66%', size: 4, duration: '6.5s', delay: '1.9s', drift: '-10px' },
  { id: 'em-5', left: '78%', top: '74%', size: 4.5, duration: '7.9s', delay: '0.8s', drift: '11px' },
  { id: 'em-6', left: '86%', top: '44%', size: 3.5, duration: '8.6s', delay: '2.2s', drift: '-13px' },
  { id: 'em-7', left: '18%', top: '34%', size: 3, duration: '7.2s', delay: '1.6s', drift: '9px' },
  { id: 'em-8', left: '52%', top: '28%', size: 4, duration: '6.9s', delay: '2.7s', drift: '-8px' },
] as const;

/**
 * Luminous rising gold-dust & emerald-glint pollen motes
 */
export const EmeraldPollenLayer: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <div
    className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    aria-hidden="true"
  >
    {EMERALD_POLLEN_MOTES.map((mote) => (
      <span
        key={mote.id}
        className="animate-golden-sparkle absolute rounded-full"
        style={
          {
            left: mote.left,
            top: mote.top,
            width: `${mote.size}px`,
            height: `${mote.size}px`,
            background:
              'radial-gradient(circle, #FFFCEB 0%, #ECCB73 55%, rgba(201,160,72,0) 100%)',
            boxShadow: '0 0 10px 2px rgba(236, 203, 115, 0.55)',
            '--spark-duration': mote.duration,
            '--spark-delay': mote.delay,
            '--spark-drift-x': mote.drift,
          } as React.CSSProperties
        }
      />
    ))}
  </div>
);
