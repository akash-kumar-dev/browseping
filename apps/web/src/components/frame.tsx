import Link from 'next/link';
import { LINKS, external } from '@/lib/links';
import { Ribbon } from './product';
import { ThemeSwitch } from './theme';
import { InstallButton } from './ui';

export { Logo, Nav } from './nav';

const COLUMNS = [
  {
    title: 'BrowsePing',
    links: [
      { href: '/#how', label: 'How it works' },
      { href: '/#privacy', label: 'Privacy' },
      { href: '/#install', label: 'Install' },
    ],
  },
  {
    title: 'Open source',
    links: [
      { href: LINKS.github, label: 'GitHub' },
      { href: LINKS.releases, label: 'Releases' },
      { href: LINKS.issues, label: 'Report a bug' },
    ],
  },
  {
    title: 'Say hello',
    links: [
      { href: LINKS.email, label: 'support@browseping.com' },
      { href: LINKS.x, label: '@BrowsePing on X' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="overflow-hidden bg-night text-night-ink">
      <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-14 pt-20 pb-14 md:pt-28 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.4fr)]">
        <div>
          <p className="display max-w-[13ch] text-[clamp(2.2rem,4.4vw,4rem)]">Know where the day went.</p>
          <InstallButton tone="light" className="mt-9" />
        </div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 text-[15px] sm:grid-cols-3">
          {COLUMNS.map((col, i) => (
            <div key={col.title} className={i === 2 ? 'max-sm:col-span-2' : undefined}>
              <p className="text-[13.5px] text-night-ink-2">{col.title}</p>
              <ul className="mt-4 space-y-3.5">
                {col.links.map(({ href, label }) => (
                  <li key={label}>
                    <a href={href} {...external(href)} className="text-night-ink/85 underline-offset-4 hover:text-night-ink hover:underline">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="wrap" aria-hidden>
        <Ribbon minute={23.5 * 60} overrides={{}} className="h-4 bg-night-2" />
        <div className="mt-2 flex justify-between text-[12px] text-night-ink-2">
          <span>08:00</span>
          <span>A sample day</span>
          <span>23:30</span>
        </div>
      </div>

      <div className="mt-14 border-t border-night-line">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-6 text-[13.5px] text-night-ink-2">
          <p className="flex items-center gap-2.5">
            <img src="/logo.png" width={18} height={18} alt="" />
            © {new Date().getFullYear()} BrowsePing. Free and open source under the MIT licence.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <ThemeSwitch tone="night" />
            <Link href="/privacy" className="hover:text-night-ink">
              Privacy policy
            </Link>
            <Link href="/terms" className="hover:text-night-ink">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function Prose({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <main className="wrap pt-12 pb-28 md:pt-20">
      <h1 className="display max-w-[16ch] text-[clamp(2.4rem,5.5vw,5rem)]">{title}</h1>
      <p className="mt-5 text-[14px] text-ink-3">Last updated {updated}</p>
      <div className="mt-14 max-w-[68ch] space-y-5 text-[17px] leading-[1.7] text-ink-2 [&_a]:font-medium [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4 [&_h2]:pt-8 [&_h2]:text-[22px] [&_h2]:font-semibold [&_h2]:tracking-[-0.01em] [&_h2]:text-ink [&_li]:pl-1 [&_strong]:font-semibold [&_strong]:text-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        {children}
      </div>
    </main>
  );
}
