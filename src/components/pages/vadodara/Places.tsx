import { SplitHeading } from '@/components/ui/SplitHeading';
import { Photo } from '@/components/ui/Photo';

export function Places() {
  return (
    <section className="sec px-sec" id="places">
      <SplitHeading text="Pre-wedding places near Vadodara" />
      <div className="nx-tl">
        <figure className="nx-t" data-r="up" style={{ '--i': 0 }}>
          <Photo
            src="/images/engaged-couple-brick-wall-bouquet.webp"
            alt="Pre-wedding shoot at Champaner-Pavagadh"
            style={{ objectPosition: '50% 45%' }}
          />
          <figcaption>
            <b>Champaner-Pavagadh</b>
            <span>
              old mosques and the hill, about 50 km away{' '}
              <span className="ph">[check camera rules]</span>
            </span>
          </figcaption>
        </figure>
        <figure className="nx-t" data-r="up" style={{ '--i': 1 }}>
          <Photo
            src="/images/bride-twirling-pastel-lehenga.webp"
            alt="Couple on the palace grounds in Vadodara"
            style={{ objectPosition: '50% 45%' }}
          />
          <figcaption>
            <b>Laxmi Vilas Palace grounds</b>
            <span>
              palace walls and lawns <span className="ph">[needs a ticket or permission]</span>
            </span>
          </figcaption>
        </figure>
        <figure className="nx-t" data-r="up" style={{ '--i': 2 }}>
          <Photo
            src="/images/couple-holding-hands-poolside-heritage-cottages.webp"
            alt="Couple in Sayaji Baug, Vadodara"
            style={{ objectPosition: '50% 45%' }}
          />
          <figcaption>
            <b>Sayaji Baug</b>
            <span>old trees, best early on a weekday</span>
          </figcaption>
        </figure>
        <figure className="nx-t" data-r="up" style={{ '--i': 0 }}>
          <Photo
            src="/images/pre-wedding-couple-lakeside.webp"
            alt="Couple near Ajwa, Vadodara"
            style={{ objectPosition: '50% 45%' }}
          />
          <figcaption>
            <b>Ajwa</b>
            <span>
              water and open country <span className="ph">[confirm access]</span>
            </span>
          </figcaption>
        </figure>
      </div>
      <p className="pp-note pp-n2" data-r="up">
        <span className="ph">[Keep only places you’ve shot at or can get permission for.]</span>
      </p>
    </section>
  );
}
