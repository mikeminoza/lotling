'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ComponentProps, MouseEvent } from 'react';

/**
 * The header's logo: the top of the home page, from anywhere. A plain link to "/" isn't enough,
 * because Next.js keeps the scroll position when the page it lands on is already in view, and the
 * home page always is: from the home page it wouldn't move, and from another page it would land
 * partway down. So on the home page it scrolls up itself (smoothly, through html's
 * scroll-behavior, which Reduce Motion turns off) and drops any #section from the address; from
 * another page it goes to the hero's #top, which Next.js does scroll to.
 */
export function HomeLink(props: Omit<ComponentProps<typeof Link>, 'href' | 'onClick'>) {
  const home = usePathname() === '/';

  function onClick(e: MouseEvent<HTMLAnchorElement>) {
    // Leave new-tab and new-window clicks to the browser.
    if (!home || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (window.location.hash) window.history.replaceState(window.history.state, '', '/');
    window.scrollTo({ top: 0 });
  }

  return <Link {...props} href={home ? '/' : '/#top'} onClick={onClick} />;
}
