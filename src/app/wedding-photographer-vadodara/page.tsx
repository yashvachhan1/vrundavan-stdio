import type { Metadata } from 'next';
import { VadodaraPage } from '@/components/pages/vadodara/VadodaraPage';
import { JsonLd } from '@/components/seo/JsonLd';
import { metadataFor } from '@/lib/metadata';
import { schemaFor } from '@/lib/schema';
import '@/styles/pages/vadodara.css';

export const metadata: Metadata = metadataFor('vadodara');

export default function Page() {
  return (
    <>
      <JsonLd data={schemaFor('vadodara')} />
      <VadodaraPage />
    </>
  );
}
