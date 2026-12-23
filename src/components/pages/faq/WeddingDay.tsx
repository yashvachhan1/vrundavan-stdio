import { Photo } from '@/components/ui/Photo';
import { FaqList } from '@/components/ui/FaqList';
import { faqs } from '@/content/faqs';

export function WeddingDay() {
  return (
    <section className="sec px-sec" id="g2">
      <div className="nx-bg">
        <div className="nx-bn" data-r="up">
          <Photo
            src="/images/bride-groom-courtyard-wall-portrait.webp"
            alt="On the wedding day at Vrundavan Studio, Junagadh"
            style={{ objectPosition: '50% 40%' }}
          />
          <h2>On the wedding day</h2>
        </div>
        <FaqList items={faqs.faq[2]} />
      </div>
    </section>
  );
}
