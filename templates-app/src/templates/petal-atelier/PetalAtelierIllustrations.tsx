import React from 'react';
import { motion } from 'motion/react';

/**
 * Bespoke editorial watercolor-style SVG illustration of Villa Balbiano
 * overlooking Lake Como, rendered in the Petal Atelier blush, ivory, sage & gold palette.
 */
export const LakeComoVillaIllustration: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 320 155"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <defs>
      <linearGradient id="villaSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F6EEE5" stopOpacity="0" />
        <stop offset="100%" stopColor="#EACDB4" stopOpacity="0.35" />
      </linearGradient>
      <linearGradient id="lakeWater" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#D7DFDD" stopOpacity="0.3" />
        <stop offset="50%" stopColor="#C9D6D5" stopOpacity="0.65" />
        <stop offset="100%" stopColor="#E4CFC8" stopOpacity="0.35" />
      </linearGradient>
      <linearGradient id="villaFacade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FCF7F0" />
        <stop offset="100%" stopColor="#EAD8C5" />
      </linearGradient>
      <linearGradient id="terracottaRoof" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#D4958C" />
        <stop offset="50%" stopColor="#C68B87" />
        <stop offset="100%" stopColor="#A86B67" />
      </linearGradient>
    </defs>

    {/* Distant Alpine silhouette */}
    <path
      d="M 18 112 Q 72 64 134 90 Q 198 52 252 84 Q 286 70 308 106 L 308 120 L 18 120 Z"
      fill="#DECFC8"
      opacity="0.45"
    />

    {/* Cypress trees left */}
    <g fill="#7C8868">
      <path d="M 52 108 C 48 80, 51 54, 57 38 C 63 54, 66 80, 62 108 Z" opacity="0.88" />
      <path d="M 67 110 C 64 88, 66 68, 71 54 C 76 68, 78 88, 75 110 Z" opacity="0.72" />
    </g>

    {/* Cypress trees right */}
    <g fill="#7C8868">
      <path d="M 244 108 C 240 82, 243 58, 249 44 C 255 58, 258 82, 254 108 Z" opacity="0.85" />
      <path d="M 259 110 C 256 90, 258 72, 263 60 C 268 72, 270 90, 267 110 Z" opacity="0.68" />
    </g>

    {/* Main neoclassical Villa Balbiano structure */}
    <g>
      {/* Roof */}
      <path
        d="M 80 62 L 160 44 L 240 62 L 234 66 L 86 66 Z"
        fill="url(#terracottaRoof)"
        stroke="#8C4F50"
        strokeWidth="0.8"
      />
      {/* Central pediment */}
      <path
        d="M 134 56 L 160 41 L 186 56 Z"
        fill="#F6EEE5"
        stroke="#C7A56B"
        strokeWidth="0.9"
      />

      {/* Facade body */}
      <rect
        x="86"
        y="66"
        width="148"
        height="48"
        fill="url(#villaFacade)"
        stroke="#C7A56B"
        strokeWidth="0.9"
      />

      {/* Upper windows */}
      {[99, 119, 152, 185, 205].map((x) => (
        <g key={x}>
          <rect
            x={x}
            y="73"
            width="12"
            height="16"
            rx="6"
            fill="#8C6F65"
            fillOpacity="0.28"
            stroke="#C7A56B"
            strokeWidth="0.7"
          />
        </g>
      ))}

      {/* Lower loggia arches */}
      {[96, 118, 140, 162, 184, 206].map((x) => (
        <path
          key={x}
          d={`M ${x} 114 L ${x} 100 C ${x} 95, ${x + 14} 95, ${x + 14} 100 L ${x + 14} 114 Z`}
          fill="#6B5147"
          fillOpacity="0.22"
          stroke="#C7A56B"
          strokeWidth="0.7"
        />
      ))}

      {/* Stone balustrade */}
      <rect
        x="74"
        y="112"
        width="172"
        height="6"
        rx="2"
        fill="#F6EEE5"
        stroke="#C7A56B"
        strokeWidth="0.8"
      />
    </g>

    {/* Garden blush hydrangea bushes */}
    <g opacity="0.85">
      <circle cx="80" cy="112" r="7" fill="#DFA8A4" />
      <circle cx="88" cy="114" r="5.5" fill="#929C7C" />
      <circle cx="236" cy="112" r="7" fill="#DFA8A4" />
      <circle cx="228" cy="114" r="5.5" fill="#929C7C" />
    </g>

    {/* Shimmering Lake Como water ripples */}
    <path
      d="M 28 124 Q 95 118 160 123 Q 225 128 292 122 Q 260 144 160 146 Q 62 144 28 124 Z"
      fill="url(#lakeWater)"
    />
    <path
      d="M 80 130 Q 120 128 160 130 Q 200 132 238 129"
      stroke="#C7A56B"
      strokeWidth="0.8"
      strokeOpacity="0.55"
      strokeLinecap="round"
    />
    <path
      d="M 108 137 Q 158 135 212 138"
      stroke="#FFFFFF"
      strokeWidth="0.9"
      strokeOpacity="0.7"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Charming lakeside champagne aperitivo vignette for the Welcome Event.
 */
export const AperitivoTerraceIllustration: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 120 90"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    {/* Two delicate champagne coupes */}
    <g stroke="#C7A56B" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      {/* Left coupe */}
      <path d="M 38 24 C 38 35, 52 35, 52 24 Z" fill="#EACDB4" fillOpacity="0.65" />
      <line x1="45" y1="33" x2="45" y2="52" />
      <line x1="39" y1="52" x2="51" y2="52" />

      {/* Right coupe tilted slightly */}
      <g transform="rotate(-10 74 36)">
        <path d="M 67 22 C 67 33, 81 33, 81 22 Z" fill="#DFA8A4" fillOpacity="0.55" />
        <line x1="74" y1="31" x2="74" y2="50" />
        <line x1="68" y1="50" x2="80" y2="50" />
      </g>
    </g>

    {/* Bistro table top */}
    <ellipse
      cx="60"
      cy="56"
      rx="32"
      ry="6"
      fill="#F6EEE5"
      stroke="#C7A56B"
      strokeWidth="1.1"
    />
    <line x1="60" y1="62" x2="60" y2="82" stroke="#8C6E63" strokeWidth="1.4" />
    <path d="M 48 82 Q 60 76 72 82" stroke="#8C6E63" strokeWidth="1.3" strokeLinecap="round" />

    {/* Effervescent gold bubbles */}
    <circle cx="56" cy="17" r="1.5" fill="#C7A56B" opacity="0.85" />
    <circle cx="62" cy="12" r="1.2" fill="#DFA8A4" opacity="0.9" />
    <circle cx="65" cy="19" r="1" fill="#C7A56B" opacity="0.7" />
  </svg>
);

/**
 * Refined Italian garden formal accessories vignette (heels, pearl clutch, sun hat).
 */
export const DressCodeAccessoriesIllustration: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 240 68"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    {/* Satin heel silhouette */}
    <g transform="translate(24, 14)" stroke="#8C4F50" strokeWidth="1.1" strokeLinejoin="round">
      <path
        d="M 4 38 L 4 22 C 11 26, 20 34, 34 34 C 41 34, 44 37, 42 40 L 16 40 C 12 36, 9 30, 8 38 Z"
        fill="#EACDB4"
        fillOpacity="0.65"
      />
      <circle cx="34" cy="31" r="2" fill="#C7A56B" stroke="none" />
    </g>

    {/* Pearl-clasped evening clutch */}
    <g transform="translate(94, 18)">
      <rect
        x="4"
        y="12"
        width="44"
        height="26"
        rx="7"
        fill="#F6EEE5"
        stroke="#C7A56B"
        strokeWidth="1.2"
      />
      <path
        d="M 8 14 Q 26 26 44 14"
        stroke="#DFA8A4"
        strokeWidth="1"
        fill="none"
      />
      <circle cx="26" cy="10" r="3" fill="#E8D5A5" stroke="#C7A56B" strokeWidth="0.9" />
    </g>

    {/* Garden ribbon sun hat */}
    <g transform="translate(162, 16)">
      <ellipse
        cx="28"
        cy="34"
        rx="26"
        ry="7"
        fill="#EACDB4"
        fillOpacity="0.75"
        stroke="#C7A56B"
        strokeWidth="1.1"
      />
      <path
        d="M 14 32 C 14 16, 42 16, 42 32 Z"
        fill="#F6EEE5"
        stroke="#C7A56B"
        strokeWidth="1.1"
      />
      <path
        d="M 14 30 Q 28 34 42 30"
        stroke="#C68B87"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </g>
  </svg>
);

/**
 * Boutique Lake Como hotel vignette with striped blush awnings & potted olives.
 */
export const LakeHotelIllustration: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 220 108"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    {/* Hotel body */}
    <rect
      x="48"
      y="28"
      width="124"
      height="62"
      rx="2"
      fill="#FCF7F0"
      stroke="#C7A56B"
      strokeWidth="1.1"
    />
    <path
      d="M 42 28 L 110 14 L 178 28 Z"
      fill="#DFA8A4"
      fillOpacity="0.65"
      stroke="#8C4F50"
      strokeWidth="0.9"
    />

    {/* Striped blush awnings */}
    {[60, 96, 132].map((x) => (
      <g key={x}>
        <rect
          x={x}
          y="39"
          width="24"
          height="16"
          rx="2"
          fill="#6B5147"
          fillOpacity="0.14"
          stroke="#C7A56B"
          strokeWidth="0.7"
        />
        <path
          d={`M ${x - 2} 42 L ${x + 26} 42 L ${x + 24} 36 L ${x} 36 Z`}
          fill="#C68B87"
          stroke="#8C4F50"
          strokeWidth="0.6"
        />
      </g>
    ))}

    {/* Grand entrance arch */}
    <path
      d="M 98 90 L 98 70 C 98 63, 122 63, 122 70 L 122 90 Z"
      fill="#EACDB4"
      fillOpacity="0.55"
      stroke="#C7A56B"
      strokeWidth="1"
    />

    {/* Potted olive trees */}
    <circle cx="42" cy="74" r="9" fill="#8E9877" opacity="0.85" />
    <rect x="38" y="81" width="8" height="9" rx="1.5" fill="#C68B87" />
    <circle cx="178" cy="74" r="9" fill="#8E9877" opacity="0.85" />
    <rect x="174" y="81" width="8" height="9" rx="1.5" fill="#C68B87" />

    {/* Lakeside reflection line */}
    <path
      d="M 24 95 Q 110 100 196 95"
      stroke="#C7A56B"
      strokeWidth="0.9"
      strokeOpacity="0.6"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Interactive origami blush envelope for the Wedding Gift section whose flap
 * smoothly unfolds in 3D when toggled.
 */
export const OrigamiEnvelopeGiftIllustration: React.FC<{
  opened: boolean;
  className?: string;
}> = ({ opened, className = '' }) => (
  <svg
    viewBox="0 0 180 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    {/* Envelope base */}
    <rect
      x="20"
      y="34"
      width="140"
      height="76"
      rx="6"
      fill="#F6EEE5"
      stroke="#C7A56B"
      strokeWidth="1.4"
    />

    {/* Inner ivory note card peeking up when opened */}
    <motion.g
      initial={false}
      animate={{ y: opened ? -16 : 0, opacity: opened ? 1 : 0.4 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <rect
        x="34"
        y="40"
        width="112"
        height="58"
        rx="4"
        fill="#FFFDF9"
        stroke="#E8D5A5"
        strokeWidth="1"
      />
      <line x1="56" y1="54" x2="124" y2="54" stroke="#C7A56B" strokeWidth="1" opacity="0.7" />
      <line x1="66" y1="63" x2="114" y2="63" stroke="#DFA8A4" strokeWidth="1" opacity="0.8" />
    </motion.g>

    {/* Envelope side & bottom folds */}
    <path
      d="M 20 36 L 90 80 L 160 36 L 160 110 L 20 110 Z"
      fill="#F2E4D6"
      stroke="#C7A56B"
      strokeWidth="1.1"
    />
    <path
      d="M 20 110 L 76 72 L 90 80 L 104 72 L 160 110"
      stroke="#C7A56B"
      strokeWidth="1"
      opacity="0.75"
    />

    {/* Animated Top Origami Flap */}
    <motion.path
      d="M 20 36 L 90 79 L 160 36 Z"
      fill="#EACDB4"
      stroke="#C7A56B"
      strokeWidth="1.3"
      style={{ transformOrigin: '90px 36px' }}
      initial={false}
      animate={{ scaleY: opened ? -0.78 : 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    />

    {/* Central blush origami petal wax seal */}
    <motion.g
      transform="translate(90, 74)"
      initial={false}
      animate={{ scale: opened ? 0.8 : 1, opacity: opened ? 0.35 : 1 }}
      transition={{ duration: 0.35 }}
    >
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse
          key={angle}
          cx="0"
          cy="-7"
          rx="4.5"
          ry="8"
          fill="#DFA8A4"
          stroke="#C7A56B"
          strokeWidth="0.6"
          transform={`rotate(${angle})`}
        />
      ))}
      <circle cx="0" cy="0" r="3.2" fill="#F6EEE5" stroke="#C7A56B" strokeWidth="0.6" />
    </motion.g>
  </svg>
);

/**
 * Embossed origami lotus crest for the inline RSVP section.
 */
export const OrigamiRsvpSealIllustration: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 110 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <g transform="translate(55, 55)">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <path
          key={angle}
          d="M 0 -46 C 12 -32, 12 -14, 0 0 C -12 -14, -12 -32, 0 -46 Z"
          fill={angle % 90 === 0 ? '#DFA8A4' : '#EACDB4'}
          fillOpacity="0.72"
          stroke="#C7A56B"
          strokeWidth="0.8"
          transform={`rotate(${angle})`}
        />
      ))}
      <circle
        cx="0"
        cy="0"
        r="24"
        fill="#F6EEE5"
        stroke="#C7A56B"
        strokeWidth="1.2"
      />
      <circle
        cx="0"
        cy="0"
        r="20"
        fill="none"
        stroke="#E8D5A5"
        strokeWidth="0.75"
      />
      <text
        x="0"
        y="5"
        textAnchor="middle"
        fill="#8C4F50"
        style={{ fontFamily: '"Great Vibes", cursive', fontSize: '20px' }}
      >
        Rsvp
      </text>
    </g>
  </svg>
);
