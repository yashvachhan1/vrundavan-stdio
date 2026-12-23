import type { MetadataRoute } from 'next';
import { pages } from '@/content/pages';
import { absolute } from '@/content/studio';

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(pages)
    .filter((page) => page.index)
    .map((page) => ({ url: absolute(page.path) }));
}
