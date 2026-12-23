import { SplitHeading } from '@/components/ui/SplitHeading';
import { Photo } from '@/components/ui/Photo';

export function Places() {
  return (
    <section className="sec px-sec" id="places">
      <SplitHeading text="Pick a place" />
      <div className="pp-pls">
        <button
          type="button"
          className="pp-pl"
          data-r="up"
          style={{ '--i': 0 }}
          data-gal="/images/bride-twirling-pastel-lehenga.webp,/images/pre-wedding-couple-lakeside.webp,/images/groom-kissing-bride-lavender-lehenga.webp,/images/couple-dancing-chaniya-choli.webp,/images/pre-wedding-beach-picnic-couple.webp"
          data-cap="Uparkot Fort"
          aria-label="Open shoots at Uparkot Fort"
        >
          <Photo
            src="/images/bride-twirling-pastel-lehenga.webp"
            alt="Pre-wedding shoot at Uparkot Fort, Junagadh"
            style={{ objectPosition: '50% 60%' }}
          />
          <span className="pp-pt">
            <b>Uparkot Fort</b>
            <em>stone walls and old gates</em>
          </span>
          <span className="pp-go">View shoot</span>
        </button>
        <button
          type="button"
          className="pp-pl"
          data-r="up"
          style={{ '--i': 1 }}
          data-gal="/images/couple-dancing-chaniya-choli.webp,/images/pre-wedding-beach-picnic-couple.webp,/images/couple-wooden-door-flower-bouquet.webp,/images/couple-holding-hands-poolside-heritage-cottages.webp,/images/engaged-couple-embrace-garden.webp"
          data-cap="Mahabat Maqbara"
          aria-label="Open shoots at Mahabat Maqbara"
        >
          <Photo
            src="/images/couple-dancing-chaniya-choli.webp"
            alt="Pre-wedding shoot at Mahabat Maqbara, Junagadh"
            style={{ objectPosition: '50% 40%' }}
          />
          <span className="pp-pt">
            <b>Mahabat Maqbara</b>
            <em>carved arches and minarets</em>
          </span>
          <span className="pp-go">View shoot</span>
        </button>
        <button
          type="button"
          className="pp-pl"
          data-r="up"
          style={{ '--i': 0 }}
          data-gal="/images/engaged-couple-brick-wall-bouquet.webp,/images/couple-walking-garden-lane-flower-bouquet.webp,/images/bride-twirling-pastel-lehenga.webp,/images/pre-wedding-couple-lakeside.webp,/images/groom-kissing-bride-lavender-lehenga.webp"
          data-cap="Girnar foothills"
          aria-label="Open shoots at Girnar foothills"
        >
          <Photo
            src="/images/engaged-couple-brick-wall-bouquet.webp"
            alt="Pre-wedding shoot at Girnar foothills, Junagadh"
            style={{ objectPosition: '50% 40%' }}
          />
          <span className="pp-pt">
            <b>Girnar foothills</b>
            <em>hills at sunrise</em>
          </span>
          <span className="pp-go">View shoot</span>
        </button>
        <button
          type="button"
          className="pp-pl"
          data-r="up"
          style={{ '--i': 1 }}
          data-gal="/images/pre-wedding-couple-lakeside.webp,/images/groom-kissing-bride-lavender-lehenga.webp,/images/couple-dancing-chaniya-choli.webp,/images/pre-wedding-beach-picnic-couple.webp,/images/couple-wooden-door-flower-bouquet.webp"
          data-cap="Willingdon Dam"
          aria-label="Open shoots at Willingdon Dam"
        >
          <Photo
            src="/images/pre-wedding-couple-lakeside.webp"
            alt="Pre-wedding shoot at Willingdon Dam, Junagadh"
            style={{ objectPosition: '50% 45%' }}
          />
          <span className="pp-pt">
            <b>Willingdon Dam</b>
            <em>
              water at sunset <span className="ph">[confirm access]</span>
            </em>
          </span>
          <span className="pp-go">View shoot</span>
        </button>
        <button
          type="button"
          className="pp-pl"
          data-r="up"
          style={{ '--i': 0 }}
          data-gal="/images/pre-wedding-beach-picnic-couple.webp,/images/couple-wooden-door-flower-bouquet.webp,/images/couple-holding-hands-poolside-heritage-cottages.webp,/images/engaged-couple-embrace-garden.webp,/images/couple-closeup-smile.webp"
          data-cap="The coast"
          aria-label="Open shoots at The coast"
        >
          <Photo
            src="/images/pre-wedding-beach-picnic-couple.webp"
            alt="Pre-wedding shoot at The coast, Junagadh"
            style={{ objectPosition: '50% 40%' }}
          />
          <span className="pp-pt">
            <b>The coast</b>
            <em>Chorwad, Madhavpur or Diu</em>
          </span>
          <span className="pp-go">View shoot</span>
        </button>
        <button
          type="button"
          className="pp-pl"
          data-r="up"
          style={{ '--i': 1 }}
          data-gal="/images/engaged-couple-embrace-garden.webp,/images/couple-closeup-smile.webp,/images/couple-forehead-touch-portrait.webp,/images/engaged-couple-brick-wall-bouquet.webp,/images/couple-walking-garden-lane-flower-bouquet.webp"
          data-cap="A farmhouse"
          aria-label="Open shoots at A farmhouse"
        >
          <Photo
            src="/images/engaged-couple-embrace-garden.webp"
            alt="Pre-wedding shoot at A farmhouse, Junagadh"
            style={{ objectPosition: '50% 40%' }}
          />
          <span className="pp-pt">
            <b>A farmhouse</b>
            <em>gardens, no crowd</em>
          </span>
          <span className="pp-go">View shoot</span>
        </button>
      </div>
      <p className="pp-note" data-r="up">
        Live in Rajkot, Ahmedabad, Vadodara or Surat? We shoot there too.
      </p>
      <p className="pp-note pp-n2" data-r="up">
        <span className="ph">[Keep only places you’ve shot at or can get permission for.]</span>
      </p>
    </section>
  );
}
