import type { Metadata } from 'next';
import { PrivacyPage } from '@/components/pages/privacy/PrivacyPage';
import { JsonLd } from '@/components/seo/JsonLd';
import { metadataFor } from '@/lib/metadata';
import { schemaFor } from '@/lib/schema';
import '@/styles/pages/privacy.css';

export const metadata: Metadata = metadataFor('privacy');

export default function Page() {
  return (
    <>
      <JsonLd data={schemaFor('privacy')} />
      <PrivacyPage />
    </>
  );
}
