import { FaqList } from '@/components/ui/FaqList';
import { faqs } from '@/content/faqs';

export function Questions() {
  return (
    <section className="sec faq">
      <p data-r="up" className="tbadge">
        Good to know
      </p>
      <h2 data-r="up" className="faqh">
        Cinematic and candid in Junagadh
      </h2>
      <p data-r="up" className="faqp">
        Traditional coverage records every ritual and family group in order. Candid photos catch
        people when they aren’t looking at the camera. A cinematic film turns the day into a 3 to 5
        minute story with music and real sound. At Vrundavan Studio, cinematic and candid costs
        ₹60,000 and is added to the wedding package.
      </p>
      <FaqList items={faqs['cinematic-films']} />
    </section>
  );
}
