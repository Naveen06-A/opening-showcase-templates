import React from 'react';

export const DesertSunCrest: React.FC<{ className?: string }> = ({
  className = 'h-12 w-12',
}) => (
  <svg
    viewBox="0 0 88 88"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M16 58C26 48 38 44 48 48C58 52 66 50 74 44"
      stroke="#C66B43"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M12 64C28 58 52 58 76 64"
      stroke="#A14B29"
      strokeWidth="1.2"
      opacity="0.65"
      strokeLinecap="round"
    />
    <circle
      cx="44"
      cy="34"
      r="13"
      fill="#F3C794"
      stroke="#C66B43"
      strokeWidth="1.4"
    />
    {[0, 30, 60, 90, 120, 150, 180].map((deg) => {
      const rad = ((deg - 180) * Math.PI) / 180;
      const x1 = 44 + Math.cos(rad) * 17;
      const y1 = 34 + Math.sin(rad) * 17;
      const x2 = 44 + Math.cos(rad) * 23;
      const y2 = 34 + Math.sin(rad) * 23;
      return (
        <line
          key={deg}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke="#C66B43"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      );
    })}
  </svg>
);

export const MacrameCordDivider: React.FC<{ className?: string }> = ({
  className = 'w-full max-w-[230px] h-7',
}) => (
  <svg
    viewBox="0 0 240 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <line x1="8" y1="8" x2="232" y2="8" stroke="#C66B43" strokeWidth="1.2" opacity="0.55" />
    <path
      d="M92 8L106 19L120 8L134 19L148 8"
      stroke="#B85B35"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <path d="M106 19V25" stroke="#C66B43" strokeWidth="1.3" strokeLinecap="round" />
    <path d="M120 12V22" stroke="#C66B43" strokeWidth="1.3" strokeLinecap="round" />
    <path d="M134 19V25" stroke="#C66B43" strokeWidth="1.3" strokeLinecap="round" />
    <circle cx="120" cy="8" r="2.6" fill="#C66B43" />
  </svg>
);

export const MacrameGiftPouchSvg: React.FC<{
  untied: boolean;
  monogram: string;
  className?: string;
}> = ({ untied, monogram, className = 'h-40 w-44' }) => (
  <svg
    viewBox="0 0 180 165"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Wooden Dowel Bar */}
    <rect x="20" y="18" width="140" height="8" rx="4" fill="#8C583A" />

    {/* Woven Linen Banner / Keepsake Pouch */}
    <path
      d="M36 26H144V104L90 132L36 104V26Z"
      fill="#F5E7D5"
      stroke="#C66B43"
      strokeWidth="1.5"
    />

    {/* Macrame Diamond Knots */}
    <path
      d="M36 26L63 54L90 26L117 54L144 26"
      stroke="#C49A74"
      strokeWidth="1.3"
    />
    <path
      d="M52 44L90 80L128 44"
      stroke="#C66B43"
      strokeOpacity="0.65"
      strokeWidth="1.2"
    />

    {/* Untying Terracotta Cord Flap */}
    <g
      style={{
        transform: untied ? 'translateY(-10px) scaleY(0.84)' : 'translateY(0) scaleY(1)',
        transformOrigin: '90px 26px',
        transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <path
        d="M36 26H144L90 74L36 26Z"
        fill="#EED6BD"
        stroke="#B85B35"
        strokeWidth="1.3"
      />
      <circle
        cx="90"
        cy="72"
        r="9"
        fill={untied ? '#F9EFE2' : '#B85B35'}
        stroke="#8C4122"
        strokeWidth="1.4"
      />
      <circle cx="90" cy="72" r="3.5" fill={untied ? '#B85B35' : '#F9EFE2'} />
    </g>

    {/* Monogram */}
    <text
      x="90"
      y="108"
      textAnchor="middle"
      fill="#5A3420"
      fontSize="14"
      letterSpacing="2.4"
      fontFamily="serif"
      fontWeight="600"
    >
      {monogram}
    </text>

    {/* Hanging Boho Tassels */}
    {[46, 68, 90, 112, 134].map((x, idx) => {
      const topY = idx === 2 ? 132 : idx === 1 || idx === 3 ? 120 : 108;
      return (
        <g key={x}>
          <line x1={x} y1={topY} x2={x} y2={topY + 11} stroke="#B85B35" strokeWidth="1.3" />
          <path
            d={`M${x - 4} ${topY + 11}H${x + 4}L${x + 5.5} ${topY + 24}H${x - 5.5}L${x - 4} ${topY + 11}Z`}
            fill={idx % 2 === 0 ? '#DFC2A3' : '#C67F59'}
          />
        </g>
      );
    })}
  </svg>
);
