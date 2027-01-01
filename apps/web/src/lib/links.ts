export const LINKS = {
  chrome: 'https://chromewebstore.google.com/detail/browseping/lkcmcldjgmbojnhepnhegkmddfempmcd',
  edge: 'https://microsoftedge.microsoft.com/addons/detail/browseping/jhdfmcopfogjnbapgfgddjiokgkllgpa',
  firefox: 'https://addons.mozilla.org/firefox/addon/browseping',
  github: 'https://github.com/akash-kumar-dev/browseping',
  releases: 'https://github.com/akash-kumar-dev/browseping/releases',
  issues: 'https://github.com/akash-kumar-dev/browseping/issues/new/choose',
  x: 'https://x.com/BrowsePing',
  email: 'mailto:support@browseping.com',
} as const;

export type Browser = 'chrome' | 'edge' | 'firefox';

export const BROWSER_NAME: Record<Browser, string> = {
  chrome: 'Chrome',
  edge: 'Edge',
  firefox: 'Firefox',
};

export function detectBrowser(ua: string): Browser {
  if (/firefox|fxios/i.test(ua)) return 'firefox';
  if (/edg\//i.test(ua)) return 'edge';
  return 'chrome';
}

/** Props that open links to other sites in a new tab. */
export const external = (href: string) =>
  href.startsWith('http') ? ({ target: '_blank', rel: 'noopener noreferrer' } as const) : {};
