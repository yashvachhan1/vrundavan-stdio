import { PageShell } from '@/components/layout/PageShell';
import { Hero } from './Hero';
import { Rituals } from './Rituals';
import { WeddingFilm } from './WeddingFilm';
import { MoreWeddings } from './MoreWeddings';
import { PackagePrice } from './PackagePrice';
import { BrideSide } from './BrideSide';
import { Behind } from './Behind';
import { Questions } from './Questions';
import { LastPhoto } from './LastPhoto';

export function WeddingPhotographyPage() {
  return (
    <PageShell page="wedding-photography">
      <Hero />
      <Rituals />
      <WeddingFilm />
      <MoreWeddings />
      <PackagePrice />
      <BrideSide />
      <Behind />
      <Questions />
      <LastPhoto />
    </PageShell>
  );
}
