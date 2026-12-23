import { SplitHeading } from '@/components/ui/SplitHeading';
import { Photo } from '@/components/ui/Photo';

export function Places() {
  return (
    <section className="sec px-sec" id="places">
      <SplitHeading text="Pre-wedding places in Ahmedabad" />
      <div className="nx-tl tri">
        <figure className="nx-t" data-r="up" style={{ '--i': 0 }}>
          <Photo
            src="/images/bride-twirling-pastel-lehenga.webp"
            alt="Pre-wedding shoot in an Ahmedabad pol"
            style={{ objectPosition: '50% 45%' }}
          />
          <figcaption>
            <b>The pols</b>
            <span>carved doors and narrow lanes, early morning</span>
          </figcaption>
        </figure>
        <figure className="nx-t" data-r="up" style={{ '--i': 1 }}>
          <Photo
            src="/images/engaged-couple-brick-wall-bouquet.webp"
            alt="Couple at Adalaj Stepwell"
            style={{ objectPosition: '50% 45%' }}
          />
          <figcaption>
            <b>Adalaj Stepwell</b>
            <span>
              carved stone going down <span className="ph">[check camera rules]</span>
            </span>
          </figcaption>
        </figure>
        <figure className="nx-t" data-r="up" style={{ '--i': 2 }}>
          <Photo
            src="/images/pre-wedding-couple-lakeside.webp"
            alt="Couple at Sabarmati Riverfront"
            style={{ objectPosition: '50% 45%' }}
          />
          <figcaption>
            <b>Sabarmati Riverfront</b>
            <span>the river at sunset</span>
          </figcaption>
        </figure>
      </div>
      <div style={{ height: 'clamp(14px,1.8vw,26px)' }} />
      <div className="nx-tl">
        <figure className="nx-t" data-r="up" style={{ '--i': 0 }}>
          <Photo
            src="/images/pre-wedding-beach-picnic-couple.webp"
            alt="Couple at Vastrapur Lake"
            style={{ objectPosition: '50% 45%' }}
          />
          <figcaption>
            <b>Vastrapur Lake</b>
            <span>water and trees in the city</span>
          </figcaption>
        </figure>
        <figure className="nx-t" data-r="up" style={{ '--i': 1 }}>
          <Photo
            src="/images/engaged-couple-embrace-garden.webp"
            alt="Couple at Thol Lake"
            style={{ objectPosition: '50% 45%' }}
          />
          <figcaption>
            <b>Thol Lake</b>
            <span>
              birds and big skies on winter mornings{' '}
              <span className="ph">[check sanctuary rules]</span>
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
