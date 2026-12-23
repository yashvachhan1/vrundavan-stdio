import { Photo } from '@/components/ui/Photo';
import { FaqList } from '@/components/ui/FaqList';
import { faqs } from '@/content/faqs';

export function PackagesPrices() {
  return (
    <section className="sec px-sec" id="g1">
      <div className="nx-bg">
        <div className="nx-bn" data-r="up">
          <Photo
            src="/images/family-group-photo-garden.webp"
            alt="Packages and prices at Vrundavan Studio, Junagadh"
            style={{ objectPosition: '50% 60%' }}
          />
          <h2>Packages and prices</h2>
        </div>
        <FaqList items={faqs.faq[1]} />
      </div>
    </section>
  );
}
