import React from 'react';

/**
 * Procedural SVG Bouquet Generator
 * Renders 5-6 overlapping circles ("blooms") using product's two hex color strings,
 * with curved stems and a triangular wrapped-paper base in muted sage green.
 */
const BouquetSVG = ({ colors = ['#9C5C68', '#B08D57'], size = 120, className = '' }) => {
  const c1 = colors && colors[0] ? colors[0] : '#9C5C68';
  const c2 = colors && colors[1] ? colors[1] : '#B08D57';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 140 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        {/* Subtle radial gradients for realistic depth on blooms */}
        <radialGradient id={`g1-${c1.replace('#', '')}`} cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.3" />
          <stop offset="100%" stopColor={c1} />
        </radialGradient>
        <radialGradient id={`g2-${c2.replace('#', '')}`} cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.3" />
          <stop offset="100%" stopColor={c2} />
        </radialGradient>
      </defs>

      {/* Background soft glow aura */}
      <circle cx="70" cy="55" r="45" fill={c1} fillOpacity="0.06" />

      {/* Stems in muted sage green */}
      <path
        d="M 62 70 Q 52 95 48 120"
        stroke="#4A5A4D"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M 70 70 Q 70 95 70 122"
        stroke="#3D4D40"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M 78 70 Q 88 95 92 120"
        stroke="#4A5A4D"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Sage Green Leaf sprigs */}
      <path
        d="M 52 82 Q 38 78 44 68 Q 56 74 52 82 Z"
        fill="#5C6B5E"
        fillOpacity="0.85"
      />
      <path
        d="M 88 82 Q 102 78 96 68 Q 84 74 88 82 Z"
        fill="#5C6B5E"
        fillOpacity="0.85"
      />
      <path
        d="M 70 65 Q 82 55 78 45 Q 68 53 70 65 Z"
        fill="#4A5A4D"
        fillOpacity="0.7"
      />

      {/* 6 Overlapping Blooms using 2 colors */}
      {/* Bloom 1 (Bottom Left - Color 2) */}
      <circle cx="48" cy="62" r="16" fill={c2} opacity="0.92" />
      <circle cx="48" cy="62" r="10" fill={`url(#g2-${c2.replace('#', '')})`} />
      <circle cx="48" cy="62" r="4" fill="#FAF6ED" opacity="0.6" />

      {/* Bloom 2 (Bottom Right - Color 1) */}
      <circle cx="92" cy="60" r="17" fill={c1} opacity="0.9" />
      <circle cx="92" cy="60" r="11" fill={`url(#g1-${c1.replace('#', '')})`} />
      <circle cx="92" cy="60" r="4" fill="#FAF6ED" opacity="0.6" />

      {/* Bloom 3 (Top Left Accent - Color 1) */}
      <circle cx="54" cy="40" r="18" fill={c1} opacity="0.95" />
      <circle cx="54" cy="40" r="12" fill={`url(#g1-${c1.replace('#', '')})`} />
      <circle cx="54" cy="40" r="5" fill="#FAF6ED" opacity="0.7" />

      {/* Bloom 4 (Top Right Accent - Color 2) */}
      <circle cx="85" cy="38" r="19" fill={c2} opacity="0.95" />
      <circle cx="85" cy="38" r="13" fill={`url(#g2-${c2.replace('#', '')})`} />
      <circle cx="85" cy="38" r="5" fill="#FAF6ED" opacity="0.7" />

      {/* Bloom 5 (Top Center Peak - Color 1) */}
      <circle cx="70" cy="26" r="14" fill={c1} opacity="0.88" />
      <circle cx="70" cy="26" r="8" fill={`url(#g1-${c1.replace('#', '')})`} />

      {/* Bloom 6 (Center Main Crown - Blend) */}
      <circle cx="70" cy="50" r="21" fill={c1} opacity="0.98" />
      <circle cx="70" cy="50" r="15" fill={c2} opacity="0.85" />
      <circle cx="70" cy="50" r="9" fill={`url(#g1-${c1.replace('#', '')})`} />
      <circle cx="70" cy="50" r="4" fill="#FAF6ED" opacity="0.9" />

      {/* Small accent stamen dots */}
      <circle cx="68" cy="48" r="1.5" fill="#FAF6ED" />
      <circle cx="72" cy="52" r="1.5" fill="#FAF6ED" />

      {/* Triangular Wrapped-Paper Base underneath in muted sage green */}
      <g id="paper-wrap">
        {/* Main Triangle Wrap */}
        <polygon
          points="46,114 94,114 70,144"
          fill="#4A5A4D"
          stroke="#3D4D40"
          strokeWidth="1.5"
        />
        {/* Fold Highlight lines */}
        <path
          d="M 46 114 L 70 144"
          stroke="#5C6B5E"
          strokeWidth="1.5"
        />
        <path
          d="M 94 114 L 70 144"
          stroke="#3D4D40"
          strokeWidth="1.5"
        />
        {/* Satin Tie Ribbon Ribbon */}
        <path
          d="M 52 118 Q 70 122 88 118"
          stroke="#B08D57"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="70" cy="120" r="2.5" fill="#FAF6ED" />
      </g>
    </svg>
  );
};

export default BouquetSVG;
