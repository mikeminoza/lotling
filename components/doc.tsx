import Link from 'next/link';
import type { ReactNode } from 'react';

import { Container, Footer, Nav } from '@/components/site-chrome';

/** A page of reading, like the privacy policy: the site's header and footer around one narrow column. */
export function DocPage({ title, updated, children }: { title: string; updated?: string; children: ReactNode }) {
  return (
    <>
      <Nav />
      <main className="py-16 sm:py-24">
        <Container>
          <article className="max-w-[42rem]">
            <h1 className="display text-[clamp(2.1rem,6vw,3.2rem)] leading-[1.02]">{title}</h1>
            {updated && <p className="mt-4 text-sm text-muted">Updated {updated}</p>}
            <div className="mt-10 space-y-12">{children}</div>
          </article>
        </Container>
      </main>
      <Footer />
    </>
  );
}

export function DocSection({ title, id, children }: { title: string; id?: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="h3">{title}</h2>
      <div className="mt-4 space-y-4 text-muted">{children}</div>
    </section>
  );
}

/** A list where each item can start with a bold lead-in, like "Your trades." */
export function Bullets({ items }: { items: (string | { lead: string; text: ReactNode })[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => {
        const key = typeof item === 'string' ? item : item.lead;
        return (
          <li key={key} className="relative pl-5">
            <span className="absolute top-[0.7em] left-0 h-1.5 w-1.5 rounded-full bg-gain" aria-hidden="true" />
            {typeof item === 'string' ? (
              item
            ) : (
              <>
                <span className="font-semibold text-ink">{item.lead}</span> {item.text}
              </>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Steps to follow in order. */
export function Steps({ items }: { items: ReactNode[] }) {
  return (
    <ol className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex gap-4">
          <span className="figures grid h-7 w-7 shrink-0 place-items-center rounded-full bg-raised text-sm font-semibold text-ink">
            {i + 1}
          </span>
          <span className="pt-0.5">{item}</span>
        </li>
      ))}
    </ol>
  );
}

/** A link in running text. Another page of this site goes through next/link; anything else is a plain link. */
export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  const className = 'font-medium text-gain underline-offset-4 hover:underline';
  return href.startsWith('/') && !href.includes('#') ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} className={className}>
      {children}
    </a>
  );
}
