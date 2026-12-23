import type { Metadata } from 'next';
import { pages, type PageInfo, type PageKey } from '@/content/pages';
import { studio } from '@/content/studio';

const shareImage = {
  url: '/images/og-default.jpg',
  width: 1200,
  height: 630,
  alt: 'Bride and groom on their wedding stage, photographed by Vrundavan Studio, Junagadh',
};

export function metadataFor(key: PageKey): Metadata {
  const { title, description, path, index }: PageInfo = pages[key];
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: index
      ? { index: true, follow: true, googleBot: { 'max-image-preview': 'large' } }
      : { index: false, follow: true },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: studio.name,
      title,
      description,
      url: path,
      images: [shareImage],
    },
    twitter: { card: 'summary_large_image', title, description, images: [shareImage.url] },
  };
}
