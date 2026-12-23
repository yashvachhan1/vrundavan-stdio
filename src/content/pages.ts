/** Title, description and address of every page. `index: false` keeps a page out of Google and the sitemap. */
export type PageInfo = {
  path: string;
  name: string;
  title: string;
  description: string;
  index: boolean;
  parent?: string;
};

export const pages = {
  home: {
    path: '/',
    name: 'Home',
    title: 'Wedding Photographer in Junagadh | Vrundavan Studio',
    description:
      'Wedding photographer in Junagadh. Photos and films for pre-wedding, engagement, wedding and reception, from ₹15,000. We shoot across Gujarat.',
    index: true,
  },
  packages: {
    path: '/packages/',
    name: 'Packages',
    title: 'Wedding Photography Packages in Junagadh | Vrundavan Studio',
    description:
      'Wedding photography prices in Junagadh: pre-wedding ₹15,000, engagement ₹23,000, wedding ₹50,000. See what each package includes and book online.',
    index: true,
  },
  'plan-builder': {
    path: '/custom-plan/',
    name: 'Build your plan',
    title: 'Wedding Photography Price Calculator | Vrundavan Studio',
    description:
      'Pick your wedding events, choose photos, video or both, add a drone, and see your total in rupees. Pay the advance by UPI to hold your dates.',
    index: true,
  },
  // Kept out of Google on purpose: Packages and the Plan Builder should rank.
  'book-and-track': {
    path: '/book/',
    name: 'Book and track',
    title: 'Book Your Date or Track Your Booking | Vrundavan Studio',
    description:
      'Already spoken to us? Pick your package and date, pay the advance by UPI, and track your booking with your Quote ID, phone number or email.',
    index: false,
  },
  'wedding-photography': {
    path: '/wedding-photography/',
    name: 'Wedding photography',
    title: 'Gujarati Wedding Photography in Junagadh | Vrundavan Studio',
    description:
      'Wedding photography and video in Junagadh for ₹50,000: every ritual from Pithi to Vidaai, all photos, the full video and a reel. Bride side ₹23,000.',
    index: true,
  },
  'pre-wedding-shoot': {
    path: '/pre-wedding-shoot/',
    name: 'Pre-wedding shoot',
    title: 'Pre-Wedding Shoot in Junagadh and Girnar | Vrundavan Studio',
    description:
      'A relaxed pre-wedding shoot in Junagadh for ₹15,000: all couple photos, 1 reel and 10 days of stories. Uparkot, Girnar, the beach or your own spot.',
    index: true,
  },
  'engagement-reception': {
    path: '/engagement-reception-photography/',
    name: 'Engagement and reception',
    title: 'Engagement & Reception Photographer in Junagadh | Vrundavan',
    description:
      'Engagement or reception photography in Junagadh for ₹23,000 each: all photos, couple photos, the full video and a story. Photos only for ₹11,500.',
    index: true,
  },
  'cinematic-films': {
    path: '/cinematic-wedding-films/',
    name: 'Cinematic and candid',
    title: 'Cinematic Wedding Films & Candid Photos | Vrundavan Studio',
    description:
      'Add a 3 to 5 minute highlight film, a teaser reel, 4 stories and candid photos to your wedding for ₹60,000. Shot in Junagadh and across Gujarat.',
    index: true,
  },
  gallery: {
    path: '/gallery/',
    name: 'Gallery',
    title: 'Wedding Photos from Junagadh and Gujarat | Vrundavan Studio',
    description:
      'Real wedding, pre-wedding, engagement and reception photos from Junagadh, Rajkot and across Gujarat. Open any album to see a full wedding day.',
    index: true,
  },
  // Sample album. Turn on once it has a real couple, venue and photos.
  album: {
    path: '/gallery/riya-harsh-wedding-junagadh/',
    name: 'Album',
    title: '[Riya & Harsh]’s Wedding at [Venue], Junagadh | Vrundavan',
    description:
      'Photos from [Riya & Harsh]’s Gujarati wedding at [Venue], Junagadh, in [December 2026]: the Pithi, Garba, the Jaan, the pheras and the Vidaai.',
    index: false,
    parent: 'gallery',
  },
  films: {
    path: '/films/',
    name: 'Films',
    title: 'Wedding Films and Reels from Gujarat | Vrundavan Studio',
    description:
      'Watch wedding highlight films, teasers and Instagram reels from weddings in Junagadh and across Gujarat. Every film is from a real wedding we shot.',
    index: true,
  },
  about: {
    path: '/about/',
    name: 'About',
    title: 'About Vrundavan Studio, Junagadh Wedding Photographers',
    description:
      'Vrundavan Studio is a wedding photography and film studio at Zanzarda Chowkdi, Junagadh. Meet the team and see how we work on a wedding day.',
    index: true,
  },
  faq: {
    path: '/faq/',
    name: 'FAQ',
    title: 'Wedding Photography Questions, Answered | Vrundavan Studio',
    description:
      'Prices, advance, delivery times, travel, raw files and more. Straight answers to what families in Junagadh ask before booking a wedding photographer.',
    index: true,
  },
  contact: {
    path: '/contact/',
    name: 'Contact',
    title: 'Contact Vrundavan Studio, Zanzarda Chowkdi, Junagadh',
    description:
      'WhatsApp +91 82007 78149 or visit us at Shop No. A17, Cosmic Complex, Zanzarda Chowkdi, Junagadh. Send your dates and we’ll check our calendar.',
    index: true,
  },
  terms: {
    path: '/terms/',
    name: 'Terms',
    title: 'Booking Terms and Conditions | Vrundavan Studio',
    description:
      'How booking, the advance, payment, delivery, raw files and photo use work at Vrundavan Studio, Junagadh. Please read before you pay the advance.',
    index: true,
  },
  privacy: {
    path: '/privacy/',
    name: 'Privacy',
    title: 'Privacy Policy | Vrundavan Studio',
    description:
      'What Vrundavan Studio collects when you book, why we need it, who can see it, how long we keep it, and how to ask us to delete it.',
    index: true,
  },
  // Turn on once it shows real work from Rajkot.
  rajkot: {
    path: '/wedding-photographer-rajkot/',
    name: 'Rajkot',
    title: 'Wedding Photographer in Rajkot | Vrundavan Studio',
    description:
      'Wedding and pre-wedding photography in Rajkot by a Junagadh studio about two hours away. Same packages as at home, plus travel you see upfront.',
    index: false,
  },
  // Turn on once it shows real work from Ahmedabad.
  ahmedabad: {
    path: '/wedding-photographer-ahmedabad/',
    name: 'Ahmedabad',
    title: 'Wedding Photographer in Ahmedabad | Vrundavan Studio',
    description:
      'Live in Ahmedabad, getting married in Saurashtra? We shoot your pre-wedding in Ahmedabad and the wedding back home, with one team. From ₹15,000.',
    index: false,
  },
  // Turn on once it shows real work from Vadodara.
  vadodara: {
    path: '/wedding-photographer-vadodara/',
    name: 'Vadodara',
    title: 'Wedding Photographer in Vadodara | Vrundavan Studio',
    description:
      'Wedding, Garba night and pre-wedding photography in Vadodara by Vrundavan Studio, Junagadh. Champaner, the palace grounds or the city. From ₹15,000.',
    index: false,
  },
  // Turn on once it shows real work from Surat.
  surat: {
    path: '/wedding-photographer-surat/',
    name: 'Surat',
    title: 'Wedding Photographer in Surat | Vrundavan Studio',
    description:
      'Surat family with roots in Saurashtra? Vrundavan Studio shoots the Surat events and the wedding back home in the village, with one team. From ₹15,000.',
    index: false,
  },
  // Turn on once the first posts are published.
  journal: {
    path: '/journal/',
    name: 'Journal',
    title: 'Wedding Planning Guides for Gujarat | Vrundavan Studio',
    description:
      'Plain guides on wedding photography prices, pre-wedding locations, Gujarati rituals and planning the day, from a wedding studio in Junagadh.',
    index: false,
  },
  // Turn on once the author and date are filled in.
  'journal-cost-guide': {
    path: '/journal/how-much-does-wedding-photography-cost-in-junagadh/',
    name: 'Wedding photography cost in Junagadh',
    title: 'How much does wedding photography cost in Junagadh? | Vrundavan Studio',
    description:
      'Our wedding photography prices in Junagadh, what makes any studio’s price go up or down, and what to ask before paying.',
    index: false,
    parent: 'journal',
  },
} satisfies Record<string, PageInfo>;

export type PageKey = keyof typeof pages;
