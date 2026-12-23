import type { Metadata } from 'next';
import { AlbumPage } from '@/components/pages/album/AlbumPage';
import { JsonLd } from '@/components/seo/JsonLd';
import { metadataFor } from '@/lib/metadata';
import { schemaFor } from '@/lib/schema';
import '@/styles/pages/album.css';

export const metadata: Metadata = metadataFor('album');

export default function Page() {
  return (
    <>
      <JsonLd data={schemaFor('album')} />
      <AlbumPage />
    </>
  );
}
