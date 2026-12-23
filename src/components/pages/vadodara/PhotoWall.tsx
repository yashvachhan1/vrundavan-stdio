import { SplitHeading } from '@/components/ui/SplitHeading';
import { Photo } from '@/components/ui/Photo';

export function PhotoWall() {
  return (
    <section className="sec px-sec" id="wall">
      <SplitHeading text="Vadodara photo wall" />
      <div className="nx-wall cap">
        <button
          type="button"
          className="al-p"
          data-rit="Names · Venue, Vadodara"
          data-r="up"
          style={{ '--i': 0 }}
        >
          <Photo
            src="/images/groom-kissing-bride-lavender-lehenga.webp"
            alt="A photo from a wedding in Vadodara"
            style={{ objectPosition: '50% 40%' }}
          />
        </button>
        <button
          type="button"
          className="al-p"
          data-rit="Names · Venue, Vadodara"
          data-r="up"
          style={{ '--i': 1 }}
        >
          <Photo
            src="/images/couple-wooden-door-flower-bouquet.webp"
            alt="A photo from a wedding in Vadodara"
            style={{ objectPosition: '50% 40%' }}
          />
        </button>
        <button
          type="button"
          className="al-p"
          data-rit="Names · Venue, Vadodara"
          data-r="up"
          style={{ '--i': 2 }}
        >
          <Photo
            src="/images/couple-holding-hands-poolside-heritage-cottages.webp"
            alt="A photo from a wedding in Vadodara"
            style={{ objectPosition: '50% 40%' }}
          />
        </button>
        <button
          type="button"
          className="al-p"
          data-rit="Names · Venue, Vadodara"
          data-r="up"
          style={{ '--i': 0 }}
        >
          <Photo
            src="/images/engaged-couple-embrace-garden.webp"
            alt="A photo from a wedding in Vadodara"
            style={{ objectPosition: '50% 40%' }}
          />
        </button>
        <button
          type="button"
          className="al-p"
          data-rit="Names · Venue, Vadodara"
          data-r="up"
          style={{ '--i': 1 }}
        >
          <Photo
            src="/images/couple-forehead-touch-portrait.webp"
            alt="A photo from a wedding in Vadodara"
            style={{ objectPosition: '50% 40%' }}
          />
        </button>
        <button
          type="button"
          className="al-p"
          data-rit="Names · Venue, Vadodara"
          data-r="up"
          style={{ '--i': 2 }}
        >
          <Photo
            src="/images/engaged-couple-brick-wall-bouquet.webp"
            alt="A photo from a wedding in Vadodara"
            style={{ objectPosition: '50% 40%' }}
          />
        </button>
        <button
          type="button"
          className="al-p"
          data-rit="Names · Venue, Vadodara"
          data-r="up"
          style={{ '--i': 0 }}
        >
          <Photo
            src="/images/couple-closeup-smile.webp"
            alt="A photo from a wedding in Vadodara"
            style={{ objectPosition: '50% 40%' }}
          />
        </button>
        <button
          type="button"
          className="al-p"
          data-rit="Names · Venue, Vadodara"
          data-r="up"
          style={{ '--i': 1 }}
        >
          <Photo
            src="/images/couple-walking-garden-lane-flower-bouquet.webp"
            alt="A photo from a wedding in Vadodara"
            style={{ objectPosition: '50% 40%' }}
          />
        </button>
        <button
          type="button"
          className="al-p"
          data-rit="Names · Venue, Vadodara"
          data-r="up"
          style={{ '--i': 2 }}
        >
          <Photo
            src="/images/bride-twirling-pastel-lehenga.webp"
            alt="A photo from a wedding in Vadodara"
            style={{ objectPosition: '50% 40%' }}
          />
        </button>
      </div>
    </section>
  );
}
