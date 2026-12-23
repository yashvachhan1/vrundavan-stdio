import { Photo } from '@/components/ui/Photo';

export function LastPhoto() {
  return (
    <section className="sec px-lastw">
      <div className="px-last" data-r="up">
        <Photo
          src="/images/pre-wedding-beach-picnic-couple.webp"
          alt="A couple at Dumas Beach at sunset"
          style={{ objectPosition: '50% 40%' }}
        />
        <div className="px-lc">
          <h2>Two cities, one wedding. Send us both dates.</h2>
          <div className="px-lb">
            <a className="px-btn gold" href="https://wa.me/918200778149" data-ico="wa">
              Check my dates
            </a>
            <a className="px-btn line" href="https://wa.me/918200778149" data-ico="wa">
              WhatsApp us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
