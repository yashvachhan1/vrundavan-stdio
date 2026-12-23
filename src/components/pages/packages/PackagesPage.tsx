import { PageShell } from '@/components/layout/PageShell';
import { Hero } from './Hero';
import { PackageGrid } from './PackageGrid';
import { Combinations } from './Combinations';
import { Extras } from './Extras';
import { Booking } from './Booking';
import { Questions } from './Questions';
import { LastPhoto } from './LastPhoto';

export function PackagesPage() {
  return (
    <PageShell page="packages">
      <Hero />
      <PackageGrid />
      <Combinations />
      <Extras />
      <Booking />
      <Questions />
      <LastPhoto />
    </PageShell>
  );
}
