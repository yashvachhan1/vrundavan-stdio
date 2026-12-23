import { FaqList } from '@/components/ui/FaqList';
import { faqs } from '@/content/faqs';

export function Questions() {
  return (
    <section className="sec faq">
      <p data-r="up" className="tbadge">
        Good to know
      </p>
      <h2 data-r="up" className="faqh">
        About Vrundavan Studio, Junagadh
      </h2>
      <p className="ab-seo" data-r="up">
        Vrundavan Studio is a wedding photography and film studio at Zanzarda Chowkdi, Junagadh,
        started by <span className="ph">[Founder’s name]</span> in{' '}
        <span className="ph">[year]</span>. The team shoots <span className="ph">[__]</span>{' '}
        weddings a season across Saurashtra and Gujarat, from the Pithi to the Vidaai.{' '}
        <span className="ph">[One line in the founder’s own words about why weddings.]</span>
      </p>
      <FaqList items={faqs.about} />
    </section>
  );
}
