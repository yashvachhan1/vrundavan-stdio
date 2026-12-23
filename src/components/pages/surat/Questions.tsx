import { FaqList } from '@/components/ui/FaqList';
import { faqs } from '@/content/faqs';

export function Questions() {
  return (
    <section className="sec faq">
      <p data-r="up" className="tbadge">
        Good to know
      </p>
      <h2 data-r="up" className="faqh">
        Surat families, Saurashtra weddings
      </h2>
      <p data-r="up" className="faqp">
        Many Surat families have their roots in Saurashtra, and their weddings happen in two places.
        Vrundavan Studio shoots the Surat events and the wedding back in the village with one team,
        so the photos look like one story. Surat is about 500 km from our studio, so we arrive the
        day before.
      </p>
      <FaqList items={faqs.surat} />
    </section>
  );
}
