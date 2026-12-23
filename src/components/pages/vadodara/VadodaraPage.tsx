import { PageShell } from '@/components/layout/PageShell';
import { Hero } from './Hero';
import { GarbaNight } from './GarbaNight';
import { Film } from './Film';
import { PhotoWall } from './PhotoWall';
import { Places } from './Places';
import { Price } from './Price';
import { Questions } from './Questions';
import { LastPhoto } from './LastPhoto';

export function VadodaraPage() {
  return (
    <PageShell page="vadodara">
      <Hero />
      <GarbaNight />
      <Film />
      <PhotoWall />
      <Places />
      <Price />
      <Questions />
      <LastPhoto />
    </PageShell>
  );
}
