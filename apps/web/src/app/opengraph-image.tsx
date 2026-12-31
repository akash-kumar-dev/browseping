import { ImageResponse } from 'next/og';

export const alt = 'BrowsePing: see where your browsing time goes';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const BARS = [
  ['#007aff', 26],
  ['#ff9500', 6],
  ['#2aa9be', 22],
  ['#ff2d55', 7],
  ['#007aff', 14],
  ['#a2845e', 4],
  ['#ff9500', 9],
  ['#2aa9be', 12],
] as const;

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#f5f5f7', padding: 72, color: '#1d1d1f' }}>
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
