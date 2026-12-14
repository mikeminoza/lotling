import Image from 'next/image';
import Link from 'next/link';
import { Fragment, type CSSProperties, type ReactNode } from 'react';

import { AppScreens } from '@/components/app-screens';
import { CostumeWall } from '@/components/costume-wall';
import { DayDemo } from '@/components/day-demo';
import { MessageForm } from '@/components/message-form';
import { EquityCurve, LevelStrip, RuleBars } from '@/components/scroll-moments';
import { Container, Footer, Nav, StoreButtons } from '@/components/site-chrome';
import { JsonLd, homeStructuredData, type Answered } from '@/lib/seo';
import { CONTACT_EMAIL, EA_URL, appsOut, appsSoon, prelaunch } from '@/lib/site';

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Screens />
        <TradesIn />
        <Insights />
        <Rules />
        <Levels />
        <Cooldown />
        <Private />
        <Faq />
        <Contact />
        <Closing />
      </main>
      <Footer />
      <JsonLd data={homeStructuredData(FAQ)} />
    </>
  );
}

// ---------------------------------------------------------------------------------------------

/** Which phones it runs on, from which apps are out. There's no browser version. */
function phonesAnswer(): string {
  const [soon] = appsSoon;
  const out = appsOut.map((a) => a.platform);
  const app = 'Lotling is a phone app, for Android and iPhone, with no browser version.';
  if (!soon) return `${app} Get it for either; your account and data are the same on both.`;
  if (out.length === 0) return `${app} Both are coming soon: ask for early access below and you’ll hear the day they’re out.`;
  return `${app} It’s out on ${out[0]} today, and coming soon to ${soon}: ask for early access below and you’ll hear the day it’s out.`;
}

// ---------------------------------------------------------------------------------------------

/** The headline's lines: the first in white, the rest in green. */
const HEADLINE = ['Find your leaks.', 'Keep more of', 'what you make.'];

/** Each line's words, numbered through the whole headline: a word's number is its turn to come into focus. */
const HEADLINE_WORDS = HEADLINE.map((line, i) => {
  const before = HEADLINE.slice(0, i).reduce((count, l) => count + l.split(' ').length, 0);
  return line.split(' ').map((word, j) => ({ word, n: before + j }));
});

/**
 * Turns for leaving: on wide screens, each piece goes out of focus in the order it came in as the
 * page scrolls (`--k`, see the data-leave rules in globals.css).
 */
const leaveTurn = (k: number) => ({ '--k': k }) as CSSProperties;

function Hero() {
  return (
    <section id="top" className="visor-field relative overflow-clip">
      <div className="scanlines pointer-events-none absolute inset-0" aria-hidden="true" />
      <Container className="relative">
        <div className="grid items-center gap-14 pt-14 pb-20 sm:pt-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-10 lg:pt-24 lg:pb-28">
          <div>
            <h1 className="display h1">
              {HEADLINE_WORDS.map((words, i) => (
                <Fragment key={i}>
                  {i > 0 && ' '}
                  <span data-leave="focus" className={`block ${i > 0 ? 'text-gain' : ''}`} style={leaveTurn(i)}>
                    {words.map(({ word, n }, j) => (
                      <Fragment key={n}>
                        {j > 0 && ' '}
                        <span data-intro="word" style={{ '--w': n } as CSSProperties}>
                          {word}
                        </span>
                      </Fragment>
                    ))}
                  </span>
                </Fragment>
              ))}
            </h1>
            <div data-leave="focus" style={leaveTurn(3)}>
              <p data-intro="soft" className="lede mt-7 text-muted" style={{ animationDelay: '480ms' }}>
                Lotling is a free trading journal for your phone. It finds the habits draining your account, like trading on after
                two losses or skipping your stop, and shows what each one costs you in dollars. Its little mascot levels up when you
                follow your rules, not when you get lucky.
              </p>
            </div>
            <div data-leave="focus" style={leaveTurn(4)}>
              <div data-intro="soft" className="mt-9" style={{ animationDelay: '580ms' }}>
                <StoreButtons />
              </div>
            </div>
            <div data-leave="focus" style={leaveTurn(5)}>
              <p data-intro="soft" className="mt-5 text-sm text-muted" style={{ animationDelay: '660ms' }}>
                Free, with no ads. Syncs with MetaTrader 5 and imports from any broker.
              </p>
            </div>
          </div>
          <div data-leave="card" className="mx-auto w-full max-w-[30rem] lg:mr-0">
            <DayDemo />
          </div>
        </div>
      </Container>
    </section>
  );
}

// ---------------------------------------------------------------------------------------------

function SectionHead({ title, children, tone = 'dark' }: { title: string; children?: ReactNode; tone?: 'dark' | 'light' }) {
  return (
    <div className="max-w-[44rem]">
      <h2 data-reveal="mask" className="display h2">
        {title}
      </h2>
      {children && (
        <p data-reveal className={`lede mt-5 ${tone === 'dark' ? 'text-muted' : 'text-outline/70'}`}>
          {children}
        </p>
      )}
    </div>
  );
}

function Screens() {
  return (
    <section id="app" className="py-24 sm:py-32 lg:pb-16">
      <Container>
        <SectionHead title="Take a look inside">
          Real screens from the app, not mockups. They show the sample trades you can load with one tap, so you can try every
          screen before adding your own.
        </SectionHead>
        <div className="mt-14 lg:mt-4">
          <AppScreens />
        </div>
      </Container>
    </section>
  );
}

function TradesIn() {
  return (
    <section id="sync" className="border-t border-rule py-24 sm:py-32">
      <Container>
        <SectionHead title="Your journal fills itself in">
          Connect MetaTrader 5 once and every closed trade shows up on its own. Any other broker imports from a file, typing a
          trade takes seconds, and nothing is ever added twice.
        </SectionHead>

        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <ChartMock />
            <h3 data-reveal className="h3 mt-8">
              MetaTrader 5, automatically
            </h3>
            <p data-reveal className="mt-3 max-w-[34rem] text-muted">
              Put the Lotling EA on any chart and type the code it shows into the app. Closed positions arrive within about 30
              seconds, with your broker’s own profit, commission and swap.
            </p>
            <p data-reveal className="mt-3 max-w-[34rem] text-muted">It only reads closed positions. It never places, changes or closes a trade.</p>
            {!prelaunch && (
              <a href={EA_URL} download className="mt-5 inline-flex font-semibold text-gain underline-offset-4 hover:underline">
                Download the EA for MT5 desktop
              </a>
            )}
          </div>

          <div className="grid content-start gap-10 lg:border-l lg:border-rule lg:pl-16">
            <div data-reveal>
              <h3 className="h3">Any broker’s export</h3>
              <p className="mt-3 text-muted">
                Import a CSV, an Excel file or MT5’s history report, or paste rows straight from a spreadsheet. Columns are matched
                by name, and trades you already have are skipped.
              </p>
            </div>
            <div data-reveal>
              <h3 className="h3">Or type it in</h3>
              <p className="mt-3 text-muted">
                Symbol, side, entry, exit, size and stop. P&amp;L and R update as you type, and a symbol you’ve traded before
                starts with its usual size and fees.
              </p>
            </div>
            <div data-reveal>
              <h3 className="h3">Works offline</h3>
              <p className="mt-3 text-muted">
                Everything saves on your phone first and uploads when you’re back online, in the order you made it.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** A MetaTrader chart with the EA waiting for its code, as it really appears. */
function ChartMock() {
  const candles = [
    [40, 62, 48, 70], [52, 58, 44, 66], [46, 54, 38, 60], [50, 44, 40, 58], [42, 50, 36, 54], [48, 40, 34, 52],
    [38, 46, 32, 50], [44, 36, 30, 48], [34, 42, 28, 46], [40, 30, 24, 44], [28, 36, 22, 40], [34, 26, 20, 38],
    [24, 32, 18, 36], [30, 22, 16, 34], [20, 28, 14, 30], [26, 18, 12, 30],
  ];
  return (
    <div data-reveal className="overflow-hidden rounded-xl border border-rule bg-[#0d0f12] shadow-2xl shadow-black/40" aria-hidden="true">
      <div className="flex items-center gap-2 border-b border-rule bg-[#16181c] px-3 py-2 text-xs text-muted" style={{ fontFamily: 'Tahoma, Verdana, sans-serif' }}>
        <span className="h-2.5 w-2.5 rounded-full bg-[#3a3d44]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#3a3d44]" />
        <span className="ml-2">EURUSD, H1</span>
      </div>
      <div className="relative aspect-[16/8]" style={{ fontFamily: 'Tahoma, Verdana, sans-serif' }}>
        <svg viewBox="0 0 400 200" preserveAspectRatio="none" className="absolute inset-0 h-full w-full opacity-30">
          {candles.map(([open, close, low, high], i) => {
            const x = 24 + i * 23;
            const up = close < open;
            const color = up ? '#2FD27F' : '#F2566B';
            const y = (v: number) => 30 + v * 2.2;
            return (
              <g key={i}>
                <line x1={x} x2={x} y1={y(low)} y2={y(high)} stroke={color} strokeWidth={1} />
                <rect x={x - 5} y={y(Math.min(open, close))} width={10} height={Math.max(2, Math.abs(close - open) * 2.2)} fill={color} />
              </g>
            );
          })}
        </svg>
        <p className="absolute top-2 left-3 text-[0.7rem] text-[#c9ccd3]">Lotling: waiting for the code to be typed into the app.</p>
        <div className="absolute inset-0 bg-[radial-gradient(closest-side,rgb(13_15_18/0.95)_55%,transparent)]" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <p className="text-[clamp(1.6rem,4vw,2.4rem)] font-bold tracking-[0.08em] text-[#7DFFC0]">K7P2-QX9M</p>
          <p className="mt-2 px-4 text-[0.72rem] text-[#e4e6ea]">Enter this code in Lotling: Account &gt; Connect MetaTrader 5</p>
          <p className="mt-1 px-4 text-[0.65rem] text-[#9a9ea8]">Codes last 15 minutes. This EA never places trades.</p>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------

const FINDINGS = [
  {
    good: false,
    title: 'After 2 losses in a row, your next trades lose',
    detail: 'They average −$38.40 a trade over 14 trades, against +$22.10 the rest of the time.',
    action: 'A break after the 2nd loss of the day would have saved $537.60.',
  },
  {
    good: false,
    title: 'Losses without a stop run 2.3× bigger',
    detail: '11 losing trades had no stop. They lost $142.00 on average, against $61.70 with one.',
    action: 'Put a stop on every trade, even a wide one.',
  },
  {
    good: true,
    title: '“Breakout” is your best setup',
    detail: '+$1,846.20 over 22 trades, winning 64% of them.',
    action: 'Give it your full size, and trade smaller on the setups that don’t pay.',
  },
];

function Insights() {
  return (
    <section id="insights" className="border-t border-rule py-24 sm:py-32">
      <Container>
        <SectionHead title="Plain answers, not more charts">
          Lotling spots the habits behind your results, puts a dollar figure on each one, and gives you one thing to try next.
          Your first findings arrive after just 10 trades.
        </SectionHead>
        <div className="mt-14 grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <div data-reveal>
            <EquityCurve />
          </div>
          <ul className="divide-y divide-rule">
            {FINDINGS.map((f) => (
              <li key={f.title} data-reveal className="py-6 first:pt-0">
                <p className={`text-sm font-medium ${f.good ? 'text-gain' : 'text-loss'}`}>{f.good ? 'Working for you' : 'Costing you'}</p>
                <p className="h3 mt-1.5">{f.title}</p>
                <p className="figures mt-2 text-muted">{f.detail}</p>
                <p className="figures mt-2 font-medium text-ink">{f.action}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

function Rules() {
  return (
    <section className="border-t border-rule py-24 sm:py-32">
      <Container className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHead title="See what your rules would have saved">
            Your weekly and monthly report cards replay your trades as if you’d followed your own rules, and grade your discipline
            from A to F. In this sample month, sticking to them would have kept $1,104.90. Share any card as a picture, with or
            without your dollar amounts.
          </SectionHead>
          <div className="mt-10 flex items-center gap-4">
            <span data-reveal="pop" className="display grid h-16 w-16 place-items-center rounded-2xl bg-gain text-3xl text-paper">
              B
            </span>
            <p className="max-w-[20rem] text-muted">Discipline this week: stops on every trade, one day past the loss limit.</p>
          </div>
        </div>
        <RuleBars />
      </Container>
    </section>
  );
}

// ---------------------------------------------------------------------------------------------

const XP = [
  ['+10', 'A pre-market plan in the journal'],
  ['+10', 'An end-of-day review'],
  ['+5', 'A day with every trade tagged with its setup'],
  ['+5', 'A day inside your loss limit'],
  ['+20', 'A green week'],
  ['+50', 'Each weekly challenge, and each badge'],
  ['0', 'Trading more often'],
  ['0', 'Taken away when you lose'],
] as const;

function Levels() {
  return (
    <section id="levels" data-reveal="widen" className="on-helmet bg-helmet py-24 text-outline sm:py-32">
      <Container>
        <SectionHead tone="light" title="Level up on discipline, not luck">
          A journal only works if you keep it, so Lotling makes keeping it fun. Plans, reviews, tagged setups and days inside your
          loss limit earn XP. Your mascot’s sprout grows into a flower on the way from Rookie to Legend, and its rank ring changes
          from Iron to a slowly turning rainbow.
        </SectionHead>

        <div className="mt-16">
          <LevelStrip />
        </div>

        <div className="mt-24 grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <h3 className="h3">What earns XP</h3>
            <dl className="mt-5 divide-y divide-outline/10 border-y border-outline/10">
              {XP.map(([xp, what]) => (
                <div key={what} data-reveal className="flex items-baseline gap-5 py-3">
                  <dt className={`figures w-12 shrink-0 text-right font-semibold ${xp === '0' ? 'text-outline/40' : 'text-accent'}`}>{xp}</dt>
                  <dd>{what}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3 className="h3">Three challenges every Monday</h3>
            <p className="mt-3 text-outline/70">
              Picked from where last week was weakest, each with the reason: “Picked for you: 3 of 8 trades last week had no stop.”
            </p>
            <ul className="mt-6 space-y-3">
              {[
                ['Stop on every trade', 'At least 3 trades', true],
                ['Plan ahead', 'A pre-market plan on 3 days', true],
                ['No tilt', 'Never 3 losses in a row on one day', false],
              ].map(([name, detail, done]) => (
                <li key={name as string} data-reveal className="flex items-center gap-4 rounded-2xl bg-white px-4 py-3.5 shadow-[0_1px_0_rgb(21_21_26/0.06)]">
                  <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full ${done ? 'bg-accent text-white' : 'border-2 border-outline/15'}`} aria-hidden="true">
                    {done && <CheckIcon />}
                  </span>
                  <span>
                    <span className="block font-semibold">{name}</span>
                    <span className="block text-sm text-outline/60">{detail}</span>
                  </span>
                  <span className="figures ml-auto text-sm font-semibold text-accent">+50 XP</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-28">
          <SectionHead tone="light" title="20 costumes, each with its own move">
            New ones unlock as you level up, and three come with badges. Pick one to try it on.
          </SectionHead>
          <div className="mt-12">
            <CostumeWall />
          </div>
        </div>
      </Container>
    </section>
  );
}

// ---------------------------------------------------------------------------------------------

const BOARD = [
  { name: 'Maya', head: 'wizard', done: 3, grade: 'A', streak: 12 },
  { name: 'You', head: 'hoodie', done: 2, grade: 'A', streak: 9, you: true },
  { name: 'Jordan', head: 'ninja', done: 2, grade: 'B', streak: 4 },
  { name: 'Sam', head: 'pirate', done: 1, grade: 'C', streak: 2 },
];

function Cooldown() {
  return (
    <section id="buddies" className="py-24 sm:py-32">
      <Container className="grid gap-20 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHead title="Three losses in a row? It takes a nap.">
            That’s when revenge trades happen, so Lotling steps in. A 15-minute cooldown starts on its own, and crossing your daily
            loss limit ends the day. Anything you trade during the break is tagged, so you can see what it cost.
          </SectionHead>
          <div className="mt-10 flex items-end gap-6">
            <Image data-reveal="pop" src="/mascot/hero-sleepy.svg" alt="The mascot napping during a cooldown" width={120} height={188} className="h-auto w-32" />
            <div className="mb-8 space-y-2">
              <p className="figures w-fit rounded-full bg-warn/15 px-3.5 py-1.5 text-sm font-semibold text-warn">Cooldown, 14:59 left</p>
              <p className="max-w-[16rem] text-sm text-muted">Your phone gets a notification the moment the third loss is saved.</p>
            </div>
          </div>
        </div>

        <div>
          <SectionHead title="Keep each other honest">
            Add a friend with an invite link and you’ll see each other’s week: challenges done, discipline grade and streak.
            Never anyone’s money.
          </SectionHead>
          <div data-reveal className="mt-10 rounded-[1.6rem] border border-rule bg-surface p-3">
            <p className="px-3 pt-2 pb-3 text-sm text-muted">This week with your buddies</p>
            <ol>
              {BOARD.map((b, i) => (
                <li key={b.name} className={`figures flex items-center gap-3 rounded-2xl px-3 py-2.5 ${b.you ? 'bg-raised' : ''}`}>
                  <span className="w-4 text-center text-sm font-semibold text-muted">{i + 1}</span>
                  <Image src={`/mascot/head-${b.head}.svg`} alt="" width={104} height={104} className="h-10 w-10" />
                  <span className="min-w-0 flex-1 font-semibold">{b.name}</span>
                  <span className="hidden text-sm text-muted sm:inline">{b.done} of 3 challenges</span>
                  <span className="text-sm text-muted sm:hidden">{b.done}/3</span>
                  <span className={`grid h-7 w-7 place-items-center rounded-lg text-sm font-bold ${b.grade === 'A' ? 'bg-gain/15 text-gain' : b.grade === 'B' ? 'bg-ink/10 text-ink' : 'bg-warn/15 text-warn'}`}>
                    {b.grade}
                  </span>
                  <span className="w-16 text-right text-sm text-muted">{b.streak} days</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Private() {
  const items = [
    ['No ads, no trackers', 'No ad or analytics tools, and your data is never sold. Lotling only counts the days the app is opened.'],
    ['Locked to you', 'Face ID or your fingerprint on your phone. Nobody else reads your trades, unless you ask for a copy of your data.'],
    ['Read-only MT5', 'The EA only reads closed positions. It can’t place, change or close a trade.'],
    ['Delete it any time', 'Remove your account and everything in it from the app.'],
  ];
  return (
    <section className="border-t border-rule py-20">
      <Container>
        <h2 data-reveal="mask" className="display text-[clamp(1.6rem,2.6vw,2.2rem)]">
          Your journal stays yours
        </h2>
        <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(([title, text], i) => (
            <div key={title} data-reveal style={{ '--i': i } as CSSProperties}>
              <dt className="font-semibold">{title}</dt>
              <dd className="mt-1.5 text-muted">{text}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

// ---------------------------------------------------------------------------------------------

/**
 * The questions, as plain text for the structured data search engines read, with `rich` where the
 * page shows the answer with a link.
 */
const FAQ: (Answered & { rich?: ReactNode })[] = [
  { q: 'Is Lotling free?', a: 'Yes. Everything on this page is free to use, with no ads.' },
  {
    q: 'What is a trading journal, and why keep one?',
    a: 'A record of every trade: what you traded, why, and how it went. Reading it back is how you find the habits that cost you, like trading on after losses or without a stop. Lotling keeps the record for you and points those habits out.',
  },
  {
    q: 'How is it different from a spreadsheet?',
    a: 'A spreadsheet only knows what you type into it. Lotling fills itself in from MetaTrader 5 or your broker’s export, works out which habits cost you money, starts a cooldown after three losses in a row, and gives you a reason to open it every day.',
  },
  {
    q: 'Does Lotling tell me what to trade?',
    a: 'No. It gives no signals, tips or advice. Everything it says comes from your own closed trades: which habits made you money and which cost you.',
  },
  {
    q: 'Do I need to connect a broker?',
    a: 'No. You can type trades in or import a file. Connecting MetaTrader 5 just saves you the typing.',
  },
  {
    q: 'Which brokers work?',
    a: 'Any broker on MetaTrader 5 syncs automatically through the EA on MT5 desktop, or imports from MT5’s history report. Every other broker works through its CSV or Excel export.',
  },
  {
    q: 'Does it work with MetaTrader 4?',
    a: 'Not automatically: the EA is for MetaTrader 5. MT4 trades come in like any other broker’s, from an export saved as CSV or Excel, or rows pasted from a spreadsheet.',
  },
  {
    q: 'Can the EA touch my trades?',
    a: 'No. It only reads positions after they close and sends them to your Lotling account. It never places, changes or closes a trade, and you can remove it from the chart any time.',
  },
  {
    q: 'Does it work for forex, futures, options and crypto?',
    a: 'Yes. Forex, CFDs and anything else traded on MetaTrader 5 come in with the broker’s own profit, commission and swap. Trades you type or import have a multiplier: 1 for shares and crypto, 100 for US equity options, and the point value for futures, like 50 for ES.',
  },
  { q: 'Does it work on Android and iPhone?', a: phonesAnswer() },
  {
    q: 'How do I delete my account?',
    a: 'In the app, open Account and choose Delete account. Your trades, journal and profile go with it. If you can’t get in, ask for it to be deleted on the Delete account page.',
    rich: (
      <>
        In the app, open Account and choose Delete account. Your trades, journal and profile go with it. Can’t get in?{' '}
        <Link className="text-gain underline-offset-4 hover:underline" href="/delete-account">
          Ask for it to be deleted
        </Link>
        .
      </>
    ),
  },
];

function Faq() {
  return (
    <section id="faq" className="border-t border-rule py-24 sm:py-32">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <h2 data-reveal="mask" className="display h2">
          Questions
        </h2>
        <div className="divide-y divide-rule border-y border-rule">
          {FAQ.map(({ q, a, rich }) => (
            <details key={q} data-reveal className="group">
              <summary className="flex items-center justify-between gap-6 py-5 text-lg font-semibold">
                {q}
                <span className="plus grid h-8 w-8 shrink-0 place-items-center rounded-full bg-raised text-muted group-hover:text-ink" aria-hidden="true">
                  <svg width="12" height="12" viewBox="0 0 12 12">
                    <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <p className="max-w-[40rem] pb-6 text-muted">{rich ?? a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 border-t border-rule py-24 sm:py-32">
      <Container className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div>
          <h2 data-reveal="mask" className="display h2">
            Talk to the person who builds it
          </h2>
          <p className="lede mt-5 text-muted">
            Questions, ideas and problems go straight to the one person who makes Lotling, and every message is read. Ideas from
            traders shape what gets built next.
          </p>
          {prelaunch && (
            <p className="mt-5 text-muted">
              Not out yet? Choose Early access and leave your email. You’ll hear the day it’s ready.
            </p>
          )}
          {CONTACT_EMAIL && (
            <p className="mt-5 text-muted">
              Or email{' '}
              <a className="font-medium text-ink underline-offset-4 hover:underline" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          )}
          <Image src="/mascot/hero-think.svg" alt="" width={120} height={188} className="mt-10 hidden h-auto w-28 lg:block" />
        </div>
        <div id="early-access" data-reveal className="scroll-mt-24">
          <MessageForm early={appsSoon.length > 0} soon={appsSoon.length > 0 ? appsSoon.join(' and ') : undefined} />
        </div>
      </Container>
    </section>
  );
}

function Closing() {
  return (
    <section className="visor-field relative overflow-clip border-t border-rule">
      <Container className="flex flex-col items-center py-24 text-center sm:py-32">
        <div data-reveal="pop">
          <Image src="/mascot/hero-wink.svg" alt="" width={120} height={188} className="breathe h-auto w-36" />
        </div>
        <h2 data-reveal="mask" className="display h2 mt-6 max-w-[40rem]">
          Start the journal you’ll actually keep
        </h2>
        <p className="lede mt-5 text-muted">Free, with no ads. Bring in today’s trades, write two lines of review, and watch your sprout grow.</p>
        <div className="mt-9">
          <StoreButtons center />
        </div>
      </Container>
    </section>
  );
}

// ---------------------------------------------------------------------------------------------

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M3 7.4 5.8 10 11 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
