import { Photo } from '@/components/ui/Photo';
import { FaqList } from '@/components/ui/FaqList';
import { faqs } from '@/content/faqs';

export function BookingPayment() {
  return (
    <section className="sec px-sec" id="g0">
      <div className="nx-bg">
        <div className="nx-bn" data-r="up">
          <Photo
            src="/images/bride-groom-raise-hands-wedding-stage.webp"
            alt="Booking and payment at Vrundavan Studio, Junagadh"
            style={{ objectPosition: '50% 40%' }}
          />
          <h2>Booking and payment</h2>
        </div>
        <FaqList items={faqs.faq[0]} />
      </div>
    </section>
  );
}
