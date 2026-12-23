import { SplitHeading } from '@/components/ui/SplitHeading';
import { Photo } from '@/components/ui/Photo';

export function PackagePrice() {
  return (
    <section className="sec px-sec" id="package">
      <SplitHeading text="The package" />
      <div className="wp-pk" data-r="up">
        <Photo
          src="/images/wedding-film-still-couple-walking.webp"
          alt="A still from a wedding film"
          style={{ objectPosition: '50% 50%' }}
        />
        <div className="wp-pc">
          <p>Cinematic &amp; candid</p>
          <b>₹60,000</b>
          <span>Highlight film · Teaser reel · 4 stories · Candid photos</span>
        </div>
      </div>
      <p className="pp-note" data-r="up">
        Added to the wedding package. Together they come to ₹1,10,000.
      </p>
      <div className="row" data-r="up" style={{ marginTop: '22px' }}>
        <button type="button" className="px-btn" data-wadd="cin" aria-pressed="false">
          <span>Add to my plan</span>
        </button>
      </div>
    </section>
  );
}
