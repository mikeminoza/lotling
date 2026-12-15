'use client';

import Image from 'next/image';
import { useRef, useState, type PointerEvent } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

import { RANKS } from '@/lib/costumes';
import { formatSigned } from '@/lib/demo';

gsap.registerPlugin(useGSAP);

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Runs `enter` once, when the top of `el` comes up past 78% of the screen's height: straight away
 * with reduced motion, or if the page opens already scrolled past it. The browser's own
 * IntersectionObserver does the watching, so no scroll plugin has to load. Returns a function that
 * stops watching.
 */
function onceInView(el: Element, enter: (reduce: boolean) => void): () => void {
  if (reduced()) {
    enter(true);
    return () => {};
  }
  const watch = new IntersectionObserver(
    ([entry]) => {
      // Still below the line: wait. Above the screen already (opened scrolled down): play it now.
      if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
      watch.disconnect();
      enter(false);
    },
    { rootMargin: '0px 0px -22% 0px' },
  );
  watch.observe(el);
  return () => watch.disconnect();
}

// ---------------------------------------------------------------------------------------------
// Equity curve

const DAYS = 64;
const FINAL = 2418.6;

/** 64 trading days of running P&L ending at +$2,418.60: a seeded walk, so the server and the browser agree. */
const EQUITY: number[] = (() => {
  let seed = 11;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const walk = [0];
  for (let i = 0; i < DAYS; i++) walk.push(walk[i] + (rand() - 0.4) * 150);
  const k = FINAL / walk[DAYS];
  return walk.map((v) => Math.round(v * k * 100) / 100);
})();

const W = 600;
const H = 220;
const PAD = 8;
const lo = Math.min(...EQUITY);
const hi = Math.max(...EQUITY);
const xAt = (i: number) => PAD + (i / DAYS) * (W - PAD * 2);
const yAt = (v: number) => PAD + (1 - (v - lo) / (hi - lo)) * (H - PAD * 2);
const LINE = EQUITY.map((v, i) => `${i ? 'L' : 'M'}${xAt(i).toFixed(1)} ${yAt(v).toFixed(1)}`).join(' ');
const AREA = `${LINE} L${xAt(DAYS)} ${H} L${xAt(0)} ${H} Z`;

export function EquityCurve() {
  const ref = useRef<HTMLDivElement>(null);
  const total = useRef<HTMLSpanElement>(null);
  const [at, setAt] = useState<number | null>(null);

  useGSAP(
    (_, contextSafe) => {
      const el = ref.current;
      if (!el) return;
      gsap.set('[data-line]', { strokeDashoffset: 1 });
      gsap.set('[data-area]', { opacity: 0 });
      if (total.current) total.current.textContent = formatSigned(0);
      return onceInView(el, contextSafe!((reduce: boolean) => {
        const d = reduce ? 0 : 1;
        const n = { v: 0 };
        gsap
          .timeline()
          .to('[data-line]', { strokeDashoffset: 0, duration: 1.8 * d, ease: 'power2.inOut' })
          .to('[data-area]', { opacity: 1, duration: 0.8 * d }, '-=0.7')
          .to(n, { v: FINAL, duration: 1.8 * d, ease: 'power2.inOut', onUpdate: () => total.current && (total.current.textContent = formatSigned(Math.round(n.v * 100) / 100)) }, 0);
      }));
    },
    { scope: ref },
  );

  // Press and drag (or hover) to read any day's total, as on the app's Overview.
  function scrub(e: PointerEvent<SVGSVGElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * W;
    setAt(Math.max(0, Math.min(DAYS, Math.round(((x - PAD) / (W - PAD * 2)) * DAYS))));
  }

  const value = at === null ? null : EQUITY[at];

  return (
    <div ref={ref} className="rounded-[1.6rem] border border-rule bg-surface p-6">
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-sm text-muted">{at === null ? 'Net P&L, last 90 days' : `Trading day ${at} of ${DAYS}`}</p>
        <p className="text-sm text-muted">64 trades</p>
      </div>
      <p className="figures mt-1 text-4xl font-semibold tracking-tight text-gain">
        {value === null ? <span ref={total}>{formatSigned(FINAL)}</span> : <span className={value < 0 ? 'text-loss' : ''}>{formatSigned(value)}</span>}
      </p>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-5 block h-auto w-full touch-none select-none"
        onPointerMove={scrub}
        onPointerDown={scrub}
        onPointerLeave={() => setAt(null)}
        role="img"
        aria-label={`An equity curve rising to ${formatSigned(FINAL)} over 90 days`}
      >
        <defs>
          <linearGradient id="equity-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2FD27F" stopOpacity="0.28" />
            <stop offset="1" stopColor="#2FD27F" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1={PAD} x2={W - PAD} y1={yAt(0)} y2={yAt(0)} stroke="#242428" strokeDasharray="3 5" />
        <path data-area d={AREA} fill="url(#equity-fill)" />
        <path data-line className="draw" d={LINE} pathLength={1} fill="none" stroke="#2FD27F" strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
        {at !== null && (
          <g>
            <line x1={xAt(at)} x2={xAt(at)} y1={0} y2={H} stroke="#8D8D94" strokeOpacity={0.5} />
            <circle cx={xAt(at)} cy={yAt(EQUITY[at])} r={5} fill="#F4F4F5" stroke="#0B0B0C" strokeWidth={2.5} />
          </g>
        )}
      </svg>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------
// If you'd followed your rules (the names are the app's own, from src/lib/simulate.ts)

const RULES = [
  { rule: 'Stop at your loss limit', saved: 412.5, trades: 9 },
  { rule: 'Stop after 3 losses in a row', saved: 286.2, trades: 7 },
  { rule: 'Skip the mistakes', saved: 655.8, trades: 14 },
  { rule: 'Only trade with a stop', saved: 198.4, trades: 5 },
  { rule: 'With every rule followed', saved: 1104.9, trades: 26 },
];
const MOST = Math.max(...RULES.map((r) => r.saved));

export function RuleBars() {
  const ref = useRef<HTMLUListElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const el = ref.current;
      if (!el) return;
      gsap.set('[data-bar]', { scaleX: 0 });
      return onceInView(el, contextSafe!((reduce: boolean) => {
        gsap.to('[data-bar]', { scaleX: 1, duration: reduce ? 0 : 1, ease: 'power3.out', stagger: reduce ? 0 : 0.1 });
      }));
    },
    { scope: ref },
  );

  return (
    <ul ref={ref} className="space-y-5">
      {RULES.map((r, i) => {
        const all = i === RULES.length - 1;
        return (
          <li key={r.rule} className={all ? 'border-t border-rule pt-5' : ''}>
            <div className="flex items-baseline justify-between gap-4">
              <span className={all ? 'font-semibold' : ''}>{r.rule}</span>
              <span className="figures shrink-0 font-semibold text-gain">{formatSigned(r.saved)}</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-raised" aria-hidden="true">
              <div data-bar className={`h-full origin-left rounded-full ${all ? 'bg-gain' : 'bg-accent/70'}`} style={{ width: `${(r.saved / MOST) * 100}%` }} />
            </div>
            <p className="figures mt-1.5 text-sm text-muted">Would have kept you out of {r.trades} trades</p>
          </li>
        );
      })}
    </ul>
  );
}

// ---------------------------------------------------------------------------------------------
// Levels: the sprout grows into a flower

export function LevelStrip() {
  const ref = useRef<HTMLOListElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const el = ref.current;
      if (!el) return;
      gsap.set('[data-rise]', { yPercent: 35, opacity: 0 });
      return onceInView(el, contextSafe!((reduce: boolean) => {
        gsap.to('[data-rise]', {
          yPercent: 0,
          opacity: 1,
          duration: reduce ? 0 : 0.8,
          ease: 'back.out(1.6)',
          stagger: reduce ? 0 : 0.12,
        });
      }));
    },
    { scope: ref },
  );

  return (
    <ol ref={ref} className="grid grid-cols-3 gap-x-4 gap-y-10 sm:grid-cols-6">
      {RANKS.map((r) => (
        <li key={r.level} className="flex flex-col items-center text-center">
          <div className="w-full max-w-[8.5rem] overflow-hidden">
            <div data-rise>
              <Image src={`/mascot/level-${r.level}.svg`} alt={`The mascot at level ${r.level}`} width={120} height={188} className="h-auto w-full" />
            </div>
          </div>
          <div className="mt-1 h-1.5 w-12 rounded-full" style={{ background: r.glow }} aria-hidden="true" />
          <p className="mt-3 font-semibold">{r.rank}</p>
          <p className="text-sm text-outline/60">
            Level {r.level}, {r.title}
          </p>
        </li>
      ))}
    </ol>
  );
}
