import type { Metadata } from 'next';
import { SuratPage } from '@/components/pages/surat/SuratPage';
import { JsonLd } from '@/components/seo/JsonLd';
import { metadataFor } from '@/lib/metadata';
import { schemaFor } from '@/lib/schema';
import '@/styles/pages/surat.css';

export const metadata: Metadata = metadataFor('surat');

export default function Page() {
  return (
    <>
      <JsonLd data={schemaFor('surat')} />
      <SuratPage />
    </>
  );
}
