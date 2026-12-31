'use client';

import { Flame, LayoutDashboard, PanelRight, Pause } from 'lucide-react';
import { CATEGORIES, SAMPLE_DAY, categoryOf, duration, timer, type DayStats, type Overrides } from '@/lib/day';
import { SiteMark, cx } from './ui';

/** Replica of the extension popup, fed by the sample day. With `visit`, the current site is browseping.com, open for that many seconds. */
export function Popup({
  stats,
  minute,
  overrides,
  visit,
  className,
}: {
  stats: DayStats;
  minute: number;
  overrides: Overrides;
  visit?: number;
  className?: string;
}) {
  const top = stats.sites.slice(0, 5);
  const max = top[0]?.minutes ?? 1;
  const live =
    visit === undefined
      ? stats.current && { site: stats.current.site, seconds: stats.current.minutes * 60 }
      : { site: 'browseping.com', seconds: visit };
  const total = Math.floor(stats.total + (visit ?? 0) / 60);
  return (
    <div
      className={cx(
        'w-[340px] overflow-hidden rounded-2xl border border-line bg-paper text-[13px] shadow-[0_30px_80px_-30px_rgb(var(--shadow-rgb)/0.35),0_2px_6px_rgb(var(--shadow-rgb)/0.06)]',
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-line bg-surface px-4 py-2.5">
        <span className="inline-flex items-center gap-2">
          <img src="/logo.png" width={20} height={20} alt="" />
          <span className="text-[15px] font-semibold tracking-[-0.01em]">BrowsePing</span>
        </span>
        <Pause size={16} className="text-ink-3" aria-hidden />
      </div>
      <div className="space-y-4 px-4 pt-4 pb-4">
        <div className={cx('flex h-10 items-center gap-2.5 rounded-lg border border-line bg-surface px-3', !live && 'text-ink-2')}>
          {live ? (
            <>
              <SiteMark site={live.site} size={18} />
              <span className="min-w-0 flex-1 truncate">{live.site}</span>
              <span className="ping-dot" aria-hidden />
              <span className="num font-medium">{timer(live.seconds)}</span>
            </>
          ) : (
            <span>Not on a site right now.</span>
          )}
        </div>
        <div>
          <p className="text-[12.5px] text-ink-3">Today</p>
          <p className="num text-[42px] leading-[1.05] font-semibold tracking-[-0.02em]">{duration(total)}</p>
        </div>
        <Ribbon minute={minute} overrides={overrides} compact />
        <div>
          <p className="mb-1.5 font-semibold">Top sites</p>
          <ul className="space-y-1">
            {top.map((s) => (
              <li key={s.site} className="grid grid-cols-[18px_1fr_auto] items-center gap-x-2.5 py-0.5">
                <SiteMark site={s.site} size={18} />
                <span className="min-w-0">
                  <span className="block truncate">{s.site}</span>
                  <span className="mt-1 block h-1 rounded-full bg-sunk">
                    <span
                      className="block h-full rounded-full transition-[width] duration-300"
                      style={{ width: `${(s.minutes / max) * 100}%`, background: `var(--cat-${s.category})` }}
                    />
                  </span>
                </span>
                <span className="num text-ink-2">{duration(s.minutes)}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex items-center gap-4 rounded-lg border border-line bg-surface px-3 py-2.5">
          <div>
            <p className="text-[12px] text-ink-3">Focus score</p>
            <p className="num text-[22px] font-semibold">{stats.score ?? '–'}</p>
          </div>
          <div className="h-8 w-px bg-line" />
          <div>
            <p className="text-[12px] text-ink-3">Streak</p>
            <p className="num inline-flex items-center gap-1 text-[15px] font-semibold">
              <Flame size={15} className="text-[var(--cat-video)]" aria-hidden /> 12 days
            </p>
          </div>
        </div>
      </div>
      <div className="flex gap-2 border-t border-line bg-surface px-4 py-2.5">
        <span className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-md bg-navy text-[12.5px] font-medium text-paper">
          <LayoutDashboard size={14} aria-hidden /> Open dashboard
        </span>
        <span className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line px-3 text-[12.5px] font-medium">
          <PanelRight size={14} aria-hidden /> Side panel
        </span>
      </div>
    </div>
  );
}

/** Coloured stretches of the day, cut at `minute`. */
export function Ribbon({
  minute,
  overrides,
  compact = false,
  from = 8 * 60,
  to = 23.5 * 60,
  className,
}: {
  minute: number;
  overrides: Overrides;
  compact?: boolean;
  className?: string;
  from?: number;
  to?: number;
}) {
  const span = to - from;
  return (
    <div className={cx('relative overflow-hidden rounded-md', className ?? cx('bg-sunk', compact ? 'h-6' : 'h-11'))} aria-hidden>
      {SAMPLE_DAY.filter((s) => s.start < minute).map((s, i) => {
        const end = Math.min(s.end, minute);
        return (
          <span
            key={i}
            className="absolute inset-y-0"
            style={{
              left: `${((s.start - from) / span) * 100}%`,
              width: `${((end - s.start) / span) * 100}%`,
              background: `var(--cat-${categoryOf(s.site, overrides)})`,
            }}
          />
        );
      })}
    </div>
  );
}

export function CategoryBar({ stats }: { stats: DayStats }) {
  return (
    <div>
      <div className="flex h-3 gap-0.5 overflow-hidden rounded-full">
        {stats.categories.map((c) => (
          <span
            key={c.id}
            className="h-full transition-[flex-grow] duration-500"
            style={{ flexGrow: c.minutes, background: `var(--cat-${c.id})` }}
          />
        ))}
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[13px]">
        {stats.categories.map((c) => (
          <li key={c.id} className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-full" style={{ background: `var(--cat-${c.id})` }} />
            {CATEGORIES[c.id].label}
            <span className="num text-ink-3">{duration(c.minutes)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
