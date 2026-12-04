import React from 'react';

interface SvgProps {
  className?: string;
}

/**
 * Celestial Compass Rose & Powder-Blue Hydrangea Crest.
 */
export const AzureCompassCrest: React.FC<SvgProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 88 88"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="ah-blue" x1="16" y1="12" x2="72" y2="76" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#94BBE0" />
        <stop offset="50%" stopColor="#4F82B8" />
        <stop offset="100%" stopColor="#1D426E" />
      </linearGradient>
    </defs>

    {/* Orbital meridian rings */}
    <circle cx="44" cy="44" r="30" stroke="url(#ah-blue)" strokeWidth="1.2" opacity="0.85" />
    <circle cx="44" cy="44" r="24" stroke="#B6CFE6" strokeWidth="0.9" strokeDasharray="2 3" />
    {/* 4-point celestial compass star */}
    <path
      d="M44 16 L48.5 39.5 L72 44 L48.5 48.5 L44 72 L39.5 48.5 L16 44 L39.5 39.5 Z"
      fill="#EDF4FB"
      stroke="url(#ah-blue)"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    {/* Hydrangea quartet center */}
    <circle cx="44" cy="40" r="3" fill="#8EB5DC" />
    <circle cx="48" cy="44" r="3" fill="#A9C9E8" />
    <circle cx="44" cy="48" r="3" fill="#8EB5DC" />
    <circle cx="40" cy="44" r="3" fill="#A9C9E8" />
    <circle cx="44" cy="44" r="2" fill="#FFFFFF" />
  </svg>
);

/**
 * Coastal Horizon Wave & Olive Sprig Divider.
 */
export const AzureHorizonDivider: React.FC<SvgProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 220 22"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M8 11 H86 M134 11 H212"
      stroke="#8FB2D4"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
    <path
      d="M94 11 L110 4 L126 11 L110 18 Z"
      stroke="#3B6EA5"
      strokeWidth="1.15"
      fill="#EDF4FB"
    />
    <circle cx="110" cy="11" r="2.2" fill="#3B6EA5" />
  </svg>
);

/**
 * Ambient 3D Sea-Breeze Hydrangea Petals & Coastal Light Shimmer.
 */
export const AzureSeaBreezeLayer: React.FC = () => {
  const petals = [
    { left: '12%', top: '72%', size: 11, delay: '0s', duration: '6.8s', tint: '#B7D4EE' },
    { left: '82%', top: '76%', size: 13, delay: '1.1s', duration: '7.4s', tint: '#D4E6F7' },
    { left: '26%', top: '82%', size: 9, delay: '2.0s', duration: '6.2s', tint: '#E8F2FA' },
    { left: '72%', top: '68%', size: 10, delay: '0.7s', duration: '7.0s', tint: '#9EC2E3' },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {petals.map((p, idx) => (
        <span
          key={`azure-petal-${idx}`}
          className="animate-sea-breeze absolute rounded-full border border-white/80"
          style={
            {
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              background: `radial-gradient(circle at 30% 30%, #FFFFFF 0%, ${p.tint} 85%)`,
              boxShadow: '0 4px 12px rgba(59,110,165,0.16)',
              '--breeze-delay': p.delay,
              '--breeze-duration': p.duration,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
