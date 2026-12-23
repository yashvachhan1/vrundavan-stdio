import { Photo } from '@/components/ui/Photo';

export function Reception() {
  return (
    <section className="sec px-sec" id="rec">
      <figure className="wp-r" data-r="up">
        <div className="wp-ri">
          <Photo
            src="/images/bride-groom-raise-hands-wedding-stage.webp"
            alt="Couple greeting guests on stage at a wedding reception in Junagadh"
            style={{ objectPosition: '50% 40%' }}
          />
          <figcaption>
            <b>Reception</b>
            <span>All photos · Full video · 1 story · An evening couple shoot</span>
          </figcaption>
          <button
            type="button"
            className="wp-more"
            data-gal="/images/bride-groom-raise-hands-wedding-stage.webp,/images/bride-entry-peacock-throne-fireworks.webp,/images/bride-groom-garba-crowd-celebration.webp,/images/couple-entry-smoke-guns-black-white.webp,/images/family-group-photo-garden.webp,/images/bride-with-mother-and-sister.webp,/images/groom-sindoor-ritual-bride-portrait.webp,/images/couple-dancing-chaniya-choli.webp,/images/couple-walking-garden-lane-flower-bouquet.webp"
            data-cap="Reception"
            aria-label="Open all 9 photos of the reception"
          >
            +8 photos
          </button>
        </div>
      </figure>
    </section>
  );
}
