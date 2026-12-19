'use client';

import { Download, GitFork, Menu, ShieldCheck, Sparkles, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { BROWSER_NAME, LINKS, external } from '@/lib/links';
import { ThemeToggle } from './theme';
import { BrowserLogo, InstallButton, cx, useBrowser } from './ui';

const LINKS_MAIN = [
  { href: '/#how', label: 'How it works', icon: Sparkles },
  { href: '/#privacy', label: 'Privacy', icon: ShieldCheck },
  { href: '/#install', label: 'Install', icon: Download },
  { href: LINKS.github, label: 'GitHub', icon: GitFork },
];

export function Logo() {
  return (
    <Link href="/" rel="home" className="inline-flex shrink-0 items-center gap-2.5">
      <img src="/logo.png" width={28} height={28} alt="" />
      <span className="semi-wide text-[19px] font-semibold tracking-[-0.015em]">BrowsePing</span>
    </Link>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const browser = useBrowser();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onWide = () => window.innerWidth >= 768 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onWide);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onWide);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={cx(
        'sticky top-0 z-50 border-b transition-[background-color,border-color] duration-300',
        scrolled || open ? 'border-line bg-paper/85 backdrop-blur-xl' : 'border-transparent',
      )}
    >
      <div className="wrap flex h-[68px] items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Main" className="flex items-center gap-2">
          <ul className="hidden items-center text-[15px] font-medium text-ink-2 md:flex">
            {LINKS_MAIN.map(({ href, label }) => (
              <li key={label}>
                <Link href={href} {...external(href)} className="rounded-full px-3.5 py-2 transition-colors hover:bg-sunk hover:text-ink">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <ThemeToggle />
          <Link
            href="/#install"
            className="semi-wide hidden h-10 items-center gap-2 rounded-full bg-ink pr-4 pl-1.5 text-[14.5px] font-semibold text-paper transition-colors hover:bg-navy md:inline-flex"
          >
            <span className="inline-grid size-7 place-items-center rounded-full bg-white">
              <BrowserLogo browser={browser} size={19} />
            </span>
            Add to {BROWSER_NAME[browser]}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="inline-grid size-10 place-items-center rounded-full border border-line transition-colors hover:bg-sunk md:hidden"
          >
            {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
          </button>
        </nav>
      </div>

      {open && (
        <div id="mobile-menu" className="menu-in border-t border-line md:hidden">
          <ul className="wrap pt-2">
            {LINKS_MAIN.map(({ href, label, icon: Icon }) => (
              <li key={label}>
                <Link
                  href={href}
                  {...external(href)}
                  onClick={close}
                  className="semi-wide flex items-center gap-3.5 border-b border-line py-4 text-[20px] font-semibold tracking-[-0.01em]"
                >
                  <Icon size={20} className="text-navy" aria-hidden />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="wrap pt-5 pb-6">
            <InstallButton className="w-full justify-center" />
          </div>
        </div>
      )}
    </header>
  );
}
