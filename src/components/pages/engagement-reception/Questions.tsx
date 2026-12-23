import { FaqList } from '@/components/ui/FaqList';
import { faqs } from '@/content/faqs';

export function Questions() {
  return (
    <section className="sec faq">
      <p data-r="up" className="tbadge">
        Good to know
      </p>
      <h2 data-r="up" className="faqh">
        Engagement and reception in Junagadh
      </h2>
      <p data-r="up" className="faqp">
        Engagement and reception photography in Junagadh costs ₹23,000 per event at Vrundavan
        Studio, with all photos and the full video. We cover the Gol Dhana, ring ceremonies, stage
        greetings and the evening party across Saurashtra and Gujarat.
      </p>
      <FaqList items={faqs['engagement-reception']} />
    </section>
  );
}
