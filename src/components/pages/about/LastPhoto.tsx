import { Photo } from '@/components/ui/Photo';

export function LastPhoto() {
  return (
    <section className="sec px-lastw">
      <div className="px-last" data-r="up">
        <Photo
          src="/images/wedding-rings-closeup.webp"
          alt="The Vrundavan Studio team laughing together at a wedding"
          style={{ objectPosition: '50% 35%' }}
        />
        <div className="px-lc">
          <h2>Want to meet before you book?</h2>
          <div className="px-lb">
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
