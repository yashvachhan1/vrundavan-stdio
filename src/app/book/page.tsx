import type { Metadata } from 'next';
import { BookAndTrackPage } from '@/components/pages/book-and-track/BookAndTrackPage';
import { JsonLd } from '@/components/seo/JsonLd';
import { metadataFor } from '@/lib/metadata';
import { schemaFor } from '@/lib/schema';
import '@/styles/pages/book-and-track.css';

export const metadata: Metadata = metadataFor('book-and-track');

export default function Page() {
  return (
    <>
      <JsonLd data={schemaFor('book-and-track')} />
      <BookAndTrackPage />
    </>
  );
}
