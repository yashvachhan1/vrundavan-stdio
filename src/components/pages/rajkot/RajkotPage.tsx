import { PageShell } from '@/components/layout/PageShell';
import { Hero } from './Hero';
import { PhotoWall } from './PhotoWall';
import { Film } from './Film';
import { OneFamily } from './OneFamily';
import { Places } from './Places';
import { Price } from './Price';
import { Questions } from './Questions';
import { LastPhoto } from './LastPhoto';

export function RajkotPage() {
  return (
    <PageShell page="rajkot">
      <Hero />
      <PhotoWall />
      <Film />
      <OneFamily />
      <Places />
      <Price />
      <Questions />
      <LastPhoto />
    </PageShell>
  );
}
