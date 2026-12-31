'use client';

import { useEffect, useState } from 'react';
import { cx } from './ui';

type Choice = 'light' | 'dark' | 'system';

// Runs before paint so the page never flashes the wrong theme. No stored choice means follow the system.
export const themeScript = `try{var c=localStorage.getItem('theme');var d=c==='dark'||(c!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.dataset.theme=d?'dark':'light'}catch(e){}`;

const apply = (choice: Choice) => {
  const dark = choice === 'dark' || (choice === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
};

const OPTIONS: { value: Choice; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' },
];

export function ThemeSwitch({ className, tone = 'paper' }: { className?: string; tone?: 'paper' | 'night' }) {
  const [choice, setChoice] = useState<Choice>('system');

  useEffect(() => {
    const stored = localStorage.getItem('theme');
    setChoice(stored === 'light' || stored === 'dark' ? stored : 'system');
  }, []);

  useEffect(() => {
    if (choice !== 'system') return;
    const media = matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => apply('system');
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, [choice]);

  const pick = (next: Choice) => {
    if (next === 'system') localStorage.removeItem('theme');
    else localStorage.setItem('theme', next);
    apply(next);
    setChoice(next);
  };

  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      className={cx(
        'inline-flex rounded-full p-0.5 text-[13px] font-medium',
        tone === 'night' ? 'bg-night-2 text-night-ink-2' : 'bg-sunk text-ink-2',
        className,
      )}
    >
      {OPTIONS.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={choice === o.value}
          onClick={() => pick(o.value)}
          className={cx(
            'press rounded-full px-3 py-1.5 transition-[background-color,color] duration-150',
            choice === o.value &&
              (tone === 'night' ? 'bg-night-line text-night-ink' : 'bg-surface text-ink shadow-[0_1px_2px_rgb(var(--shadow-rgb)/0.12)]'),
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
