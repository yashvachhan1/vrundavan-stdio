import { mountPage } from '../mount';
import { planBuilder } from '../features/plan-builder';

const page = {
  features: [planBuilder],
};

export const mount = () => mountPage(page);
