import { faqs, type Faq } from '@/content/faqs';
import { films } from '@/content/films';
import { galleryPhotos } from '@/content/gallery-photos';
import { pages, type PageInfo, type PageKey } from '@/content/pages';
import { absolute, siteUrl, studio } from '@/content/studio';

const context = 'https://schema.org';
const businessId = `${siteUrl}/#studio`;
const business = { '@id': businessId };

const localBusiness = {
  '@context': context,
  '@type': 'LocalBusiness',
  '@id': businessId,
  name: studio.name,
  description: studio.description,
  url: `${siteUrl}/`,
  telephone: studio.phone,
  image: absolute('/images/og-default.jpg'),
  logo: absolute('/images/vrundavan-studio-logo.svg'),
  priceRange: '₹11,500 - ₹60,000',
  currenciesAccepted: 'INR',
  address: {
    '@type': 'PostalAddress',
    streetAddress: studio.street,
    addressLocality: studio.city,
    addressRegion: studio.region,
    postalCode: studio.postalCode || undefined,
    addressCountry: 'IN',
  },
  openingHours: studio.openingHours || undefined,
  areaServed: ['Junagadh', 'Rajkot', 'Ahmedabad', 'Vadodara', 'Surat', 'Saurashtra', 'Gujarat'],
  hasMap: studio.map,
  sameAs: [studio.instagram],
};

type Offer = [name: string, price: number];

const service = (key: PageKey, serviceType: string, offers: Offer[], areaServed = 'Gujarat') => ({
  '@context': context,
  '@type': 'Service',
  name: pages[key].name,
  description: pages[key].description,
  serviceType,
  url: absolute(pages[key].path),
  provider: { '@type': 'LocalBusiness', ...business, name: studio.name },
  areaServed,
  offers: offers.map(([name, price]) => ({
    '@type': 'Offer',
    name,
    price,
    priceCurrency: 'INR',
    url: absolute(pages[key].path),
  })),
});

const allPackages: Offer[] = [
  ['Pre-wedding shoot', 15000],
  ['Engagement', 23000],
  ['Wedding (Lagna)', 50000],
  ['Cinematic & candid', 60000],
  ['Reception', 23000],
  ['Bride side', 23000],
];

const webPage = (key: PageKey, type: string, extra: object = {}) => ({
  '@context': context,
  '@type': type,
  name: pages[key].title,
  description: pages[key].description,
  url: absolute(pages[key].path),
  about: business,
  ...extra,
});

/** What each page is about, on top of its breadcrumbs, questions and films. */
const main: Partial<Record<PageKey, object[]>> = {
  home: [
    localBusiness,
    {
      '@context': context,
      '@type': 'WebSite',
      name: studio.name,
      url: `${siteUrl}/`,
      inLanguage: 'en-IN',
      publisher: business,
    },
  ],
  packages: [service('packages', 'Wedding photography packages', allPackages)],
  'wedding-photography': [
    service('wedding-photography', 'Wedding photography', [
      ['Wedding (Lagna)', 50000],
      ['Bride side', 23000],
    ]),
  ],
  'pre-wedding-shoot': [
    service('pre-wedding-shoot', 'Pre-wedding shoot', [['Pre-wedding shoot', 15000]]),
  ],
  'engagement-reception': [
    service('engagement-reception', 'Engagement and reception photography', [
      ['Engagement', 23000],
      ['Reception', 23000],
    ]),
  ],
  'cinematic-films': [
    service('cinematic-films', 'Cinematic wedding film and candid photography', [
      ['Cinematic & candid', 60000],
    ]),
  ],
  gallery: [
    webPage('gallery', 'CollectionPage', {
      image: galleryPhotos.map(({ src, alt }) => ({
        '@type': 'ImageObject',
        contentUrl: absolute(src),
        caption: alt,
        creator: { '@type': 'Organization', ...business, name: studio.name },
      })),
    }),
  ],
  about: [localBusiness, webPage('about', 'AboutPage')],
  contact: [localBusiness, webPage('contact', 'ContactPage')],
  rajkot: [service('rajkot', 'Wedding photography', allPackages, 'Rajkot')],
  ahmedabad: [service('ahmedabad', 'Wedding photography', allPackages, 'Ahmedabad')],
  vadodara: [service('vadodara', 'Wedding photography', allPackages, 'Vadodara')],
  surat: [service('surat', 'Wedding photography', allPackages, 'Surat')],
  journal: [webPage('journal', 'Blog')],
  'journal-cost-guide': [
    {
      '@context': context,
      '@type': 'BlogPosting',
      headline: 'How much does wedding photography cost in Junagadh?',
      description: pages['journal-cost-guide'].description,
      mainEntityOfPage: absolute(pages['journal-cost-guide'].path),
      image: absolute('/images/og-default.jpg'),
      publisher: { '@type': 'Organization', ...business, name: studio.name },
    },
  ],
};

function breadcrumbs(key: PageKey) {
  const trail: PageInfo[] = [];
  let page: PageInfo | undefined = pages[key];
  while (page) {
    trail.unshift(page);
    page = page.parent ? pages[page.parent as PageKey] : undefined;
  }
  return {
    '@context': context,
    '@type': 'BreadcrumbList',
    itemListElement: [pages.home, ...trail].map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}

function questions(key: PageKey) {
  const list = (faqs as Record<string, Faq[] | Faq[][]>)[key];
  if (!list) return [];
  // Answers with an unconfirmed [placeholder] stay off Google.
  const ready = list.flat().filter(({ a }) => !a.includes('['));
  if (!ready.length) return [];
  return [
    {
      '@context': context,
      '@type': 'FAQPage',
      mainEntity: ready.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ];
}

const videos = (key: PageKey) =>
  (films[key] ?? [])
    .filter((film) => film.uploadDate)
    .map((film) => ({
      '@context': context,
      '@type': 'VideoObject',
      name: film.name,
      description: film.description,
      thumbnailUrl: absolute(film.poster),
      contentUrl: absolute(film.file),
      uploadDate: film.uploadDate,
    }));

export function schemaFor(key: PageKey): object[] {
  return [
    ...(main[key] ?? []),
    ...questions(key),
    ...videos(key),
    ...(key === 'home' ? [] : [breadcrumbs(key)]),
  ];
}
