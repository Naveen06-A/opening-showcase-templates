import React from 'react';

interface SvgProps {
  className?: string;
}

/**
 * Vintage camera aperture ring embraced by pale lilac hydrangea blossoms & eucalyptus sprigs.
 */
export const HydrangeaApertureCrest: React.FC<SvgProps> = ({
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
      <linearGradient id="lilacRingGrad" x1="12" y1="10" x2="84" y2="86" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#9A88C9" />
        <stop offset="50%" stopColor="#BFAEE0" />
        <stop offset="100%" stopColor="#7764A6" />
      </linearGradient>
      <radialGradient id="pearlLensGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
        <stop offset="68%" stopColor="#EDE6F7" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#D6C8EC" stopOpacity="0.15" />
      </radialGradient>
    </defs>

    {/* Outer fine scalloped lens ring */}
    <circle cx="48" cy="48" r="37" fill="url(#pearlLensGlow)" stroke="url(#lilacRingGrad)" strokeWidth="1.25" />
    <circle
      cx="48"
      cy="48"
      r="31"
      stroke="#8B7BB8"
      strokeOpacity="0.48"
      strokeWidth="0.9"
      strokeDasharray="2.5 3.5"
    />

    {/* Subtle 6-blade pastel camera aperture lines */}
    {[0, 60, 120, 180, 240, 300].map((deg) => (
      <g key={deg} transform={`rotate(${deg} 48 48)`}>
        <path
          d="M48 22 L62 34"
          stroke="#9E8DC8"
          strokeOpacity="0.4"
          strokeWidth="0.95"
          strokeLinecap="round"
        />
      </g>
    ))}

    {/* Top-left hydrangea floret cluster */}
    <g transform="translate(17 17)">
      <path d="M-3 12 C-8 6, -4 -2, 3 -3 C5 4, 2 9, -3 12Z" fill="#92A88F" fillOpacity="0.72" />
      <path d="M12 -4 C17 -7, 23 -3, 21 3 C15 5, 11 2, 12 -4Z" fill="#7D967C" fillOpacity="0.68" />
      <circle cx="5" cy="4" r="4.2" fill="#D9CDF0" stroke="#9B8AC7" strokeWidth="0.6" />
      <circle cx="11" cy="2" r="3.8" fill="#E6DDF7" stroke="#9B8AC7" strokeWidth="0.6" />
      <circle cx="8" cy="9" r="3.9" fill="#C9BAE8" stroke="#8B7BB8" strokeWidth="0.6" />
      <circle cx="7.5" cy="5.5" r="1.15" fill="#FFF8E8" />
    </g>

    {/* Bottom-right hydrangea floret cluster */}
    <g transform="translate(65 65)">
      <path d="M12 -2 C18 2, 16 10, 9 12 C6 6, 8 1, 12 -2Z" fill="#8EA58C" fillOpacity="0.72" />
      <path d="M-5 11 C-10 14, -15 9, -12 3 C-7 3, -4 6, -5 11Z" fill="#7A9279" fillOpacity="0.65" />
      <circle cx="6" cy="5" r="4.1" fill="#D6C9EE" stroke="#9684C4" strokeWidth="0.6" />
      <circle cx="0" cy="7" r="3.7" fill="#E9E1F8" stroke="#9B8AC7" strokeWidth="0.6" />
      <circle cx="4" cy="11" r="3.6" fill="#C8B9E6" stroke="#8B7BB8" strokeWidth="0.6" />
      <circle cx="3.5" cy="7.5" r="1.1" fill="#FFF8E8" />
    </g>

    {/* Center 4-petal lilac bloom */}
    <g transform="translate(48 48)">
      <ellipse cx="0" cy="-6" rx="4.2" ry="5.5" fill="#DDD2F3" stroke="#8B7BB8" strokeWidth="0.7" />
      <ellipse cx="0" cy="6" rx="4.2" ry="5.5" fill="#E7DDF9" stroke="#8B7BB8" strokeWidth="0.7" />
      <ellipse cx="-6" cy="0" rx="5.5" ry="4.2" fill="#D4C7EC" stroke="#8B7BB8" strokeWidth="0.7" />
      <ellipse cx="6" cy="0" rx="5.5" ry="4.2" fill="#ECE4FA" stroke="#8B7BB8" strokeWidth="0.7" />
      <circle cx="0" cy="0" r="2.1" fill="#F9E9C6" stroke="#A794CF" strokeWidth="0.7" />
    </g>
  </svg>
);

/**
 * Delicate lilac & sage botanical hairline divider with central hydrangea blossom.
 */
export const LilacBotanicalDivider: React.FC<SvgProps> = ({
  className = 'h-4 w-48',
}) => (
  <svg
    viewBox="0 0 240 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <line
      x1="8"
      y1="10"
      x2="96"
      y2="10"
      stroke="#A898CD"
      strokeOpacity="0.65"
      strokeWidth="0.9"
    />
    <line
      x1="144"
      y1="10"
      x2="232"
      y2="10"
      stroke="#A898CD"
      strokeOpacity="0.65"
      strokeWidth="0.9"
    />
    {/* Tiny sage leaves */}
    <path
      d="M96 10 C100 5.5, 106 5.5, 110 10 C106 14.5, 100 14.5, 96 10Z"
      fill="#8CA28A"
      fillOpacity="0.62"
    />
    <path
      d="M144 10 C140 5.5, 134 5.5, 130 10 C134 14.5, 140 14.5, 144 10Z"
      fill="#8CA28A"
      fillOpacity="0.62"
    />
    {/* Central four-petal lilac floret */}
    <g transform="translate(120 10)">
      <circle cx="0" cy="-3.4" r="2.6" fill="#D5C8EE" stroke="#8C7AB9" strokeWidth="0.6" />
      <circle cx="0" cy="3.4" r="2.6" fill="#E3DAF7" stroke="#8C7AB9" strokeWidth="0.6" />
      <circle cx="-3.4" cy="0" r="2.6" fill="#CEC0EA" stroke="#8C7AB9" strokeWidth="0.6" />
      <circle cx="3.4" cy="0" r="2.6" fill="#EBE4FA" stroke="#8C7AB9" strokeWidth="0.6" />
      <circle cx="0" cy="0" r="1.4" fill="#FAF0D7" />
    </g>
    <circle cx="8" cy="10" r="1.5" fill="#B5A4DA" />
    <circle cx="232" cy="10" r="1.5" fill="#B5A4DA" />
  </svg>
);

/**
 * Translucent pastel lilac silk washi tape strip that pins Polaroid prints onto archival paper.
 */
export const WashiTapeStrip: React.FC<{
  className?: string;
  tone?: 'lilac' | 'sage' | 'pearl';
}> = ({ className = '', tone = 'lilac' }) => {
  const palette =
    tone === 'sage'
      ? 'from-[#C8D8C6]/75 via-[#DCE7DA]/82 to-[#C2D3C0]/72 border-[#8CA28A]/30'
      : tone === 'pearl'
        ? 'from-[#EFE7F7]/80 via-[#FAF6FE]/88 to-[#E6DCF2]/75 border-[#B7A6D9]/35'
        : 'from-[#D7C9EE]/78 via-[#E7DDF8]/84 to-[#CBBBE8]/74 border-[#9C8AC8]/32';

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none block h-5 w-16 border-y bg-gradient-to-r shadow-[0_2px_6px_rgba(59,46,77,0.08)] backdrop-blur-[2px] ${palette} ${className}`}
      style={{
        clipPath:
          'polygon(3% 0%, 97% 0%, 100% 24%, 97% 50%, 100% 76%, 97% 100%, 3% 100%, 0% 76%, 3% 50%, 0% 24%)',
      }}
    />
  );
};

interface DriftingPetal {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: string;
  delay: string;
  kind: 'petal' | 'mote';
}

const DRIFTING_PETALS: DriftingPetal[] = [
  { id: 1, left: '9%', top: '12%', size: 12, duration: '11.5s', delay: '0s', kind: 'petal' },
  { id: 2, left: '84%', top: '14%', size: 10, duration: '12.8s', delay: '1.2s', kind: 'petal' },
  { id: 3, left: '18%', top: '68%', size: 9, duration: '10.6s', delay: '2.1s', kind: 'petal' },
  { id: 4, left: '80%', top: '64%', size: 11, duration: '13.2s', delay: '0.7s', kind: 'petal' },
  { id: 5, left: '34%', top: '19%', size: 5, duration: '4.6s', delay: '0.4s', kind: 'mote' },
  { id: 6, left: '68%', top: '24%', size: 4, duration: '5.2s', delay: '1.6s', kind: 'mote' },
  { id: 7, left: '24%', top: '44%', size: 5, duration: '4.8s', delay: '2.5s', kind: 'mote' },
  { id: 8, left: '74%', top: '46%', size: 4, duration: '5.5s', delay: '0.9s', kind: 'mote' },
];

/**
 * Floating pale hydrangea petals & sunlit dust motes drifting across the cover print.
 */
export const LilacPetalDriftLayer: React.FC = () => (
  <div
    className="pointer-events-none absolute inset-0 overflow-hidden"
    aria-hidden="true"
  >
    {DRIFTING_PETALS.map((item) =>
      item.kind === 'petal' ? (
        <span
          key={item.id}
          className="animate-petal-float absolute block"
          style={
            {
              left: item.left,
              top: item.top,
              width: `${item.size}px`,
              height: `${Math.round(item.size * 1.25)}px`,
              '--petal-duration': item.duration,
              '--petal-delay': item.delay,
            } as React.CSSProperties
          }
        >
          <span
            className="block h-full w-full rounded-[64%_36%_58%_42%/52%_44%_56%_48%]"
            style={{
              background:
                'linear-gradient(145deg, rgba(255,253,255,0.92) 0%, rgba(224,212,244,0.84) 58%, rgba(186,168,220,0.68) 100%)',
              boxShadow: '0 2px 6px rgba(105, 88, 146, 0.14)',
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
                'radial-gradient(circle, rgba(255,255,255,0.98) 0%, rgba(217,204,242,0.82) 55%, rgba(217,204,242,0) 100%)',
              '--mote-duration': item.duration,
              '--mote-delay': item.delay,
            } as React.CSSProperties
          }
        />
      ),
    )}
  </div>
);
