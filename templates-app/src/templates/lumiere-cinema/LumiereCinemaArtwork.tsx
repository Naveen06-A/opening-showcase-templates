import React from 'react';

export const CinemaReelCrest: React.FC<{
  className?: string;
  spinning?: boolean;
}> = ({ className = 'h-12 w-12', spinning = false }) => (
  <svg
    viewBox="0 0 88 88"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} ${spinning ? 'animate-film-reel-spin' : ''}`}
    aria-hidden="true"
  >
    <circle
      cx="44"
      cy="44"
      r="40"
      stroke="#C4A47C"
      strokeWidth="1.4"
      strokeDasharray="3 3"
      opacity="0.7"
    />
    <circle
      cx="44"
      cy="44"
      r="34"
      stroke="#A88A65"
      strokeWidth="2"
      fill="rgba(43, 62, 71, 0.22)"
    />
    <circle cx="44" cy="44" r="28" stroke="#D9BE99" strokeWidth="0.9" opacity="0.7" />
    {/* Five classic 35mm reel cutouts */}
    <circle cx="44" cy="24" r="6.8" stroke="#C4A47C" strokeWidth="1.5" fill="#1F2F36" />
    <circle cx="63" cy="37.8" r="6.8" stroke="#C4A47C" strokeWidth="1.5" fill="#1F2F36" />
    <circle cx="55.8" cy="60" r="6.8" stroke="#C4A47C" strokeWidth="1.5" fill="#1F2F36" />
    <circle cx="32.2" cy="60" r="6.8" stroke="#C4A47C" strokeWidth="1.5" fill="#1F2F36" />
    <circle cx="25" cy="37.8" r="6.8" stroke="#C4A47C" strokeWidth="1.5" fill="#1F2F36" />
    {/* Center brass spindle */}
    <circle cx="44" cy="44" r="8.5" stroke="#E5CBA6" strokeWidth="1.6" fill="#2A3D46" />
    <circle cx="44" cy="44" r="3" fill="#F2B8B8" />
  </svg>
);

export const FilmSprocketDivider: React.FC<{ className?: string }> = ({
  className = 'w-full max-w-[240px] h-6',
}) => (
  <svg
    viewBox="0 0 260 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <line x1="6" y1="12" x2="90" y2="12" stroke="#C4A47C" strokeWidth="1" opacity="0.55" />
    <line x1="170" y1="12" x2="254" y2="12" stroke="#C4A47C" strokeWidth="1" opacity="0.55" />
    {/* Filmstrip center miniature frame */}
    <rect
      x="96"
      y="4"
      width="68"
      height="16"
      rx="3"
      stroke="#C4A47C"
      strokeWidth="1.15"
      fill="rgba(43, 62, 71, 0.12)"
    />
    {/* Sprocket perforations */}
    <rect x="102" y="6.8" width="4.5" height="3.2" rx="0.8" fill="#C4A47C" opacity="0.85" />
    <rect x="102" y="14" width="4.5" height="3.2" rx="0.8" fill="#C4A47C" opacity="0.85" />
    <rect x="153.5" y="6.8" width="4.5" height="3.2" rx="0.8" fill="#C4A47C" opacity="0.85" />
    <rect x="153.5" y="14" width="4.5" height="3.2" rx="0.8" fill="#C4A47C" opacity="0.85" />
    {/* Blush lily diamond center */}
    <path
      d="M130 7.5L133.5 12L130 16.5L126.5 12L130 7.5Z"
      fill="#F2B8B8"
      stroke="#C4A47C"
      strokeWidth="0.9"
    />
    <circle cx="116" cy="12" r="1.4" fill="#C4A47C" />
    <circle cx="144" cy="12" r="1.4" fill="#C4A47C" />
  </svg>
);

export const ClapperboardSvg: React.FC<{
  isSnapped: boolean;
  monogram: string;
  sceneLabel?: string;
  className?: string;
}> = ({ isSnapped, monogram, sceneLabel = 'SCENE 04 · GIFT', className = 'w-48 h-40' }) => (
  <svg
    viewBox="0 0 220 184"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Hinged Top Clapper Stick */}
    <g
      style={{
        transformOrigin: '26px 56px',
        transform: isSnapped ? 'rotate(0deg)' : 'rotate(-20deg)',
        transition: 'transform 480ms cubic-bezier(0.22, 1.28, 0.36, 1)',
      }}
    >
      <rect
        x="22"
        y="34"
        width="176"
        height="22"
        rx="4"
        fill="#24353D"
        stroke="#C4A47C"
        strokeWidth="1.6"
      />
      {/* Diagonal cinema ivory/gold stripes */}
      <path d="M42 35L56 35L46 55L32 55Z" fill="#FAF6F1" />
      <path d="M74 35L88 35L78 55L64 55Z" fill="#F2B8B8" />
      <path d="M106 35L120 35L110 55L96 55Z" fill="#FAF6F1" />
      <path d="M138 35L152 35L142 55L128 55Z" fill="#F2B8B8" />
      <path d="M170 35L184 35L174 55L160 55Z" fill="#FAF6F1" />
    </g>

    {/* Lower Stationary Clap Bar */}
    <rect
      x="22"
      y="56"
      width="176"
      height="18"
      fill="#1C2A31"
      stroke="#C4A47C"
      strokeWidth="1.5"
    />
    <path d="M36 57L50 57L60 73L46 73Z" fill="#FAF6F1" opacity="0.92" />
    <path d="M68 57L82 57L92 73L78 73Z" fill="#C4A47C" opacity="0.88" />
    <path d="M100 57L114 57L124 73L110 73Z" fill="#FAF6F1" opacity="0.92" />
    <path d="M132 57L146 57L156 73L142 73Z" fill="#C4A47C" opacity="0.88" />
    <path d="M164 57L178 57L188 73L174 73Z" fill="#FAF6F1" opacity="0.92" />

    {/* Hinge brass pivot */}
    <circle cx="29" cy="56" r="4.5" fill="#C4A47C" stroke="#1C2A31" strokeWidth="1.4" />

    {/* Main Slate Board Body */}
    <rect
      x="22"
      y="74"
      width="176"
      height="94"
      rx="6"
      fill="#1F3038"
      stroke="#C4A47C"
      strokeWidth="1.6"
    />
    <rect
      x="30"
      y="82"
      width="160"
      height="78"
      rx="3"
      stroke="#C4A47C"
      strokeOpacity="0.4"
      strokeWidth="1"
    />

    {/* Slate Grid Lines */}
    <line x1="30" y1="106" x2="190" y2="106" stroke="#C4A47C" strokeOpacity="0.4" />
    <line x1="30" y1="138" x2="190" y2="138" stroke="#C4A47C" strokeOpacity="0.4" />
    <line x1="110" y1="138" x2="110" y2="160" stroke="#C4A47C" strokeOpacity="0.4" />

    {/* Slate Typography */}
    <text
      x="110"
      y="98"
      textAnchor="middle"
      fill="#E5CBA6"
      fontSize="8.5"
      letterSpacing="2.4"
      fontFamily="serif"
    >
      {sceneLabel}
    </text>
    <text
      x="110"
      y="127"
      textAnchor="middle"
      fill="#FAF6F1"
      fontSize="16"
      letterSpacing="3"
      fontFamily="serif"
      fontWeight="600"
    >
      {monogram}
    </text>
    <text
      x="70"
      y="152"
      textAnchor="middle"
      fill="#F2B8B8"
      fontSize="7.5"
      letterSpacing="1.6"
      fontFamily="sans-serif"
    >
      {isSnapped ? 'ACTION · OPEN' : 'TAKE 01'}
    </text>
    <text
      x="150"
      y="152"
      textAnchor="middle"
      fill="#D9BE99"
      fontSize="7.5"
      letterSpacing="1.6"
      fontFamily="sans-serif"
    >
      35MM · LUXE
    </text>
  </svg>
);
