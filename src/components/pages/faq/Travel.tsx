import { Photo } from '@/components/ui/Photo';
import { FaqList } from '@/components/ui/FaqList';
import { faqs } from '@/content/faqs';

export function Travel() {
  return (
    <section className="sec px-sec" id="g4">
      <div className="nx-bg">
        <div className="nx-bn four" data-r="up">
          <Photo
            src="/images/couple-dancing-chaniya-choli.webp"
            alt="A wedding photo from Rajkot"
          />
          <Photo
            src="/images/pre-wedding-beach-picnic-couple.webp"
            alt="A wedding photo from Ahmedabad"
          />
          <Photo
            src="/images/groom-sindoor-ritual-bride-portrait.webp"
            alt="A wedding photo from Vadodara"
          />
          <Photo src="/images/bride-with-mother-and-sister.webp" alt="A wedding photo from Surat" />
          <h2>Travel and other cities</h2>
        </div>
        <FaqList items={faqs.faq[4]} />
      </div>
    </section>
  );
}
