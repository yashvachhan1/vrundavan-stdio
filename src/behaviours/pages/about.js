import { mountPage } from '../mount';
import { servicePage } from '../features/service-page';

const page = {
  features: servicePage,
};

export const mount = () => mountPage(page);
