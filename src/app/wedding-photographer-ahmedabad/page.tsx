import type { Metadata } from 'next';
import { AhmedabadPage } from '@/components/pages/ahmedabad/AhmedabadPage';
import { JsonLd } from '@/components/seo/JsonLd';
import { metadataFor } from '@/lib/metadata';
import { schemaFor } from '@/lib/schema';
import '@/styles/pages/ahmedabad.css';

export const metadata: Metadata = metadataFor('ahmedabad');

export default function Page() {
  return (
    <>
      <JsonLd data={schemaFor('ahmedabad')} />
      <AhmedabadPage />
    </>
  );
}
