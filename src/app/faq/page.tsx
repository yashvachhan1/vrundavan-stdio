import type { Metadata } from 'next';
import { FaqPage } from '@/components/pages/faq/FaqPage';
import { JsonLd } from '@/components/seo/JsonLd';
import { metadataFor } from '@/lib/metadata';
import { schemaFor } from '@/lib/schema';
import '@/styles/pages/faq.css';

export const metadata: Metadata = metadataFor('faq');

export default function Page() {
  return (
    <>
      <JsonLd data={schemaFor('faq')} />
      <FaqPage />
    </>
  );
}
