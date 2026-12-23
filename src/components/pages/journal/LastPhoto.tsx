import { Photo } from '@/components/ui/Photo';

export function LastPhoto() {
  return (
    <section className="sec px-lastw">
      <div className="px-last" data-r="up">
        <Photo
          src="/images/wedding-rings-closeup.webp"
          alt="A family laughing together at a wedding"
          style={{ objectPosition: '50% 40%' }}
        />
        <div className="px-lc">
          <h2>Planning your wedding?</h2>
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
