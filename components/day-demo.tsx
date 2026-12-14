'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

import { GOAL, LIMIT, LINES, MOOD_ART, SCENARIOS, formatMoney, formatSigned, standing, type Mood } from '@/lib/demo';

gsap.registerPlugin(useGSAP);

/** What happens once a day's trades are all in. */
type Phase = 'trading' | 'nap' | 'review';

const FIRST_TRADE_MS = 2400;
const NEXT_TRADE_MS = 1700;
const AFTER_LAST_MS = 1500;
const HOLD_MS = 4200;
const NAP_MS = 6500;
const NAP_SECONDS = 15 * 60;

const MOODS = Object.keys(MOOD_ART) as Mood[];

/**
 * A trading day playing out: trades arrive, the Today card moves between the loss limit and the
 * goal, and the mascot's face and line follow, as in the app. It cycles through a green day, a red
 * day and a tilt that ends in a cooldown nap. Pausing (or scrolling away) stops it.
 */
export function DayDemo() {
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<Phase>('trading');
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const [napLeft, setNapLeft] = useState(NAP_SECONDS);

  const root = useRef<HTMLDivElement>(null);
  const figure = useRef<HTMLSpanElement>(null);
  const shownNet = useRef(0);

  const scenario = SCENARIOS[index];
  const { net, mood: tradeMood, shown } = standing(scenario.trades, count);
  const mood: Mood = phase === 'nap' ? 'nap' : phase === 'review' ? 'review' : tradeMood;
  const running = !paused && visible;
  const last = count === scenario.trades.length;

  // Only run while on screen.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The day's script: the next trade, then what follows the last one, then the next day.
  useEffect(() => {
    if (!running) return;
    let delay: number;
    let step: () => void;
    if (!last) {
      if (tradeMood === 'worried') return;
      delay = count === 0 ? FIRST_TRADE_MS : NEXT_TRADE_MS;
      step = () => setCount((c) => c + 1);
    } else if (phase === 'trading' && tradeMood === 'worried') {
      delay = AFTER_LAST_MS;
      step = () => {
        setNapLeft(NAP_SECONDS);
        setPhase('nap');
      };
    } else if (phase === 'trading' && tradeMood === 'focused') {
      delay = AFTER_LAST_MS;
      step = () => setPhase('review');
    } else {
      delay = phase === 'nap' ? NAP_MS : HOLD_MS;
      step = () => play((index + 1) % SCENARIOS.length);
    }
    const timer = window.setTimeout(step, delay);
    return () => window.clearTimeout(timer);
  }, [running, count, last, phase, tradeMood, index]);

  // The cooldown counts down while the mascot naps.
  useEffect(() => {
    if (phase !== 'nap' || !running) return;
    const timer = window.setInterval(() => setNapLeft((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [phase, running]);

  function play(next: number) {
    setIndex(next);
    setCount(0);
    setPhase('trading');
  }

  const { contextSafe } = useGSAP({ scope: root });

  // The figure counts to the new total; the newest trade slides in.
  useGSAP(
    () => {
      const el = figure.current;
      if (!el) return;
      const from = { v: shownNet.current };
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      gsap.to(from, {
        v: net,
        duration: reduce ? 0 : 0.7,
        ease: 'power3.out',
        onUpdate: () => {
          el.textContent = formatSigned(Math.round(from.v * 100) / 100);
        },
        onComplete: () => {
          shownNet.current = net;
        },
      });
      if (count > 0) {
        gsap.fromTo(
          '[data-row]:first-child',
          { y: reduce ? 0 : -14, opacity: 0 },
          { y: 0, opacity: 1, duration: reduce ? 0.2 : 0.45, ease: 'power3.out' },
        );
      }
    },
    { scope: root, dependencies: [index, count] },
  );

  // The mascot hops a little when its mood changes, and its line pops in.
  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      gsap.fromTo('[data-hop]', { y: 0, scale: 0.95 }, { keyframes: [{ y: -10, scale: 1.02, duration: 0.18, ease: 'power2.out' }, { y: 0, scale: 1, duration: 0.42, ease: 'bounce.out' }] });
      gsap.fromTo('[data-bubble]', { opacity: 0, y: 8, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: 'back.out(2)' });
    },
    { scope: root, dependencies: [mood] },
  );

  const pick = contextSafe((i: number) => play(i));

  // Where today sits between the loss limit (0%) and the goal (100%).
  const span = GOAL + LIMIT;
  const zero = LIMIT / span;
  const at = Math.min(1, Math.max(0, (net + LIMIT) / span));
  const tone = net > 0 ? 'text-gain' : net < 0 ? 'text-loss' : 'text-ink';
  const minutes = Math.floor(napLeft / 60);
  const seconds = String(napLeft % 60).padStart(2, '0');

  return (
    <div ref={root} data-paused={!running} className="relative" aria-label="A sample trading day in Lotling" role="group">
      {/* The mascot stands on the card's top edge; its line sits beside its helmet. */}
      <div className="relative z-10 flex items-start gap-1 pl-1 sm:pl-5">
        <div data-intro="mascot" className="shrink-0">
          <div data-hop className="w-[9.5rem] sm:w-[12rem]">
            <div className="breathe relative aspect-[120/188]">
              {MOODS.map((m) => (
                <Image key={m} src={MOOD_ART[m]} alt="" width={120} height={188} priority={m === 'plan'} className="mood" data-on={m === mood} />
              ))}
            </div>
          </div>
        </div>
        {/* Level with the helmet: about a third of the way down the drawing. */}
        <div className="mt-[4.4rem] min-w-0 max-w-[17rem] sm:mt-[5.8rem]" data-intro="after">
          <p data-bubble className="bubble" aria-live="off">
            {LINES[mood]}
          </p>
        </div>
      </div>

      <div data-intro="card" className="relative -mt-7 rounded-[1.6rem] border border-rule bg-surface/90 p-5 shadow-[0_40px_120px_-40px_rgb(47_210_127_/_0.35)] backdrop-blur sm:p-6">
        <div className="flex items-center justify-between gap-3 text-sm text-muted">
          <span className="font-medium">Today</span>
          {phase === 'nap' ? (
            <span className="figures rounded-full bg-warn/15 px-3 py-1 font-semibold text-warn">
              Cooldown, {minutes}:{seconds} left
            </span>
          ) : (
            <span className="figures">{count === 1 ? '1 trade' : `${count} trades`}</span>
          )}
        </div>

        <p className={`figures mt-1 text-[2.75rem] leading-tight font-semibold tracking-tight sm:text-5xl ${tone}`}>
          <span ref={figure}>{formatSigned(0)}</span>
        </p>

        {/* Loss limit to goal, filled from zero. */}
        <div className="mt-4" aria-hidden="true">
          <div className="relative h-2.5 overflow-hidden rounded-full bg-raised">
            <div
              className="absolute inset-y-0 origin-right bg-loss transition-transform duration-700 ease-(--ease-out-quart)"
              style={{ left: 0, width: `${zero * 100}%`, transform: `scaleX(${net < 0 ? Math.min(1, -net / LIMIT) : 0})` }}
            />
            <div
              className="absolute inset-y-0 origin-left bg-gain transition-transform duration-700 ease-(--ease-out-quart)"
              style={{ left: `${zero * 100}%`, width: `${(1 - zero) * 100}%`, transform: `scaleX(${net > 0 ? Math.min(1, net / GOAL) : 0})` }}
            />
            <div className="absolute inset-y-0 w-px bg-dim" style={{ left: `${zero * 100}%` }} />
          </div>
          <div className="relative h-0">
            <div className="absolute -top-[0.95rem] w-full transition-transform duration-700 ease-(--ease-out-quart)" style={{ transform: `translateX(${at * 100}%)` }}>
              <span className="block h-4 w-4 -translate-x-1/2 rounded-full border-[3px] border-paper bg-ink" />
            </div>
          </div>
          <div className="figures mt-2.5 flex justify-between text-xs text-muted">
            <span>{formatMoney(-LIMIT)} limit</span>
            <span>{formatSigned(GOAL)} goal</span>
          </div>
        </div>

        <ul className="mt-5 min-h-[12.5rem] divide-y divide-rule border-t border-rule">
          {shown.length === 0 && <li className="py-4 text-sm text-muted">No trades yet. The plan comes first.</li>}
          {[...shown].reverse().map((t) => (
            <li key={t.id} data-row className="figures flex items-center gap-3 py-3 text-[0.9375rem]">
              <span className="w-[4.6rem] font-semibold">{t.symbol}</span>
              <span className="rounded-full bg-raised px-2 py-0.5 text-xs text-muted">{t.side}</span>
              <span className="text-xs text-muted">{(t.r > 0 ? '+' : '−') + Math.abs(t.r).toFixed(1)}R</span>
              <span className={`ml-auto font-semibold ${t.net > 0 ? 'text-gain' : 'text-loss'}`}>{formatSigned(t.net)}</span>
            </li>
          ))}
        </ul>
      </div>

      <div data-intro="after" className="mt-4 flex flex-wrap items-center gap-2" style={{ animationDelay: '1.77s' }}>
        <div className="flex rounded-full bg-surface p-1" role="group" aria-label="Pick a day">
          {SCENARIOS.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => pick(i)}
              aria-pressed={i === index}
              className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${i === index ? 'bg-raised text-ink' : 'text-muted hover:text-ink'}`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="ml-auto inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm text-muted transition-colors hover:text-ink"
        >
          {paused ? <PlayIcon /> : <PauseIcon />}
          {paused ? 'Play' : 'Pause'}
        </button>
      </div>
    </div>
  );
}

function PauseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <rect x="2.5" y="2" width="3" height="10" rx="1" fill="currentColor" />
      <rect x="8.5" y="2" width="3" height="10" rx="1" fill="currentColor" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M3.5 2.2v9.6a.7.7 0 0 0 1.06.6l7.7-4.8a.7.7 0 0 0 0-1.2l-7.7-4.8a.7.7 0 0 0-1.06.6Z" fill="currentColor" />
    </svg>
  );
}
