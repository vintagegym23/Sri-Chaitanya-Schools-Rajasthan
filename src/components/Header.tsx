import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import { branches, branchPath, unnamedBranchNumbers } from '../data';
import { aboutPanel, academicsPanel, mainLinks, type MenuPanel } from '../data/menus';
import { SHOW_PLACEHOLDERS } from '../lib/placeholders';
import { Arrow, Chevron } from './Icons';

type PanelKey = 'branches' | 'about' | 'academics';

export interface NavLink {
  label: string;
  href: string;
}

interface HeaderProps {
  /** Name under the logo: the region on main pages, the branch on branch pages. */
  label: string;
  /** Where the logo goes. "#top" on the home page. */
  homeHref: string;
  /** Where "Enquire now" goes. */
  enquireHref: string;
  /** Branch pages: the branch's dark theme colour for the label and buttons. */
  accent?: string;
  /** Branch pages: in-page links that replace the main menu. */
  localLinks?: NavLink[];
  /** Home page: play the opening animation (logo, then links, then the button). */
  intro?: boolean;
}

/** Sticky site header with the main menu, desktop panels and phone menu. */
export function Header({ label, homeHref, enquireHref, accent, localLinks, intro }: HeaderProps) {
  const [panel, setPanel] = useState<PanelKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const closeAll = () => {
    setPanel(null);
    setMobileOpen(false);
  };

  // Close on Escape and on a click outside the header.
  useEffect(() => {
    if (!panel && !mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAll();
    };
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) closeAll();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [panel, mobileOpen]);

  // Any link click inside the header closes what is open.
  const onClickCapture = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('a')) closeAll();
  };

  const toggle = (key: PanelKey) => setPanel((p) => (p === key ? null : key));

  return (
    <div className={intro ? 'hd intro' : 'hd'} ref={rootRef} onClickCapture={onClickCapture}>
      <div className="page relative">
        <div className="shell py-[12px]">
          <div className="flex items-center justify-between gap-[18px] min-h-[56px]">
            <HomeLink href={homeHref} label={label} accent={accent} />
            <nav className="navl top flex items-center gap-[clamp(12px,1.35vw,22px)]" aria-label="Main">
              {/* Client request (2026-12-24): a Home link to the main home page on every page. */}
              <Link to="/">Home</Link>
              <NavButton label="Our Branches" open={panel === 'branches'} onClick={() => toggle('branches')} />
              {localLinks ? (
                localLinks.map((l) => (
                  <a key={l.href} href={l.href}>
                    {l.label}
                  </a>
                ))
              ) : (
                <>
                  <NavButton label="About Us" open={panel === 'about'} onClick={() => toggle('about')} />
                  <NavButton label="Academics" open={panel === 'academics'} onClick={() => toggle('academics')} />
                  {mainLinks.map((l) => (
                    <Link key={l.href} to={l.href}>
                      {l.label}
                    </Link>
                  ))}
                </>
              )}
            </nav>
            <a className="btn teal hcta bg-teal" href={enquireHref} style={accent ? { backgroundColor: accent } : undefined}>
              Enquire now
            </a>
            <button
              className="btn teal menub px-[18px] bg-teal"
              style={accent ? { backgroundColor: accent } : undefined}
              type="button"
              aria-expanded={mobileOpen}
              onClick={() => {
                setPanel(null);
                setMobileOpen((o) => !o);
              }}
            >
              Menu
            </button>
          </div>
          {mobileOpen && <MobileMenu localLinks={localLinks} />}
        </div>
        {panel === 'branches' && <BranchesPanel />}
        {panel === 'about' && <InfoPanel panel={aboutPanel} />}
        {panel === 'academics' && <InfoPanel panel={academicsPanel} />}
      </div>
    </div>
  );
}

function HomeLink({ href, label, accent }: { href: string; label: string; accent?: string }) {
  const content = (
    <>
      <img className="logo w-[226px] h-auto" src="/images/logo-on-light.png" alt="" width={1069} height={123} />
      <span
        className="block mt-[2px] pl-[34px] [font:800_14px/1.2_var(--font-display)] tracking-[0.02em] text-rust"
        style={accent ? { color: accent } : undefined}
      >
        {label}
      </span>
    </>
  );
  const cls = 'block no-underline min-h-[44px]';
  const aria = `Sri Chaitanya Schools ${label} home`;
  return href.startsWith('#') ? (
    <a href={href} aria-label={aria} className={cls}>
      {content}
    </a>
  ) : (
    <Link to={href} aria-label={aria} className={cls}>
      {content}
    </Link>
  );
}

function NavButton({ label, open, onClick }: { label: string; open: boolean; onClick: () => void }) {
  return (
    <button type="button" className="nb" aria-expanded={open} onClick={onClick}>
      {label} <Chevron />
    </button>
  );
}

function BranchesPanel() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const shown = branches.filter((b) => b.displayName.toLowerCase().includes(q));
  return (
    <div className="mega">
      <div className="bg-mint py-[14px]">
        <div className="shell">
          <label className="block max-w-[620px]">
            <span className="absolute w-px h-px overflow-hidden [clip-path:inset(50%)]">Search branches</span>
            <input
              type="search"
              placeholder="Search for a branch"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
            />
          </label>
        </div>
      </div>
      <div className="bl max-w-[1240px] mx-auto pt-[22px] px-[20px] pb-[30px] box-border columns-3 gap-x-[56px] [column-rule:1px_solid_var(--color-rule)]">
        {shown.map((b) => (
          <Link key={b.slug} to={branchPath(b)}>
            {b.displayName}
          </Link>
        ))}
        {SHOW_PLACEHOLDERS && !q && unnamedBranchNumbers.map((n) => <span key={n}>[Branch {n} name]</span>)}
        {q && shown.length === 0 && <span>No branch matches that name.</span>}
      </div>
    </div>
  );
}

/** About Us / Academics panel: hovering or focusing an item shows its description. */
function InfoPanel({ panel }: { panel: MenuPanel }) {
  const [active, setActive] = useState(0);
  const item = panel.items[active];
  const description = item.description ?? (SHOW_PLACEHOLDERS ? '[To be supplied]' : null);
  return (
    <div className="mega">
      <div className="shell pt-[30px] pb-[34px] grid grid-cols-[300px_1fr_1fr] gap-[48px] items-start">
        <img
          className="w-full h-[270px] object-cover rounded-[20px_90px_20px_20px]"
          src={panel.image}
          alt=""
        />
        <div>
          {panel.items.map((it, i) => (
            <Link
              key={it.label}
              className={i === active ? 'mi on' : 'mi'}
              to={it.href}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              <span>{it.label}</span>
              <Arrow />
            </Link>
          ))}
        </div>
        <div className="bg-blush rounded-[20px] p-[28px]" aria-live="polite">
          <h3 className="mt-0 mb-[8px] t-card-25">{item.label}</h3>
          {description && <p className="my-0">{description}</p>}
        </div>
      </div>
    </div>
  );
}

function MobileMenu({ localLinks }: { localLinks?: NavLink[] }) {
  const unnamed = unnamedBranchNumbers.length;
  const rule = '[border-top:1px_solid_var(--color-rule)] pt-[6px]';
  return (
    <nav className="mob pt-[10px] pb-[8px]" aria-label="Mobile">
      <MobileGroup title="Our Branches">
        {branches.map((b) => (
          <Link key={b.slug} to={branchPath(b)}>
            {b.displayName}
          </Link>
        ))}
        {SHOW_PLACEHOLDERS && unnamed > 0 && <span>{unnamed} more: [names to be supplied]</span>}
      </MobileGroup>
      {localLinks ? (
        <div className={rule}>
          {localLinks.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
          <Link to="/">Main Rajasthan site</Link>
        </div>
      ) : (
        <>
          {[aboutPanel, academicsPanel].map((p) => (
            <MobileGroup key={p.label} title={p.label}>
              {p.items.map((it) => (
                <Link key={it.label} to={it.href}>
                  {it.label}
                </Link>
              ))}
            </MobileGroup>
          ))}
          <div className={rule}>
            <Link to="/">Home</Link>
            {mainLinks.map((l) => (
              <Link key={l.href} to={l.href}>
                {l.label}
              </Link>
            ))}
          </div>
        </>
      )}
    </nav>
  );
}

function MobileGroup({ title, children }: { title: string; children: ReactNode }) {
  const id = useId();
  return (
    <details>
      <summary aria-controls={id}>{title}</summary>
      <div className="sub pb-[10px]" id={id}>
        {children}
      </div>
    </details>
  );
}
