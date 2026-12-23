import type { Metadata } from 'next';
import { AboutPage } from '@/components/pages/about/AboutPage';
import { JsonLd } from '@/components/seo/JsonLd';
import { metadataFor } from '@/lib/metadata';
import { schemaFor } from '@/lib/schema';
import '@/styles/pages/about.css';

export const metadata: Metadata = metadataFor('about');

export default function Page() {
  return (
    <>
      <JsonLd data={schemaFor('about')} />
      <AboutPage />
    </>
  );
}
