import React from 'react';

export const OperaChandelierCrest: React.FC<{ className?: string }> = ({
  className = 'h-12 w-12',
}) => (
  <svg
    viewBox="0 0 88 88"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <line x1="44" y1="8" x2="44" y2="24" stroke="#E2BC6C" strokeWidth="1.4" />
    <path
      d="M22 36C28 24 60 24 66 36"
      stroke="#E2BC6C"
      strokeWidth="1.5"
      fill="none"
    />
    <path
      d="M16 46C26 56 62 56 72 46"
      stroke="#F3D792"
      strokeWidth="1.4"
      fill="rgba(226, 188, 108, 0.14)"
    />
    {/* Crystal candle globes */}
    <circle cx="22" cy="40" r="3" fill="#FFF2CA" />
    <circle cx="33" cy="46" r="3.2" fill="#FFF2CA" />
    <circle cx="44" cy="48" r="3.6" fill="#FFF2CA" />
    <circle cx="55" cy="46" r="3.2" fill="#FFF2CA" />
    <circle cx="66" cy="40" r="3" fill="#FFF2CA" />
    {/* Crystal drops */}
    <path d="M28 54L30 62L28 66L26 62L28 54Z" fill="#F3D792" opacity="0.85" />
    <path d="M44 56L47 67L44 73L41 67L44 56Z" fill="#FFF2CA" />
    <path d="M60 54L62 62L60 66L58 62L60 54Z" fill="#F3D792" opacity="0.85" />
  </svg>
);

export const BaroqueRibbonDivider: React.FC<{ className?: string }> = ({
  className = 'w-full max-w-[230px] h-6',
}) => (
  <svg
    viewBox="0 0 240 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <line x1="8" y1="12" x2="94" y2="12" stroke="#E2BC6C" strokeWidth="1" opacity="0.55" />
    <line x1="146" y1="12" x2="232" y2="12" stroke="#E2BC6C" strokeWidth="1" opacity="0.55" />
    {/* Baroque gilded bow center */}
    <path
      d="M120 12C112 5 102 6 102 12C102 18 112 19 120 12Z"
      fill="#8C1829"
      stroke="#E2BC6C"
      strokeWidth="1.2"
    />
    <path
      d="M120 12C128 5 138 6 138 12C138 18 128 19 120 12Z"
      fill="#8C1829"
      stroke="#E2BC6C"
      strokeWidth="1.2"
    />
    <circle cx="120" cy="12" r="3" fill="#F3D792" />
  </svg>
);

export const OperaCurtainStageSvg: React.FC<{
  curtainsOpen: boolean;
  monogram: string;
  className?: string;
}> = ({ curtainsOpen, monogram, className = 'h-44 w-56' }) => (
  <svg
    viewBox="0 0 230 176"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="stageBeam" x1="115" y1="18" x2="115" y2="156" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFF0BF" stopOpacity="0.68" />
        <stop offset="100%" stopColor="#E2BC6C" stopOpacity="0.06" />
      </linearGradient>
      <clipPath id="stageAperture">
        <rect x="22" y="24" width="186" height="128" rx="8" />
      </clipPath>
    </defs>

    {/* Gilded Baroque Proscenium Arch Frame */}
    <rect
      x="14"
      y="16"
      width="202"
      height="144"
      rx="12"
      fill="#1E0509"
      stroke="#E2BC6C"
      strokeWidth="2.4"
    />
    <rect
      x="22"
      y="24"
      width="186"
      height="128"
      rx="8"
      fill="#26070C"
      stroke="#E2BC6C"
      strokeOpacity="0.45"
      strokeWidth="1.2"
    />

    <g clipPath="url(#stageAperture)">
      {/* Golden Spotlight Stage Floor (revealed behind curtains) */}
      <polygon points="115,24 44,152 186,152" fill="url(#stageBeam)" />
      <ellipse cx="115" cy="142" rx="64" ry="11" fill="#E2BC6C" fillOpacity="0.28" />
      <text
        x="115"
        y="86"
        textAnchor="middle"
        fill="#F3D792"
        fontSize="10"
        letterSpacing="2.6"
        fontFamily="sans-serif"
      >
        ENCORE GIFT
      </text>
      <text
        x="115"
        y="112"
        textAnchor="middle"
        fill="#FAF2E3"
        fontSize="20"
        letterSpacing="3.2"
        fontFamily="serif"
        fontWeight="700"
      >
        {monogram}
      </text>

      {/* Left Crimson Velvet Curtain */}
      <g
        style={{
          transform: curtainsOpen ? 'translateX(-62px)' : 'translateX(0px)',
          transition: 'transform 680ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <path
          d="M22 24H116V152H22V24Z"
          fill="#6E0F1D"
          stroke="#E2BC6C"
          strokeWidth="1.2"
        />
        <path d="M46 24V152" stroke="#470711" strokeWidth="3" opacity="0.6" />
        <path d="M74 24V152" stroke="#470711" strokeWidth="3" opacity="0.6" />
        <path d="M100 24V152" stroke="#470711" strokeWidth="2.5" opacity="0.55" />
        <line x1="114" y1="24" x2="114" y2="152" stroke="#F3D792" strokeWidth="2" />
      </g>

      {/* Right Crimson Velvet Curtain */}
      <g
        style={{
          transform: curtainsOpen ? 'translateX(62px)' : 'translateX(0px)',
          transition: 'transform 680ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <path
          d="M114 24H208V152H114V24Z"
          fill="#6E0F1D"
          stroke="#E2BC6C"
          strokeWidth="1.2"
        />
        <path d="M130 24V152" stroke="#470711" strokeWidth="2.5" opacity="0.55" />
        <path d="M156 24V152" stroke="#470711" strokeWidth="3" opacity="0.6" />
        <path d="M184 24V152" stroke="#470711" strokeWidth="3" opacity="0.6" />
        <line x1="116" y1="24" x2="116" y2="152" stroke="#F3D792" strokeWidth="2" />
      </g>

      {/* Top Scalloped Velvet Valance */}
      <path
        d="M22 24H208V42C190 54 166 54 148 42C130 54 100 54 82 42C64 54 40 54 22 42V24Z"
        fill="#540A15"
        stroke="#E2BC6C"
        strokeWidth="1.5"
      />
    </g>

    {/* Top Center Baroque Crown Medallion */}
    <circle cx="115" cy="18" r="9" fill="#2A070D" stroke="#F3D792" strokeWidth="1.6" />
    <circle cx="115" cy="18" r="3.5" fill="#F3D792" />
  </svg>
);
