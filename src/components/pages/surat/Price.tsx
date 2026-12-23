import { SplitHeading } from '@/components/ui/SplitHeading';
import { Photo } from '@/components/ui/Photo';

export function Price() {
  return (
    <section className="sec px-sec" id="price">
      <SplitHeading text="The price" />
      <div className="wp-pk" data-r="up">
        <Photo
          src="/images/groom-sindoor-ritual-bride-portrait.webp"
          alt="A reception in Surat"
          style={{ objectPosition: '50% 50%' }}
        />
        <div className="wp-pc">
          <p>Engagement or reception ₹23,000</p>
          <span>
            Wedding ₹50,000 · Pre-wedding ₹15,000 · Travel and stay for Surat{' '}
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
