import type { CSSProperties } from 'react';
import { Photo } from '@/components/ui/Photo';
import { menu, type MenuLink } from '@/content/menu';
import type { PageKey } from '@/content/pages';
import { studio } from '@/content/studio';

const logo = '/images/vrundavan-studio-logo.svg';

/** Menu links in the header row, on large screens. Small screens use SiteMenu. */
function HeaderLinks({ page }: { page: PageKey }) {
  const current = (key: PageKey) => (key === page ? 'page' : undefined);
  return (
    <nav className="snav" aria-label="Main menu">
      <ul>
        {menu.map((item) =>
          'key' in item ? (
            <li key={item.key}>
              <a href={item.href} aria-current={current(item.key)}>
                {item.label}
              </a>
            </li>
          ) : (
            <li key={item.heading} className="has">
              <button
                type="button"
                aria-haspopup="true"
                data-current={item.items.some(({ key }) => key === page) || undefined}
              >
                {item.heading}
              </button>
              <ul>
                {item.items.map(({ key, label, href }) => (
                  <li key={key}>
                    <a href={href} aria-current={current(key)}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}

/** Logo, menu and WhatsApp button over the first screen. PageShell puts it on every page. */
export function SiteHeader({ page }: { page: PageKey }) {
  return (
    <div className="bar">
      <Photo src={logo} alt={studio.name} className="chip" priority />
      <HeaderLinks page={page} />
      <a className="btn" href={studio.whatsapp}>
        WhatsApp us
      </a>
    </div>
  );
}

function PanelLink({ item, i, page }: { item: MenuLink; i: number; page: PageKey }) {
  return (
    <a
      className="l"
      href={item.href}
      data-ico="go"
      style={{ '--i': i } as CSSProperties}
      aria-current={item.key === page ? 'page' : undefined}
      tabIndex={-1}
    >
      <span>{item.label}</span>
    </a>
  );
}

/**
 * The bar that comes back on the way up, and the menu button and panel for small
 * screens. behaviours/core/floating-header.js and site-menu.js open and close them.
 */
export function SiteMenu({ page }: { page: PageKey }) {
  return (
    <>
      <header className="vhd" inert>
        <a href="#" data-ico="go" aria-label="Back to top">
          <Photo src={logo} alt={studio.name} priority />
        </a>
        <HeaderLinks page={page} />
        <a className="wa" href={studio.whatsapp} data-ico="wa">
          WhatsApp us
        </a>
      </header>
      <nav className="vmn" id="vmenu" aria-label="Site menu">
        <div className="vmg">
          <div className="vml">
            {menu.map((item, i) =>
              'key' in item ? (
                <PanelLink key={item.key} item={item} i={i} page={page} />
              ) : (
                <div key={item.heading} className="vms">
                  <p>{item.heading}</p>
                  {item.items.map((sub) => (
                    <PanelLink key={sub.key} item={sub} i={i} page={page} />
                  ))}
                </div>
              ),
            )}
          </div>
        </div>
        <div className="vmf">
          <a className="wa" href={studio.whatsapp} data-ico="wa" tabIndex={-1}>
            WhatsApp us
          </a>
          <a href={studio.instagram} data-ico="ig" tabIndex={-1}>
            @vrundavan_studio_junagadh
          </a>
          <span>Zanzarda Chowkdi, Junagadh</span>
        </div>
      </nav>
      <button
        className="vmb"
        type="button"
        aria-label="Menu"
        aria-expanded="false"
        aria-controls="vmenu"
      >
        <i />
        <i />
        <i />
      </button>
    </>
  );
}
