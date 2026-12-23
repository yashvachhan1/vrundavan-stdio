import type { Metadata } from 'next';
import { EngagementReceptionPage } from '@/components/pages/engagement-reception/EngagementReceptionPage';
import { JsonLd } from '@/components/seo/JsonLd';
import { metadataFor } from '@/lib/metadata';
import { schemaFor } from '@/lib/schema';
import '@/styles/pages/engagement-reception.css';

export const metadata: Metadata = metadataFor('engagement-reception');

export default function Page() {
  return (
    <>
      <JsonLd data={schemaFor('engagement-reception')} />
      <EngagementReceptionPage />
    </>
  );
}
