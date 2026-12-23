import { PageShell } from '@/components/layout/PageShell';
import { Hero } from './Hero';
import { Reels } from './Reels';
import { Film } from './Film';
import { Places } from './Places';
import { PhotoWall } from './PhotoWall';
import { PhotoStrip } from './PhotoStrip';
import { BetweenShots } from './BetweenShots';
import { PackagePrice } from './PackagePrice';
import { Questions } from './Questions';
import { LastPhoto } from './LastPhoto';

export function PreWeddingShootPage() {
  return (
    <PageShell page="pre-wedding-shoot">
      <Hero />
      <Reels />
      <Film />
      <Places />
      <PhotoWall />
      <PhotoStrip />
      <BetweenShots />
      <PackagePrice />
      <Questions />
      <LastPhoto />
    </PageShell>
  );
}
