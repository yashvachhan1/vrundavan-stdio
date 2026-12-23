/** Name, address and phone. Use exactly the same on Google, Instagram and every directory. */
export const studio = {
  name: 'Vrundavan Studio',
  /** The fixed sentence from the content plan. Keep it word for word. */
  description:
    'Vrundavan Studio is a wedding photography and film studio in Junagadh, Gujarat. We shoot pre-wedding shoots, engagements, weddings and receptions across Saurashtra and Gujarat, including Rajkot, Ahmedabad, Vadodara and Surat.',
  phone: '+918200778149',
  phoneText: '+91 82007 78149',
  whatsapp: 'https://wa.me/918200778149',
  instagram: 'https://instagram.com/vrundavan_studio_junagadh',
  street: 'Shop No. A17, Cosmic Complex, Zanzarda Chowkdi',
  city: 'Junagadh',
  region: 'Gujarat',
  map: 'https://www.google.com/maps/dir/?api=1&destination=Cosmic+Complex+Zanzarda+Chowkdi+Junagadh',
  // To confirm. Google sees these only once they are filled in.
  postalCode: '',
  /** For example 'Mo-Sa 10:00-20:00' */
  openingHours: '',
};

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://vrundavanstudio.com').replace(
  /\/$/,
  '',
);

export const absolute = (path: string) => siteUrl + path;
