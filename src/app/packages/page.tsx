import type { Metadata } from 'next';
import { PackagesPage } from '@/components/pages/packages/PackagesPage';
import { JsonLd } from '@/components/seo/JsonLd';
import { metadataFor } from '@/lib/metadata';
import { schemaFor } from '@/lib/schema';
import '@/styles/pages/packages.css';

export const metadata: Metadata = metadataFor('packages');

export default function Page() {
  return (
    <>
      <JsonLd data={schemaFor('packages')} />
      <PackagesPage />
    </>
  );
}
