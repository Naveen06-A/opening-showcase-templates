import React from 'react';

interface SvgClassProps {
  className?: string;
}

/**
 * Translucent watercolour lotus & crystal water-droplet crest.
 */
export const AquaLotusCrest: React.FC<SvgClassProps> = ({
  className = 'h-12 w-12',
}) => (
  <svg
    viewBox="0 0 88 88"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="ab-aqua-petal" x1="16" y1="20" x2="72" y2="72" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#D7F1F0" />
        <stop offset="55%" stopColor="#8CCBC9" />
        <stop offset="100%" stopColor="#4F9697" />
      </linearGradient>
      <linearGradient id="ab-coral-petal" x1="28" y1="14" x2="60" y2="68" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFF7F4" />
        <stop offset="50%" stopColor="#F8C9BD" />
        <stop offset="100%" stopColor="#E18674" />
      </linearGradient>
      <radialGradient id="ab-dewdrop" cx="35%" cy="30%" r="65%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="55%" stopColor="#D9F4F4" />
        <stop offset="100%" stopColor="#69B2B2" />
      </radialGradient>
    </defs>

    {/* Concentric tranquil ripple ellipses below the lotus */}
    <ellipse cx="44" cy="69" rx="33" ry="6.5" stroke="#74B9B8" strokeOpacity="0.45" strokeWidth="1" />
    <ellipse cx="44" cy="69" rx="22" ry="4" stroke="#E48A78" strokeOpacity="0.4" strokeWidth="0.9" />

    {/* Outer celadon-aqua lotus leaves */}
    <path
      d="M44 62 C26 61, 14 51, 13 38 C25 41, 35 48, 44 62 Z"
      fill="url(#ab-aqua-petal)"
      fillOpacity="0.72"
      stroke="#539A9B"
      strokeWidth="0.9"
    />
    <path
      d="M44 62 C62 61, 74 51, 75 38 C63 41, 53 48, 44 62 Z"
      fill="url(#ab-aqua-petal)"
      fillOpacity="0.72"
      stroke="#539A9B"
      strokeWidth="0.9"
    />

    {/* Mid coral-blush lotus petals */}
    <path
      d="M44 62 C30 56, 22 42, 26 26 C35 33, 41 44, 44 62 Z"
      fill="url(#ab-coral-petal)"
      fillOpacity="0.88"
      stroke="#D7806E"
      strokeWidth="0.85"
    />
    <path
      d="M44 62 C58 56, 66 42, 62 26 C53 33, 47 44, 44 62 Z"
      fill="url(#ab-coral-petal)"
      fillOpacity="0.88"
      stroke="#D7806E"
      strokeWidth="0.85"
    />

    {/* Center upright porcelain-coral lotus petal */}
    <path
      d="M44 20 C52 32, 53 48, 44 62 C35 48, 36 32, 44 20 Z"
      fill="#FFFDFB"
      stroke="#C97E70"
      strokeWidth="0.95"
    />
    <path
      d="M44 27 C48 36, 48.5 48, 44 58 C39.5 48, 40 36, 44 27 Z"
      fill="#FCE2D9"
      opacity="0.78"
    />

    {/* Suspended crystal water droplet hovering above petal tip */}
    <path
      d="M44 6 C46.8 10.6, 48 12.8, 48 14.5 C48 16.8, 46.2 18.6, 44 18.6 C41.8 18.6, 40 16.8, 40 14.5 C40 12.8, 41.2 10.6, 44 6 Z"
      fill="url(#ab-dewdrop)"
      stroke="#5FA8A8"
      strokeWidth="0.75"
    />
    <circle cx="42.8" cy="13.5" r="1.1" fill="#FFFFFF" />
  </svg>
);

/**
 * Flowing fluid-ink & water ripple horizontal divider.
 */
export const AquaRippleDivider: React.FC<SvgClassProps> = ({
  className = 'h-4 w-44',
}) => (
  <svg
    viewBox="0 0 220 22"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="ab-wave-l" x1="4" y1="11" x2="94" y2="11" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#74B9B8" stopOpacity="0" />
        <stop offset="100%" stopColor="#5CA4A4" stopOpacity="0.9" />
      </linearGradient>
      <linearGradient id="ab-wave-r" x1="126" y1="11" x2="216" y2="11" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#5CA4A4" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#74B9B8" stopOpacity="0" />
      </linearGradient>
    </defs>

    <path
      d="M8 11 Q 36 5, 62 11 T 94 11"
      stroke="url(#ab-wave-l)"
      strokeWidth="1.15"
      strokeLinecap="round"
    />
    <path
      d="M126 11 Q 154 17, 180 11 T 212 11"
      stroke="url(#ab-wave-r)"
      strokeWidth="1.15"
      strokeLinecap="round"
    />

    {/* Central crystal droplet & twin coral petals */}
    <ellipse cx="110" cy="11" rx="11" ry="4.5" stroke="#74B9B8" strokeOpacity="0.55" strokeWidth="0.9" />
    <path
      d="M110 4.5 C112.5 8.2, 113.5 10, 113.5 11.4 C113.5 13.4, 111.9 15, 110 15 C108.1 15, 106.5 13.4, 106.5 11.4 C106.5 10, 107.5 8.2, 110 4.5 Z"
      fill="#EAF8F8"
      stroke="#5FA8A8"
      strokeWidth="0.9"
    />
    <circle cx="97" cy="11" r="2" fill="#F2B4A6" />
    <circle cx="123" cy="11" r="2" fill="#F2B4A6" />
  </svg>
);

/**
 * Interactive 3D-shaded crystal water droplet orb for the blooming lotus trigger.
 */
export const CrystalDewdropSvg: React.FC<SvgClassProps> = ({
  className = 'h-16 w-16',
}) => (
  <svg
    viewBox="0 0 84 84"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="ab-orb-body" cx="35%" cy="32%" r="68%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
        <stop offset="32%" stopColor="#E0F6F6" stopOpacity="0.88" />
        <stop offset="68%" stopColor="#85CACA" stopOpacity="0.78" />
        <stop offset="100%" stopColor="#3B8386" stopOpacity="0.85" />
      </radialGradient>
      <linearGradient id="ab-orb-rim" x1="20" y1="12" x2="64" y2="74" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="50%" stopColor="#BCE4E3" />
        <stop offset="100%" stopColor="#F5C3B6" />
      </linearGradient>
    </defs>

    {/* Outer aquatic glow halo */}
    <circle cx="42" cy="46" r="32" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="3 4" />

    {/* Teardrop crystal silhouette */}
    <path
      d="M42 10 C53 26, 62 36, 62 48 C62 59.5, 53 69, 42 69 C31 69, 22 59.5, 22 48 C22 36, 31 26, 42 10 Z"
      fill="url(#ab-orb-body)"
      stroke="url(#ab-orb-rim)"
      strokeWidth="1.6"
    />

    {/* Specular glass reflection crescent */}
    <path
      d="M32 39 C29.5 44, 29.5 51, 33 56"
      stroke="#FFFFFF"
      strokeWidth="2.4"
      strokeLinecap="round"
      opacity="0.9"
    />
    <ellipse cx="36" cy="30" rx="3.4" ry="5.5" transform="rotate(-18 36 30)" fill="#FFFFFF" opacity="0.88" />
    {/* Soft coral refraction caustics near base */}
    <ellipse cx="47" cy="58" rx="6.5" ry="3.2" fill="#F8C6B8" opacity="0.62" />
  </svg>
);

const WATER_BUBBLES = [
  { left: '11%', top: '72%', size: 9, drift: '14px', duration: '7.4s', delay: '0.2s' },
  { left: '22%', top: '82%', size: 6, drift: '-10px', duration: '8.3s', delay: '1.4s' },
  { left: '80%', top: '68%', size: 10, drift: '-14px', duration: '6.8s', delay: '0.5s' },
  { left: '88%', top: '78%', size: 7, drift: '11px', duration: '7.9s', delay: '2.1s' },
  { left: '15%', top: '34%', size: 7, drift: '13px', duration: '8.6s', delay: '1.7s' },
  { left: '85%', top: '30%', size: 8, drift: '-12px', duration: '7.2s', delay: '0.9s' },
] as const;

const FLOATING_BLUSH_PETALS = [
  { left: '18%', top: '24%', width: 12, height: 8, drift: '16px', duration: '9.4s', delay: '0.4s' },
  { left: '78%', top: '22%', width: 14, height: 9, drift: '-15px', duration: '8.8s', delay: '1.5s' },
  { left: '14%', top: '56%', width: 11, height: 7, drift: '12px', duration: '10.1s', delay: '2.3s' },
  { left: '84%', top: '52%', width: 13, height: 8, drift: '-14px', duration: '9.1s', delay: '0.9s' },
] as const;

/**
 * 3D floating crystal air bubbles & blush lotus petals drifting in Z-depth.
 */
export const AquaDropletDriftLayer: React.FC = () => (
  <div
    className="pointer-events-none absolute inset-0 overflow-hidden"
    aria-hidden="true"
  >
    {WATER_BUBBLES.map((b, idx) => (
      <span
        key={`aqua-bubble-${idx}`}
        className="animate-aqua-bubble absolute rounded-full border border-white/75"
        style={
          {
            left: b.left,
            top: b.top,
            width: `${b.size}px`,
            height: `${b.size}px`,
            '--bubble-drift-x': b.drift,
            '--bubble-duration': b.duration,
            '--bubble-delay': b.delay,
            background:
              'radial-gradient(circle at 30% 28%, rgba(255,255,255,0.95) 0%, rgba(212,243,242,0.6) 45%, rgba(116,185,184,0.28) 100%)',
            boxShadow: '0 2px 10px rgba(79,150,151,0.25)',
          } as React.CSSProperties
        }
      />
    ))}

    {FLOATING_BLUSH_PETALS.map((petal, idx) => (
      <span
        key={`aqua-petal-${idx}`}
        className="animate-aqua-bubble absolute rounded-tl-full rounded-br-full"
        style={
          {
            left: petal.left,
            top: petal.top,
            width: `${petal.width}px`,
            height: `${petal.height}px`,
            '--bubble-drift-x': petal.drift,
            '--bubble-duration': petal.duration,
            '--bubble-delay': petal.delay,
            background:
              'linear-gradient(135deg, rgba(255,248,244,0.92) 0%, rgba(246,198,184,0.85) 60%, rgba(228,138,120,0.7) 100%)',
            boxShadow: '0 2px 8px rgba(217,115,98,0.18)',
          } as React.CSSProperties
        }
      />
    ))}
  </div>
);
