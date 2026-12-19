'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { BROWSER_NAME, LINKS, detectBrowser, external, type Browser } from '@/lib/links';
import type { CategoryId } from '@/lib/day';

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

/** The site's own favicon, saved in public/sites. */
export function SiteMark({ site, size = 20 }: { site: string; size?: number }) {
  return (
    <img
      src={`/sites/${site}.png`}
      width={size}
      height={size}
      alt=""
      loading="lazy"
      className="shrink-0 rounded-[4px] object-contain"
      style={{ width: size, height: size }}
    />
  );
}

export function BrowserLogo({ browser, size = 24, className }: { browser: string; size?: number; className?: string }) {
  return <img src={`/browsers/${browser}.svg`} width={size} height={size} alt="" className={cx('shrink-0', className)} />;
}

/** Seconds on this page, from 0, once `ref` is on screen. Like the extension, it only counts while the tab is visible. */
export function useVisitSeconds<T extends Element>() {
  const ref = useRef<T>(null);
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer: number | undefined;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      io.disconnect();
      timer = window.setInterval(() => {
        if (document.visibilityState === 'visible') setSeconds((s) => s + 1);
      }, 1000);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, []);
  return [ref, seconds] as const;
}

export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = 'div',
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'section' | 'figure' | 'li';
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          el.setAttribute('data-shown', '');
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      ref={ref as never}
      className={cx('reveal', className)}
      style={{ '--delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

export function useBrowser(): Browser {
  const [browser, setBrowser] = useState<Browser>('chrome');
  useEffect(() => setBrowser(detectBrowser(navigator.userAgent)), []);
  return browser;
}

export function InstallButton({ className, tone = 'ink' }: { className?: string; tone?: 'ink' | 'light' }) {
  const browser = useBrowser();
  return (
    <a
      href={LINKS[browser]}
      {...external(LINKS[browser])}
      className={cx(
        'semi-wide group inline-flex min-h-12 items-center gap-2.5 rounded-full pr-6 pl-2 text-[15px] font-semibold transition-[background-color,transform] duration-200 active:scale-[0.98]',
        tone === 'ink' ? 'bg-ink text-paper hover:bg-navy' : 'bg-white text-[#0e1a3a] hover:bg-[#e3eafc]',
        className,
      )}
    >
      <span className="inline-grid size-8 place-items-center rounded-full bg-white">
        <BrowserLogo browser={browser} size={22} className="transition-transform duration-500 group-hover:rotate-[360deg]" />
      </span>
      Add to {BROWSER_NAME[browser]}
      <span className="text-[13px] font-medium opacity-70">Free</span>
    </a>
  );
}
