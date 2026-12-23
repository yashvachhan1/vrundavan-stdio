import { mountPage } from '../mount';
import { servicePage } from '../features/service-page';
import { galleryFilters } from '../features/gallery-filters';

const page = {
  features: [...servicePage, galleryFilters],
};

export const mount = () => mountPage(page);
