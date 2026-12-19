'use client';

import { CalendarDays, CalendarRange, LayoutDashboard, List, MousePointerClick, PanelRight, RotateCcw, Settings, Shuffle, Sun, Target } from 'lucide-react';
import { CATEGORIES, CATEGORY_ORDER, clock, duration, statsAt, timer, type CategoryId } from '@/lib/day';
import { useDay } from './day-context';
import { CategoryBar, Popup } from './product';
import { Reveal, SiteMark, cx, useVisitSeconds } from './ui';

export function FocusSection() {
  const { stats, minute } = useDay();
  const decided = stats.focus + stats.distraction;
  return (
    <section id="how" className="wrap grid grid-cols-[minmax(0,1fr)] gap-x-[var(--space)] gap-y-12 py-24 md:py-36 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <Reveal>
        <h2 className="display text-[clamp(2.1rem,4.6vw,4.4rem)]">One number for how the day went.</h2>
        <p className="mt-6 max-w-[44ch] text-[17px] leading-[1.6] text-ink-2">
          The focus score compares time on learning and work with time on social, video and shopping. Reading and
          other sites don&apos;t count either way. Reach your daily focus goal and the streak grows.
        </p>
      </Reveal>

      <Reveal delay={120} className="self-end">
        <div className="flex items-end gap-6">
          <p className="num wide text-[clamp(7rem,16vw,13rem)] leading-[0.8] font-semibold tracking-[-0.04em] text-navy">
            {stats.score ?? '–'}
          </p>
          <p className="pb-3 text-[14px] text-ink-3">
            focus score
            <br />
            at {clock(minute)}
          </p>
        </div>
        <dl className="mt-10 divide-y divide-line border-y border-line text-[15px]">
          <div className="flex items-baseline justify-between gap-4 py-3.5">
            <dt className="flex items-center gap-2.5">
              <Target size={17} className="text-[var(--cat-learning)]" aria-hidden />
              Focus <span className="text-ink-3">learning, work</span>
            </dt>
            <dd className="num font-semibold">{duration(stats.focus)}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-3.5">
            <dt className="flex items-center gap-2.5">
              <Shuffle size={17} className="text-[var(--cat-social)]" aria-hidden />
              Distraction <span className="text-ink-3">social, video, shopping</span>
            </dt>
            <dd className="num font-semibold">{duration(stats.distraction)}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-3.5">
            <dt className="text-ink-2">Focus ÷ both</dt>
            <dd className="num text-ink-2">
              {duration(stats.focus)} ÷ {duration(decided)} = {stats.score ?? '–'}
            </dd>
          </div>
        </dl>
        <p className="mt-3 text-[13px] text-ink-3">Numbers follow the sample day above. Move the time and they change.</p>
      </Reveal>
    </section>
  );
}

const WEEK: { day: string; split: Partial<Record<CategoryId, number>> }[] = [
  { day: 'Mon', split: { learning: 140, work: 190, reading: 30, social: 55, video: 60 } },
  { day: 'Tue', split: { learning: 95, work: 230, reading: 20, social: 40, video: 35, shopping: 15 } },
  { day: 'Wed', split: { learning: 180, work: 160, reading: 45, social: 70, video: 90 } },
  { day: 'Thu', split: { learning: 120, work: 210, social: 35, video: 50 } },
  { day: 'Fri', split: { learning: 60, work: 150, reading: 50, social: 95, video: 120, shopping: 30 } },
  { day: 'Sat', split: { learning: 200, work: 40, reading: 30, social: 80, video: 140 } },
  {
    day: 'Sun',
    split: Object.fromEntries(statsAt(23 * 60 + 30).categories.map((c) => [c.id, c.minutes])),
  },
];
const weekTotal = WEEK.reduce((a, d) => a + Object.values(d.split).reduce((x, y) => x + y, 0), 0);
const weekMax = Math.max(...WEEK.map((d) => Object.values(d.split).reduce((a, b) => a + b, 0)));

function DashboardWindow({ visit }: { visit: number }) {
  const nav = [
    { icon: Sun, label: 'Today' },
    { icon: CalendarRange, label: 'Week', on: true },
    { icon: CalendarDays, label: 'Month' },
    { icon: LayoutDashboard, label: 'Year' },
    { icon: List, label: 'Sites' },
    { icon: Settings, label: 'Settings' },
  ];
  const sunday = statsAt(23 * 60 + 30);
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_40px_100px_-40px_rgb(14_26_58/0.4)]">
      <div className="flex items-center gap-2 border-b border-line bg-sunk/70 px-4 py-3">
        <span className="size-2.5 rounded-full bg-line-strong" />
        <span className="size-2.5 rounded-full bg-line-strong" />
        <span className="size-2.5 rounded-full bg-line-strong" />
        <span className="ml-4 h-6 max-w-[260px] flex-1 rounded-md bg-surface" />
      </div>
      <div className="grid grid-cols-[150px_minmax(0,1fr)] text-[13px] max-md:grid-cols-1">
        <nav className="space-y-0.5 border-r border-line bg-paper p-3 max-md:hidden">
          <p className="mb-3 flex items-center gap-2 px-2 pt-1">
            <img src="/logo.png" width={18} height={18} alt="" />
            <span className="semi-wide font-semibold">BrowsePing</span>
          </p>
          {nav.map(({ icon: Icon, label, on }) => (
            <p key={label} className={cx('flex items-center gap-2 rounded-md px-2 py-1.5', on ? 'bg-navy-soft font-medium text-navy' : 'text-ink-2')}>
              <Icon size={14} aria-hidden /> {label}
            </p>
          ))}
        </nav>
        <div className="p-5 md:p-7 lg:pr-24">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-ink-3">This week</p>
              <p className="num wide text-[30px] font-semibold tracking-[-0.02em]">{duration(Math.floor(weekTotal + visit / 60))}</p>
            </div>
            <p className="flex items-center gap-2 rounded-full border border-line bg-paper py-1.5 pr-3 pl-2">
              <SiteMark site="browseping.com" size={16} />
              <span>browseping.com</span>
              <span className="ping-dot" aria-hidden />
              <span className="num font-medium">{timer(visit)}</span>
            </p>
          </div>
          <div className="mt-5 flex h-[170px] items-end gap-[3%]">
            {WEEK.map((d, i) => {
              const total = Object.values(d.split).reduce((a, b) => a + b, 0);
              return (
                <div key={d.day} className="flex h-full flex-1 flex-col justify-end gap-1.5 text-center">
                  <div className="flex flex-col-reverse overflow-hidden rounded-[5px]" style={{ height: `${(total / weekMax) * 100}%` }}>
                    {CATEGORY_ORDER.filter((c) => d.split[c]).map((c) => (
                      <span key={c} style={{ flexGrow: d.split[c], background: `var(--cat-${c})` }} />
                    ))}
                  </div>
                  <span className={cx('text-[11.5px]', i === 6 ? 'font-semibold text-ink' : 'text-ink-3')}>{d.day}</span>
                </div>
              );
            })}
          </div>
          <div className="mt-6 grid gap-x-6 gap-y-1 sm:grid-cols-2">
            {sunday.sites.slice(0, 6).map((s) => (
              <p key={s.site} className="flex items-center gap-2 py-1">
                <SiteMark site={s.site} size={16} />
                <span className="min-w-0 flex-1 truncate">{s.site}</span>
                <span className="num text-ink-3">{duration(s.minutes)}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Surfaces() {
  const full = statsAt(23 * 60 + 30);
  const [ref, visit] = useVisitSeconds<HTMLElement>();
  return (
    <section ref={ref} className="bg-surface py-24 md:py-36">
      <div className="wrap">
        <Reveal>
          <h2 className="display max-w-[16ch] text-[clamp(2.1rem,4.6vw,4.4rem)]">A quick look, or the whole picture.</h2>
        </Reveal>
        <div className="relative mt-14 md:mt-20 lg:pr-[220px]">
          <Reveal delay={80}>
            <DashboardWindow visit={visit} />
          </Reveal>
          <Reveal delay={260} className="pointer-events-none absolute -top-16 right-0 hidden w-[300px] lg:block">
            <div className="float">
              <Popup stats={full} minute={23 * 60 + 30} overrides={{}} visit={visit} className="w-[300px] origin-top-right scale-[0.92]" />
            </div>
          </Reveal>
        </div>
        <p className="mt-6 text-[13px] text-ink-3">
          The browseping.com timer is live. It counts while this tab is in front, the way BrowsePing does.
        </p>
        <ul className="mt-12 grid gap-x-10 gap-y-8 text-[15px] leading-[1.55] md:grid-cols-3">
          {SURFACES.map(({ icon: Icon, title, text }) => (
            <li key={title}>
              <span className="inline-grid size-10 place-items-center rounded-xl bg-navy-soft text-navy">
                <Icon size={19} aria-hidden />
              </span>
              <p className="mt-4 font-semibold">{title}</p>
              <p className="mt-1 text-ink-2">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const SURFACES = [
  { icon: MousePointerClick, title: 'Popup', text: "Click the icon for today: the site you're on, your total and your top sites." },
  { icon: PanelRight, title: 'Side panel', text: "Keep today open next to the page you're working on. Chrome, Edge and Firefox." },
  { icon: LayoutDashboard, title: 'Dashboard', text: 'A full tab with your week, month and year, every site, and settings.' },
];

export function TryCategories() {
  const { overrides, setCategory, resetCategories } = useDay();
  const stats = statsAt(23 * 60 + 30, overrides);
  const changed = Object.keys(overrides).length > 0;
  return (
    <section className="wrap grid grid-cols-[minmax(0,1fr)] gap-x-[var(--space)] gap-y-12 py-24 md:py-36 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <Reveal>
        <h2 className="display text-[clamp(2.1rem,4.6vw,4.4rem)]">You decide what counts as focus.</h2>
        <p className="mt-6 max-w-[42ch] text-[17px] leading-[1.6] text-ink-2">
          Every site gets a category. YouTube is video by default, but if it&apos;s where you watch lectures, change
          it. Try it on the sample day.
        </p>
        <div className="mt-10 flex items-end gap-5">
          <p className="num wide text-[88px] leading-[0.85] font-semibold tracking-[-0.04em] text-navy">{stats.score ?? '–'}</p>
          <p className="pb-1 text-[14px] text-ink-3">
            focus score
            <br />
            for the whole day
          </p>
        </div>
        <div className="mt-8">
          <CategoryBar stats={stats} />
        </div>
      </Reveal>

      <Reveal delay={120}>
        <ul className="divide-y divide-line rounded-2xl border border-line bg-surface">
          {stats.sites.map((s) => (
            <li key={s.site} className="flex items-center gap-3 px-4 py-3 sm:px-5">
              <SiteMark site={s.site} size={22} />
              <span className="min-w-0 flex-1 truncate text-[15px]">{s.site}</span>
              <span className="num w-16 text-right text-[14px] text-ink-3 max-sm:hidden">{duration(s.minutes)}</span>
              <label className="sr-only" htmlFor={`cat-${s.site}`}>
                Category for {s.site}
              </label>
              <select
                id={`cat-${s.site}`}
                value={s.category}
                onChange={(e) => setCategory(s.site, e.target.value as CategoryId)}
                className="h-9 rounded-lg border border-line bg-paper px-2.5 text-[14px] hover:border-line-strong"
              >
                {CATEGORY_ORDER.map((c) => (
                  <option key={c} value={c}>
                    {CATEGORIES[c].label}
                  </option>
                ))}
              </select>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={resetCategories}
          disabled={!changed}
          className="mt-4 inline-flex items-center gap-2 text-[14px] font-medium text-ink-2 hover:text-ink disabled:opacity-0"
        >
          <RotateCcw size={14} aria-hidden /> Back to the defaults
        </button>
      </Reveal>
    </section>
  );
}
