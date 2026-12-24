import { Link } from 'react-router';
import { site } from '../data';
import { pending, SHOW_PLACEHOLDERS } from '../lib/placeholders';
import { numberByRow, useReveal } from '../lib/useReveal';

interface FooterProps {
  /** Name under the logo: the region on main pages, the branch on branch pages. */
  label: string;
  address: string;
  /** Phone numbers. Empty when none is confirmed. */
  phones: string[];
  email: string | null;
  /** Placeholder for a missing email, in development. */
  emailPlaceholder: string;
  /** Placeholder when there is no phone number, in development. */
  phonePlaceholder?: string;
  /** Home page: animate the footer in when it scrolls into view. */
  animate?: boolean;
}

/** The footer's lines, in the order they reveal (logo excluded: it pops). */
const FOOTER_LINES = '.ftg > * > :not(img), footer > p';

/** Keeps each phone number on one line, as in the reference. */
const nb = (phone: string) => phone.replace(/ /g, '\u00a0');

export function Footer({ label, address, phones, email, emailPlaceholder, phonePlaceholder, animate = false }: FooterProps) {
  const ref = useReveal<HTMLElement>((footer) => numberByRow(footer.querySelectorAll<HTMLElement>(FOOTER_LINES)));
  const mail = pending(email, emailPlaceholder);
  const phoneText = phones.length > 0 ? phones.map(nb).join(' / ') : phonePlaceholder ? pending(null, phonePlaceholder) : null;
  const socials = Object.entries(site.social).filter(([, url]) => url);
  return (
    <footer
      ref={animate ? ref : undefined}
      className={`${animate ? 'ft-anim ' : ''}dark bg-teal-deep text-foot-text pt-[56px] px-[20px] pb-[26px] font-text text-[16px] leading-[1.55]`}
    >
      <div className="ftg max-w-[1200px] mx-auto flex flex-wrap gap-x-[72px] gap-y-[36px]">
        <div className="fa flex-[1_1_280px]">
          <img className="w-[262px] h-auto" src="/images/logo-on-dark.png" alt="Sri Chaitanya Schools" width={1069} height={123} />
          <p className="mt-[3px] mb-0 pl-[40px] [font:800_15px/1.2_var(--font-display)] text-coral">{label}</p>
          <p className="mt-[18px] mb-0 max-w-[300px]">
            CBSE schooling from Nursery upwards, across {site.totalBranches} branches.
          </p>
        </div>
        <nav className="navl foot flex flex-[0_1_140px] flex-col" aria-label="Footer">
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/academics">Academics</Link>
          <Link to="/admissions">Admissions</Link>
        </nav>
        <nav className="navl foot flex flex-[0_1_150px] flex-col" aria-label="Footer, more">
          <Link to="/news">News &amp; Events</Link>
          <Link to="/public-disclosure">Public Disclosure</Link>
          <Link to="/contact">Contact Us</Link>
        </nav>
        <div className="fd flex-[0_1_290px]">
          <p className="my-[12px]">{address}</p>
          {(phoneText || mail) && (
            <p className="mt-0 mb-[12px] [overflow-wrap:anywhere]">
              {phoneText}
              {phoneText && mail && <br />}
              {mail}
            </p>
          )}
          {socials.length > 0 ? (
            <p className="my-0">
              {socials.map(([name, url], i) => (
                <span key={name}>
                  {i > 0 && ', '}
                  <a href={url!} rel="noopener">
                    {name[0].toUpperCase() + name.slice(1)}
                  </a>
                </span>
              ))}
            </p>
          ) : (
            SHOW_PLACEHOLDERS && <p className="my-0">[Facebook, Instagram, YouTube and Twitter links]</p>
          )}
        </div>
      </div>
      <p className="max-w-[1200px] mt-[32px] mx-auto mb-0 pt-[22px] [border-top:1px_solid_var(--color-foot-rule)]">
        © {new Date().getFullYear()} Sri Chaitanya Schools
      </p>
    </footer>
  );
}
