import type { Metadata } from 'next';
import { RajkotPage } from '@/components/pages/rajkot/RajkotPage';
import { JsonLd } from '@/components/seo/JsonLd';
import { metadataFor } from '@/lib/metadata';
import { schemaFor } from '@/lib/schema';
import '@/styles/pages/rajkot.css';

export const metadata: Metadata = metadataFor('rajkot');

export default function Page() {
  return (
    <>
      <JsonLd data={schemaFor('rajkot')} />
      <RajkotPage />
    </>
  );
}
