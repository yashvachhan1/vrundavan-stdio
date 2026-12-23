import { Photo } from '@/components/ui/Photo';

export function LastPhoto() {
  return (
    <section className="sec px-lastw">
      <div className="px-last" data-r="up">
        <Photo
          src="/images/bride-groom-wedding-portrait-red-saree.webp"
          alt="The couple laughing just after the pheras"
          style={{ objectPosition: '50% 30%' }}
        />
        <div className="px-lc">
          <h2>Is your wedding date free?</h2>
          <div className="px-lb">
            <a className="px-btn gold" href="/book/">
              Check my date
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
