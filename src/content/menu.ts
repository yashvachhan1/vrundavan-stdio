import { pages, type PageKey } from './pages';

/** A page, or a heading with its pages below it. Names come from content/pages.ts. */
type MenuItem = PageKey | { heading: string; items: PageKey[] };

/** The order of the site menu. The footer's Explore list uses the same pages. */
const structure: MenuItem[] = [
  'home',
  {
    heading: 'Services',
    items: ['wedding-photography', 'pre-wedding-shoot', 'engagement-reception', 'cinematic-films'],
  },
  'packages',
  'gallery',
  'films',
  'about',
  'faq',
  'contact',
];

export type MenuLink = { key: PageKey; label: string; href: string };

const link = (key: PageKey): MenuLink => ({ key, label: pages[key].name, href: pages[key].path });

export const menu = structure.map((item) =>
  typeof item === 'string'
    ? link(item)
    : { heading: item.heading, items: item.items.map((key) => link(key)) },
);

export const menuPages = menu.filter((item): item is MenuLink => 'key' in item);
