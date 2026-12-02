import React from 'react';

interface SvgClassProps {
  className?: string;
}

/**
 * Faceted platinum solitaire diamond & freshwater pearl crest.
 */
export const SolitaireDiamondCrest: React.FC<SvgClassProps> = ({
  className = 'h-12 w-12',
}) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="vs-platinum-grad" x1="12" y1="8" x2="68" y2="72" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F8FAFD" />
        <stop offset="35%" stopColor="#C8D4E6" />
        <stop offset="68%" stopColor="#8D9DB5" />
        <stop offset="100%" stopColor="#E6ECF5" />
      </linearGradient>
      <linearGradient id="vs-diamond-top" x1="22" y1="14" x2="58" y2="52" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="45%" stopColor="#DCE8F8" />
        <stop offset="75%" stopColor="#F4DCE6" />
        <stop offset="100%" stopColor="#B8CAE2" />
      </linearGradient>
      <radialGradient id="vs-pearl-glow" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="58%" stopColor="#EFEBF4" />
        <stop offset="100%" stopColor="#B9C4D6" />
      </radialGradient>
    </defs>

    {/* Subtle scalloped outer filigree halo */}
    <circle
      cx="40"
      cy="42"
      r="29"
      stroke="url(#vs-platinum-grad)"
      strokeWidth="0.9"
      strokeDasharray="2 3.5"
      opacity="0.85"
    />

    {/* Ring band underneath */}
    <ellipse
      cx="40"
      cy="48"
      rx="16"
      ry="15.5"
      stroke="url(#vs-platinum-grad)"
      strokeWidth="3.2"
    />
    <ellipse
      cx="40"
      cy="48"
      rx="13.5"
      ry="13"
      stroke="#FFFFFF"
      strokeWidth="0.8"
      opacity="0.7"
    />

    {/* Brilliant-cut solitaire diamond crown */}
    <polygon
      points="40,12 52,21 48,32 32,32 28,21"
      fill="url(#vs-diamond-top)"
      stroke="#7E8FA8"
      strokeWidth="1.15"
      strokeLinejoin="round"
    />
    <polygon
      points="40,12 46,21 40,32 34,21"
      fill="#FFFFFF"
      fillOpacity="0.65"
    />
    <line x1="28" y1="21" x2="52" y2="21" stroke="#8C9DB6" strokeWidth="0.85" />
    <line x1="34" y1="21" x2="32" y2="32" stroke="#8C9DB6" strokeWidth="0.75" />
    <line x1="46" y1="21" x2="48" y2="32" stroke="#8C9DB6" strokeWidth="0.75" />

    {/* Four platinum prongs */}
    <circle cx="29.5" cy="21" r="1.7" fill="#DCE4F0" stroke="#7687A0" strokeWidth="0.7" />
    <circle cx="50.5" cy="21" r="1.7" fill="#DCE4F0" stroke="#7687A0" strokeWidth="0.7" />
    <circle cx="33" cy="31.5" r="1.5" fill="#DCE4F0" stroke="#7687A0" strokeWidth="0.7" />
    <circle cx="47" cy="31.5" r="1.5" fill="#DCE4F0" stroke="#7687A0" strokeWidth="0.7" />

    {/* Flanking luminous freshwater pearls */}
    <circle cx="17" cy="39" r="3.1" fill="url(#vs-pearl-glow)" stroke="#A7B5C9" strokeWidth="0.6" />
    <circle cx="63" cy="39" r="3.1" fill="url(#vs-pearl-glow)" stroke="#A7B5C9" strokeWidth="0.6" />

    {/* Top diamond star sparkle */}
    <path
      d="M40 3.5 L41.2 8.2 L45.5 9.4 L41.2 10.6 L40 15.2 L38.8 10.6 L34.5 9.4 L38.8 8.2 Z"
      fill="#FFFFFF"
      stroke="#9BAAC2"
      strokeWidth="0.5"
    />
  </svg>
);

/**
 * Delicate horizontal platinum filigree & pearl divider.
 */
export const PlatinumFiligreeDivider: React.FC<SvgClassProps> = ({
  className = 'h-4 w-40',
}) => (
  <svg
    viewBox="0 0 220 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="vs-line-l" x1="0" y1="10" x2="88" y2="10" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#94A5BE" stopOpacity="0" />
        <stop offset="100%" stopColor="#8597B2" stopOpacity="0.85" />
      </linearGradient>
      <linearGradient id="vs-line-r" x1="132" y1="10" x2="220" y2="10" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#8597B2" stopOpacity="0.85" />
        <stop offset="100%" stopColor="#94A5BE" stopOpacity="0" />
      </linearGradient>
    </defs>

    <line x1="8" y1="10" x2="88" y2="10" stroke="url(#vs-line-l)" strokeWidth="1" />
    <line x1="132" y1="10" x2="212" y2="10" stroke="url(#vs-line-r)" strokeWidth="1" />

    {/* Flanking miniature freshwater pearls */}
    <circle cx="94" cy="10" r="2.4" fill="#F8F9FC" stroke="#9EAAC0" strokeWidth="0.85" />
    <circle cx="126" cy="10" r="2.4" fill="#F8F9FC" stroke="#9EAAC0" strokeWidth="0.85" />

    {/* Central marquise diamond */}
    <path
      d="M110 3 L119 10 L110 17 L101 10 Z"
      fill="#EDF3FB"
      stroke="#8D6575"
      strokeWidth="1"
    />
    <path d="M110 5.5 L115 10 L110 14.5 L105 10 Z" fill="#FFFFFF" opacity="0.85" />
  </svg>
);

/**
 * Ornate silver filigree clasp inspired by the octagonal velvet ring box.
 */
export const SilverFiligreeClaspSvg: React.FC<SvgClassProps> = ({
  className = 'h-16 w-16',
}) => (
  <svg
    viewBox="0 0 88 88"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="vs-clasp-silver" x1="14" y1="10" x2="74" y2="78" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="32%" stopColor="#DCE5F2" />
        <stop offset="65%" stopColor="#8D9BB0" />
        <stop offset="100%" stopColor="#F2F6FC" />
      </linearGradient>
      <radialGradient id="vs-clasp-gem" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="50%" stopColor="#DCEBFB" />
        <stop offset="100%" stopColor="#90A4BF" />
      </radialGradient>
    </defs>

    {/* Outer scalloped silver medallion */}
    <path
      d="M44 8 C50 15, 62 15, 68 22 C73 28, 72 39, 78 44 C72 49, 73 60, 68 66 C62 73, 50 73, 44 80 C38 73, 26 73, 20 66 C15 60, 16 49, 10 44 C16 39, 15 28, 20 22 C26 15, 38 15, 44 8 Z"
      fill="url(#vs-clasp-silver)"
      stroke="#6C7B92"
      strokeWidth="1.4"
    />
    {/* Filigree inner scrollwork */}
    <circle cx="44" cy="44" r="22" fill="#4E313E" fillOpacity="0.16" stroke="#FFFFFF" strokeWidth="1" />
    <circle cx="44" cy="44" r="15" fill="url(#vs-clasp-silver)" stroke="#75849B" strokeWidth="1.1" />

    {/* Center solitaire crystal button */}
    <polygon
      points="44,32 54,44 44,56 34,44"
      fill="url(#vs-clasp-gem)"
      stroke="#687890"
      strokeWidth="1.1"
    />
    <polygon points="44,36 50,44 44,52 38,44" fill="#FFFFFF" opacity="0.82" />

    {/* Top star glint */}
    <path
      d="M58 20 L59.4 25.2 L64.5 26.6 L59.4 28 L58 33.2 L56.6 28 L51.5 26.6 L56.6 25.2 Z"
      fill="#FFFFFF"
    />
  </svg>
);

const FLOATING_PEARLS = [
  { left: '12%', top: '66%', size: 8, drift: '14px', duration: '7.4s', delay: '0.2s' },
  { left: '24%', top: '78%', size: 6, drift: '-10px', duration: '8.2s', delay: '1.3s' },
  { left: '78%', top: '62%', size: 9, drift: '-14px', duration: '6.9s', delay: '0.6s' },
  { left: '86%', top: '74%', size: 6, drift: '10px', duration: '7.8s', delay: '2.1s' },
  { left: '16%', top: '34%', size: 7, drift: '12px', duration: '8.5s', delay: '1.8s' },
  { left: '84%', top: '32%', size: 7, drift: '-12px', duration: '7.6s', delay: '0.9s' },
] as const;

const DIAMOND_GLINTS = [
  { left: '19%', top: '23%', size: 12, duration: '3.2s', delay: '0.3s' },
  { left: '81%', top: '20%', size: 14, duration: '3.8s', delay: '1.1s' },
  { left: '14%', top: '52%', size: 10, duration: '4.1s', delay: '0.7s' },
  { left: '85%', top: '49%', size: 11, duration: '3.5s', delay: '1.9s' },
  { left: '50%', top: '14%', size: 13, duration: '2.9s', delay: '0.1s' },
] as const;

/**
 * Ambient drifting iridescent freshwater pearls & prismatic diamond sparkles.
 */
export const PearlPrismDriftLayer: React.FC = () => (
  <div
    className="pointer-events-none absolute inset-0 overflow-hidden"
    aria-hidden="true"
  >
    {FLOATING_PEARLS.map((pearl, idx) => (
      <span
        key={`pearl-${idx}`}
        className="animate-pearl-float absolute rounded-full"
        style={
          {
            left: pearl.left,
            top: pearl.top,
            width: `${pearl.size}px`,
            height: `${pearl.size}px`,
            '--pearl-drift-x': pearl.drift,
            '--pearl-duration': pearl.duration,
            '--pearl-delay': pearl.delay,
            background:
              'radial-gradient(circle at 32% 28%, #FFFFFF 0%, #F5F2F8 45%, #C8D6E8 82%, #9FB0C8 100%)',
            boxShadow:
              '0 2px 10px rgba(154,178,210,0.48), inset 0 1px 2px rgba(255,255,255,0.95)',
          } as React.CSSProperties
        }
      />
    ))}

    {DIAMOND_GLINTS.map((glint, idx) => (
      <svg
        key={`glint-${idx}`}
        viewBox="0 0 24 24"
        fill="none"
        className="animate-diamond-twinkle absolute"
        style={
          {
            left: glint.left,
            top: glint.top,
            width: `${glint.size}px`,
            height: `${glint.size}px`,
            '--twinkle-duration': glint.duration,
            '--twinkle-delay': glint.delay,
            filter: 'drop-shadow(0 0 6px rgba(196,220,255,0.9))',
          } as React.CSSProperties
        }
      >
        <path
          d="M12 1 L13.8 9.6 L22.5 12 L13.8 14.4 L12 23 L10.2 14.4 L1.5 12 L10.2 9.6 Z"
          fill="#FFFFFF"
        />
      </svg>
    ))}
  </div>
);
