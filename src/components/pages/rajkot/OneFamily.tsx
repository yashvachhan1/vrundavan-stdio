import { SplitHeading } from '@/components/ui/SplitHeading';
import { Photo } from '@/components/ui/Photo';

export function OneFamily() {
  return (
    <section className="sec px-sec" id="three">
      <SplitHeading text="One family, three towns" />
      <div className="nx-tl tri">
        <figure className="nx-t" data-r="up" style={{ '--i': 0 }}>
          <Photo
            src="/images/couple-closeup-smile.webp"
            alt="Engagement in Junagadh, one family’s events"
            style={{ objectPosition: '50% 40%' }}
          />
          <figcaption>
            <b>Engagement in Junagadh</b>
          </figcaption>
        </figure>
        <figure className="nx-t" data-r="up" style={{ '--i': 1 }}>
          <Photo
            src="/images/couple-wooden-door-flower-bouquet.webp"
            alt="Wedding in Rajkot, one family’s events"
            style={{ objectPosition: '50% 40%' }}
          />
          <figcaption>
            <b>Wedding in Rajkot</b>
          </figcaption>
        </figure>
        <figure className="nx-t" data-r="up" style={{ '--i': 2 }}>
          <Photo
            src="/images/couple-walking-garden-lane-flower-bouquet.webp"
            alt="Reception in Gondal, one family’s events"
            style={{ objectPosition: '50% 40%' }}
          />
          <figcaption>
            <b>Reception in Gondal</b>
          </figcaption>
        </figure>
      </div>
      <p className="nx-tn" data-r="up">
        One team for all three.
      </p>
    </section>
  );
}
