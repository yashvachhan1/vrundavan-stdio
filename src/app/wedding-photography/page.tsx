import type { Metadata } from 'next';
import { WeddingPhotographyPage } from '@/components/pages/wedding-photography/WeddingPhotographyPage';
import { JsonLd } from '@/components/seo/JsonLd';
import { metadataFor } from '@/lib/metadata';
import { schemaFor } from '@/lib/schema';
import '@/styles/pages/wedding-photography.css';

export const metadata: Metadata = metadataFor('wedding-photography');

export default function Page() {
  return (
    <>
      <JsonLd data={schemaFor('wedding-photography')} />
      <WeddingPhotographyPage />
    </>
  );
}
