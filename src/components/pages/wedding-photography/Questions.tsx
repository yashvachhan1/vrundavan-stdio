import { FaqList } from '@/components/ui/FaqList';
import { faqs } from '@/content/faqs';

export function Questions() {
  return (
    <section className="sec faq">
      <p data-r="up" className="tbadge">
        Good to know
      </p>
      <h2 data-r="up" className="faqh">
        Gujarati weddings in Junagadh
      </h2>
      <p data-r="up" className="faqp">
        We photograph and film Gujarati weddings in Junagadh and across Saurashtra, from the Pithi
        to the Vidaai. Before the day we go through the timings with your family and pandit, and on
        the day we tick off a list of the people who matter.{' '}
        <span className="ph">[Keep only what you actually do.]</span>
      </p>
      <FaqList items={faqs['wedding-photography']} />
    </section>
  );
}
