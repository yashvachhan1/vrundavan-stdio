# Vrundavan Studio website

Next.js (App Router), TypeScript, plain CSS. Needs Node 20.9 or newer.

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to the live address before building.

## Where things are

| Folder                               | What it holds                                                                                                                                     |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/app`                            | One folder per page address, plus the sitemap and robots.txt                                                                                      |
| `src/components/pages/<page>`        | The page, one file per section                                                                                                                    |
| `src/components/ui`, `layout`, `seo` | Shared parts: photo, film, headings, FAQ. `layout/SiteHeader.tsx` and `SiteFooter.tsx` are on every page; menu links are in `src/content/menu.ts` |
| `src/content`                        | Titles, descriptions, FAQs, address, film details                                                                                                 |
| `src/styles/layers`                  | CSS. `src/styles/pages/<page>.css` lists the layers a page uses, in order                                                                         |
| `src/behaviours`                     | Animations, menu, viewers, Plan Builder, booking. Prices and booked dates are in its `content` folder                                             |
| `src/lib`                            | Metadata and structured data for Google                                                                                                           |

Links between pages are plain `<a>` tags on purpose: each page loads only its own CSS and script.

## Before going live

- `src/behaviours/content/bookings.js`: remove the demo bookings, set real booked dates and coupons
- `src/content/studio.ts`: PIN code and opening hours
- `src/content/films.ts`: upload dates
- `src/content/pages.ts`: set `index: true` on city, journal and album pages once they show real work
- Search `src/components` and `src/content` for `[` to find every placeholder in the text
- Plan Builder and Book & Track save in the visitor's browser only. They need a server before real use
