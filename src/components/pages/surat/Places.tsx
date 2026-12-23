import { SplitHeading } from '@/components/ui/SplitHeading';
import { Photo } from '@/components/ui/Photo';

export function Places() {
  return (
    <section className="sec px-sec" id="places">
      <SplitHeading text="Pre-wedding places in Surat" />
      <div className="nx-tl tri">
        <figure className="nx-t" data-r="up" style={{ '--i': 0 }}>
          <Photo
            src="/images/pre-wedding-beach-picnic-couple.webp"
            alt="Pre-wedding shoot at Dumas Beach, Surat"
            style={{ objectPosition: '50% 45%' }}
          />
          <figcaption>
            <b>Dumas Beach</b>
            <span>dark sand and the sunset</span>
          </figcaption>
        </figure>
        <figure className="nx-t" data-r="up" style={{ '--i': 1 }}>
          <Photo
            src="/images/pre-wedding-couple-lakeside.webp"
            alt="Couple at the Tapi Riverfront in Surat"
            style={{ objectPosition: '50% 45%' }}
          />
          <figcaption>
            <b>Tapi Riverfront</b>
            <span>long walkways by the river</span>
          </figcaption>
        </figure>
        <figure className="nx-t" data-r="up" style={{ '--i': 2 }}>
          <Photo
            src="/images/bride-twirling-pastel-lehenga.webp"
            alt="Couple at Surat Castle"
            style={{ objectPosition: '50% 45%' }}
          />
          <figcaption>
            <b>Surat Castle</b>
            <span>
              old fort walls <span className="ph">[check visiting hours]</span>
            </span>
          </figcaption>
        </figure>
      </div>
      <div style={{ height: 'clamp(14px,1.8vw,26px)' }} />
      <div className="nx-tl">
        <figure className="nx-t" data-r="up" style={{ '--i': 0 }}>
          <Photo
            src="/images/engaged-couple-brick-wall-bouquet.webp"
            alt="Couple at Gopi Talav, Surat"
            style={{ objectPosition: '50% 45%' }}
          />
          <figcaption>
            <b>Gopi Talav</b>
            <span>a lake with steps</span>
          </figcaption>
        </figure>
        <figure className="nx-t" data-r="up" style={{ '--i': 1 }}>
          <Photo
            src="/images/couple-holding-hands-poolside-heritage-cottages.webp"
            alt="Couple in the Dutch Garden, Surat"
            style={{ objectPosition: '50% 45%' }}
          />
          <figcaption>
            <b>Dutch Garden</b>
            <span>
              old trees and shaded paths <span className="ph">[confirm the rules]</span>
            </span>
          </figcaption>
        </figure>
      </div>
      <p className="nx-tn" data-r="up">
        Or shoot near the family home in Saurashtra, the week you’re there for the wedding.
      </p>
      <p className="pp-note pp-n2" data-r="up">
        <span className="ph">[Keep only places you’ve shot at or can get permission for.]</span>
      </p>
    </section>
  );
}
