import { Link } from 'react-router';
import { branches, branchPath, type Branch } from '../data';
import { pending } from '../lib/placeholders';
import { Arrow } from './Icons';

/** Row of branch buttons. The chosen one is highlighted. */
export function BranchButtons({ selected, onSelect }: { selected: string; onSelect: (slug: string) => void }) {
  return (
    <>
      {branches.map((x) => (
        <button
          key={x.slug}
          type="button"
          className={`br${x.slug === selected ? ' on' : ''} min-h-[52px] border-0 rounded-[12px] py-[10px] px-[20px] [font:700_17px_var(--font-text)] cursor-pointer`}
          aria-pressed={x.slug === selected}
          onClick={() => onSelect(x.slug)}
        >
          {x.displayName}
        </button>
      ))}
    </>
  );
}

/** White card with the chosen branch's details and a link to its page. */
export function BranchCard({ branch: b, showClasses = true }: { branch: Branch; showClasses?: boolean }) {
  const rows: [string, string | null, boolean?][] = [
    ...(showClasses ? [['Classes', b.classes] as [string, string]] : []),
    ['Address', b.address],
    ['Phone', pending(b.phone, '[To be supplied]')],
    ['Email', pending(b.email, '[To be supplied]'), true],
  ];
  return (
    <div
      className="brp flex-[1_1_360px] min-w-0 rounded-[22px] p-[34px] box-border bg-white text-body flex flex-col gap-[16px]"
      aria-live="polite"
    >
      <h3 className="mt-0 mb-[6px] t-card-38">{b.displayName}</h3>
      {rows.map(
        ([label, value, wrap]) =>
          value && (
            <div key={label} className={wrap ? '[overflow-wrap:anywhere]' : undefined}>
              <strong className="text-ink">{label}</strong>
              <br />
              {value}
            </div>
          ),
      )}
      <Link className="btn coral mt-auto" to={branchPath(b)}>
        Open branch page <Arrow />
      </Link>
    </div>
  );
}
