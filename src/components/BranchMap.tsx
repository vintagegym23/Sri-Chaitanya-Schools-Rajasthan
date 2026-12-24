import type { Branch } from '../data';
import { mapsEmbed, mapsLink } from '../lib/maps';
import { SHOW_PLACEHOLDERS } from '../lib/placeholders';

/**
 * Lazy-loaded Google map of a branch. The drawn map from the design stays
 * underneath, so the panel looks right before the map loads.
 */
export function BranchMap({ branch }: { branch: Branch }) {
  return (
    <div className="map flex-[1.3_1_460px] min-w-0 min-h-[430px] relative overflow-hidden rounded-[22px] bg-map flex items-end p-[20px] box-border">
      <DrawnMap />
      <iframe
        key={branch.slug}
        className="absolute inset-0 w-full h-full border-0"
        src={mapsEmbed(branch)}
        title={`Map of Sri Chaitanya School, ${branch.displayName}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <div className="relative bg-white rounded-[16px] py-[18px] px-[20px] flex flex-wrap gap-x-[20px] gap-y-[12px] items-center justify-between w-full box-border text-body">
        {SHOW_PLACEHOLDERS && <span className="text-[16px]">[Live Google map of this branch loads here]</span>}
        <a className="btn teal" href={mapsLink(branch)} target="_blank" rel="noopener">
          Open in Google Maps
        </a>
      </div>
    </div>
  );
}

/** The illustrated map from the design. */
export function DrawnMap({
  className = 'absolute inset-0 w-full h-full',
  pin = 'translate(286 200)',
}: {
  className?: string;
  /** Pin position: the contact page and branch pages place it differently. */
  pin?: string;
}) {
  return (
    <svg aria-hidden="true" viewBox="0 0 600 430" preserveAspectRatio="xMidYMid slice" className={className}>
      <path d="M0 0H600V430H0Z" fill="#DDEFEA" />
      <path d="M360 0H600V130C520 160 420 120 360 0Z" fill="#BFE0D0" />
      <path d="M0 300C90 280 140 340 120 430H0Z" fill="#CFE6F7" />
      <g fill="none" stroke="#ffffff" strokeLinecap="round">
        <path d="M-10 210C140 180 300 240 620 170" strokeWidth="22" />
        <path d="M250 -10C270 140 300 260 280 440" strokeWidth="16" />
        <path d="M-10 90L620 60M430 -10L470 440M90 -10L130 440M-10 340L620 320" strokeWidth="7" />
      </g>
      <path d="M296 214C296 180 270 164 296 130" fill="none" />
      <g transform={pin}>
        <path d="M0 0C-30 -34 -36 -48 -36 -62A36 36 0 0 1 36 -62C36 -48 30 -34 0 0Z" fill="#CE2226" />
        <circle cx="0" cy="-62" r="13" fill="#ffffff" />
      </g>
    </svg>
  );
}
