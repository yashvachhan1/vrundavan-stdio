import type { Metadata } from 'next';
import { HomePage } from '@/components/pages/home/HomePage';
import { JsonLd } from '@/components/seo/JsonLd';
import { metadataFor } from '@/lib/metadata';
import { schemaFor } from '@/lib/schema';
import '@/styles/pages/home.css';

export const metadata: Metadata = metadataFor('home');

export default function Page() {
  return (
    <>
      <JsonLd data={schemaFor('home')} />
      <HomePage />
    </>
  );
}
