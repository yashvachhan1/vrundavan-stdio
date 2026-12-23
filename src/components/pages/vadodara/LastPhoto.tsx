import { Photo } from '@/components/ui/Photo';

export function LastPhoto() {
  return (
    <section className="sec px-lastw">
      <div className="px-last" data-r="up">
        <Photo
          src="/images/groom-sindoor-ritual-bride-portrait.webp"
          alt="A couple in the middle of the Garba circle"
          style={{ objectPosition: '50% 40%' }}
        />
        <div className="px-lc">
          <h2>Got a Garba night planned?</h2>
          <div className="px-lb">
            <a className="px-btn gold" href="https://wa.me/918200778149" data-ico="wa">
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
