import { FaqList } from '@/components/ui/FaqList';
import { faqs } from '@/content/faqs';

export function Questions() {
  return (
    <section className="sec faq">
      <p data-r="up" className="tbadge">
        Good to know
      </p>
      <h2 data-r="up" className="faqh">
        Weddings and Garba nights in Vadodara
      </h2>
      <p data-r="up" className="faqp">
        Vrundavan Studio shoots weddings, Garba nights and pre-wedding shoots in Vadodara. We
        photograph the circles from above and the steps up close, and we stay until the last song.
        Champaner-Pavagadh, a UNESCO World Heritage Site about 50 km away, is a favourite for
        pre-wedding shoots.
      </p>
      <FaqList items={faqs.vadodara} />
    </section>
  );
}
