import { ImageResponse } from 'next/og';

export const alt = 'BrowsePing: see where your browsing time goes';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const BARS = [
  ['#2f5bd3', 26],
  ['#dd8a2b', 6],
  ['#14919b', 22],
  ['#d2566f', 7],
  ['#2f5bd3', 14],
  ['#b0659f', 4],
  ['#dd8a2b', 9],
  ['#14919b', 12],
] as const;

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#f4f6fa', padding: 72, color: '#0e1a3a' }}>
        <div style={{ fontSize: 34, fontWeight: 700 }}>BrowsePing</div>
        <div style={{ fontSize: 92, fontWeight: 700, lineHeight: 1.02, letterSpacing: -3, maxWidth: 950 }}>
          See where your browsing time goes.
        </div>
        <div style={{ display: 'flex', height: 34, gap: 4, borderRadius: 8, overflow: 'hidden' }}>
          {BARS.map(([color, grow], i) => (
            <div key={i} style={{ background: color, flexGrow: grow, height: '100%' }} />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
