import React from 'react';

interface SvgProps {
  className?: string;
}

/**
 * Filigree French Estate Wrought-Iron & White Lily Crest.
 */
export const ChateauLilyCrest: React.FC<SvgProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 88 88"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="cg-iron" x1="12" y1="10" x2="76" y2="78" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#8CA897" />
        <stop offset="50%" stopColor="#5D7F6B" />
        <stop offset="100%" stopColor="#3B5948" />
      </linearGradient>
      <linearGradient id="cg-brass" x1="22" y1="16" x2="66" y2="72" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#DFC690" />
        <stop offset="55%" stopColor="#B89352" />
        <stop offset="100%" stopColor="#8F6D34" />
      </linearGradient>
    </defs>

    {/* Arching estate gate medallion */}
    <path
      d="M44 10 C60 12 72 25 72 44 C72 62 59 75 44 78 C29 75 16 62 16 44 C16 25 28 12 44 10 Z"
      stroke="url(#cg-iron)"
      strokeWidth="1.4"
      fill="rgba(250,251,248,0.55)"
    />
    <path
      d="M44 15 C56 17 66 28 66 44 C66 59 56 70 44 73 C32 70 22 59 22 44 C22 28 32 17 44 15 Z"
      stroke="url(#cg-brass)"
      strokeWidth="0.9"
      strokeDasharray="2 3"
    />
    {/* Fleur-de-lis & white lily petals */}
    <path
      d="M44 23 C48 31 49 41 44 51 C39 41 40 31 44 23 Z"
      fill="#FFFFFF"
      stroke="url(#cg-iron)"
      strokeWidth="1.1"
    />
    <path
      d="M44 51 C35 47 28 40 27 32 C34 34 40 41 44 51 Z"
      fill="#F5ECEA"
      stroke="url(#cg-iron)"
      strokeWidth="1.05"
    />
    <path
      d="M44 51 C53 47 60 40 61 32 C54 34 48 41 44 51 Z"
      fill="#F5ECEA"
      stroke="url(#cg-iron)"
      strokeWidth="1.05"
    />
    {/* Wrought-iron bottom scroll */}
    <path
      d="M32 58 C37 54 51 54 56 58 M44 51 L44 65"
      stroke="url(#cg-brass)"
      strokeWidth="1.25"
      strokeLinecap="round"
    />
    <circle cx="44" cy="48" r="2.2" fill="url(#cg-brass)" />
  </svg>
);

/**
 * Parisian Wrought-Iron Scrollwork Divider.
 */
export const EstateIronDivider: React.FC<SvgProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 220 22"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M8 11 H82 C90 11 94 5 100 5 C104 5 107 8 110 11 C113 8 116 5 120 5 C126 5 130 11 138 11 H212"
      stroke="#789684"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path
      d="M96 15 C101 18 106 16 110 11 C114 16 119 18 124 15"
      stroke="#B89352"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
    <circle cx="110" cy="11" r="2.5" fill="#B89352" />
  </svg>
);

/**
 * Ambient 3D Drifting Courtyard Rose Petals & Sunlight Fountain Mist.
 */
export const ChateauPetalMistLayer: React.FC = () => {
  const motes = [
    { left: '12%', top: '74%', size: 12, delay: '0s', duration: '7.4s', tint: '#F5D8D6' },
    { left: '26%', top: '82%', size: 9, delay: '1.3s', duration: '6.6s', tint: '#DCE8DF' },
    { left: '72%', top: '78%', size: 13, delay: '0.7s', duration: '8.1s', tint: '#F8E3DE' },
    { left: '84%', top: '68%', size: 10, delay: '2.1s', duration: '7.0s', tint: '#E5EFE7' },
    { left: '48%', top: '84%', size: 8, delay: '1.7s', duration: '6.2s', tint: '#FBF8F0' },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {motes.map((m, idx) => (
        <span
          key={`chateau-mote-${idx}`}
          className="animate-fountain-mist absolute rounded-full border border-white/75"
          style={
            {
              left: m.left,
              top: m.top,
              width: `${m.size}px`,
              height: `${m.size}px`,
              background: `radial-gradient(circle at 35% 30%, #FFFFFF 0%, ${m.tint} 80%)`,
              boxShadow: '0 4px 12px rgba(78,114,94,0.16)',
              '--mist-delay': m.delay,
              '--mist-duration': m.duration,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
