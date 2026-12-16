import Link from 'next/link';
import type { ReactNode } from 'react';

import { HelmetMark } from '@/components/helmet-mark';
import { HomeLink } from '@/components/home-link';
import { AUTHOR } from '@/lib/legal';
import { EARLY_ACCESS, EA_URL, appsOut, appsSoon, prelaunch } from '@/lib/site';

/** The page's column: 75rem wide at most, with room at the sides on a phone. */
export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[75rem] px-5 sm:px-8 ${className}`}>{children}</div>;
}

/** The main button in the header: early access until an app is out, then the download buttons at the
 * top of the home page. */
function NavAction() {
  const [href, label] = prelaunch ? [EARLY_ACCESS, 'Get early access'] : ['/#top', 'Get the app'];
  return (
    <a href={href} className="btn btn-primary btn-sm ml-auto">
      {label}
    </a>
  );
}

/**
 * The sticky header. Its links point at the home page's sections, so they work from every page. Links
 * to a section stay plain <a>s: the browser's own jump fires hashchange, which the form listens for.
 */
export function Nav() {
  // Screens shows only where the header has room for six links; it's right below the hero anyway.
  const sections = [
    ['/#app', 'Screens', 'hidden lg:inline'],
    ['/#sync', 'MetaTrader 5', ''],
    ['/#insights', 'Insights', ''],
    ['/#levels', 'Levels', ''],
    ['/#faq', 'Questions', ''],
    ['/#contact', 'Contact', ''],
  ];
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-paper/85 backdrop-blur-xl">
      <Container className="flex h-16 items-center gap-8">
        <HomeLink className="flex items-center gap-2.5 font-semibold" aria-label="Lotling, home">
          <HelmetMark size={30} id="nav-mark" className="-translate-y-[5px]" />
          <span className="display text-lg" style={{ letterSpacing: '-0.01em' }}>
            Lotling
          </span>
        </HomeLink>
        <nav className="hidden items-center gap-7 text-sm text-muted md:flex" aria-label="Sections">
          {sections.map(([href, label, show]) => (
            <a key={href} className={`whitespace-nowrap transition-colors hover:text-ink ${show}`} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <NavAction />
      </Container>
    </header>
  );
}

/** The footer's links. The EA is a file, so it's a plain download link, never a page of the site. */
export function Footer() {
  const links: [string, string][] = [
    [EA_URL, 'MT5 EA'],
    ['/#contact', 'Contact'],
    ['/privacy', 'Privacy policy'],
    ['/delete-account', 'Delete account'],
  ];
  return (
    <footer className="border-t border-rule py-10 text-sm text-muted">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <HelmetMark size={22} id="footer-mark" className="-translate-y-[3px]" />
          <span>Made by {AUTHOR}</span>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 sm:ml-auto" aria-label="Footer">
          {links.map(([href, label]) =>
            href === EA_URL ? (
              <a key={label} className="hover:text-ink" href={href} download>
                {label}
              </a>
            ) : href.startsWith('/') && !href.includes('#') ? (
              <Link key={label} className="hover:text-ink" href={href}>
                {label}
              </Link>
            ) : (
              <a key={label} className="hover:text-ink" href={href}>
                {label}
              </a>
            ),
          )}
        </nav>
      </Container>
    </footer>
  );
}

/**
 * A button for each phone app that's out (Android first), and which phones are still to come. With
 * neither out, early access is the main button.
 */
export function StoreButtons({ center = false }: { center?: boolean }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${center ? 'justify-center' : ''}`}>
      {appsOut.map((app, i) => (
        <a key={app.platform} href={app.url!} className={`btn ${i === 0 ? 'btn-primary' : 'btn-quiet'}`}>
          Get it for {app.platform}
        </a>
      ))}
      {prelaunch && (
        <a href={EARLY_ACCESS} className="btn btn-primary">
          Get early access
        </a>
      )}
      {appsSoon.length > 0 && <span className="px-2 text-sm text-muted">Coming soon to {appsSoon.join(' and ')}</span>}
    </div>
  );
}
