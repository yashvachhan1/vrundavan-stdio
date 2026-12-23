import { SplitHeading } from '@/components/ui/SplitHeading';
import { Photo } from '@/components/ui/Photo';

export function Price() {
  return (
    <section className="sec px-sec" id="price">
      <SplitHeading text="The price" />
      <div className="wp-pk" data-r="up">
        <Photo
          src="/images/family-group-photo-garden.webp"
          alt="A wedding in Rajkot"
          style={{ objectPosition: '50% 50%' }}
        />
        <div className="wp-pc">
          <p>Same prices as Junagadh</p>
          <span>
            Wedding ₹50,000 · Engagement or reception ₹23,000 · Pre-wedding ₹15,000 · Travel{' '}
            <span className="ph">[₹____ a day]</span>
          </span>
        </div>
      </div>
      <div className="row nx-row" data-r="up">
        <a className="px-btn gold" href="/packages/">
          See all packages
        </a>
      </div>
    </section>
  );
}
