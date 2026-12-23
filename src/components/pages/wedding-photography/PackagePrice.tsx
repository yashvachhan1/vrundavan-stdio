import { SplitHeading } from '@/components/ui/SplitHeading';
import { Photo } from '@/components/ui/Photo';

export function PackagePrice() {
  return (
    <section className="sec px-sec" id="package">
      <SplitHeading text="The package" />
      <div className="wp-pk" data-r="up">
        <Photo
          src="/images/family-group-photo-garden.webp"
          alt="The full mandap with both families"
          style={{ objectPosition: '50% 60%' }}
        />
        <div className="wp-pc">
          <p>Wedding (Lagna)</p>
          <b>₹50,000</b>
          <span>Every ritual · All photos · Full video · 1 reel · 1 story</span>
        </div>
      </div>
      <ul className="wp-add" data-r="up">
        <li>
          Add cinematic &amp; candid <b>₹60,000</b>
        </li>
        <li>
          Drone <b>₹10,000 a day</b>
        </li>
        <li>
          Photos only or video only <b>₹25,000</b>
        </li>
      </ul>
      <div className="row" data-r="up" style={{ marginTop: '26px' }}>
        <button type="button" className="px-btn" data-wadd="wed" aria-pressed="false">
          <span>Add to my plan</span>
        </button>
      </div>
    </section>
  );
}
