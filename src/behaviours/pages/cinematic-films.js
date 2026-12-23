import { mountPage } from '../mount';
import { servicePage } from '../features/service-page';

const page = {
  plan: { prices: { cin: 60000 }, names: { cin: 'Cinematic & candid' } },
  features: servicePage,
};

export const mount = () => mountPage(page);
