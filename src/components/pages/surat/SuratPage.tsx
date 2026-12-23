import { PageShell } from '@/components/layout/PageShell';
import { Hero } from './Hero';
import { TwoHomes } from './TwoHomes';
import { Film } from './Film';
import { PhotoWall } from './PhotoWall';
import { Places } from './Places';
import { Price } from './Price';
import { Questions } from './Questions';
import { LastPhoto } from './LastPhoto';

export function SuratPage() {
  return (
    <PageShell page="surat">
      <Hero />
      <TwoHomes />
      <Film />
      <PhotoWall />
      <Places />
      <Price />
      <Questions />
      <LastPhoto />
    </PageShell>
  );
}
