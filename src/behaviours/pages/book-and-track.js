import { mountPage } from '../mount';
import { bookAndTrack } from '../features/book-and-track';

const page = {
  features: [bookAndTrack],
};

export const mount = () => mountPage(page);
