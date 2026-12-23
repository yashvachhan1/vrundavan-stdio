import { FaqList } from '@/components/ui/FaqList';
import { faqs } from '@/content/faqs';

export function Questions() {
  return (
    <section className="sec faq">
      <p data-r="up" className="tbadge">
        Good to know
      </p>
      <h2 data-r="up" className="faqh">
        Films, teasers and reels
      </h2>
      <p data-r="up" className="faqp">
        Wedding highlight films, teasers and reels by Vrundavan Studio, Junagadh. A teaser is a 30
        to 60 second first look we send <span className="ph">[a few days]</span> after the wedding.
        A highlight film runs 3 to 5 minutes and tells the story of the whole day. A reel is a short
        vertical clip for Instagram.
      </p>
      <FaqList items={faqs.films} />
    </section>
  );
}
