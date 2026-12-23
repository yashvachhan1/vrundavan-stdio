import type { PageKey } from './pages';

export type Film = {
  name: string;
  description: string;
  poster: string;
  file: string;
  uploadDate: string;
};

const file = '/videos/vrundavan-studio-wedding-film.mp4';
const poster = '/images/wedding-film-still-couple-walking.webp';

/**
 * Films described to Google (VideoObject). Google needs a real upload date, so a
 * film is left out until `uploadDate` is filled in, for example '2027-01-15'.
 */
export const films: Partial<Record<PageKey, Film[]>> = {
  home: [
    {
      name: 'Wedding film, Junagadh',
      description: 'A wedding film by Vrundavan Studio, Junagadh.',
      poster,
      file,
      uploadDate: '',
    },
  ],
  films: [
    {
      name: 'Gujarati Wedding Highlight Film, Junagadh',
      description: 'A wedding highlight film by Vrundavan Studio, Junagadh.',
      poster,
      file,
      uploadDate: '',
    },
  ],
  'cinematic-films': [
    {
      name: 'Cinematic wedding film, Gujarat',
      description: 'A cinematic wedding film by Vrundavan Studio, Junagadh.',
      poster,
      file,
      uploadDate: '',
    },
  ],
};
