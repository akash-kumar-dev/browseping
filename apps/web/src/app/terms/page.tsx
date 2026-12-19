import type { Metadata } from 'next';
import { Prose } from '@/components/frame';
import { LINKS } from '@/lib/links';

export const metadata: Metadata = {
  title: 'Terms',
  description: 'Terms for using the BrowsePing extension and website.',
};

export default function TermsPage() {
  return (
    <Prose title="Terms" updated="20 December 2026">
      <p>By installing BrowsePing or using browseping.com, you agree to these terms.</p>

      <h2>The software</h2>
      <p>
        BrowsePing is free and open source under the <a href={`${LINKS.github}/blob/main/LICENSE`}>MIT licence</a>.
        You may use, copy, change and share it under that licence.
      </p>

      <h2>No warranty</h2>
      <p>
        BrowsePing is provided as it is, without any warranty. Times are measured as carefully as possible, but they
        may not be exact, and imported history is an estimate. Don&apos;t rely on BrowsePing for billing, payroll or
        legal records.
      </p>

      <h2>Your data</h2>
      <p>
        Your browsing data stays in your browser, and you are responsible for keeping backups if you need them. See the{' '}
        <a href="/privacy">privacy policy</a> for details.
      </p>

      <h2>Fair use</h2>
      <p>
        Don&apos;t use BrowsePing to monitor other people without their knowledge and consent.
      </p>

      <h2>Changes and contact</h2>
      <p>
        These terms may change. The latest version is always on this page. Questions:{' '}
        <a href={LINKS.email}>support@browseping.com</a>.
      </p>
    </Prose>
  );
}
