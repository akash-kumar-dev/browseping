import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="wrap grid min-h-[60vh] content-center py-24">
      <p className="num wide text-[clamp(6rem,18vw,14rem)] leading-[0.85] font-semibold tracking-[-0.04em] text-navy">404</p>
      <h1 className="display mt-6 text-[clamp(1.8rem,3.6vw,3rem)]">This page doesn&apos;t exist.</h1>
      <Link href="/" className="mt-8 w-fit rounded-full bg-ink px-6 py-3 text-[15px] font-semibold text-paper hover:bg-navy">
        Go to the home page
      </Link>
    </main>
  );
}
