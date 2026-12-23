import { mountPage } from '../mount';
import { servicePage } from '../features/service-page';

const page = {
  plan: { prices: { pre: 15000 }, names: { pre: 'Pre-wedding shoot' } },
  gallery: { altSuffix: ' pre-wedding shoot, Junagadh' },
  reels: '.v .pp-rl video, .v #film video',
  features: servicePage,
};

export const mount = () => mountPage(page);
