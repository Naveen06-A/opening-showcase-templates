import React from 'react';

export const LotusMoonCrest: React.FC<{ className?: string }> = ({
  className = 'h-12 w-12',
}) => (
  <svg
    viewBox="0 0 88 88"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle
      cx="44"
      cy="28"
      r="16"
      fill="rgba(255, 223, 158, 0.16)"
      stroke="#F7B955"
      strokeWidth="1.2"
    />
    <path
      d="M44 26C48.5 34 50 42 44 50C38 42 39.5 34 44 26Z"
      fill="rgba(247, 185, 85, 0.28)"
      stroke="#FFDF9E"
      strokeWidth="1.35"
    />
    <path
      d="M44 50C34 45 27 38 25 30C33 32 40 39 44 50Z"
      fill="rgba(244, 162, 178, 0.22)"
      stroke="#F7B955"
      strokeWidth="1.2"
    />
    <path
      d="M44 50C54 45 61 38 63 30C55 32 48 39 44 50Z"
      fill="rgba(244, 162, 178, 0.22)"
      stroke="#F7B955"
      strokeWidth="1.2"
    />
    <path
      d="M44 52C32 52 21 48 16 42C24 41 34 44 44 52Z"
      stroke="#F4A2B2"
      strokeWidth="1.1"
      opacity="0.85"
    />
    <path
      d="M44 52C56 52 67 48 72 42C64 41 54 44 44 52Z"
      stroke="#F4A2B2"
      strokeWidth="1.1"
      opacity="0.85"
    />
    <line
      x1="20"
      y1="61"
      x2="68"
      y2="61"
      stroke="#F7B955"
      strokeWidth="1"
      opacity="0.5"
    />
    <line
      x1="28"
      y1="66"
      x2="60"
      y2="66"
      stroke="#F7B955"
      strokeWidth="0.9"
      opacity="0.35"
    />
  </svg>
);

export const WaterLanternDivider: React.FC<{ className?: string }> = ({
  className = 'w-full max-w-[230px] h-6',
}) => (
  <svg
    viewBox="0 0 240 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <line
      x1="8"
      y1="12"
      x2="96"
      y2="12"
      stroke="#F7B955"
      strokeWidth="0.9"
      opacity="0.5"
    />
    <line
      x1="144"
      y1="12"
      x2="232"
      y2="12"
      stroke="#F7B955"
      strokeWidth="0.9"
      opacity="0.5"
    />
    <path
      d="M120 4L124.5 12L120 20L115.5 12L120 4Z"
      fill="#F7B955"
      fillOpacity="0.3"
      stroke="#FFDF9E"
      strokeWidth="1.1"
    />
    <circle cx="106" cy="12" r="2" fill="#F4A2B2" opacity="0.85" />
    <circle cx="134" cy="12" r="2" fill="#F4A2B2" opacity="0.85" />
  </svg>
);

export const SkyLanternSvg: React.FC<{
  released: boolean;
  monogram: string;
  className?: string;
}> = ({ released, monogram, className = 'h-44 w-36' }) => (
  <svg
    viewBox="0 0 150 185"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="lanternFlameGlow" cx="50%" cy="76%" r="54%">
        <stop offset="0%" stopColor="#FFF7D6" stopOpacity="1" />
        <stop offset="38%" stopColor="#FBB84D" stopOpacity="0.92" />
        <stop offset="78%" stopColor="#D67C2B" stopOpacity="0.65" />
        <stop offset="100%" stopColor="#6E351A" stopOpacity="0.2" />
      </radialGradient>
      <radialGradient id="lanternAura" cx="50%" cy="52%" r="50%">
        <stop offset="0%" stopColor="#FFCE73" stopOpacity={released ? '0.52' : '0.26'} />
        <stop offset="100%" stopColor="#FFCE73" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Warm ambient glow behind lantern */}
    <circle cx="75" cy="86" r="68" fill="url(#lanternAura)" />

    <g
      style={{
        transform: released ? 'translateY(-14px) scale(1.04)' : 'translateY(4px) scale(1)',
        transformOrigin: '75px 95px',
        transition: 'transform 680ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* Translucent Paper Lantern Body */}
      <path
        d="M42 40C42 26 57 18 75 18C93 18 108 26 108 40L100 120C100 126 89 130 75 130C61 130 50 126 50 120L42 40Z"
        fill="url(#lanternFlameGlow)"
        stroke="#FFDF9E"
        strokeWidth="1.6"
      />
      {/* Paper ribs */}
      <path
        d="M58 21C54 58 55 96 60 128"
        stroke="#A85C24"
        strokeOpacity="0.38"
        strokeWidth="1"
      />
      <path
        d="M92 21C96 58 95 96 90 128"
        stroke="#A85C24"
        strokeOpacity="0.38"
        strokeWidth="1"
      />
      {/* Lotus outline etched on paper */}
      <path
        d="M75 46C79 53 80 60 75 66C70 60 71 53 75 46Z"
        stroke="#7E3F16"
        strokeOpacity="0.55"
        strokeWidth="1.1"
      />
      <path
        d="M75 66C67 63 62 57 61 51C67 52 72 57 75 66Z"
        stroke="#7E3F16"
        strokeOpacity="0.5"
        strokeWidth="1"
      />
      <path
        d="M75 66C83 63 88 57 89 51C83 52 78 57 75 66Z"
        stroke="#7E3F16"
        strokeOpacity="0.5"
        strokeWidth="1"
      />

      {/* Monogram */}
      <text
        x="75"
        y="94"
        textAnchor="middle"
        fill="#4A210B"
        fontSize="14"
        letterSpacing="2.4"
        fontFamily="serif"
        fontWeight="700"
      >
        {monogram}
      </text>

      {/* Bottom Bamboo Rim & Inner Flame */}
      <ellipse
        cx="75"
        cy="122"
        rx="24"
        ry="6"
        fill="#5C2B10"
        stroke="#F7B955"
        strokeWidth="1.3"
      />
      <ellipse cx="75" cy="121" rx="8" ry="4" fill="#FFF9E0" />

      {/* Hanging Gold Tassel */}
      <line x1="75" y1="128" x2="75" y2="146" stroke="#F7B955" strokeWidth="1.4" />
      <path d="M71 146H79L77 160H73L71 146Z" fill="#F7B955" />
    </g>

    {/* Rising golden sparkles when released */}
    {released && (
      <g fill="#FFDF9E">
        <circle cx="34" cy="148" r="2.2" opacity="0.9" />
        <circle cx="116" cy="142" r="2.5" opacity="0.85" />
        <circle cx="52" cy="164" r="1.8" opacity="0.75" />
        <circle cx="98" cy="160" r="2" opacity="0.8" />
        <circle cx="75" cy="172" r="2.2" opacity="0.7" />
      </g>
    )}
  </svg>
);
