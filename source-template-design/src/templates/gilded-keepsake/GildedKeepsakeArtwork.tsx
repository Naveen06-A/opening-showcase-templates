import React from 'react';

interface SvgClassProps {
  className?: string;
}

/**
 * Intricate antique filigree skeleton key in burnished champagne brass.
 * Echoes the exact baroque clover-bow skeleton key from the opening folio.
 */
export const AntiqueSkeletonKeySvg: React.FC<SvgClassProps> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 120 52"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="gilded-brass-key" x1="6" y1="6" x2="114" y2="46" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F2DFAA" />
        <stop offset="32%" stopColor="#CFA75A" />
        <stop offset="68%" stopColor="#A98038" />
        <stop offset="100%" stopColor="#E6CC8B" />
      </linearGradient>
    </defs>

    {/* Ornate clover/quatrefoil filigree bow */}
    <circle cx="24" cy="26" r="15.5" stroke="url(#gilded-brass-key)" strokeWidth="2.4" />
    <circle cx="24" cy="16" r="6" stroke="url(#gilded-brass-key)" strokeWidth="1.7" />
    <circle cx="24" cy="36" r="6" stroke="url(#gilded-brass-key)" strokeWidth="1.7" />
    <circle cx="14" cy="26" r="6" stroke="url(#gilded-brass-key)" strokeWidth="1.7" />
    <circle cx="34" cy="26" r="6" stroke="url(#gilded-brass-key)" strokeWidth="1.7" />
    <circle cx="24" cy="26" r="3" fill="url(#gilded-brass-key)" />

    {/* Turned decorative collar */}
    <rect x="40" y="21.5" width="4.5" height="9" rx="2" fill="url(#gilded-brass-key)" />
    <rect x="46.5" y="23" width="3" height="6" rx="1.4" fill="url(#gilded-brass-key)" />

    {/* Slender turned shaft */}
    <rect x="49.5" y="24.2" width="58" height="3.6" rx="1.8" fill="url(#gilded-brass-key)" />
    <circle cx="109.5" cy="26" r="2.6" fill="url(#gilded-brass-key)" />

    {/* Carved key bit teeth */}
    <path
      d="M84 27.8V40.5H90V34.5H94.5V40.5H101V27.8"
      stroke="url(#gilded-brass-key)"
      strokeWidth="2.4"
      strokeLinejoin="round"
      fill="rgba(207,167,90,0.22)"
    />
    <path d="M90 31.5H94.5" stroke="url(#gilded-brass-key)" strokeWidth="1.6" />
  </svg>
);

/**
 * Baroque embossed brass keyhole escutcheon matching the central clasp
 * of the ivory leatherette keepsake book.
 */
export const OrnateKeyholePlateSvg: React.FC<SvgClassProps> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 84 114"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="brass-escutcheon" x1="8" y1="6" x2="76" y2="108" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F5E4B6" />
        <stop offset="35%" stopColor="#D1AA60" />
        <stop offset="72%" stopColor="#9C7532" />
        <stop offset="100%" stopColor="#E4C886" />
      </linearGradient>
      <linearGradient id="brass-plate-inner" x1="20" y1="16" x2="64" y2="98" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#E9D197" />
        <stop offset="55%" stopColor="#C59D53" />
        <stop offset="100%" stopColor="#9C7430" />
      </linearGradient>
    </defs>

    {/* Outer baroque cartouche */}
    <path
      d="M42 4 C47 13 54 15 62 17 C64 26 67 34 75 41 C80 46 80 68 75 73 C67 80 64 88 62 97 C54 99 47 101 42 110 C37 101 30 99 22 97 C20 88 17 80 9 73 C4 68 4 46 9 41 C17 34 20 26 22 17 C30 15 37 13 42 4 Z"
      fill="url(#brass-escutcheon)"
      stroke="#856022"
      strokeWidth="1.2"
    />

    {/* Inner beveled baroque border */}
    <path
      d="M42 14 C46 20 51 22 57 24 C59 31 61 38 68 44 C71 48 71 66 68 70 C61 76 59 83 57 90 C51 92 46 94 42 100 C38 94 33 92 27 90 C25 83 23 76 16 70 C13 66 13 48 16 44 C23 38 25 31 27 24 C33 22 38 20 42 14 Z"
      fill="url(#brass-plate-inner)"
      stroke="#FBF2D5"
      strokeWidth="0.9"
      strokeOpacity="0.8"
    />

    {/* Subtle filigree scrolls top & bottom */}
    <path
      d="M33 28 C37 24 47 24 51 28 M33 86 C37 90 47 90 51 86"
      stroke="#74511B"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <circle cx="42" cy="21" r="1.8" fill="#74511B" />
    <circle cx="42" cy="93" r="1.8" fill="#74511B" />
    <circle cx="17.5" cy="57" r="1.8" fill="#74511B" />
    <circle cx="66.5" cy="57" r="1.8" fill="#74511B" />

    {/* Deep keyhole aperture */}
    <path
      d="M42 43.5 C46.1 43.5 49.4 46.8 49.4 50.9 C49.4 53.7 47.8 56.1 45.5 57.3 L47.7 72.5 C47.8 73.4 47.1 74.2 46.2 74.2 H37.8 C36.9 74.2 36.2 73.4 36.3 72.5 L38.5 57.3 C36.2 56.1 34.6 53.7 34.6 50.9 C34.6 46.8 37.9 43.5 42 43.5 Z"
      fill="#261C14"
      stroke="#F7E8BF"
      strokeWidth="0.9"
    />
  </svg>
);

/**
 * Heirloom antique gold baroque divider with a miniature keyhole diamond jewel.
 */
export const HeirloomFolioDivider: React.FC<SvgClassProps> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 240 22"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="heirloom-line-gold" x1="0" y1="11" x2="240" y2="11" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#B8934A" stopOpacity="0" />
        <stop offset="22%" stopColor="#C4A05A" stopOpacity="0.85" />
        <stop offset="50%" stopColor="#9E7834" stopOpacity="1" />
        <stop offset="78%" stopColor="#C4A05A" stopOpacity="0.85" />
        <stop offset="100%" stopColor="#B8934A" stopOpacity="0" />
      </linearGradient>
    </defs>

    <path d="M12 11H96" stroke="url(#heirloom-line-gold)" strokeWidth="1" />
    <path d="M144 11H228" stroke="url(#heirloom-line-gold)" strokeWidth="1" />

    {/* Delicate baroque side scrolls */}
    <path
      d="M96 11 C102 6 108 6 112 11 C108 16 102 16 96 11 Z"
      stroke="#B8934A"
      strokeWidth="1"
      fill="rgba(217,188,126,0.22)"
    />
    <path
      d="M144 11 C138 6 132 6 128 11 C132 16 138 16 144 11 Z"
      stroke="#B8934A"
      strokeWidth="1"
      fill="rgba(217,188,126,0.22)"
    />

    {/* Center gilded finial */}
    <path
      d="M120 3.5 L125.5 11 L120 18.5 L114.5 11 Z"
      fill="#C9A55A"
      stroke="#8D6928"
      strokeWidth="0.9"
    />
    <circle cx="120" cy="11" r="1.8" fill="#FBF7EF" />
  </svg>
);

/**
 * Embossed brass corner bracket matching the gold-tipped corners of the keepsake book.
 */
export const BrassCornerBracket: React.FC<{
  corner: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
}> = ({ corner, className = '' }) => {
  const rotation =
    corner === 'top-left'
      ? 'rotate(0)'
      : corner === 'top-right'
        ? 'rotate(90)'
        : corner === 'bottom-right'
          ? 'rotate(180)'
          : 'rotate(270)';

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g transform={`${rotation}`} style={{ transformOrigin: '18px 18px' }}>
        <path
          d="M2 24V5C2 3.34 3.34 2 5 2H24"
          stroke="#B8934A"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M6.5 19V7.5C6.5 6.95 6.95 6.5 7.5 6.5H19"
          stroke="#D7BC82"
          strokeWidth="0.95"
          strokeLinecap="round"
        />
        <path
          d="M6.5 6.5 C10.5 6.5 13 9 13 13 C9 13 6.5 10.5 6.5 6.5 Z"
          fill="rgba(201,165,90,0.28)"
          stroke="#B8934A"
          strokeWidth="0.85"
        />
        <circle cx="15.5" cy="6.5" r="1.1" fill="#B8934A" />
        <circle cx="6.5" cy="15.5" r="1.1" fill="#B8934A" />
      </g>
    </svg>
  );
};

/**
 * Botanical white gardenia & sage olive leaf sprig echoing the floral relief
 * inside the opened gilded keepsake frame.
 */
export const GildedGardeniaSprig: React.FC<{
  position: 'top-left' | 'bottom-right' | 'center-crest';
  className?: string;
}> = ({ position, className = '' }) => {
  const transform =
    position === 'bottom-right'
      ? 'scale(-1 -1)'
      : position === 'center-crest'
        ? 'scale(0.95)'
        : undefined;

  return (
    <svg
      viewBox="0 0 110 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g transform={transform} style={{ transformOrigin: '55px 55px' }}>
        {/* Golden botanical vine stems */}
        <path
          d="M14 88 C22 58 44 30 88 18"
          stroke="#C29D54"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M32 62 C38 42 54 34 74 34"
          stroke="#C29D54"
          strokeWidth="0.95"
          strokeLinecap="round"
        />

        {/* Muted sage botanical leaves */}
        <path
          d="M28 52 C18 42 18 28 29 22 C35 32 36 44 28 52 Z"
          fill="#7E8D70"
          fillOpacity="0.62"
          stroke="#5F6E52"
          strokeWidth="0.7"
        />
        <path
          d="M52 28 C54 16 66 10 77 14 C72 24 62 29 52 28 Z"
          fill="#8E9D7F"
          fillOpacity="0.58"
          stroke="#5F6E52"
          strokeWidth="0.7"
        />
        <path
          d="M20 74 C9 69 7 58 14 49 C22 56 24 66 20 74 Z"
          fill="#8E9D7F"
          fillOpacity="0.55"
          stroke="#5F6E52"
          strokeWidth="0.7"
        />
        <path
          d="M66 36 C74 28 86 28 94 34 C86 41 74 42 66 36 Z"
          fill="#7E8D70"
          fillOpacity="0.52"
          stroke="#5F6E52"
          strokeWidth="0.65"
        />

        {/* Primary sculpted ivory gardenia bloom */}
        <g transform="translate(36 38)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <ellipse
              key={angle}
              cx="0"
              cy="-12"
              rx="5.5"
              ry="11"
              transform={`rotate(${angle})`}
              fill="#FBF7EF"
              stroke="#D5C2A1"
              strokeWidth="0.8"
            />
          ))}
          {[22, 94, 166, 238, 310].map((angle) => (
            <ellipse
              key={angle}
              cx="0"
              cy="-6.5"
              rx="3.8"
              ry="6.5"
              transform={`rotate(${angle})`}
              fill="#F6EFE2"
              stroke="#C9AA6E"
              strokeWidth="0.65"
            />
          ))}
          <circle cx="0" cy="0" r="3.6" fill="#C9A255" />
          <circle cx="-0.9" cy="-0.9" r="1.2" fill="#F8E7B8" />
        </g>

        {/* Secondary petite white blossom */}
        <g transform="translate(65 24)">
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <ellipse
              key={angle}
              cx="0"
              cy="-6"
              rx="3"
              ry="5.5"
              transform={`rotate(${angle})`}
              fill="#FBF7EF"
              stroke="#D5C2A1"
              strokeWidth="0.65"
            />
          ))}
          <circle cx="0" cy="0" r="2.2" fill="#C9A255" />
        </g>

        {/* Tiny golden pollen buds */}
        <circle cx="88" cy="18" r="2" fill="#CFA85D" />
        <circle cx="77" cy="34" r="1.6" fill="#CFA85D" />
        <circle cx="48" cy="54" r="1.5" fill="#CFA85D" />
      </g>
    </svg>
  );
};

/**
 * Fine-line architectural engraving of a sunlit French Glasshouse Orangery
 * with champagne coupes for the Welcome Conservatory Soirée chapter.
 */
export const SunlitConservatoryIllustration: React.FC<SvgClassProps> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 320 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="orangery-sun" cx="50%" cy="32%" r="60%">
        <stop offset="0%" stopColor="#F5E6C4" stopOpacity="0.85" />
        <stop offset="65%" stopColor="#F8F2E6" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#FBF7EF" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Soft sunlit conservatory glow */}
    <rect x="16" y="14" width="288" height="172" rx="86" fill="url(#orangery-sun)" />

    {/* Arched glasshouse ironwork frame */}
    <path
      d="M52 162 V88 C52 46 98 24 160 24 C222 24 268 46 268 88 V162"
      stroke="#B8934A"
      strokeWidth="1.5"
    />
    <path
      d="M66 162 V92 C66 56 106 36 160 36 C214 36 254 56 254 92 V162"
      stroke="#C9AA6A"
      strokeWidth="0.9"
    />

    {/* Sunburst glass fan mullions */}
    <path d="M160 24 V162" stroke="#D1B57A" strokeWidth="0.85" />
    <path d="M114 33 V162" stroke="#D1B57A" strokeWidth="0.85" />
    <path d="M206 33 V162" stroke="#D1B57A" strokeWidth="0.85" />
    <path d="M52 94 H268" stroke="#C4A05A" strokeWidth="1" />
    <path d="M66 128 H254" stroke="#D7BC82" strokeWidth="0.8" />

    {/* Hanging botanical chandelier / crystal drops */}
    <path d="M160 36 V64" stroke="#B8934A" strokeWidth="1.1" />
    <ellipse cx="160" cy="67" rx="18" ry="5" stroke="#B8934A" strokeWidth="1.1" fill="#FBF7EF" />
    <circle cx="148" cy="74" r="2" fill="#D5B26B" />
    <circle cx="160" cy="77" r="2.4" fill="#B8934A" />
    <circle cx="172" cy="74" r="2" fill="#D5B26B" />

    {/* Twin celebratory champagne coupes in foreground */}
    <g transform="translate(132 108)">
      <path d="M2 8 C2 20 12 24 16 24 C20 24 30 20 30 8 Z" fill="#F6E8C8" fillOpacity="0.65" stroke="#9E7834" strokeWidth="1.2" />
      <path d="M16 24 V48 M9 48 H23" stroke="#9E7834" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="13" cy="14" r="1.2" fill="#B8934A" />
      <circle cx="19" cy="12" r="1" fill="#B8934A" />
    </g>
    <g transform="translate(158 112)">
      <path d="M2 8 C2 20 12 24 16 24 C20 24 30 20 30 8 Z" fill="#F6E8C8" fillOpacity="0.65" stroke="#9E7834" strokeWidth="1.2" />
      <path d="M16 24 V44 M9 44 H23" stroke="#9E7834" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="15" cy="13" r="1.2" fill="#B8934A" />
      <circle cx="20" cy="15" r="1" fill="#B8934A" />
    </g>

    {/* Botanical sage fronds framing base */}
    <path d="M40 162 H280" stroke="#B8934A" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M56 162 C66 146 82 142 94 148 C84 157 70 162 56 162 Z" fill="#7D8B6F" fillOpacity="0.45" />
    <path d="M264 162 C254 146 238 142 226 148 C236 157 250 162 264 162 Z" fill="#7D8B6F" fillOpacity="0.45" />

    {/* Floating golden fireflies */}
    <circle cx="94" cy="64" r="2.2" fill="#DFBE76" />
    <circle cx="228" cy="58" r="2" fill="#DFBE76" />
    <circle cx="196" cy="84" r="1.6" fill="#C9A255" />
    <circle cx="118" cy="88" r="1.5" fill="#C9A255" />
  </svg>
);

/**
 * Fine-line architectural engraving of a classic French chateau pavilion
 * framed by cypress trees for the Estate Accommodations chapter.
 */
export const EstatePavilionIllustration: React.FC<SvgClassProps> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 320 184"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="chateau-glow" cx="50%" cy="40%" r="58%">
        <stop offset="0%" stopColor="#F4E5C2" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#FBF7EF" stopOpacity="0" />
      </radialGradient>
    </defs>

    <ellipse cx="160" cy="96" rx="134" ry="72" fill="url(#chateau-glow)" />

    {/* Central Mansard Chateau Pavilion */}
    <path d="M110 74 L122 44 H198 L210 74 Z" fill="#EFE4CE" stroke="#9E7834" strokeWidth="1.2" />
    <path d="M148 44 L160 28 L172 44" stroke="#B8934A" strokeWidth="1.2" />
    <circle cx="160" cy="24" r="2.2" fill="#B8934A" />

    {/* Main facade & side wings */}
    <rect x="108" y="74" width="104" height="74" fill="#FBF7EF" stroke="#B8934A" strokeWidth="1.2" />
    <rect x="64" y="92" width="44" height="56" fill="#F7F1E5" stroke="#C4A05A" strokeWidth="1.1" />
    <rect x="212" y="92" width="44" height="56" fill="#F7F1E5" stroke="#C4A05A" strokeWidth="1.1" />

    {/* Arched chateau windows */}
    {[124, 148, 172, 196].map((x) => (
      <path
        key={`top-${x}`}
        d={`M${x - 6} 102 V88 C${x - 6} 83 ${x + 6} 83 ${x + 6} 88 V102 Z`}
        fill="#EFE3CA"
        stroke="#B8934A"
        strokeWidth="0.9"
      />
    ))}
    {/* Grand central arched doorway */}
    <path
      d="M148 148 V120 C148 111 172 111 172 120 V148 Z"
      fill="#E5D1A8"
      stroke="#9E7834"
      strokeWidth="1.15"
    />
    {/* Wing windows */}
    {[78, 94, 226, 242].map((x) => (
      <rect
        key={`wing-${x}`}
        x={x - 4.5}
        y="108"
        width="9"
        height="16"
        rx="4.5"
        fill="#EFE3CA"
        stroke="#C4A05A"
        strokeWidth="0.85"
      />
    ))}

    {/* Cypress & gardenia trees flanking estate */}
    <ellipse cx="44" cy="116" rx="9" ry="30" fill="#7D8B6F" fillOpacity="0.48" stroke="#5E6B52" strokeWidth="0.8" />
    <ellipse cx="276" cy="116" rx="9" ry="30" fill="#7D8B6F" fillOpacity="0.48" stroke="#5E6B52" strokeWidth="0.8" />

    {/* Reflective terraced courtyard base */}
    <path d="M32 148 H288" stroke="#B8934A" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M126 156 H194" stroke="#D1B57A" strokeWidth="0.9" strokeLinecap="round" />
    <path d="M142 164 H178" stroke="#D1B57A" strokeWidth="0.8" strokeLinecap="round" />
  </svg>
);

/**
 * Floating warm golden stardust sparks echoing the luminous magic emerging
 * from the opened double-door keepsake book.
 */
const GOLDEN_SPARKLES = [
  { id: 'sp-1', left: '14%', top: '72%', size: 4, duration: '5.8s', delay: '0s', drift: '14px' },
  { id: 'sp-2', left: '26%', top: '34%', size: 3, duration: '6.8s', delay: '1.1s', drift: '-10px' },
  { id: 'sp-3', left: '78%', top: '68%', size: 4.5, duration: '6.2s', delay: '0.6s', drift: '-14px' },
  { id: 'sp-4', left: '84%', top: '28%', size: 3.5, duration: '7.2s', delay: '1.8s', drift: '10px' },
  { id: 'sp-5', left: '46%', top: '82%', size: 3, duration: '5.5s', delay: '2.3s', drift: '8px' },
  { id: 'sp-6', left: '64%', top: '22%', size: 3.5, duration: '6.9s', delay: '0.9s', drift: '-12px' },
  { id: 'sp-7', left: '19%', top: '52%', size: 2.8, duration: '7.6s', delay: '2.9s', drift: '12px' },
  { id: 'sp-8', left: '72%', top: '46%', size: 3.2, duration: '6.0s', delay: '1.5s', drift: '-8px' },
];

export const GildedFireflyLayer: React.FC = () => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    {GOLDEN_SPARKLES.map((spark) => (
      <span
        key={spark.id}
        className="animate-golden-sparkle absolute rounded-full"
        style={
          {
            left: spark.left,
            top: spark.top,
            width: `${spark.size}px`,
            height: `${spark.size}px`,
            background:
              'radial-gradient(circle, #FFF8E3 0%, #E7C679 52%, rgba(201,162,85,0) 100%)',
            boxShadow: '0 0 10px 2px rgba(231, 198, 121, 0.72)',
            '--spark-duration': spark.duration,
            '--spark-delay': spark.delay,
            '--spark-drift-x': spark.drift,
          } as React.CSSProperties
        }
      />
    ))}
  </div>
);
