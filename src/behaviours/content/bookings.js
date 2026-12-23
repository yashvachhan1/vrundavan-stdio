/** PLACEHOLDER: replace with the studio's real booked dates (YYYY-MM-DD). */
export const BOOKED = ['2027-01-30', '2027-02-06', '2027-02-14', '2027-02-21'];

/** PLACEHOLDER coupons for the Plan Builder. */
export const COUPONS = { SAMPLE1000: { off: 1000 } };

/** Made-up bookings for trying out tracking. Remove before going live. */
export const DEMO_BOOKINGS = [
  {
    id: 'DEMO-WAIT',
    name: 'Yash Patel',
    phone: '9000000001',
    email: 'yash@example.com',
    city: 'Junagadh',
    pkg: 'Engagement',
    dates: '14 Feb 2027',
    tot: 23000,
    adv: 5000,
    paid: 0,
    status: 'wait',
  },
  {
    id: 'DEMO-CHECK',
    name: 'Riya Shah',
    phone: '9000000002',
    email: '',
    city: 'Rajkot',
    pkg: 'Pre-wedding shoot',
    dates: '6 Feb 2027',
    tot: 15000,
    adv: 5000,
    paid: 0,
    status: 'check',
  },
  {
    id: 'DEMO-BOOKED',
    name: 'Meet and Dhara Joshi',
    phone: '9000000003',
    email: 'joshi@example.com',
    city: 'Junagadh',
    pkg: 'Wedding (Lagna)',
    dates: '21 Feb 2027',
    tot: 50000,
    adv: 5000,
    paid: 5000,
    status: 'booked',
  },
];

export const PLAN_EVENTS = [
  { id: 'pre', n: 'Pre-wedding shoot', p: 15000, half: 0 },
  { id: 'eng', n: 'Engagement', p: 23000, half: 11500 },
  { id: 'wed', n: 'Wedding (Lagna)', p: 50000, half: 25000 },
  { id: 'cin', n: 'Cinematic and candid', p: 60000, half: 30000 },
  { id: 'rec', n: 'Reception', p: 23000, half: 11500 },
  { id: 'bri', n: 'Bride side', p: 23000, half: 11500 },
];

export const BOOKING_PACKAGES = [
  {
    id: 'pre',
    n: 'Pre-wedding shoot',
    p: 15000,
    img: '/images/pre-wedding-couple-lakeside.webp',
    pos: '50% 40%',
  },
  {
    id: 'eng',
    n: 'Engagement',
    p: 23000,
    img: '/images/couple-wooden-door-flower-bouquet.webp',
    pos: '50% 40%',
  },
  {
    id: 'wed',
    n: 'Wedding (Lagna)',
    p: 50000,
    img: '/images/bride-groom-wedding-portrait-red-saree.webp',
    pos: '50% 40%',
  },
  {
    id: 'cin',
    n: 'Wedding with cinematic and candid',
    p: 110000,
    img: '/images/couple-entry-smoke-guns-black-white.webp',
    pos: '50% 40%',
  },
  {
    id: 'rec',
    n: 'Reception',
    p: 23000,
    img: '/images/bride-entry-peacock-throne-fireworks.webp',
    pos: '50% 40%',
  },
  {
    id: 'bri',
    n: 'Bride side',
    p: 23000,
    img: '/images/bride-with-mother-and-sister.webp',
    pos: '50% 40%',
  },
  {
    id: 'plan',
    n: 'A plan we agreed on WhatsApp (enter the total)',
    p: 0,
    img: '/images/bride-groom-raise-hands-wedding-stage.webp',
    pos: '50% 40%',
  },
  {
    id: 'else',
    n: 'Something else: corporate, birthday or family shoot',
    p: 0,
    img: '/images/wedding-guests-clapping-candlelight.webp',
    pos: '50% 40%',
  },
];
