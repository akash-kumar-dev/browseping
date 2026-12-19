'use client';

import { Coffee, Download, EyeOff, Flame, GitFork, Globe, History, KeyboardOff, Play, Plus, Target, Trash2, Upload, VenetianMask } from 'lucide-react';
import { useMemo, useState } from 'react';
import { duration } from '@/lib/day';
import { LINKS, external } from '@/lib/links';
import { BrowserLogo, Reveal, SiteMark, cx, useBrowser } from './ui';

const RECORDS = [
  ['2026-12-20', 'github.com', 200],
  ['2026-12-20', 'leetcode.com', 180],
  ['2026-12-20', 'coursera.org', 75],
  ['2026-12-20', 'youtube.com', 85],
  ['2026-12-20', 'instagram.com', 60],
] as const;

export function Privacy() {
  return (
    <section id="privacy" className="wrap py-24 md:py-36">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-x-[var(--space)] gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Reveal>
          <h2 className="display text-[clamp(2.1rem,4.6vw,4.4rem)]">Site names and time. That&apos;s it.</h2>
          <p className="mt-6 max-w-[42ch] text-[17px] leading-[1.6] text-ink-2">
            For each site, BrowsePing keeps how long you spent there and when. It&apos;s stored in your browser
            and isn&apos;t sent anywhere. No account, no sign-up.
          </p>
        </Reveal>
        <Reveal delay={120} className="self-end">
          <div className="overflow-hidden rounded-2xl border border-line bg-surface">
            <table className="num w-full text-left text-[14px] sm:text-[15px]">
              <caption className="sr-only">What BrowsePing saves for a day</caption>
              <thead className="bg-sunk/60 text-[13px] text-ink-3">
                <tr>
                  <th scope="col" className="py-2.5 pl-4 font-normal max-[359px]:hidden sm:pl-5">Day</th>
                  <th scope="col" className="px-4 py-2.5 font-normal">Site</th>
                  <th scope="col" className="py-2.5 pr-4 text-right font-normal sm:pr-5">Time</th>
                </tr>
              </thead>
              <tbody>
                {RECORDS.map(([day, site, minutes]) => (
                  <tr key={site} className="border-t border-line">
                    <td className="py-3 pl-4 whitespace-nowrap text-ink-2 max-[359px]:hidden sm:pl-5">{day}</td>
                    <td className="w-full px-4 py-3">
                      <span className="flex items-center gap-2.5">
                        <SiteMark site={site} size={18} />
                        {site}
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-right whitespace-nowrap sm:pr-5">{duration(minutes)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-20 md:mt-28">
        <p className="overflow-hidden text-[clamp(1.15rem,3.4vw,2.6rem)] leading-tight font-medium tracking-[-0.02em] break-all" aria-label="https://github.com/you/private-project/pull/42 is saved as github.com">
          <span className="strike">https://</span>
          <span>github.com</span>
          <span className="strike">/you/private-project/pull/42</span>
        </p>
        <ul className="mt-10 grid gap-x-10 gap-y-5 text-[15px] text-ink-2 sm:grid-cols-2 lg:grid-cols-4">
          {PROMISES.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-start gap-3">
              <Icon size={19} className="mt-0.5 shrink-0 text-navy" aria-hidden />
              {text}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

const PROMISES = [
  { icon: Globe, text: 'Only the site name is kept.' },
  { icon: EyeOff, text: 'Page addresses and titles are never saved.' },
  { icon: KeyboardOff, text: 'Nothing you type is read.' },
  { icon: VenetianMask, text: 'Private windows are never tracked.' },
];

export function MediaSection() {
  const lanes = [
    {
      icon: Play,
      title: 'Watching a 40-minute lecture, hands off the keyboard',
      result: '40m counted',
      fill: 1,
      note: 'Video or audio keeps the timer going.',
    },
    {
      icon: Coffee,
      title: 'Reading an article, then walking away for 40 minutes',
      result: '6m counted',
      fill: 0.15,
      note: 'With nothing playing, the timer stops after a minute without input. You can change that.',
    },
  ];
  return (
    <section className="border-y border-line bg-surface py-24 md:py-36">
      <div className="wrap">
        <Reveal>
          <h2 className="display max-w-[18ch] text-[clamp(2.1rem,4.6vw,4.4rem)]">A 40-minute lecture counts as 40 minutes.</h2>
        </Reveal>
        <div className="mt-14 space-y-10 md:mt-20">
          {lanes.map((lane, i) => (
            <Reveal key={lane.title} delay={i * 160}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <p className="flex items-center gap-2.5 text-[16px] font-medium">
                  <lane.icon size={18} className="shrink-0 text-ink-3" aria-hidden />
                  {lane.title}
                </p>
                <p className="num semi-wide text-[18px] font-semibold">{lane.result}</p>
              </div>
              <div className="relative mt-3 h-12 overflow-hidden rounded-lg bg-sunk">
                <span
                  className="lane-fill absolute inset-y-0 left-0 rounded-lg"
                  style={{
                    width: `${lane.fill * 100}%`,
                    background: i === 0 ? 'var(--cat-learning)' : 'var(--cat-reading)',
                    ['--delay' as string]: `${200 + i * 300}ms`,
                  }}
                />
                {i === 1 && (
                  <span className="absolute inset-y-0 right-0 left-[15%] bg-[repeating-linear-gradient(135deg,transparent_0_7px,var(--line-strong)_7px_8px)]" />
                )}
              </div>
              <p className="mt-2.5 text-[14px] text-ink-2">{lane.note}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function seeded(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

interface Cell {
  date: Date;
  minutes: number;
}

function sampleYear(): Cell[] {
  const rand = seeded(20261220);
  const end = new Date(2026, 11, 20);
  const start = new Date(end);
  start.setDate(end.getDate() - 52 * 7 - end.getDay());
  const cells: Cell[] = [];
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const weekend = d.getDay() === 0 || d.getDay() === 6;
    const term = d.getMonth() !== 5 && d.getMonth() !== 11;
    let minutes = rand() * (weekend ? 220 : 320) + (term ? 60 : 0);
    if (rand() < 0.08) minutes = 0;
    if (d.getMonth() >= 8) minutes *= 1.25;
    cells.push({ date: new Date(d), minutes: Math.round(minutes) });
  }
  return cells;
}

const level = (minutes: number) => (minutes === 0 ? 0 : minutes < 90 ? 1 : minutes < 180 ? 2 : minutes < 270 ? 3 : 4);

export function YearSection() {
  const cells = useMemo(sampleYear, []);
  const [active, setActive] = useState<Cell | null>(null);
  const weeks: Cell[][] = [];
  cells.forEach((c, i) => {
    (weeks[Math.floor(i / 7)] ??= []).push(c);
  });
  const shown = active ?? cells[cells.length - 1]!;
  const goal = 120;
  let streak = 0;
  let best = 0;
  for (const c of cells) {
    streak = c.minutes >= goal ? streak + 1 : 0;
    best = Math.max(best, streak);
  }
  const fmt = (d: Date) => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });

  return (
    <section className="bg-night py-24 text-night-ink md:py-36">
      <div className="wrap">
        <Reveal>
          <h2 className="display max-w-[14ch] text-[clamp(2.4rem,6vw,6rem)]">A year, one square a day.</h2>
        </Reveal>
        <Reveal delay={120} className="mt-14 md:mt-20">
          <div className="overflow-x-auto pb-2">
            <div className="grid min-w-[760px] grid-flow-col gap-[3px]" style={{ gridTemplateRows: 'repeat(7, minmax(0, 1fr))' }}>
              {weeks.flatMap((week, wi) =>
                week.map((c) => (
                  <button
                    key={c.date.toISOString()}
                    type="button"
                    aria-label={`${fmt(c.date)}: ${duration(c.minutes)} of focus`}
                    onMouseEnter={() => setActive(c)}
                    onFocus={() => setActive(c)}
                    className={cx('heat-cell heat-in aspect-square rounded-[3px]', active === c && 'ring-1 ring-night-ink')}
                    style={{ background: `var(--heat-${level(c.minutes)})`, ['--d' as string]: `${wi * 14 + c.date.getDay() * 30}ms` }}
                  />
                )),
              )}
            </div>
          </div>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
            <p className="num text-[15px] text-night-ink-2" aria-live="polite">
              <span className="semi-wide text-[22px] font-semibold text-night-ink">{duration(shown.minutes)}</span> of focus on{' '}
              {fmt(shown.date)}
            </p>
            <div className="flex gap-10">
              <div>
                <p className="flex items-center gap-1.5 text-[13px] text-night-ink-2">
                  <Flame size={14} className="text-[var(--cat-video)]" aria-hidden /> Longest streak
                </p>
                <p className="num semi-wide text-[22px] font-semibold">{best} days</p>
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-[13px] text-night-ink-2">
                  <Target size={14} className="text-[var(--heat-4)]" aria-hidden /> Daily goal
                </p>
                <p className="num semi-wide text-[22px] font-semibold">{duration(goal)}</p>
              </div>
            </div>
          </div>
          <p className="mt-6 text-[13px] text-night-ink-2">Sample year. Hover a day to see it.</p>
        </Reveal>
      </div>
    </section>
  );
}

const BACKUP = `{
  "format": "browseping.export",
  "version": 1,
  "exportedAt": "2026-12-20T22:41:07.000Z",
  "daily": [
    {
      "day": "2026-12-20",
      "site": "github.com",
      "seconds": 12000
    },
    …
  ],
  …
}`;

export function ControlSection() {
  const rows = [
    { icon: Download, title: 'Export', text: 'Save a full backup as JSON, or your daily totals as CSV for a spreadsheet.' },
    { icon: Upload, title: 'Restore', text: 'Load a backup into another browser or computer and keep going.' },
    { icon: History, title: 'Bring in past browsing', text: 'Fill earlier days from your browser history. Those days are marked as estimates.' },
    { icon: Trash2, title: 'Delete', text: 'Remove one site or everything, whenever you want.' },
  ];
  return (
    <section className="wrap grid grid-cols-[minmax(0,1fr)] gap-x-[var(--space)] gap-y-12 py-24 md:py-36 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div>
        <Reveal>
          <h2 className="display text-[clamp(2.1rem,4.6vw,4.4rem)]">Your data, to keep or to delete.</h2>
        </Reveal>
        <ul className="mt-12 space-y-7">
          {rows.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 90} className="grid grid-cols-[28px_1fr] gap-x-4">
              <Icon size={20} className="mt-1 text-navy" aria-hidden />
              <div>
                <p className="text-[17px] font-semibold">{title}</p>
                <p className="mt-1 max-w-[46ch] text-[15px] leading-[1.55] text-ink-2">{text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
      <Reveal delay={150} className="self-center">
        <figure className="overflow-hidden rounded-2xl bg-night text-night-ink shadow-[0_40px_90px_-40px_rgb(14_26_58/0.6)]">
          <figcaption className="num truncate border-b border-night-line px-4 py-3 text-[13px] text-night-ink-2 sm:px-5">browseping-2026-12-20.json</figcaption>
          <pre className="p-4 text-[12.5px] leading-[1.7] break-words whitespace-pre-wrap sm:p-5 sm:text-[13.5px]">
            <code>{BACKUP}</code>
          </pre>
        </figure>
      </Reveal>
    </section>
  );
}

const STORES = [
  { id: 'chrome', name: 'Chrome', note: 'Chrome Web Store', href: LINKS.chrome, action: 'Add to Chrome' },
  { id: 'edge', name: 'Edge', note: 'Microsoft Edge Add-ons', href: LINKS.edge, action: 'Add to Edge' },
  { id: 'firefox', name: 'Firefox', note: 'Firefox Add-ons, version 115 or newer', href: LINKS.firefox, action: 'Add to Firefox' },
  { id: 'safari', name: 'Safari', note: 'Build it yourself on a Mac with Xcode', href: LINKS.github, action: 'Get the code' },
] as const;

export function Install() {
  const browser = useBrowser();
  return (
    <section id="install" className="bg-surface py-24 md:py-36">
      <div className="wrap">
        <Reveal>
          <h2 className="display max-w-[12ch] text-[clamp(2.4rem,6vw,6rem)]">Add it to your browser.</h2>
          <p className="mt-6 max-w-[44ch] text-[17px] leading-[1.6] text-ink-2">
            Free, with no account. It starts counting as soon as it&apos;s added.
          </p>
        </Reveal>
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
          {STORES.map((s, i) => {
            const yours = s.id === browser;
            const Icon = s.id === 'safari' ? GitFork : Plus;
            return (
              <Reveal as="li" key={s.id} delay={i * 80}>
                <a
                  href={s.href}
                  {...external(s.href)}
                  className={cx(
                    'group relative flex h-full flex-col rounded-3xl border bg-paper p-6 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgb(14_26_58/0.35)]',
                    yours ? 'border-navy' : 'border-line hover:border-line-strong',
                  )}
                >
                  {yours && <span className="absolute top-5 right-6 text-[13px] font-medium text-navy">Your browser</span>}
                  <div className="flex flex-1 items-center gap-4 sm:block">
                    <BrowserLogo
                      browser={s.id}
                      size={64}
                      className="size-12 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-12 sm:size-16"
                    />
                    <div className="sm:mt-8">
                      <p className="semi-wide text-[24px] font-semibold tracking-[-0.01em]">{s.name}</p>
                      <p className="mt-1 text-[14.5px] leading-[1.5] text-ink-2">{s.note}</p>
                    </div>
                  </div>
                  <span
                    className={cx(
                      'mt-5 inline-flex h-11 items-center justify-center sm:mt-8 gap-2 rounded-full text-[14.5px] font-semibold transition-colors',
                      yours ? 'bg-ink text-paper group-hover:bg-navy' : 'border border-line-strong group-hover:bg-sunk',
                    )}
                  >
                    <Icon size={16} aria-hidden /> {s.action}
                  </span>
                </a>
              </Reveal>
            );
          })}
        </ul>
        <Reveal className="mt-4">
          <p className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-3xl border border-dashed border-line-strong px-6 py-4 text-[15px] text-ink-2">
            <span className="flex gap-1">
              {['brave', 'opera', 'vivaldi'].map((b) => (
                <span key={b} className="inline-grid size-9 place-items-center rounded-full bg-paper ring-2 ring-surface">
                  <BrowserLogo browser={b} size={24} />
                </span>
              ))}
            </span>
            <span className="min-w-0 flex-1">
              Brave, Opera, Vivaldi and Arc use the{' '}
              <a href={LINKS.chrome} {...external(LINKS.chrome)} className="font-medium text-ink underline underline-offset-4 hover:text-navy">
                Chrome version
              </a>
              .
            </span>
          </p>
        </Reveal>
        <p className="mt-10 max-w-[60ch] text-[15px] leading-[1.6] text-ink-2">
          BrowsePing is free and open source under the MIT licence. Read the code, report a bug or suggest an idea on{' '}
          <a href={LINKS.github} {...external(LINKS.github)} className="font-medium text-ink underline underline-offset-4">
            GitHub
          </a>
          .
        </p>
      </div>
    </section>
  );
}
