import { PageShell } from '@/components/layout/PageShell';
import { Hero } from './Hero';
import { MoreFilms } from './MoreFilms';
import { Difference } from './Difference';
import { Candid } from './Candid';
import { PhotoStrip } from './PhotoStrip';
import { PackagePrice } from './PackagePrice';
import { Drone } from './Drone';
import { Questions } from './Questions';
import { LastPhoto } from './LastPhoto';

export function CinematicFilmsPage() {
  return (
    <PageShell page="cinematic-films">
      <Hero />
      <MoreFilms />
      <Difference />
      <Candid />
      <PhotoStrip />
      <PackagePrice />
      <Drone />
      <Questions />
      <LastPhoto />
    </PageShell>
  );
}
