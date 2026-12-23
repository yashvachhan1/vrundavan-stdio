import type { Metadata } from 'next';
import { ContactPage } from '@/components/pages/contact/ContactPage';
import { JsonLd } from '@/components/seo/JsonLd';
import { metadataFor } from '@/lib/metadata';
import { schemaFor } from '@/lib/schema';
import '@/styles/pages/contact.css';

export const metadata: Metadata = metadataFor('contact');

export default function Page() {
  return (
    <>
      <JsonLd data={schemaFor('contact')} />
      <ContactPage />
    </>
  );
}
