import React from 'react';

interface SvgProps {
  className?: string;
}

/**
 * Classical soaring white dove carrying a golden olive sprig inside a fine gilded medallion.
 */
export const SoaringDoveCrest: React.FC<SvgProps> = ({
  className = 'h-16 w-16',
}) => (
  <svg
    viewBox="0 0 96 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="doveGoldRing" x1="12" y1="12" x2="84" y2="84" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#DFBA68" />
        <stop offset="50%" stopColor="#B98A36" />
        <stop offset="100%" stopColor="#E9C97B" />
      </linearGradient>
      <radialGradient id="doveSunHalo" cx="50%" cy="46%" r="50%">
        <stop offset="0%" stopColor="#FFFDF8" stopOpacity="0.96" />
        <stop offset="64%" stopColor="#F8EFE0" stopOpacity="0.72" />
        <stop offset="100%" stopColor="#EADBC1" stopOpacity="0.16" />
      </radialGradient>
    </defs>

    <circle cx="48" cy="48" r="38" fill="url(#doveSunHalo)" stroke="url(#doveGoldRing)" strokeWidth="1.25" />
    <circle cx="48" cy="48" r="32.5" stroke="#4A6648" strokeOpacity="0.34" strokeWidth="0.85" strokeDasharray="2 3" />

    {/* Delicate olive wreath base */}
    <path
      d="M24 62 C31 71, 41 75, 48 75 C55 75, 65 71, 72 62"
      stroke="#4A6648"
      strokeOpacity="0.65"
      strokeWidth="1.05"
      strokeLinecap="round"
    />
    <ellipse cx="32" cy="67" rx="3.4" ry="1.8" transform="rotate(28 32 67)" fill="#62805F" fillOpacity="0.72" />
    <ellipse cx="41" cy="72" rx="3.4" ry="1.8" transform="rotate(14 41 72)" fill="#4A6648" fillOpacity="0.72" />
    <ellipse cx="64" cy="67" rx="3.4" ry="1.8" transform="rotate(-28 64 67)" fill="#62805F" fillOpacity="0.72" />
    <ellipse cx="55" cy="72" rx="3.4" ry="1.8" transform="rotate(-14 55 72)" fill="#4A6648" fillOpacity="0.72" />

    {/* Stylized soaring dove silhouette with layered golden contour */}
    <path
      d="M52 38 C56 34, 62 34, 65 37 C66.5 38.4, 68.5 38.6, 70 38.2 C68.2 40.4, 66.2 41.2, 64 41.5 C61 48, 53 54, 42 56 L30 61 L35 53 C28 50, 23 43, 21 34 C29 36, 36 40, 41 44 C38 35, 40 26, 45 21 C47.5 27, 49.5 33, 52 38 Z"
      fill="#FFFDF9"
      stroke="#B98A36"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    {/* Wing feather contour */}
    <path
      d="M27 38 C34 40, 39 44, 44 47"
      stroke="#D4AE5F"
      strokeWidth="0.9"
      strokeLinecap="round"
    />
    {/* Tiny olive twig held in beak */}
    <path
      d="M68.5 39 C71.5 41.5, 73 45, 72 48.5"
      stroke="#4A6648"
      strokeWidth="1"
      strokeLinecap="round"
    />
    <ellipse cx="73.5" cy="44" rx="2.2" ry="1.2" transform="rotate(-28 73.5 44)" fill="#5E7C5B" />
    <circle cx="62.2" cy="37.4" r="0.9" fill="#3D3428" />
  </svg>
);

/**
 * Symmetrical olive-laurel & honey-gold divider line.
 */
export const OliveLaurelDivider: React.FC<SvgProps> = ({
  className = 'h-4 w-48',
}) => (
  <svg
    viewBox="0 0 240 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <line x1="6" y1="10" x2="94" y2="10" stroke="#C4963F" strokeOpacity="0.65" strokeWidth="0.9" />
    <line x1="146" y1="10" x2="234" y2="10" stroke="#C4963F" strokeOpacity="0.65" strokeWidth="0.9" />
    {/* Left & right olive leaf pairs */}
    <path d="M92 10 C96 5.5, 102 5.5, 106 10 C102 14.5, 96 14.5, 92 10Z" fill="#527050" fillOpacity="0.75" />
    <path d="M148 10 C144 5.5, 138 5.5, 134 10 C138 14.5, 144 14.5, 148 10Z" fill="#527050" fillOpacity="0.75" />
    {/* Central wax seal diamond */}
    <path d="M120 4.5 L125.5 10 L120 15.5 L114.5 10 Z" fill="#DFBA68" stroke="#9D7326" strokeWidth="0.8" />
    <circle cx="120" cy="10" r="1.6" fill="#FFFDF8" />
    <circle cx="6" cy="10" r="1.4" fill="#C4963F" />
    <circle cx="234" cy="10" r="1.4" fill="#C4963F" />
  </svg>
);

/**
 * Sculpted golden beeswax seal medallion with embossed olive blossom & organic rim.
 */
export const WaxSealMedallionSvg: React.FC<SvgProps> = ({
  className = 'h-20 w-20',
}) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="waxGoldOuter" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#F5DD97" />
        <stop offset="48%" stopColor="#CFA047" />
        <stop offset="85%" stopColor="#9D6F22" />
        <stop offset="100%" stopColor="#7C5416" />
      </radialGradient>
      <radialGradient id="waxGoldInner" cx="40%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#E9C772" />
        <stop offset="55%" stopColor="#BD8C34" />
        <stop offset="100%" stopColor="#8E631D" />
      </radialGradient>
    </defs>

    {/* Organic poured beeswax edge */}
    <path
      d="M50 6 C61 5, 72 9, 80 17 C88 25, 94 35, 93 48 C94 61, 88 73, 79 82 C70 90, 58 95, 46 93 C34 94, 22 89, 14 79 C7 70, 5 57, 7 45 C6 33, 12 21, 22 14 C30 8, 40 6, 50 6 Z"
      fill="url(#waxGoldOuter)"
      stroke="#855A18"
      strokeWidth="1.2"
    />
    {/* Raised inner stamp rim */}
    <circle
      cx="50"
      cy="50"
      r="31"
      fill="url(#waxGoldInner)"
      stroke="#F4DC9A"
      strokeOpacity="0.7"
      strokeWidth="2.2"
    />
    <circle cx="50" cy="50" r="26.5" stroke="#7A5114" strokeOpacity="0.45" strokeWidth="1" />

    {/* Embossed botanical olive & five-petal blossom relief */}
    <g transform="translate(50 50)">
      <path d="M0 -15 C4 -9, 4 -3, 0 0 C-4 -3, -4 -9, 0 -15Z" fill="#F8E4AE" fillOpacity="0.92" />
      <path d="M0 15 C4 9, 4 3, 0 0 C-4 3, -4 9, 0 15Z" fill="#F4DB9B" fillOpacity="0.86" />
      <path d="M-15 0 C-9 -4, -3 -4, 0 0 C-3 4, -9 4, -15 0Z" fill="#F5DF9F" fillOpacity="0.88" />
      <path d="M15 0 C9 -4, 3 -4, 0 0 C3 4, 9 4, 15 0Z" fill="#F5DF9F" fillOpacity="0.88" />
      <path d="M-11 -11 C-5 -8, -2 -4, 0 0 C-4 -2, -8 -5, -11 -11Z" fill="#EED086" fillOpacity="0.82" />
      <path d="M11 -11 C5 -8, 2 -4, 0 0 C4 -2, 8 -5, 11 -11Z" fill="#EED086" fillOpacity="0.82" />
      <path d="M-11 11 C-5 8, -2 4, 0 0 C-4 2, -8 5, -11 11Z" fill="#EED086" fillOpacity="0.82" />
      <path d="M11 11 C5 8, 2 4, 0 0 C4 2, 8 5, 11 11Z" fill="#EED086" fillOpacity="0.82" />
      <circle cx="0" cy="0" r="3.4" fill="#FFF4D1" stroke="#9B6E23" strokeWidth="0.9" />
    </g>
  </svg>
);

interface FloatingFeather {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: string;
  delay: string;
  kind: 'feather' | 'spark';
}

const FLOATING_FEATHERS: FloatingFeather[] = [
  { id: 1, left: '10%', top: '14%', size: 15, duration: '12.4s', delay: '0s', kind: 'feather' },
  { id: 2, left: '84%', top: '16%', size: 13, duration: '13.6s', delay: '1.5s', kind: 'feather' },
  { id: 3, left: '16%', top: '64%', size: 12, duration: '11.4s', delay: '2.4s', kind: 'feather' },
  { id: 4, left: '80%', top: '62%', size: 14, duration: '12.9s', delay: '0.8s', kind: 'feather' },
  { id: 5, left: '30%', top: '18%', size: 5, duration: '4.4s', delay: '0.3s', kind: 'spark' },
  { id: 6, left: '70%', top: '22%', size: 4, duration: '5.1s', delay: '1.4s', kind: 'spark' },
  { id: 7, left: '24%', top: '48%', size: 4.5, duration: '4.8s', delay: '2.2s', kind: 'spark' },
  { id: 8, left: '75%', top: '44%', size: 4.5, duration: '5.4s', delay: '0.7s', kind: 'spark' },
];

/**
 * Weightless white dove feathers & golden sunlight dust drifting smoothly across the hero.
 */
export const DoveFeatherDriftLayer: React.FC = () => (
  <div
    className="pointer-events-none absolute inset-0 overflow-hidden"
    aria-hidden="true"
  >
    {FLOATING_FEATHERS.map((item) =>
      item.kind === 'feather' ? (
        <span
          key={item.id}
          className="animate-petal-float absolute block"
          style={
            {
              left: item.left,
              top: item.top,
              width: `${item.size}px`,
              height: `${Math.round(item.size * 1.55)}px`,
              '--petal-duration': item.duration,
              '--petal-delay': item.delay,
            } as React.CSSProperties
          }
        >
          <span
            className="block h-full w-full rounded-[80%_20%_75%_25%/65%_35%_65%_35%]"
            style={{
              background:
                'linear-gradient(150deg, rgba(255,254,250,0.96) 0%, rgba(248,240,224,0.88) 60%, rgba(226,196,130,0.5) 100%)',
              boxShadow: '0 2px 8px rgba(138, 106, 46, 0.16)',
            }}
          />
        </span>
      ) : (
        <span
          key={item.id}
          className="animate-shimmer-mote absolute rounded-full"
          style={
            {
              left: item.left,
              top: item.top,
              width: `${item.size}px`,
              height: `${item.size}px`,
              background:
                'radial-gradient(circle, rgba(255,252,235,0.98) 0%, rgba(228,192,108,0.82) 55%, rgba(228,192,108,0) 100%)',
              '--mote-duration': item.duration,
              '--mote-delay': item.delay,
            } as React.CSSProperties
          }
        />
      ),
    )}
  </div>
);
