import { SplitHeading } from '@/components/ui/SplitHeading';
import { Photo } from '@/components/ui/Photo';

export function TwoCities() {
  return (
    <section className="sec px-sec" id="two">
      <SplitHeading text="Two cities, one story" />
      <div className="nx-prs">
        <figure className="nx-pr" data-r="up" style={{ '--i': 0 }}>
          <div className="nx-pi">
            <Photo
              src="/images/groom-kissing-bride-lavender-lehenga.webp"
              alt="Pre-wedding shoot in Ahmedabad"
              style={{ objectPosition: '50% 40%' }}
            />
            <Photo
              src="/images/couple-wooden-door-flower-bouquet.webp"
              alt="The same couple at their wedding in Saurashtra"
              style={{ objectPosition: '50% 40%' }}
            />
            <span className="nx-ao" aria-hidden="true">
              →
            </span>
          </div>
          <figcaption>
            <span className="ph">[Names]</span> · Ahmedabad → <span className="ph">[Town]</span>
          </figcaption>
        </figure>
        <figure className="nx-pr" data-r="up" style={{ '--i': 1 }}>
          <div className="nx-pi">
            <Photo
              src="/images/couple-holding-hands-poolside-heritage-cottages.webp"
              alt="Pre-wedding shoot in Ahmedabad"
              style={{ objectPosition: '50% 40%' }}
            />
            <Photo
              src="/images/couple-forehead-touch-portrait.webp"
              alt="The same couple at their wedding in Saurashtra"
              style={{ objectPosition: '50% 40%' }}
            />
            <span className="nx-ao" aria-hidden="true">
              →
            </span>
          </div>
          <figcaption>
            <span className="ph">[Names]</span> · Ahmedabad → <span className="ph">[Town]</span>
          </figcaption>
        </figure>
        <figure className="nx-pr" data-r="up" style={{ '--i': 2 }}>
          <div className="nx-pi">
            <Photo
              src="/images/couple-closeup-smile.webp"
              alt="Pre-wedding shoot in Ahmedabad"
              style={{ objectPosition: '50% 40%' }}
            />
            <Photo
              src="/images/couple-walking-garden-lane-flower-bouquet.webp"
              alt="The same couple at their wedding in Saurashtra"
              style={{ objectPosition: '50% 40%' }}
            />
            <span className="nx-ao" aria-hidden="true">
              →
            </span>
          </div>
          <figcaption>
            <span className="ph">[Names]</span> · Ahmedabad → <span className="ph">[Town]</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
