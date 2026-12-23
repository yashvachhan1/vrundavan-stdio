import { PageShell } from '@/components/layout/PageShell';
import { Hero } from './Hero';
import { HighlightFilms } from './HighlightFilms';
import { Teasers } from './Teasers';
import { Reels } from './Reels';
import { Questions } from './Questions';
import { LastPhoto } from './LastPhoto';

export function FilmsPage() {
  return (
    <PageShell page="films">
      <Hero />
      <HighlightFilms />
      <Teasers />
      <Reels />
      <Questions />
      <LastPhoto />
    </PageShell>
  );
}
