import { mountPage } from '../mount';
import { servicePage } from '../features/service-page';

const page = {
  plan: {
    prices: { wed: 50000, bri: 23000 },
    names: { wed: 'Wedding (Lagna)', bri: 'Bride side' },
  },
  gallery: { captionFrom: 'figcaption b', altSuffix: ' at a Gujarati wedding in Junagadh' },
  reels: null,
  features: servicePage,
};

export const mount = () => mountPage(page);
