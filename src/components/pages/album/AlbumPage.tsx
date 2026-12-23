import { PageShell } from '@/components/layout/PageShell';
import { Hero } from './Hero';
import { Photos } from './Photos';
import { AlbumFilm } from './AlbumFilm';
import { Story } from './Story';
import { Details } from './Details';
import { MoreAlbums } from './MoreAlbums';
import { LastPhoto } from './LastPhoto';

export function AlbumPage() {
  return (
    <PageShell page="album">
      <Hero />
      <Photos />
      <AlbumFilm />
      <Story />
      <Details />
      <MoreAlbums />
      <LastPhoto />
    </PageShell>
  );
}
