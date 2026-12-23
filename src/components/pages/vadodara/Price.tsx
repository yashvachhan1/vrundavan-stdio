import { SplitHeading } from '@/components/ui/SplitHeading';
import { Photo } from '@/components/ui/Photo';

export function Price() {
  return (
    <section className="sec px-sec" id="price">
      <SplitHeading text="The price" />
      <div className="wp-pk" data-r="up">
        <Photo
          src="/images/family-group-photo-garden.webp"
          alt="A wedding in Vadodara"
          style={{ objectPosition: '50% 50%' }}
        />
        <div className="wp-pc">
          <p>Wedding ₹50,000 · Pre-wedding ₹15,000</p>
          <span>
            Garba night <span className="ph">[₹____]</span> · Travel and stay{' '}
            <span className="ph">[₹____]</span>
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
