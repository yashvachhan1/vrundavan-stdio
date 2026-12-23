import { Photo } from '@/components/ui/Photo';

export function LastPhoto() {
  return (
    <section className="sec px-lastw">
      <div className="px-last" data-r="up">
        <Photo
          src="/images/couple-walking-garden-lane-flower-bouquet.webp"
          alt="A couple walking together at sunset"
          style={{ objectPosition: '50% 50%' }}
        />
        <div className="px-lc">
          <h2>Pick a place. We’ll do the rest.</h2>
          <div className="px-lb">
            <a className="px-btn gold" href="/custom-plan/">
              Plan my shoot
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
