import { mountPage } from '../mount';
import { servicePage } from '../features/service-page';
import { contactForm } from '../features/contact-form';

const page = {
  features: [...servicePage, contactForm],
};

export const mount = () => mountPage(page);
