import { mountPage } from '../mount';
import { popups } from '../features/home/popups';
import { mediaViewer } from '../features/home/media-viewer';
import { datePicker } from '../features/home/date-picker';
import { scrollScenes } from '../features/home/scroll-scenes';
import { actions } from '../features/home/actions';

const page = {
  header: { hero: '.v .hero', afterHero: true },
  features: [actions, popups, mediaViewer, datePicker, scrollScenes],
};

export const mount = () => mountPage(page);
