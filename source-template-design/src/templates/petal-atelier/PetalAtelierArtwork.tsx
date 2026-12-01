import React from 'react';

interface ScallopedFrameProps {
  className?: string;
}

/**
 * Handcrafted European scalloped / ogee-arched stationery silhouette
 * with double champagne-gold foil outlines and subtle embossed cotton-paper fill.
 */
export const ScallopedInvitationFrame: React.FC<ScallopedFrameProps> = ({
  className = '',
}) => {
  return (
    <svg
      viewBox="0 0 360 570"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id="ivoryPaperGrad" cx="50%" cy="42%" r="65%">
          <stop offset="0%" stopColor="#FCF8F3" />
          <stop offset="62%" stopColor="#F6EEE5" />
          <stop offset="100%" stopColor="#ECDEC9" />
        </radialGradient>

        <linearGradient id="goldFoilOuter" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E8D5A5" />
          <stop offset="32%" stopColor="#C7A56B" />
          <stop offset="64%" stopColor="#F0DFB7" />
          <stop offset="100%" stopColor="#B69156" />
        </linearGradient>

        <linearGradient id="goldFoilInner" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#C7A56B" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#E8D5A5" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#C7A56B" stopOpacity="0.85" />
        </linearGradient>

        <filter id="cardPaperShadow" x="-12%" y="-8%" width="124%" height="120%">
          <feDropShadow
            dx="0"
            dy="14"
            stdDeviation="14"
            floodColor="#4A2F2B"
            floodOpacity="0.28"
          />
          <feDropShadow
            dx="0"
            dy="3"
            stdDeviation="4"
            floodColor="#8C4F50"
            floodOpacity="0.16"
          />
        </filter>
      </defs>

      {/* Outer handcrafted scalloped ivory silhouette */}
      <path
        d="M 180 10
           C 199 28, 224 44, 260 46
           C 286 47, 306 60, 314 82
           C 324 102, 342 114, 346 138
           L 346 432
           C 342 456, 324 468, 314 488
           C 306 510, 286 523, 260 524
           C 224 526, 199 542, 180 560
           C 161 542, 136 526, 100 524
           C 74 523, 54 510, 46 488
           C 36 468, 18 456, 14 432
           L 14 138
           C 18 114, 36 102, 46 82
           C 54 60, 74 47, 100 46
           C 136 44, 161 28, 180 10 Z"
        fill="url(#ivoryPaperGrad)"
        stroke="url(#goldFoilOuter)"
        strokeWidth="2.2"
        filter="url(#cardPaperShadow)"
      />

      {/* Secondary recessed champagne-gold hairline frame */}
      <path
        d="M 180 22
           C 197 38, 221 53, 255 55
           C 278 56, 296 67, 304 87
           C 313 106, 330 117, 335 140
           L 335 430
           C 330 453, 313 464, 304 483
           C 296 503, 278 514, 255 515
           C 221 517, 197 532, 180 548
           C 163 532, 139 517, 105 515
           C 82 514, 64 503, 56 483
           C 47 464, 30 453, 25 430
           L 25 140
           C 30 117, 47 106, 56 87
           C 64 67, 82 56, 105 55
           C 139 53, 163 38, 180 22 Z"
        fill="none"
        stroke="url(#goldFoilInner)"
        strokeWidth="1"
      />

      {/* Subtle embossed botanical crest filigree at top and bottom */}
      <g opacity="0.28" stroke="#C7A56B" strokeWidth="0.9" fill="none">
        <path d="M 148 44 Q 164 33 180 27 Q 196 33 212 44" />
        <circle cx="180" cy="36" r="2" fill="#C7A56B" />
        <path d="M 148 526 Q 164 537 180 543 Q 196 537 212 526" />
        <circle cx="180" cy="534" r="2" fill="#C7A56B" />
      </g>
    </svg>
  );
};

interface CornerBlossomProps {
  position: 'top-left' | 'bottom-right';
  className?: string;
}

/**
 * Delicate layered cherry blossoms, ivory garden lilies, and sage botanical leaves
 * nestled along the curves of the scalloped stationery card.
 */
export const CornerBlossomCluster: React.FC<CornerBlossomProps> = ({
  position,
  className = '',
}) => {
  const isBottomRight = position === 'bottom-right';

  return (
    <svg
      viewBox="0 0 130 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      style={isBottomRight ? { transform: 'rotate(180deg)' } : undefined}
    >
      <defs>
        <radialGradient id={`petalIvory-${position}`} cx="35%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="65%" stopColor="#F6E6DF" />
          <stop offset="100%" stopColor="#DFA8A4" />
        </radialGradient>
        <radialGradient id={`petalBlush-${position}`} cx="40%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FCEEEB" />
          <stop offset="60%" stopColor="#E4B3AE" />
          <stop offset="100%" stopColor="#C68B87" />
        </radialGradient>
        <linearGradient id={`sageLeaf-${position}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A6AE8D" />
          <stop offset="100%" stopColor="#7A8664" />
        </linearGradient>
      </defs>

      {/* Graceful arching botanical stems */}
      <path
        d="M 18 110 C 20 72, 42 40, 108 18"
        stroke="#8B9473"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M 38 68 C 52 54, 70 46, 90 42"
        stroke="#9BA383"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Soft botanical leaves */}
      <path
        d="M 76 26 C 84 14, 101 12, 112 16 C 102 27, 88 32, 76 26 Z"
        fill={`url(#sageLeaf-${position})`}
        opacity="0.85"
      />
      <path
        d="M 52 38 C 50 23, 62 12, 74 11 C 72 24, 64 35, 52 38 Z"
        fill={`url(#sageLeaf-${position})`}
        opacity="0.78"
      />
      <path
        d="M 24 72 C 11 72, 6 84, 9 96 C 21 92, 28 84, 24 72 Z"
        fill={`url(#sageLeaf-${position})`}
        opacity="0.82"
      />
      <path
        d="M 30 92 C 42 94, 48 104, 44 116 C 34 110, 28 102, 30 92 Z"
        fill={`url(#sageLeaf-${position})`}
        opacity="0.72"
      />

      {/* Primary ivory-blush blossom */}
      <g transform="translate(46, 48)">
        {[0, 72, 144, 216, 288].map((angle) => (
          <ellipse
            key={angle}
            cx="0"
            cy="-12"
            rx="7.5"
            ry="13"
            fill={`url(#petalIvory-${position})`}
            stroke="#C7A56B"
            strokeWidth="0.6"
            transform={`rotate(${angle})`}
          />
        ))}
        <circle cx="0" cy="0" r="4.5" fill="#E8D5A5" />
        <circle cx="0" cy="0" r="2.2" fill="#C7A56B" />
      </g>

      {/* Secondary blush cherry blossom */}
      <g transform="translate(76, 30) scale(0.72)">
        {[18, 90, 162, 234, 306].map((angle) => (
          <ellipse
            key={angle}
            cx="0"
            cy="-11"
            rx="7"
            ry="11.5"
            fill={`url(#petalBlush-${position})`}
            stroke="#C7A56B"
            strokeWidth="0.55"
            transform={`rotate(${angle})`}
          />
        ))}
        <circle cx="0" cy="0" r="3.8" fill="#F6EEE5" />
        <circle cx="0" cy="0" r="1.8" fill="#C7A56B" />
      </g>

      {/* Delicate bud along lower curve */}
      <g transform="translate(24, 84) rotate(-25) scale(0.58)">
        {[0, 72, 144, 216, 288].map((angle) => (
          <ellipse
            key={angle}
            cx="0"
            cy="-10"
            rx="6.2"
            ry="10.5"
            fill={`url(#petalBlush-${position})`}
            stroke="#C7A56B"
            strokeWidth="0.55"
            transform={`rotate(${angle})`}
          />
        ))}
        <circle cx="0" cy="0" r="3.4" fill="#E8D5A5" />
      </g>

      {/* Subtle gold botanical accent berries */}
      <circle cx="94" cy="28" r="2" fill="#E8D5A5" opacity="0.9" />
      <circle cx="64" cy="18" r="1.6" fill="#C7A56B" opacity="0.85" />
      <circle cx="18" cy="64" r="1.7" fill="#E8D5A5" opacity="0.85" />
    </svg>
  );
};

/**
 * Refined champagne-gold botanical divider ornament.
 */
export const GoldFiligreeDivider: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 220 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <line
      x1="8"
      y1="10"
      x2="86"
      y2="10"
      stroke="url(#dividerGrad)"
      strokeWidth="0.9"
    />
    <line
      x1="134"
      y1="10"
      x2="212"
      y2="10"
      stroke="url(#dividerGrad)"
      strokeWidth="0.9"
    />
    <path
      d="M 110 3 C 113 7, 117 9, 123 10 C 117 11, 113 13, 110 17 C 107 13, 103 11, 97 10 C 103 9, 107 7, 110 3 Z"
      fill="#E8D5A5"
      stroke="#C7A56B"
      strokeWidth="0.9"
    />
    <circle cx="91" cy="10" r="1.6" fill="#C7A56B" />
    <circle cx="129" cy="10" r="1.6" fill="#C7A56B" />
    <defs>
      <linearGradient id="dividerGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#C7A56B" stopOpacity="0.1" />
        <stop offset="50%" stopColor="#C7A56B" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#C7A56B" stopOpacity="0.1" />
      </linearGradient>
    </defs>
  </svg>
);

const FLOATING_PETALS = [
  { left: '8%', top: '8%', size: 16, duration: '12s', delay: '0.5s', rotate: 18 },
  { left: '84%', top: '12%', size: 14, duration: '14s', delay: '3.2s', rotate: -26 },
  { left: '14%', top: '72%', size: 13, duration: '13s', delay: '5.8s', rotate: 35 },
  { left: '82%', top: '76%', size: 15, duration: '11.5s', delay: '2.1s', rotate: -15 },
];

const GOLDEN_MOTES = [
  { left: '12%', top: '18%', size: 4, duration: '4.2s', delay: '0s' },
  { left: '86%', top: '22%', size: 3.5, duration: '5.1s', delay: '1.1s' },
  { left: '18%', top: '48%', size: 3, duration: '4.8s', delay: '2.3s' },
  { left: '88%', top: '54%', size: 4, duration: '5.4s', delay: '0.7s' },
  { left: '10%', top: '82%', size: 3.5, duration: '4.6s', delay: '1.8s' },
  { left: '84%', top: '86%', size: 4, duration: '5.0s', delay: '2.9s' },
];

/**
 * Subtle ambient drifting paper petals and warm golden dust motes
 * kept strictly around the outer floral margins so invitation copy stays pristine.
 */
export const AmbientPetalLayer: React.FC = () => (
  <div
    className="pointer-events-none absolute inset-0 overflow-hidden"
    aria-hidden="true"
  >
    {FLOATING_PETALS.map((petal, index) => (
      <svg
        key={index}
        viewBox="0 0 24 32"
        width={petal.size}
        height={petal.size * 1.3}
        className="animate-petal-float absolute"
        style={
          {
            left: petal.left,
            top: petal.top,
            '--petal-duration': petal.duration,
            '--petal-delay': petal.delay,
          } as React.CSSProperties
        }
      >
        <path
          d="M12 1 C19 8, 22 18, 12 30 C2 18, 5 8, 12 1 Z"
          fill="#EACDB4"
          fillOpacity="0.65"
          stroke="#C7A56B"
          strokeWidth="0.8"
          strokeOpacity="0.7"
          transform={`rotate(${petal.rotate} 12 16)`}
        />
      </svg>
    ))}

    {GOLDEN_MOTES.map((mote, index) => (
      <span
        key={index}
        className="animate-shimmer-mote absolute rounded-full"
        style={
          {
            left: mote.left,
            top: mote.top,
            width: `${mote.size}px`,
            height: `${mote.size}px`,
            background:
              'radial-gradient(circle, #FFF8E7 0%, #E8D5A5 55%, rgba(199,165,107,0) 100%)',
            boxShadow: '0 0 8px rgba(232, 213, 165, 0.75)',
            '--mote-duration': mote.duration,
            '--mote-delay': mote.delay,
          } as React.CSSProperties
        }
      />
    ))}
  </div>
);

/**
 * Corner botanical blossom accent that sits gently in the lower-right outer edge
 * of the bloom frame to harmonize the outer petals and add layered botanical depth.
 */
export const OuterCornerBloomAccent: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 110 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <defs>
      <radialGradient id="outerCherryGrad" cx="40%" cy="35%" r="70%">
        <stop offset="0%" stopColor="#F9EAE6" />
        <stop offset="60%" stopColor="#DFA8A4" />
        <stop offset="100%" stopColor="#B87A76" />
      </radialGradient>
    </defs>
    <g transform="translate(64, 62)" opacity="0.92">
      {[10, 82, 154, 226, 298].map((angle) => (
        <ellipse
          key={angle}
          cx="0"
          cy="-15"
          rx="9.5"
          ry="16"
          fill="url(#outerCherryGrad)"
          stroke="#E8D5A5"
          strokeWidth="0.75"
          transform={`rotate(${angle})`}
        />
      ))}
      <circle cx="0" cy="0" r="5" fill="#F6EEE5" />
      <circle cx="0" cy="0" r="2.2" fill="#C7A56B" />
    </g>
    <g transform="translate(34, 82) scale(0.62)" opacity="0.82">
      {[25, 97, 169, 241, 313].map((angle) => (
        <ellipse
          key={angle}
          cx="0"
          cy="-13"
          rx="8"
          ry="14"
          fill="url(#outerCherryGrad)"
          stroke="#E8D5A5"
          strokeWidth="0.7"
          transform={`rotate(${angle})`}
        />
      ))}
      <circle cx="0" cy="0" r="4" fill="#E8D5A5" />
    </g>
  </svg>
);
