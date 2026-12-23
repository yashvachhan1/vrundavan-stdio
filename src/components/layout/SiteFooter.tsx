import { Photo } from '@/components/ui/Photo';
import { menuPages } from '@/content/menu';
import { pages, type PageInfo, type PageKey } from '@/content/pages';
import { studio } from '@/content/studio';

const packageLinks = [
  { name: 'Pre-wedding shoot', price: '₹15,000', href: '/pre-wedding-shoot/' },
  { name: 'Engagement', price: '₹23,000', href: '/engagement-reception-photography/' },
  { name: 'Wedding (Lagna)', price: '₹50,000', href: '/wedding-photography/' },
  { name: 'Cinematic & candid', price: '₹60,000', href: '/cinematic-wedding-films/' },
  { name: 'Reception', price: '₹23,000', href: '/engagement-reception-photography/' },
  { name: 'Bride side', price: '₹23,000', href: '/wedding-photography/' },
];

/** Pages that are not in the menu above. */
const morePages: PageKey[] = ['plan-builder', 'book-and-track', 'terms', 'privacy'];

/** These join the row by themselves once `index` is true in content/pages.ts. */
const laterPages: PageKey[] = ['journal', 'rajkot', 'ahmedabad', 'vadodara', 'surat'];

const pageLinks = [...morePages, ...laterPages.filter((key) => (pages[key] as PageInfo).index)].map(
  (key) => ({ label: pages[key].name, href: pages[key].path }),
);

/** PageShell puts it on every page. */
export function SiteFooter() {
  return (
    <footer className="foot vft">
      <div className="vfi">
        <div className="vfb">
          <a href="#" className="vfl" aria-label="Back to top">
            <Photo src="/images/vrundavan-studio-logo.svg" alt="Vrundavan Studio" />
          </a>
          <p>
            Wedding photography and films in Junagadh, across Saurashtra and Gujarat. Pre-wedding
            shoots, engagements, weddings and receptions.
          </p>
          <div className="vfa">
            <a className="wa" href={studio.whatsapp} data-ico="wa">
              WhatsApp us
            </a>
            <a className="ig" href={studio.instagram} data-ico="ig" aria-label="Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.2" cy="6.8" r=".6" />
              </svg>
            </a>
          </div>
        </div>
        <nav className="vfc" aria-label="Explore">
          <h3>Explore</h3>
          <ul>
            {menuPages.map(({ label, href }) => (
              <li key={label}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <nav className="vfc" aria-label="Packages">
          <h3>Packages</h3>
          <ul className="pr">
            {packageLinks.map(({ name, price, href }) => (
              <li key={name}>
                <a href={href}>
                  <span>{name}</span>
                  <em>{price}</em>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="vfc">
          <h3>Visit and contact</h3>
          <ul className="ct">
            <li>
              Zanzarda Chowkdi,
              <br />
              Junagadh, Gujarat
            </li>
            <li>
              <a href={studio.whatsapp} data-ico="wa">
                {`WhatsApp ${studio.phoneText}`}
              </a>
            </li>
            <li>
              <a href={studio.instagram} data-ico="ig">
                @vrundavan_studio_junagadh
              </a>
            </li>
          </ul>
        </div>
      </div>
      <nav className="vfp" aria-label="More pages">
        <ul>
          {pageLinks.map(({ label, href }) => (
            <li key={label}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <p className="vfs">
        We shoot across Junagadh, Rajkot, Ahmedabad, Vadodara, Surat and the rest of Saurashtra.
      </p>
      <div className="vfz">
        <span>© 2026 Vrundavan Studio, Junagadh</span>
        <a href="#" data-ico="up">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
