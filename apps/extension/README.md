# BrowsePing extension

The browser extension. Built with [WXT](https://wxt.dev), React, TypeScript, Tailwind CSS, [Dexie](https://dexie.org) and [Lucide](https://lucide.dev) icons.

Run these from the repository root (`pnpm dev`, `pnpm build`), or from this folder.

## Browsers

| Browser | Install a local build |
| --- | --- |
| Chrome, Edge, Brave, Opera, Vivaldi, Arc | Load `.output/chrome-mv3` unpacked |
| Firefox 115+ | Load `.output/firefox-mv3` from `about:debugging` |
| Safari (macOS) | Convert with `xcrun safari-web-extension-packager .output/safari-mv3` and run from Xcode |

## Scripts

| Script | What it does |
| --- | --- |
| `pnpm dev` / `pnpm dev:firefox` | Run in a fresh browser profile with hot reload |
| `pnpm build` | Production builds for Chrome, Firefox, Edge and Safari in `.output/` |
| `pnpm zip` | Store-ready zips for every browser |
| `pnpm typecheck` | TypeScript |

## Structure

```
src/
  entrypoints/       background worker, popup, side panel, dashboard, welcome page
  core/              tracking, database, metrics, settings. No React.
  ui/                design tokens, shared components, charts
  views/             screens shared between the dashboard, popup and side panel
```
