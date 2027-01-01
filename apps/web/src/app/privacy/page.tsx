import type { Metadata } from 'next';
import { Prose } from '@/components/frame';
import { LINKS, external } from '@/lib/links';

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: 'What the BrowsePing extension and website store, and where.',
};

export default function PrivacyPage() {
  return (
    <Prose title="Privacy policy" updated="20 December 2026">
      <p>
        BrowsePing is a browser extension that shows how you spend time on websites. This page explains what it stores
        and where. The short version: your browsing data stays in your browser.
      </p>

      <h2>What the extension stores</h2>
      <ul>
        <li>The name of each site you spend time on, such as github.com. Files you open from your computer are counted together as &quot;Local files&quot;.</li>
        <li>How long you spent on each site, and when in the day.</li>
        <li>Your settings, such as categories, ignored sites and your daily goal.</li>
      </ul>
      <p>
        It never stores page addresses, page titles or anything you type, and it never tracks private or incognito
        windows.
      </p>

      <h2>Where it is stored</h2>
      <p>
        Everything is saved in your browser&apos;s own storage on your device. The extension doesn&apos;t send your
        browsing data to us or to anyone else. There is no account and no sign-up.
      </p>

      <h2>Browser history import</h2>
      <p>
        If you choose to import your past browsing, the extension asks for access to your browser history. It reads the
        history once to estimate time on earlier days and saves only site names and estimated times, in your browser.
        You can delete the estimates at any time.
      </p>

      <h2>Permissions</h2>
      <ul>
        <li><strong>Tabs</strong>: to see which site is open in the tab in front of you.</li>
        <li><strong>Idle</strong>: to stop counting when you step away or lock the screen.</li>
        <li><strong>Storage</strong>: to save your data and settings in the browser.</li>
        <li><strong>Alarms</strong>: to save progress every minute.</li>
        <li><strong>Favicon</strong> (Chrome and Edge): to show site icons from the browser&apos;s own cache.</li>
        <li><strong>Side panel</strong> (Chrome and Edge): to open BrowsePing beside the page.</li>
        <li><strong>History</strong> (optional): only if you choose to import past browsing.</li>
      </ul>

      <h2>Deleting your data</h2>
      <p>
        You can delete one site or everything from the extension&apos;s settings. Removing the extension also removes
        its data from your browser.
      </p>

      <h2>This website</h2>
      <p>
        browseping.com has no accounts, no ads and no tracking cookies. Like most websites, the server that hosts it
        may keep short-lived technical logs, such as IP addresses, to keep the site running and secure.
      </p>

      <h2>Changes and contact</h2>
      <p>
        If this policy changes, the new version will be posted here with a new date. Questions:{' '}
        <a href={LINKS.email}>support@browseping.com</a>. The extension&apos;s code is public on{' '}
        <a href={LINKS.github} {...external(LINKS.github)}>
          GitHub
        </a>.
      </p>
    </Prose>
  );
}
