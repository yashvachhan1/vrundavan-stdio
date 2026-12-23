import { Photo } from '@/components/ui/Photo';
import { FaqList } from '@/components/ui/FaqList';
import { faqs } from '@/content/faqs';

export function PhotosPrivacy() {
  return (
    <section className="sec px-sec" id="g5">
      <div className="nx-bg">
        <div className="nx-bn" data-r="up">
          <Photo
            src="/images/wedding-rings-closeup.webp"
            alt="Your photos and privacy at Vrundavan Studio, Junagadh"
            style={{ objectPosition: '50% 40%' }}
          />
          <h2>Your photos and privacy</h2>
        </div>
        <FaqList items={faqs.faq[5]} />
      </div>
    </section>
  );
}
