import { SplitHeading } from '@/components/ui/SplitHeading';
import { Photo } from '@/components/ui/Photo';

export function Places() {
  return (
    <section className="sec px-sec" id="places">
      <SplitHeading text="Pre-wedding places in Rajkot" />
      <div className="nx-tl">
        <figure className="nx-t" data-r="up" style={{ '--i': 0 }}>
          <Photo
            src="/images/pre-wedding-couple-lakeside.webp"
            alt="Pre-wedding shoot at Aji Dam near Rajkot"
            style={{ objectPosition: '50% 45%' }}
          />
          <figcaption>
            <b>Aji Dam</b>
            <span>water and low hills at sunset</span>
          </figcaption>
        </figure>
        <figure className="nx-t" data-r="up" style={{ '--i': 1 }}>
          <Photo
            src="/images/pre-wedding-beach-picnic-couple.webp"
            alt="Couple at a lakefront in Rajkot"
            style={{ objectPosition: '50% 45%' }}
          />
          <figcaption>
            <b>Atal Sarovar</b>
            <span>
              a new lakefront <span className="ph">[confirm the rules]</span>
            </span>
          </figcaption>
        </figure>
        <figure className="nx-t" data-r="up" style={{ '--i': 2 }}>
          <Photo
            src="/images/couple-holding-hands-poolside-heritage-cottages.webp"
            alt="Couple in a park in Rajkot"
            style={{ objectPosition: '50% 45%' }}
          />
          <figcaption>
            <b>Ishwariya Park</b>
            <span>lawns and trees</span>
          </figcaption>
        </figure>
        <figure className="nx-t" data-r="up" style={{ '--i': 0 }}>
          <Photo
            src="/images/engaged-couple-embrace-garden.webp"
            alt="Couple by a dam near Rajkot"
            style={{ objectPosition: '50% 45%' }}
          />
          <figcaption>
            <b>Nyari Dam</b>
            <span>
              quiet water <span className="ph">[confirm access]</span>
            </span>
          </figcaption>
        </figure>
      </div>
      <p className="nx-tn" data-r="up">
        Or come to Junagadh for the fort and Girnar, about two hours away.
      </p>
      <p className="pp-note pp-n2" data-r="up">
        <span className="ph">[Keep only places you’ve shot at or can get permission for.]</span>
      </p>
    </section>
  );
}
