import { FaqList } from '@/components/ui/FaqList';
import { faqs } from '@/content/faqs';

export function Questions() {
  return (
    <section className="sec faq">
      <p data-r="up" className="tbadge">
        Good to know
      </p>
      <h2 data-r="up" className="faqh">
        Wedding photography prices in Junagadh
      </h2>
      <p data-r="up" className="faqp">
        Wedding photography prices at Vrundavan Studio, Junagadh: pre-wedding shoot ₹15,000,
        engagement ₹23,000, wedding ₹50,000, cinematic and candid ₹60,000, reception ₹23,000 and
        bride side ₹23,000. Drone is ₹10,000 a day. Travel outside Junagadh district is extra.
      </p>
      <FaqList items={faqs.packages} />
    </section>
  );
}
