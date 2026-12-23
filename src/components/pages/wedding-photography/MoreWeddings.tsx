import { SplitHeading } from '@/components/ui/SplitHeading';
import { Photo } from '@/components/ui/Photo';

export function MoreWeddings() {
  return (
    <section className="sec px-sec" id="more">
      <SplitHeading text="More weddings" />
      <div className="wp-ms">
        <button
          type="button"
          className="wp-m"
          data-r="up"
          style={{ '--i': 0 }}
          data-lb="/images/groom-kissing-bride-lavender-lehenga.webp"
          data-ico="more"
          aria-label="Open album 1"
        >
          <Photo
            src="/images/groom-kissing-bride-lavender-lehenga.webp"
            alt=""
            style={{ objectPosition: '50% 35%' }}
          />
          <span>
            <span className="ph">[Names] · [Venue], [City]</span>
          </span>
        </button>
        <button
          type="button"
          className="wp-m"
          data-r="up"
          style={{ '--i': 1 }}
          data-lb="/images/couple-wooden-door-flower-bouquet.webp"
          data-ico="more"
          aria-label="Open album 2"
        >
          <Photo
            src="/images/couple-wooden-door-flower-bouquet.webp"
            alt=""
            style={{ objectPosition: '50% 40%' }}
          />
          <span>
            <span className="ph">[Names] · [Venue], [City]</span>
          </span>
        </button>
        <button
          type="button"
          className="wp-m"
          data-r="up"
          style={{ '--i': 2 }}
          data-lb="/images/couple-holding-hands-poolside-heritage-cottages.webp"
          data-ico="more"
          aria-label="Open album 3"
        >
          <Photo
            src="/images/couple-holding-hands-poolside-heritage-cottages.webp"
            alt=""
            style={{ objectPosition: '50% 55%' }}
          />
          <span>
            <span className="ph">[Names] · [Venue], [City]</span>
          </span>
        </button>
        <button
          type="button"
          className="wp-m"
          data-r="up"
          style={{ '--i': 0 }}
          data-lb="/images/engaged-couple-embrace-garden.webp"
          data-ico="more"
          aria-label="Open album 4"
        >
          <Photo
            src="/images/engaged-couple-embrace-garden.webp"
            alt=""
            style={{ objectPosition: '50% 35%' }}
          />
          <span>
            <span className="ph">[Names] · [Venue], [City]</span>
          </span>
        </button>
        <button
          type="button"
          className="wp-m"
          data-r="up"
          style={{ '--i': 1 }}
          data-lb="/images/couple-forehead-touch-portrait.webp"
          data-ico="more"
          aria-label="Open album 5"
        >
          <Photo
            src="/images/couple-forehead-touch-portrait.webp"
            alt=""
            style={{ objectPosition: '50% 35%' }}
          />
          <span>
            <span className="ph">[Names] · [Venue], [City]</span>
          </span>
        </button>
        <button
          type="button"
          className="wp-m"
          data-r="up"
          style={{ '--i': 2 }}
          data-lb="/images/engaged-couple-brick-wall-bouquet.webp"
          data-ico="more"
          aria-label="Open album 6"
        >
          <Photo
            src="/images/engaged-couple-brick-wall-bouquet.webp"
            alt=""
            style={{ objectPosition: '50% 40%' }}
          />
          <span>
            <span className="ph">[Names] · [Venue], [City]</span>
          </span>
        </button>
      </div>
    </section>
  );
}
