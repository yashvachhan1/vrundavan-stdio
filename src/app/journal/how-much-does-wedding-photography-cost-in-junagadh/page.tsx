import type { Metadata } from 'next';
import { JournalCostGuidePage } from '@/components/pages/journal-cost-guide/JournalCostGuidePage';
import { JsonLd } from '@/components/seo/JsonLd';
import { metadataFor } from '@/lib/metadata';
import { schemaFor } from '@/lib/schema';
import '@/styles/pages/journal-cost-guide.css';

export const metadata: Metadata = metadataFor('journal-cost-guide');

export default function Page() {
  return (
    <>
      <JsonLd data={schemaFor('journal-cost-guide')} />
      <JournalCostGuidePage />
    </>
  );
}
