import type { ReactNode } from 'react';
import { site } from '../data';
import { Footer } from './Footer';
import { Header } from './Header';

/** Frame for the main (non-branch) pages: header, content, footer. */
export function MainLayout({
  children,
  homeHref = '/',
  enquireHref = '/contact',
}: {
  children: ReactNode;
  homeHref?: string;
  enquireHref?: string;
}) {
  return (
    <div id="top" className="page overflow-clip">
      <Header label={site.region} homeHref={homeHref} enquireHref={enquireHref} />
      <main>{children}</main>
      <Footer
        label={site.region}
        address={site.office.address}
        phones={site.office.phones}
        email={site.office.email}
        emailPlaceholder="[Central email]"
      />
    </div>
  );
}
