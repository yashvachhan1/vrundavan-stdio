import { Photo } from '@/components/ui/Photo';

export function Engagement() {
  return (
    <section className="sec px-sec" id="eng">
      <figure className="wp-r" data-r="up">
        <div className="wp-ri">
          <Photo
            src="/images/wedding-rings-closeup.webp"
            alt="Elders blessing the couple at a Gol Dhana ceremony in Junagadh"
            style={{ objectPosition: '50% 40%' }}
          />
          <figcaption>
            <b>Engagement</b>
            <span>All photos · Full video · 1 reel · 1 story</span>
          </figcaption>
          <button
            type="button"
            className="wp-more"
            data-gal="/images/wedding-rings-closeup.webp,/images/bride-groom-wedding-portrait-red-saree.webp,/images/groom-kissing-bride-lavender-lehenga.webp,/images/bride-groom-pink-wall-lantern.webp,/images/bride-groom-courtyard-wall-portrait.webp,/images/wedding-guests-clapping-candlelight.webp,/images/bride-mehndi-hands-rose-bouquet.webp,/images/couple-wooden-door-flower-bouquet.webp,/images/engaged-couple-brick-wall-bouquet.webp"
            data-cap="Engagement"
            aria-label="Open all 9 photos of the engagement"
          >
            +8 photos
          </button>
        </div>
      </figure>
    </section>
  );
}
