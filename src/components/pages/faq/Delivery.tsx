import { Photo } from '@/components/ui/Photo';
import { FaqList } from '@/components/ui/FaqList';
import { faqs } from '@/content/faqs';

export function Delivery() {
  return (
    <section className="sec px-sec" id="g3">
      <div className="nx-bg">
        <div className="nx-bn" data-r="up">
          <Photo
            src="/images/bride-entry-peacock-throne-fireworks.webp"
            alt="Getting your photos and video at Vrundavan Studio, Junagadh"
            style={{ objectPosition: '50% 50%' }}
          />
          <h2>Getting your photos and video</h2>
        </div>
        <FaqList items={faqs.faq[3]} />
      </div>
    </section>
  );
}
