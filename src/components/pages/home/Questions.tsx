import { FaqList } from '@/components/ui/FaqList';
import { faqs } from '@/content/faqs';

export function Questions() {
  return (
    <section className="sec faq">
      <p data-r="up" className="tbadge">
        Good to know
      </p>
      <h2 data-r="up" className="faqh">
        Wedding photography in Junagadh and across Gujarat
      </h2>
      <p data-r="up" className="faqp">
        Vrundavan Studio is a wedding photography and film studio at Zanzarda Chowkdi, Junagadh. We
        shoot pre-wedding shoots, engagements, weddings and receptions across Saurashtra and
        Gujarat, including Rajkot, Ahmedabad, Vadodara and Surat. Packages start at ₹15,000, and
        every price is on our website.
      </p>
      <FaqList items={faqs.home} plain />
    </section>
  );
}
