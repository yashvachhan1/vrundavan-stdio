import { FaqList } from '@/components/ui/FaqList';
import { faqs } from '@/content/faqs';

export function Questions() {
  return (
    <section className="sec faq">
      <p data-r="up" className="tbadge">
        Quick answers
      </p>
      <h2 data-r="up" className="faqh">
        Related questions
      </h2>
      <FaqList items={faqs['journal-cost-guide']} />
    </section>
  );
}
