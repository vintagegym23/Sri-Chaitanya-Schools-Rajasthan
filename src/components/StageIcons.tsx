import type { ReactNode } from 'react';

/*
  The four stage icons drawn inline, so their parts can move. The shapes and
  colours are the same as public/images/stage-*.svg (which the other pages
  still use as plain images); only the grouping differs. The animations are
  in additions.css under "Stage icons".
*/

function Icon({ name, className, children }: { name: string; className: string; children: ReactNode }) {
  return (
    <svg
      className={`si si-${name} ${className}`}
      viewBox="0 0 240 190"
      width="240"
      height="190"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

/** Blocks that stack: the two lettered blocks drop in, then the triangle and the ball land on them. */
function Nursery({ className }: { className: string }) {
  return (
    <Icon name="nursery" className={className}>
      <g className="b1">
        <rect x="40" y="108" width="76" height="76" rx="10" fill="#1F4E86" />
        <text x="78" y="164" fontFamily="Arial" fontWeight="800" fontSize="50" fill="#fff" textAnchor="middle">
          A
        </text>
      </g>
      <g className="b2">
        <rect x="122" y="108" width="76" height="76" rx="10" fill="#fff" />
        <text x="160" y="164" fontFamily="Arial" fontWeight="800" fontSize="50" fill="#14284B" textAnchor="middle">
          1
        </text>
      </g>
      <g className="tri">
        <path d="M82,28 L122,100 H42Z" fill="#3E8E6B" stroke="#3E8E6B" strokeWidth="8" strokeLinejoin="round" />
      </g>
      <g className="ball">
        <circle cx="148" cy="64" r="34" fill="#CE2226" />
      </g>
    </Icon>
  );
}

/** A pencil that writes: small strokes, then back to where it started. */
function Primary({ className }: { className: string }) {
  return (
    <Icon name="primary" className={className}>
      <rect x="34" y="150" width="172" height="34" rx="8" fill="#1F4E86" />
      <rect x="46" y="157" width="156" height="20" rx="4" fill="#FFFFFF" />
      <rect x="50" y="112" width="150" height="36" rx="8" fill="#CE2226" />
      <rect x="62" y="119" width="134" height="22" rx="4" fill="#FFFFFF" />
      <g className="pen">
        <g transform="translate(120 70) rotate(-14)">
          <rect x="-78" y="-13" width="120" height="26" fill="#FFC233" />
          <rect x="-78" y="-4" width="120" height="9" fill="#F2A516" />
          <path d="M42,-13 L78,0 L42,13Z" fill="#FFE9D2" />
          <path d="M66,-4.5 L78,0 L66,4.5Z" fill="#14284B" />
          <rect x="-98" y="-13" width="24" height="26" rx="6" fill="#F27A5E" />
          <rect x="-80" y="-13" width="10" height="26" fill="#C9D6E2" />
        </g>
      </g>
    </Icon>
  );
}

const continents =
  'M70,60 C90,30 120,50 112,72 C100,86 96,110 80,106 C64,96 60,78 70,60Z M124,34 C150,36 172,62 172,84 C160,100 140,92 136,76 C132,60 116,50 124,34Z M118,112 C134,102 150,110 146,122 C138,136 122,140 116,136Z';

/** A globe that turns: the continents roll once around inside the sphere. */
function Middle({ className }: { className: string }) {
  return (
    <Icon name="middle" className={className}>
      <defs>
        <clipPath id="si-globe-clip">
          <circle cx="116" cy="84" r="58" />
        </clipPath>
      </defs>
      <path d="M172,34 A72,72 0 0 1 100,156" fill="none" stroke="#14284B" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="116" cy="84" r="58" fill="#4C9AD4" />
      <g clipPath="url(#si-globe-clip)">
        <g className="land">
          <path d={continents} fill="#7CC19C" />
          {/* A copy one globe-width to the right, so a full turn joins up. */}
          <path d={continents} fill="#7CC19C" transform="translate(116 0)" />
        </g>
      </g>
      <rect x="110" y="152" width="14" height="22" fill="#14284B" />
      <rect x="70" y="170" width="96" height="14" rx="7" fill="#14284B" />
    </Icon>
  );
}

/** A cap that drops into place, then its tassel swings. */
function Senior({ className }: { className: string }) {
  return (
    <Icon name="senior" className={className}>
      <g className="cap">
        <path d="M62,92 V138 C62,164 178,164 178,138 V92Z" fill="#1F4E86" />
        <path d="M120,30 L226,78 L120,126 L14,78Z" fill="#14284B" />
        <g className="tassel">
          <path d="M120,78 L200,92 V140" fill="none" stroke="#FFC233" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M192,138 h16 l5,34 h-26z" fill="#FFC233" />
        </g>
        <circle cx="120" cy="78" r="7" fill="#FFC233" />
      </g>
    </Icon>
  );
}

const icons: Record<string, (p: { className: string }) => ReactNode> = {
  '/images/stage-nursery.svg': Nursery,
  '/images/stage-primary.svg': Primary,
  '/images/stage-middle.svg': Middle,
  '/images/stage-senior.svg': Senior,
};

/** The inline, animatable version of a stage icon, or null if there is none. */
export function StageIcon({ src, className }: { src: string; className: string }) {
  const Component = icons[src];
  return Component ? <Component className={className} /> : null;
}
