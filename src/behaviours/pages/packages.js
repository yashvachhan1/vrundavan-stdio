import { mountPage } from '../mount';
import { packages } from '../features/packages';

const page = {
  features: [packages],
};

export const mount = () => mountPage(page);
