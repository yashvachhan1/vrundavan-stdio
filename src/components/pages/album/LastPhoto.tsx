import { Photo } from '@/components/ui/Photo';

export function LastPhoto() {
  return (
    <section className="sec px-lastw">
      <div className="px-last" data-r="up">
        <Photo
          src="/images/bride-groom-wedding-portrait-red-saree.webp"
          alt="A couple from our newest album"
          style={{ objectPosition: '50% 40%' }}
        />
        <div className="px-lc">
          <h2>Like what you see? Check your date.</h2>
          <div className="px-lb">
            <a className="px-btn gold" href="/custom-plan/">
              Build my plan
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
