import { PageShell } from '@/components/layout/PageShell';
import { Hero } from './Hero';
import { Albums } from './Albums';
import { LastPhoto } from './LastPhoto';

export function GalleryPage() {
  return (
    <PageShell page="gallery">
      <Hero />
      <Albums />
      <LastPhoto />
    </PageShell>
  );
}
