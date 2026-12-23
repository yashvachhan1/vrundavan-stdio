import { Photo } from '@/components/ui/Photo';

export function LastPhoto() {
  return (
    <section className="sec px-lastw">
      <div className="px-last" data-r="up">
        <Photo
          src="/images/couple-walking-garden-lane-flower-bouquet.webp"
          alt="A couple outside the studio holding their wedding album"
          style={{ objectPosition: '50% 40%' }}
        />
        <div className="px-lc">
          <h2>Is your date free?</h2>
          <div className="px-lb">
            <a className="px-btn gold" href="https://wa.me/918200778149" data-ico="wa">
              WhatsApp us
            </a>
            <a className="px-btn line" href="/custom-plan/">
              Build my plan
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
