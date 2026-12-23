import { Photo } from '@/components/ui/Photo';

export function LastPhoto() {
  return (
    <section className="sec px-lastw">
      <div className="px-last" data-r="up">
        <Photo
          src="/images/bride-groom-wedding-portrait-red-saree.webp"
          alt="A family laughing together on the wedding day"
          style={{ objectPosition: '50% 40%' }}
        />
        <div className="px-lc">
          <h2>Still have a question?</h2>
          <div className="px-lb">
            <p className="nx-lp">Ask us on WhatsApp. A real person from the studio replies.</p>
            <a className="px-btn gold" href="https://wa.me/918200778149" data-ico="wa">
              WhatsApp us
            </a>
            <a className="px-btn line" href="/packages/">
              See packages
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
