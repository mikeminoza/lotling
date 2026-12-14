import Link from 'next/link';
import type { ReactNode } from 'react';

import { HelmetMark } from '@/components/helmet-mark';
import { AUTHOR } from '@/lib/legal';
import { EARLY_ACCESS, appsSoon, webApp } from '@/lib/site';

/** The page's column: 75rem wide at most, with room at the sides on a phone. */
export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[75rem] px-5 sm:px-8 ${className}`}>{children}</div>;
}

/** The main button in the header: the web app once it's online, else early access while a phone app
 * is still to come, else the download buttons at the top of the home page. */
function NavAction() {
  const [href, label] = webApp
    ? [webApp.signIn, 'Open Lotling']
    : appsSoon.length > 0
      ? [EARLY_ACCESS, 'Get early access']
      : ['/#top', 'Get the app'];
  return (
    <a href={href} className="btn btn-primary ml-auto min-h-10 px-4 text-sm">
      {label}
    </a>
  );
}

/**
 * The sticky header. Its links point at the home page's sections, so they work from every page. Links
 * to a section stay plain <a>s: the browser's own jump fires hashchange, which the form listens for.
 */
export function Nav() {
  const sections = [
    ['/#sync', 'MetaTrader 5'],
    ['/#insights', 'Insights'],
    ['/#levels', 'Levels'],
    ['/#faq', 'Questions'],
    ['/#contact', 'Contact'],
  ];
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-paper/85 backdrop-blur-xl">
      <Container className="flex h-16 items-center gap-8">
        <Link href="/" className="flex items-center gap-2.5 font-semibold" aria-label="Lotling, home">
          <HelmetMark size={30} id="nav-mark" />
          <span className="display text-lg" style={{ letterSpacing: '-0.01em' }}>
            Lotling
          </span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm text-muted md:flex" aria-label="Sections">
          {sections.map(([href, label]) => (
            <a key={href} className="transition-colors hover:text-ink" href={href}>
              {label}
            </a>
          ))}
        </nav>
        <NavAction />
      </Container>
    </header>
  );
}

export function Footer() {
  const links: [string, string][] = [
    ...(webApp
      ? ([
          [webApp.home, 'Web app'],
          [webApp.ea, 'MT5 EA'],
        ] as [string, string][])
      : []),
    ['/#contact', 'Contact'],
    ['/privacy', 'Privacy policy'],
    ['/delete-account', 'Delete account'],
  ];
  return (
    <footer className="border-t border-rule py-10 text-sm text-muted">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <HelmetMark size={22} id="footer-mark" />
          <span>Made by {AUTHOR}</span>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 sm:ml-auto" aria-label="Footer">
          {links.map(([href, label]) =>
            href.startsWith('/') && !href.includes('#') ? (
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
