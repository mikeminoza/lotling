/**
 * The sample days the hero plays, and the money format the app uses (a true minus sign, cents
 * always shown). The moods and lines follow the app's own rules (moodFor in src/lib/game.ts and
 * the lines in src/lib/quips.ts).
 */

export const GOAL = 300;
export const LIMIT = 250;
/** Losses in a row that start a cooldown. */
export const TILT_AT = 3;

const MINUS = '−';
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 });

export function formatMoney(n: number): string {
  return (n < 0 ? MINUS : '') + money.format(Math.abs(n));
}

export function formatSigned(n: number): string {
  return (n > 0 ? '+' : n < 0 ? MINUS : '') + money.format(Math.abs(n));
}

export interface DemoTrade {
  id: string;
  symbol: string;
  side: 'Long' | 'Short';
  net: number;
  r: number;
}

export type ScenarioId = 'green' | 'red' | 'tilt';

export interface Scenario {
  id: ScenarioId;
  label: string;
  trades: DemoTrade[];
}

export const SCENARIOS: Scenario[] = [
  {
    id: 'green',
    label: 'Green day',
    trades: [
      { id: 'g1', symbol: 'EURUSD', side: 'Long', net: 84.2, r: 1.2 },
      { id: 'g2', symbol: 'XAUUSD', side: 'Short', net: -42.5, r: -0.6 },
      { id: 'g3', symbol: 'NAS100', side: 'Long', net: 156, r: 2.1 },
      { id: 'g4', symbol: 'GBPJPY', side: 'Long', net: 109.8, r: 1.5 },
    ],
  },
  {
    id: 'red',
    label: 'Red day',
    trades: [
      { id: 'r1', symbol: 'XAUUSD', side: 'Long', net: -64, r: -1 },
      { id: 'r2', symbol: 'EURUSD', side: 'Short', net: 38.4, r: 0.6 },
      { id: 'r3', symbol: 'NAS100', side: 'Short', net: -97.2, r: -1 },
      { id: 'r4', symbol: 'GBPJPY', side: 'Long', net: -55, r: -0.8 },
    ],
  },
  {
    id: 'tilt',
    label: 'Tilt',
    trades: [
      { id: 't1', symbol: 'EURUSD', side: 'Long', net: -40.1, r: -0.7 },
      { id: 't2', symbol: 'EURUSD', side: 'Long', net: -58.3, r: -1 },
      { id: 't3', symbol: 'XAUUSD', side: 'Short', net: -71.6, r: -1 },
    ],
  },
];

export type Mood = 'plan' | 'happy' | 'excited' | 'focused' | 'worried' | 'nap' | 'review';

/** The drawing for each mood, from public/mascot. */
export const MOOD_ART: Record<Mood, string> = {
  plan: '/mascot/hero-think.svg',
  happy: '/mascot/hero-happy.svg',
  excited: '/mascot/hero-excited.svg',
  focused: '/mascot/hero-focused.svg',
  worried: '/mascot/hero-worried.svg',
  nap: '/mascot/hero-sleepy.svg',
  review: '/mascot/hero-calm.svg',
};

export const LINES: Record<Mood, string> = {
  plan: 'Morning! Write a quick plan before the open?',
  happy: 'Green day. Nice and steady.',
  excited: 'Daily goal hit! Protect the win and call it a day?',
  focused: 'Red day. Stick to the plan, not the P&L.',
  worried: '3 losses in a row. Step away for a bit?',
  nap: 'Rough run, so I’m napping for 15 minutes. Join me? No trades till I wake up.',
  review: 'Trades are in. Two lines of review?',
};

/** How the day stands after the first `count` trades. */
export function standing(trades: DemoTrade[], count: number) {
  const shown = trades.slice(0, count);
  const net = shown.reduce((sum, t) => sum + t.net, 0);
  let run = 0;
  for (const t of shown) run = t.net < 0 ? run + 1 : 0;
  const mood: Mood = count === 0 ? 'plan' : run >= TILT_AT ? 'worried' : net >= GOAL ? 'excited' : net > 0 ? 'happy' : 'focused';
  return { net, run, mood, shown };
}
