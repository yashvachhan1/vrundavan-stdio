import { SplitHeading } from '@/components/ui/SplitHeading';
import { Photo } from '@/components/ui/Photo';

export function Price() {
  return (
    <section className="sec px-sec" id="price">
      <SplitHeading text="The price" />
      <div className="wp-pk" data-r="up">
        <Photo
          src="/images/groom-sindoor-ritual-bride-portrait.webp"
          alt="A couple photographed in Ahmedabad"
          style={{ objectPosition: '50% 50%' }}
        />
        <div className="wp-pc">
          <p>Pre-wedding ₹15,000 · Wedding ₹50,000</p>
          <span>
            Travel for Ahmedabad <span className="ph">[₹____]</span>, plus stay if the event runs
            late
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
