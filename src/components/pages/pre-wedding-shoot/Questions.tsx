import { FaqList } from '@/components/ui/FaqList';
import { faqs } from '@/content/faqs';

export function Questions() {
  return (
    <section className="sec faq">
      <p data-r="up" className="tbadge">
        Good to know
      </p>
      <h2 data-r="up" className="faqh">
        Pre-wedding shoots in Junagadh
      </h2>
      <p data-r="up" className="faqp">
        A pre-wedding shoot in Junagadh with Vrundavan Studio costs ₹15,000 and includes all couple
        photos, 1 reel and 10 days of stories. Couples often choose Uparkot Fort, Mahabat Maqbara,
        the Girnar foothills, or the coast at Chorwad, Madhavpur and Diu.
      </p>
      <FaqList items={faqs['pre-wedding-shoot']} />
    </section>
  );
}
