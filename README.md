<div align="center">
  <img src=".github/assets/logo.png" alt="BrowsePing" width="220" />

  <p>Screen time for your browser. Private by default: every number is computed on your device.</p>

  <p>
    <a href="https://browseping.com">Website</a> •
    <a href="https://chromewebstore.google.com/detail/browseping/lkcmcldjgmbojnhepnhegkmddfempmcd">Chrome Web Store</a> •
    <a href="https://microsoftedge.microsoft.com/addons/detail/browseping/jhdfmcopfogjnbapgfgddjiokgkllgpa">Edge Add-ons</a> •
    <a href="https://addons.mozilla.org/firefox/addon/browseping">Firefox Add-ons</a> •
    <a href="https://x.com/BrowsePing">X</a>
  </p>
</div>

BrowsePing measures how long the tab in front of you stays in front of you, and turns that into a clear picture of your day, week and year. There is no account and no server. The extension contains no code that sends data anywhere.

## Features

- **Automatic tracking** of the active tab, per site. Pauses when you step away or lock the screen, keeps counting while a lecture or video plays.
- **Three ways to open it**: a popup for a quick look, a side panel that stays beside your work, and a full-tab dashboard with the details.
- **Today**: total time, a timeline of your day, top sites, categories and when you browsed.
- **Week, month and year**: daily bars by category, comparisons with the previous period, and a year heatmap.
- **Focus score and streaks**: time on learning and work versus social, video and shopping, with a daily focus goal.
- **Sites**: search, filter, change a site's category, stop tracking it or delete its data.
- **Your data, your control**: export to JSON or CSV, restore a backup, delete everything. Optional import of your past browsing history.
- **Light and dark** themes that follow your system.

## Install

| Browser | Get it |
| --- | --- |
| Chrome, Brave, Opera, Vivaldi, Arc | [Chrome Web Store](https://chromewebstore.google.com/detail/browseping/lkcmcldjgmbojnhepnhegkmddfempmcd) |
| Edge | [Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/browseping/jhdfmcopfogjnbapgfgddjiokgkllgpa) |
| Firefox 115 or newer | [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/browseping) |
| Safari (macOS) | Build it yourself, see the [extension README](apps/extension/README.md) |

Zips for every browser are also attached to each [GitHub release](https://github.com/akash-kumar-dev/browseping/releases).

## Privacy

- Only the site name is stored (`github.com`), never the page URL or title.
- Data lives in IndexedDB in your browser profile.
- Private windows are never tracked.
- Optional permissions (browser history) are only requested when you click the button that needs them.

## Repository

This is a pnpm monorepo.

```
apps/
  extension/   the browser extension (WXT, React, Dexie)
  web/         the website, browseping.com (Next.js)
```

## Development

Requires Node 22+ and pnpm.

```bash
git clone https://github.com/akash-kumar-dev/browseping.git
cd browseping
pnpm install
pnpm dev            # extension in Chrome with hot reload
pnpm dev:firefox    # extension in Firefox with hot reload
pnpm dev:web        # website at http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `pnpm build` | Builds every app (extension for all browsers, and the website) |
| `pnpm zip` | Store-ready extension zips for every browser |
| `pnpm typecheck` | TypeScript across the repo |

Each app has its own README with details: [extension](apps/extension/README.md), [website](apps/web/README.md).

## Contributing

Read the [contributing guide](CONTRIBUTING.md). Questions or ideas: open an [issue](https://github.com/akash-kumar-dev/browseping/issues/new/choose), email [support@browseping.com](mailto:support@browseping.com) or reach out on [X](https://x.com/BrowsePing).

## License

MIT. See [LICENSE](LICENSE).

## Contributors

Thanks to everyone who has contributed to BrowsePing.

<a href="https://github.com/akash-kumar-dev/browseping/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=akash-kumar-dev/browseping" />
</a>
