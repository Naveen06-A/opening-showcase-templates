import React from 'react';

export const ZelligeStarCrest: React.FC<{ className?: string }> = ({
  className = 'h-12 w-12',
}) => (
  <svg
    viewBox="0 0 88 88"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Eight-pointed Moroccan Khatam Star */}
    <rect
      x="18"
      y="18"
      width="52"
      height="52"
      fill="#1A4B84"
      fillOpacity="0.12"
      stroke="#1A4B84"
      strokeWidth="1.5"
    />
    <rect
      x="18"
      y="18"
      width="52"
      height="52"
      transform="rotate(45 44 44)"
      fill="#E3A02B"
      fillOpacity="0.16"
      stroke="#C45735"
      strokeWidth="1.5"
    />
    <polygon
      points="44,24 50,38 64,44 50,50 44,64 38,50 24,44 38,38"
      fill="#1A4B84"
      stroke="#E3A02B"
      strokeWidth="1.2"
    />
    <circle cx="44" cy="44" r="5" fill="#E3A02B" />
    <circle cx="44" cy="44" r="2" fill="#FBF7F0" />
  </svg>
);

export const ZelligeTileDivider: React.FC<{ className?: string }> = ({
  className = 'w-full max-w-[230px] h-6',
}) => (
  <svg
    viewBox="0 0 240 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <line x1="8" y1="12" x2="90" y2="12" stroke="#1A4B84" strokeWidth="1" opacity="0.4" />
    <line x1="150" y1="12" x2="232" y2="12" stroke="#1A4B84" strokeWidth="1" opacity="0.4" />
    <polygon points="104,12 110,7 116,12 110,17" fill="#C45735" />
    <polygon points="120,4 128,12 120,20 112,12" fill="#1A4B84" stroke="#E3A02B" strokeWidth="1.1" />
    <polygon points="124,12 130,7 136,12 130,17" fill="#D83C74" />
    <circle cx="120" cy="12" r="2.2" fill="#E3A02B" />
  </svg>
);

export const MoorishBrassLanternSvg: React.FC<{
  illuminated: boolean;
  monogram: string;
  className?: string;
}> = ({ illuminated, monogram, className = 'h-44 w-36' }) => (
  <svg
    viewBox="0 0 150 185"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="moorishGlow" cx="50%" cy="56%" r="48%">
        <stop offset="0%" stopColor="#FFF7D4" stopOpacity={illuminated ? '0.96' : '0.35'} />
        <stop offset="52%" stopColor="#F0AE39" stopOpacity={illuminated ? '0.58' : '0.16'} />
        <stop offset="100%" stopColor="#F0AE39" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Ambient Radiance */}
    <circle cx="75" cy="100" r="66" fill="url(#moorishGlow)" />

    {/* Hanging Ring & Chain */}
    <circle cx="75" cy="14" r="6" stroke="#B68028" strokeWidth="2" />
    <line x1="75" y1="20" x2="75" y2="34" stroke="#B68028" strokeWidth="2" />

    {/* Domed Brass Crown */}
    <path
      d="M52 54C56 38 66 34 75 30C84 34 94 38 98 54H52Z"
      fill="#C98E2E"
      stroke="#784E14"
      strokeWidth="1.4"
    />
    <rect x="46" y="54" width="58" height="7" rx="2.5" fill="#9A671A" />

    {/* Pierced Lantern Glass Chamber */}
    <path
      d="M50 61H100L106 132H44L50 61Z"
      fill={illuminated ? '#FCE09B' : '#1A4B84'}
      fillOpacity={illuminated ? '0.92' : '0.88'}
      stroke="#A87420"
      strokeWidth="2"
    />

    {/* Moorish Keyhole Arch Filigree */}
    <path
      d="M61 132V90C61 78 68 72 75 68C82 72 89 78 89 90V132"
      stroke={illuminated ? '#9E5C16' : '#E3A02B'}
      strokeWidth="1.6"
      fill="none"
    />
    <text
      x="75"
      y="108"
      textAnchor="middle"
      fill={illuminated ? '#592B0C' : '#FBF7F0'}
      fontSize="13.5"
      letterSpacing="2.2"
      fontFamily="serif"
      fontWeight="700"
    >
      {monogram}
    </text>

    {/* Base Pedestal & Finial */}
    <rect x="41" y="132" width="68" height="8" rx="3" fill="#9A671A" />
    <path d="M54 140H96L82 154H68L54 140Z" fill="#C98E2E" stroke="#784E14" strokeWidth="1.2" />
    <path d="M75 154L79 164L75 170L71 164L75 154Z" fill="#B68028" />

    {/* Filigree light rays when lit */}
    {illuminated && (
      <g stroke="#E3A02B" strokeWidth="1.4" strokeLinecap="round" opacity="0.85">
        <line x1="22" y1="92" x2="36" y2="95" />
        <line x1="128" y1="92" x2="114" y2="95" />
        <line x1="26" y1="118" x2="38" y2="112" />
        <line x1="124" y1="118" x2="112" y2="112" />
        <line x1="28" y1="68" x2="40" y2="74" />
        <line x1="122" y1="68" x2="110" y2="74" />
      </g>
    )}
  </svg>
);
