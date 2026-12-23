import type { Metadata } from 'next';
import { TermsPage } from '@/components/pages/terms/TermsPage';
import { JsonLd } from '@/components/seo/JsonLd';
import { metadataFor } from '@/lib/metadata';
import { schemaFor } from '@/lib/schema';
import '@/styles/pages/terms.css';

export const metadata: Metadata = metadataFor('terms');

export default function Page() {
  return (
    <>
      <JsonLd data={schemaFor('terms')} />
      <TermsPage />
    </>
  );
}
