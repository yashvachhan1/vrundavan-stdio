'use client';

import { useEffect } from 'react';
import type { PageKey } from '@/content/pages';

type Behaviour = { mount: () => () => void };

/** Each page downloads only its own script. */
const behaviours: Record<PageKey, () => Promise<Behaviour>> = {
  about: () => import('@/behaviours/pages/about'),
  ahmedabad: () => import('@/behaviours/pages/ahmedabad'),
  album: () => import('@/behaviours/pages/album'),
  'book-and-track': () => import('@/behaviours/pages/book-and-track'),
  'cinematic-films': () => import('@/behaviours/pages/cinematic-films'),
  contact: () => import('@/behaviours/pages/contact'),
  'engagement-reception': () => import('@/behaviours/pages/engagement-reception'),
  faq: () => import('@/behaviours/pages/faq'),
  films: () => import('@/behaviours/pages/films'),
  gallery: () => import('@/behaviours/pages/gallery'),
  home: () => import('@/behaviours/pages/home'),
  'journal-cost-guide': () => import('@/behaviours/pages/journal-cost-guide'),
  journal: () => import('@/behaviours/pages/journal'),
  packages: () => import('@/behaviours/pages/packages'),
  'plan-builder': () => import('@/behaviours/pages/plan-builder'),
  'pre-wedding-shoot': () => import('@/behaviours/pages/pre-wedding-shoot'),
  privacy: () => import('@/behaviours/pages/privacy'),
  rajkot: () => import('@/behaviours/pages/rajkot'),
  surat: () => import('@/behaviours/pages/surat'),
  terms: () => import('@/behaviours/pages/terms'),
  vadodara: () => import('@/behaviours/pages/vadodara'),
  'wedding-photography': () => import('@/behaviours/pages/wedding-photography'),
};

export function PageBehaviour({ page }: { page: PageKey }) {
  useEffect(() => {
    let stop: (() => void) | undefined;
    let left = false;
    behaviours[page]().then(({ mount }) => {
      if (!left) stop = mount();
    });
    return () => {
      left = true;
      stop?.();
    };
  }, [page]);
  return null;
}
