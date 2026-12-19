export type CategoryId = 'learning' | 'work' | 'reading' | 'social' | 'video' | 'shopping' | 'other';

export const CATEGORIES: Record<CategoryId, { label: string; weight: 'focus' | 'neutral' | 'distraction' }> = {
  learning: { label: 'Learning', weight: 'focus' },
  work: { label: 'Work', weight: 'focus' },
  reading: { label: 'Reading', weight: 'neutral' },
  social: { label: 'Social', weight: 'distraction' },
  video: { label: 'Video', weight: 'distraction' },
  shopping: { label: 'Shopping', weight: 'distraction' },
  other: { label: 'Other', weight: 'neutral' },
};

export const CATEGORY_ORDER: CategoryId[] = ['learning', 'work', 'reading', 'social', 'video', 'shopping', 'other'];

/** Same defaults the extension ships with. */
export const DEFAULT_CATEGORY: Record<string, CategoryId> = {
  'leetcode.com': 'learning',
  'coursera.org': 'learning',
  'github.com': 'work',
  'claude.ai': 'work',
  'reddit.com': 'reading',
  'whatsapp.com': 'social',
  'instagram.com': 'social',
  'x.com': 'social',
  'youtube.com': 'video',
  'amazon.in': 'shopping',
};

export type Overrides = Partial<Record<string, CategoryId>>;

export const categoryOf = (site: string, overrides: Overrides = {}): CategoryId =>
  overrides[site] ?? DEFAULT_CATEGORY[site] ?? 'other';

const m = (clock: string) => {
  const [h, mm] = clock.split(':').map(Number);
  return h! * 60 + mm!;
};

export interface Stretch {
  site: string;
  start: number;
  end: number;
}

/** A made-up day of a student who codes. Minutes since midnight. */
export const SAMPLE_DAY: Stretch[] = [
  ['whatsapp.com', '08:10', '08:35'],
  ['youtube.com', '08:35', '09:00'],
  ['leetcode.com', '09:05', '10:50'],
  ['reddit.com', '10:50', '11:10'],
  ['github.com', '11:10', '12:45'],
  ['instagram.com', '12:45', '13:15'],
  ['claude.ai', '14:00', '14:30'],
  ['github.com', '14:30', '16:15'],
  ['coursera.org', '16:15', '17:30'],
  ['amazon.in', '17:30', '17:50'],
  ['youtube.com', '19:30', '20:30'],
  ['x.com', '20:30', '21:00'],
  ['leetcode.com', '21:15', '22:30'],
  ['instagram.com', '22:30', '23:00'],
].map(([site, a, b]) => ({ site: site!, start: m(a!), end: m(b!) }));

export const DAY_START = m('08:00');
export const DAY_END = m('23:30');
export const HERO_INSTANT = m('16:40');

export interface DayStats {
  total: number;
  sites: { site: string; minutes: number; category: CategoryId }[];
  categories: { id: CategoryId; minutes: number }[];
  focus: number;
  distraction: number;
  score: number | null;
  current: { site: string; minutes: number } | null;
}

/** Totals for everything browsed up to `minute`. */
export function statsAt(minute: number, overrides: Overrides = {}): DayStats {
  const bySite = new Map<string, number>();
  let current: DayStats['current'] = null;
  for (const s of SAMPLE_DAY) {
    if (minute <= s.start) continue;
    const spent = Math.min(minute, s.end) - s.start;
    bySite.set(s.site, (bySite.get(s.site) ?? 0) + spent);
    if (minute < s.end) current = { site: s.site, minutes: spent };
  }
  const sites = [...bySite]
    .map(([site, minutes]) => ({ site, minutes, category: categoryOf(site, overrides) }))
    .sort((a, b) => b.minutes - a.minutes);
  const byCat = new Map<CategoryId, number>();
  for (const s of sites) byCat.set(s.category, (byCat.get(s.category) ?? 0) + s.minutes);
  const categories = CATEGORY_ORDER.filter((id) => byCat.has(id)).map((id) => ({ id, minutes: byCat.get(id)! }));
  let focus = 0;
  let distraction = 0;
  for (const c of categories) {
    const w = CATEGORIES[c.id].weight;
    if (w === 'focus') focus += c.minutes;
    if (w === 'distraction') distraction += c.minutes;
  }
  const decided = focus + distraction;
  return {
    total: sites.reduce((a, s) => a + s.minutes, 0),
    sites,
    categories,
    focus,
    distraction,
    score: decided >= 5 ? Math.round((focus / decided) * 100) : null,
    current,
  };
}

export const duration = (minutes: number) => {
  const h = Math.floor(minutes / 60);
  const mm = Math.round(minutes % 60);
  if (!h) return `${mm}m`;
  return mm ? `${h}h ${mm}m` : `${h}h`;
};

export const clock = (minute: number) => {
  const h = Math.floor(minute / 60) % 24;
  const mm = Math.floor(minute % 60);
  return `${String(h).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
};

/** 1:04:09 or 4:09, like the timer in the extension popup. */
export const timer = (seconds: number) => {
  const s = Math.max(0, Math.floor(seconds));
  const h = Math.floor(s / 3600);
  const pad = (n: number) => String(n).padStart(2, '0');
  const mm = Math.floor((s % 3600) / 60);
  return h ? `${h}:${pad(mm)}:${pad(s % 60)}` : `${mm}:${pad(s % 60)}`;
};
