import type { Metadata } from 'next';
import { FilmsPage } from '@/components/pages/films/FilmsPage';
import { JsonLd } from '@/components/seo/JsonLd';
import { metadataFor } from '@/lib/metadata';
import { schemaFor } from '@/lib/schema';
import '@/styles/pages/films.css';

export const metadata: Metadata = metadataFor('films');

export default function Page() {
  return (
    <>
      <JsonLd data={schemaFor('films')} />
      <FilmsPage />
    </>
  );
}
