import { Photo } from '@/components/ui/Photo';

export function LastPhoto() {
  return (
    <section className="sec px-lastw">
      <div className="px-last" data-r="up">
        <Photo
          src="/images/bride-groom-raise-hands-wedding-stage.webp"
          alt="A couple laughing together at the mandap"
          style={{ objectPosition: '50% 88%' }}
        />
        <div className="px-lc">
          <h2>See your total before you pay</h2>
          <div className="px-lb">
            <a className="px-btn gold" href="#packages">
              Build your plan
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
