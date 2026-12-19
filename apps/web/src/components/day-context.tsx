'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { DAY_END, DAY_START, HERO_INSTANT, statsAt, type CategoryId, type DayStats, type Overrides } from '@/lib/day';

interface DayState {
  minute: number;
  seek: (minute: number) => void;
  playing: boolean;
  toggle: () => void;
  overrides: Overrides;
  setCategory: (site: string, id: CategoryId) => void;
  resetCategories: () => void;
  stats: DayStats;
}

const Ctx = createContext<DayState | null>(null);

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function DayProvider({ children }: { children: ReactNode }) {
  const [minute, setMinute] = useState(HERO_INSTANT);
  const [playing, setPlaying] = useState(false);
  const [overrides, setOverrides] = useState<Overrides>({});
  const frame = useRef(0);

  const stop = () => cancelAnimationFrame(frame.current);

  // Opening sweep from the start of the day to the chosen instant.
  useEffect(() => {
    if (reducedMotion()) return;
    const from = DAY_START;
    const t0 = performance.now();
    const run = (t: number) => {
      const p = Math.min(1, (t - t0) / 2600);
      const eased = 1 - Math.pow(1 - p, 4);
      setMinute(from + (HERO_INSTANT - from) * eased);
      if (p < 1) frame.current = requestAnimationFrame(run);
    };
    setMinute(from);
    frame.current = requestAnimationFrame(run);
    return stop;
  }, []);

  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    const run = (t: number) => {
      const dt = t - last;
      last = t;
      let done = false;
      setMinute((value) => {
        const next = value + dt * 0.075;
        if (next >= DAY_END) {
          done = true;
          return DAY_END;
        }
        return next;
      });
      if (done) setPlaying(false);
      else frame.current = requestAnimationFrame(run);
    };
    frame.current = requestAnimationFrame(run);
    return stop;
  }, [playing]);

  const seek = useCallback((value: number) => {
    stop();
    setPlaying(false);
    setMinute(Math.max(DAY_START, Math.min(DAY_END, value)));
  }, []);

  const toggle = useCallback(() => {
    stop();
    setPlaying((p) => {
      if (!p && reducedMotion()) {
        setMinute(DAY_END);
        return false;
      }
      if (!p) setMinute((value) => (value >= DAY_END - 1 ? DAY_START : value));
      return !p;
    });
  }, []);

  const setCategory = useCallback((site: string, id: CategoryId) => setOverrides((o) => ({ ...o, [site]: id })), []);
  const resetCategories = useCallback(() => setOverrides({}), []);

  const rounded = Math.floor(minute);
  const stats = useMemo(() => statsAt(rounded, overrides), [rounded, overrides]);

  return (
    <Ctx.Provider value={{ minute, seek, playing, toggle, overrides, setCategory, resetCategories, stats }}>
      {children}
    </Ctx.Provider>
  );
}

export function useDay() {
  const value = useContext(Ctx);
  if (!value) throw new Error('useDay outside DayProvider');
  return value;
}
