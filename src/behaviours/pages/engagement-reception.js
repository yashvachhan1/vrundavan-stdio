import { mountPage } from '../mount';
import { servicePage } from '../features/service-page';

const page = {
  plan: { prices: { eng: 23000, rec: 23000 }, names: { eng: 'Engagement', rec: 'Reception' } },
  features: servicePage,
};

export const mount = () => mountPage(page);
