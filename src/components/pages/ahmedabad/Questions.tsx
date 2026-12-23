import { FaqList } from '@/components/ui/FaqList';
import { faqs } from '@/content/faqs';

export function Questions() {
  return (
    <section className="sec faq">
      <p data-r="up" className="tbadge">
        Good to know
      </p>
      <h2 data-r="up" className="faqh">
        Shoots for Ahmedabad couples
      </h2>
      <p data-r="up" className="faqp">
        Many of our couples live in Ahmedabad and get married in Junagadh, Rajkot or the family’s
        village. We shoot the pre-wedding in Ahmedabad and the wedding back home. For a wedding in
        Ahmedabad itself, we arrive <span className="ph">[the day before]</span>. The city is about
        320 to 340 km from our studio.
      </p>
      <FaqList items={faqs.ahmedabad} />
    </section>
  );
}
