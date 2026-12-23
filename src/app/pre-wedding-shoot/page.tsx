import type { Metadata } from 'next';
import { PreWeddingShootPage } from '@/components/pages/pre-wedding-shoot/PreWeddingShootPage';
import { JsonLd } from '@/components/seo/JsonLd';
import { metadataFor } from '@/lib/metadata';
import { schemaFor } from '@/lib/schema';
import '@/styles/pages/pre-wedding-shoot.css';

export const metadata: Metadata = metadataFor('pre-wedding-shoot');

export default function Page() {
  return (
    <>
      <JsonLd data={schemaFor('pre-wedding-shoot')} />
      <PreWeddingShootPage />
    </>
  );
}
