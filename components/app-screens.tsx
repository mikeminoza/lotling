'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * Real screens from the app's web build, signed in with the sample trades the app itself offers
 * ("Try it with sample trades"), captured at 390 × 797 points. The phone's status bar is drawn here.
 */
const SCREENS = [
  {
    src: '/screens/overview.webp',
    title: 'Your P&L at a glance',
    text: 'Net P&L for any stretch, from 7 days to all time, the equity curve behind it, and a word from your mascot about today.',
    alt: 'Lotling’s Overview screen: +$1,919.76 net P&L over the last 30 days, the equity curve, and the mascot’s line for a red day.',
  },
  {
    src: '/screens/calendar.webp',
    title: 'Every day, green or red',
    text: 'Each day shows what it made. Tap one to see its trades, with their setups, mistakes and R.',
    alt: 'The Calendar screen for December 2026, with green and red days and the three trades of December 14.',
  },
  {
    src: '/screens/insights.webp',
    title: 'What’s costing you, in plain words',
    text: 'Your weakest setup, habit and day of the week, each with the numbers behind it and one thing to try.',
    alt: 'The Insights screen: “Opening range breakout” is losing money, “No plan” cost $1,165, and Wednesdays are the worst day.',
  },
  {
    src: '/screens/report-card.webp',
    title: 'A grade for discipline, not profit',
    text: 'Each week and month is graded on stops, tagged mistakes, the loss limit and written plans. This month made $8,004.38 and still got an F, and following its own rules would have made $2,871.69 more.',
    alt: 'The Report card for November 2026: +$8,004.38, a discipline grade of F, and +$10,876.07 had every rule been followed.',
  },
  {
    src: '/screens/progress.webp',
    title: 'A mascot that grows with you',
    text: 'Good habits earn XP, profit doesn’t. It levels up, its sprout grows, and new costumes unlock on the way.',
    alt: 'The Your progress screen: the mascot in its hoodie at level 4, Pro, with 640 of 1,000 XP and 8 of 20 costumes unlocked.',
  },
];

const SIZES = '(min-width: 1024px) 19rem, 64vw';

/**
 * A tour of the app. On wide screens the phone stays put while the captions scroll past, and its
 * screen follows the caption in the middle of the window. On phones it's a row to swipe through.
 */
export function AppScreens() {
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0);
  const steps = useRef<(HTMLLIElement | null)[]>([]);
  const row = useRef<HTMLOListElement>(null);

  // Wide screens: the caption crossing the middle of the window picks the screen. On phones nothing
  // changes, since restyling the cards mid-swipe makes the browser snap the row again.
  useEffect(() => {
    const wide = matchMedia('(min-width: 64rem)');
    const io = new IntersectionObserver(
      (entries) => {
        if (!wide.matches) return;
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step));
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    for (const el of steps.current) if (el) io.observe(el);
    return () => io.disconnect();
  }, []);

  // Phones: the card most in view lights its dot.
  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setShown(Number((e.target as HTMLElement).dataset.step));
      },
      { root: el, threshold: 0.6 },
    );
    for (const s of steps.current) if (s) io.observe(s);
    return () => io.disconnect();
  }, []);

  // Phones: a dot brings its card to the middle of the row, without moving the page.
  function go(i: number) {
    const el = row.current;
    const card = steps.current[i];
    if (!el || !card) return;
    const left = card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2;
    el.scrollTo({ left, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  return (
    <div className="lg:grid lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-20 xl:gap-28">
      {/* Wide screens: one phone, pinned in the middle of the window. */}
      <div className="hidden lg:block">
        <div className="sticky top-[calc(50svh-var(--phone-h)/2+2rem)] [--phone-h:calc(var(--phone-w)*2.164+1.1rem)] [--phone-w:min(19rem,calc((100svh-9rem)*0.455))]">
          <div className="pointer-events-none absolute -inset-24 rounded-full bg-[radial-gradient(closest-side,rgb(47_210_127/0.18),transparent)]" aria-hidden="true" />
          <Phone className="w-(--phone-w)">
            {SCREENS.map((s, i) => (
              <div
                key={s.src}
                aria-hidden={i !== active}
                className={`absolute inset-0 transition-[opacity,translate,scale] duration-700 ease-(--ease-out-quart) motion-reduce:translate-none motion-reduce:scale-100 ${
                  i === active ? 'opacity-100' : i < active ? '-translate-y-[5%] scale-[0.97] opacity-0' : 'translate-y-[5%] scale-[0.97] opacity-0'
                }`}
              >
                <Image src={s.src} alt={s.alt} fill sizes={SIZES} className="object-cover object-top" />
              </div>
            ))}
          </Phone>
        </div>
      </div>

      {/* The captions: a column beside the phone on wide screens, a row of cards to swipe on phones. */}
      <ol
        ref={row}
        className="relative -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:block lg:overflow-visible lg:p-0"
        aria-label="Screens from the app"
      >
        {SCREENS.map((s, i) => (
          <li
            key={s.src}
            ref={(el) => {
              steps.current[i] = el;
            }}
            data-step={i}
            className="w-[min(64vw,17rem)] shrink-0 snap-center lg:flex lg:min-h-[72svh] lg:w-auto lg:items-center"
          >
            <div className="lg:hidden">
              <Phone>
                <Image src={s.src} alt={s.alt} fill sizes={SIZES} className="object-cover object-top" />
              </Phone>
            </div>
            <div className={`mt-6 transition-opacity duration-500 lg:mt-0 lg:max-w-[26rem] ${i === active ? '' : 'lg:opacity-30'}`}>
              <h3 className="h3 lg:text-[clamp(1.5rem,2.2vw,2rem)]">{s.title}</h3>
              <p className="mt-3 text-muted lg:text-lg">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>

      {/* Phones: where you are in the row. */}
      <div className="mt-6 flex justify-center gap-2 lg:hidden">
        {SCREENS.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => go(i)}
            aria-label={`Show ${s.title.toLowerCase()}`}
            aria-current={i === shown}
            className="grid h-8 w-8 place-items-center"
          >
            <span className={`block h-2 rounded-full transition-[width,background-color] duration-300 ${i === shown ? 'w-6 bg-gain' : 'w-2 bg-raised'}`} />
          </button>
        ))}
      </div>
    </div>
  );
}

/** A phone: bezel, dynamic island and status bar, with the screen below the status bar. */
function Phone({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`relative rounded-[2.75rem] bg-[#1c1c20] p-[0.55rem] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.09),0_50px_100px_-40px_rgb(0_0_0/0.9),0_0_0_1px_rgb(0_0_0/0.6)] ${className}`}
    >
      <div className="@container relative aspect-[390/844] overflow-hidden rounded-[2.25rem] bg-paper">
        <StatusBar />
        {/* 47 of 844 points: where the status bar ends. */}
        <div className="absolute inset-x-0 top-[5.57%] bottom-0">{children}</div>
      </div>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="absolute inset-x-0 top-0 z-10 flex h-[5.57%] items-center justify-between bg-[#2b2a2f] px-[8.5%] pt-[1.2%] text-[3.9cqw] font-semibold text-ink" aria-hidden="true">
      <span className="figures tracking-tight">9:41</span>
      <span className="absolute top-[22%] left-1/2 h-[58%] w-[30%] -translate-x-1/2 rounded-full bg-black" />
      <span className="flex items-center gap-[1.3cqw]">
        <svg viewBox="0 0 18 12" className="h-[2.9cqw] w-auto" fill="currentColor">
          <rect x="0" y="8" width="3" height="4" rx="0.8" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="0.8" />
          <rect x="10" y="3" width="3" height="9" rx="0.8" />
          <rect x="15" y="0" width="3" height="12" rx="0.8" />
        </svg>
        <svg viewBox="0 0 16 12" className="h-[2.9cqw] w-auto" fill="currentColor">
          <path d="M8 2.2c2.4 0 4.6.9 6.3 2.5l1.2-1.3A10.7 10.7 0 0 0 8 .4 10.7 10.7 0 0 0 .5 3.4l1.2 1.3A9 9 0 0 1 8 2.2Zm0 3.6c1.4 0 2.7.5 3.7 1.4l1.2-1.3A7.2 7.2 0 0 0 8 4a7.2 7.2 0 0 0-4.9 1.9l1.2 1.3c1-.9 2.3-1.4 3.7-1.4Zm0 3.6c.5 0 .9.2 1.2.4L8 11.6 6.8 9.8c.3-.2.7-.4 1.2-.4Z" />
        </svg>
        <svg viewBox="0 0 26 12" className="h-[2.9cqw] w-auto">
          <rect x="0.5" y="0.5" width="22" height="11" rx="3.2" fill="none" stroke="currentColor" strokeOpacity="0.4" />
          <rect x="2" y="2" width="15" height="8" rx="1.8" fill="currentColor" />
          <path d="M24 4v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fill="currentColor" fillOpacity="0.4" />
        </svg>
      </span>
    </div>
  );
}
