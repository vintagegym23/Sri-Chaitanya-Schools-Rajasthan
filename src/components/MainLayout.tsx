import type { ReactNode } from 'react';
import { site } from '../data';
import { Footer } from './Footer';
import { Header } from './Header';

/** Frame for the main (non-branch) pages: header, content, footer. */
export function MainLayout({
  children,
  homeHref = '/',
  enquireHref = '/contact',
  intro = false,
}: {
  children: ReactNode;
  homeHref?: string;
  enquireHref?: string;
  /** Play the header's opening animation (home page only). */
  intro?: boolean;
}) {
  return (
    <div id="top" className="page overflow-clip">
      <Header label={site.region} homeHref={homeHref} enquireHref={enquireHref} intro={intro} />
      <main>{children}</main>
      <Footer
        label={site.region}
        address={site.office.address}
        phones={site.office.phones}
        email={site.office.email}
        emailPlaceholder="[Central email]"
        animate={intro}
      />
    </div>
  );
}
