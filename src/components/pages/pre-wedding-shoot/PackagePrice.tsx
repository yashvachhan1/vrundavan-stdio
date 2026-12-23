import { SplitHeading } from '@/components/ui/SplitHeading';
import { Photo } from '@/components/ui/Photo';

export function PackagePrice() {
  return (
    <section className="sec px-sec" id="package">
      <SplitHeading text="The package" />
      <div className="wp-pk" data-r="up">
        <Photo
          src="/images/couple-holding-hands-poolside-heritage-cottages.webp"
          alt="A couple walking by the pool during a pre-wedding shoot"
          style={{ objectPosition: '50% 55%' }}
        />
        <div className="wp-pc">
          <p>Pre-wedding shoot</p>
          <b>₹15,000</b>
          <span>All couple photos · 1 reel · 10 days of stories</span>
        </div>
      </div>
      <ul className="wp-add" data-r="up">
        <li>
          Drone <b>₹10,000 a day</b>
        </li>
        <li>
          Travel outside Junagadh <b>is extra</b>
        </li>
      </ul>
      <div className="row" data-r="up" style={{ marginTop: '26px' }}>
        <button type="button" className="px-btn" data-wadd="pre" aria-pressed="false">
          <span>Add to my plan</span>
        </button>
      </div>
    </section>
  );
}
