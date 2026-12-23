import { PageShell } from '@/components/layout/PageShell';
import { Hero } from './Hero';
import { TwoCities } from './TwoCities';
import { PhotoWall } from './PhotoWall';
import { Reel } from './Reel';
import { Places } from './Places';
import { Price } from './Price';
import { Questions } from './Questions';
import { LastPhoto } from './LastPhoto';

export function AhmedabadPage() {
  return (
    <PageShell page="ahmedabad">
      <Hero />
      <TwoCities />
      <PhotoWall />
      <Reel />
      <Places />
      <Price />
      <Questions />
      <LastPhoto />
    </PageShell>
  );
}
