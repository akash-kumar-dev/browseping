'use client';

import { Pause, Play } from 'lucide-react';
import { DAY_END, DAY_START, SAMPLE_DAY, categoryOf, clock, duration } from '@/lib/day';
import { useDay } from './day-context';
import { Popup } from './product';
import { InstallButton } from './ui';

const span = DAY_END - DAY_START;
const pct = (minute: number) => ((minute - DAY_START) / span) * 100;
const HOURS = [8, 10, 12, 14, 16, 18, 20, 22];

export function Hero() {
  const { minute, seek, playing, toggle, stats, overrides } = useDay();
  const badge = stats.total >= 60 ? `${Math.floor(stats.total / 60)}h` : `${stats.total}m`;

  return (
    <section className="relative flex min-h-[calc(100svh-69px)] flex-col pt-6 md:pt-10">
      <div className="wrap grid w-full flex-1 items-center gap-x-[var(--space)] gap-y-10 pb-10 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]">
        <div>
          <h1 className="display text-[clamp(2.6rem,5.4vw,6rem)]">
            <span className="line">
              <span style={{ animationDelay: '60ms' }}>See where your</span>
            </span>{' '}
            <span className="line">
              <span style={{ animationDelay: '180ms' }}>browsing time goes.</span>
            </span>
          </h1>
          <p className="fade-up mt-7 max-w-[42ch] text-[clamp(1.05rem,1.35vw,1.3rem)] leading-[1.5] text-ink-2" style={{ animationDelay: '380ms' }}>
            BrowsePing counts the time you spend on each site, on its own. Everything stays in your browser. No sign-up.
          </p>
          <div className="fade-up mt-9 flex flex-wrap items-center gap-x-6 gap-y-3" style={{ animationDelay: '480ms' }}>
            <InstallButton />
            <a href="#install" className="text-[15px] font-medium text-ink-2 underline-offset-4 hover:text-ink hover:underline">
              Other browsers
            </a>
          </div>
        </div>

        <figure className="fade-up relative mx-auto w-full max-w-[420px] lg:mr-0" style={{ animationDelay: '260ms' }}>
          <div className="absolute -top-3 right-4 z-10 inline-grid size-10 place-items-center rounded-xl border border-line bg-surface shadow-sm">
            <img src="/logo.png" width={22} height={22} alt="" />
            <span className="num absolute -right-2.5 -bottom-2 rounded-[5px] bg-navy px-1.5 text-[11px] leading-[17px] font-semibold text-paper">
              {badge}
            </span>
          </div>
          <Popup stats={stats} minute={minute} overrides={overrides} className="mt-6 w-full" />
          <figcaption className="sr-only">
            The BrowsePing popup at {clock(minute)} on a sample day: {duration(stats.total)} so far, focus score{' '}
            {stats.score ?? 'not yet'}.
          </figcaption>
        </figure>
      </div>

      <div className="fade-up relative" style={{ animationDelay: '200ms' }}>
        <div className="wrap mb-4 flex items-center justify-between gap-4">
          <p className="text-[15px] text-ink-2">A sample day. Drag along it.</p>
          <button
            type="button"
            onClick={toggle}
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-line-strong bg-surface px-4 text-[14px] font-medium transition-colors hover:bg-sunk"
          >
            {playing ? <Pause size={15} aria-hidden /> : <Play size={15} aria-hidden />}
            {playing ? 'Pause' : 'Play the day'}
          </button>
        </div>
        <div className="relative h-[clamp(76px,10vw,140px)]">
          <div className="pointer-events-none absolute inset-0 bg-sunk">
            {SAMPLE_DAY.map((s, i) => (
              <span
                key={i}
                className="absolute inset-y-0 border-x border-paper transition-opacity duration-300"
                style={{
                  left: `${pct(s.start)}%`,
                  width: `${pct(s.end) - pct(s.start)}%`,
                  background: `var(--cat-${categoryOf(s.site, overrides)})`,
                  opacity: s.start < minute ? 1 : 0.2,
                }}
              />
            ))}
          </div>
          <input
            type="range"
            className="scrub absolute inset-0 h-full"
            min={DAY_START}
            max={DAY_END}
            step={5}
            value={Math.round(minute)}
            onChange={(e) => seek(Number(e.target.value))}
            aria-label="Time of day"
            aria-valuetext={clock(minute)}
          />
          <div className="playhead pointer-events-none absolute inset-y-0 z-[3]" style={{ left: `${pct(minute)}%` }}>
            <span className="absolute inset-y-0 -left-[1.5px] w-[3px] bg-ink" />
            <span className="absolute top-1/2 -left-[9px] size-[18px] -translate-y-1/2 rounded-full border-[3px] border-ink bg-white" />
          </div>
        </div>
        <div className="relative h-9 text-[12px] text-ink-3">
          {HOURS.map((h) => (
            <span key={h} className="num absolute top-2 -translate-x-1/2 max-sm:[&:nth-child(even)]:hidden" style={{ left: `${pct(h * 60)}%` }}>
              {String(h).padStart(2, '0')}:00
            </span>
          ))}
          <span
            className="num absolute top-1.5 z-[4] -translate-x-1/2 rounded-md bg-ink px-2 py-0.5 text-[12.5px] font-semibold text-paper"
            style={{ left: `clamp(28px, ${pct(minute)}%, calc(100% - 28px))` }}
          >
            {clock(minute)}
          </span>
        </div>
      </div>
    </section>
  );
}
