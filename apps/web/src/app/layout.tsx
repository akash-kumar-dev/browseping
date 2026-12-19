import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Footer, Nav } from '@/components/frame';
import { themeScript } from '@/components/theme';
import './globals.css';

const mona = localFont({
  src: '../../node_modules/@fontsource-variable/mona-sans/files/mona-sans-latin-wdth-normal.woff2',
  variable: '--font-mona',
  weight: '200 900',
  display: 'swap',
  declarations: [{ prop: 'font-stretch', value: '75% 125%' }],
});

const title = 'BrowsePing: see where your browsing time goes';
const description =
  'BrowsePing counts the time you spend on each site, on its own. Everything stays in your browser. No sign-up. Free for Chrome, Edge and Firefox.';

export const metadata: Metadata = {
  metadataBase: new URL('https://browseping.com'),
  title: { default: title, template: '%s · BrowsePing' },
  description,
  openGraph: { title, description, url: '/', siteName: 'BrowsePing', type: 'website' },
  twitter: { card: 'summary_large_image', title, description, site: '@BrowsePing' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f4f6fa' },
    { media: '(prefers-color-scheme: dark)', color: '#0a1020' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={mona.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
