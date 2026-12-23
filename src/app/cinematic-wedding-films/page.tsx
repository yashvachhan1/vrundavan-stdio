import type { Metadata } from 'next';
import { CinematicFilmsPage } from '@/components/pages/cinematic-films/CinematicFilmsPage';
import { JsonLd } from '@/components/seo/JsonLd';
import { metadataFor } from '@/lib/metadata';
import { schemaFor } from '@/lib/schema';
import '@/styles/pages/cinematic-films.css';

export const metadata: Metadata = metadataFor('cinematic-films');

export default function Page() {
  return (
    <>
      <JsonLd data={schemaFor('cinematic-films')} />
      <CinematicFilmsPage />
    </>
  );
}
