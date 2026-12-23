import { FaqList } from '@/components/ui/FaqList';
import { faqs } from '@/content/faqs';

export function Questions() {
  return (
    <section className="sec faq">
      <p data-r="up" className="tbadge">
        Good to know
      </p>
      <h2 data-r="up" className="faqh">
        Weddings in Rajkot
      </h2>
      <p data-r="up" className="faqp">
        Vrundavan Studio is based in Junagadh, about 100 km from Rajkot. We shoot weddings,
        engagements, receptions and pre-wedding shoots in Rajkot at our usual prices plus travel. If
        you want a studio you can drop into any afternoon, a Rajkot studio may suit you better. If
        you want one team for every event across Saurashtra, talk to us.
      </p>
      <FaqList items={faqs.rajkot} />
    </section>
  );
}
