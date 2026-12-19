import { DayProvider } from '@/components/day-context';
import { Hero } from '@/components/hero';
import { FocusSection, Surfaces, TryCategories } from '@/components/sections-a';
import { ControlSection, Install, MediaSection, Privacy, YearSection } from '@/components/sections-b';

export default function Home() {
  return (
    <main>
      <DayProvider>
        <Hero />
        <FocusSection />
        <Surfaces />
        <TryCategories />
      </DayProvider>
      <Privacy />
      <MediaSection />
      <YearSection />
      <ControlSection />
      <Install />
    </main>
  );
}
