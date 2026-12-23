import type { Metadata } from 'next';
import { JournalPage } from '@/components/pages/journal/JournalPage';
import { JsonLd } from '@/components/seo/JsonLd';
import { metadataFor } from '@/lib/metadata';
import { schemaFor } from '@/lib/schema';
import '@/styles/pages/journal.css';

export const metadata: Metadata = metadataFor('journal');

export default function Page() {
  return (
    <>
      <JsonLd data={schemaFor('journal')} />
      <JournalPage />
    </>
  );
}
