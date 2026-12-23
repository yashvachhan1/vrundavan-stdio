import type { Metadata } from 'next';
import { GalleryPage } from '@/components/pages/gallery/GalleryPage';
import { JsonLd } from '@/components/seo/JsonLd';
import { metadataFor } from '@/lib/metadata';
import { schemaFor } from '@/lib/schema';
import '@/styles/pages/gallery.css';

export const metadata: Metadata = metadataFor('gallery');

export default function Page() {
  return (
    <>
      <JsonLd data={schemaFor('gallery')} />
      <GalleryPage />
    </>
  );
}
