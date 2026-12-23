import { Photo } from '@/components/ui/Photo';

export function Hero() {
  return (
    <section className="px-top wp-top">
      <div className="wp-hero two">
        <div className="nx-two">
          <figure>
            <Photo
              src="/images/couple-walking-garden-lane-flower-bouquet.webp"
              alt="A wedding reception in Surat"
              style={{ objectPosition: '50% 40%' }}
              priority
            />
          </figure>
          <figure>
            <Photo
              src="/images/family-group-photo-garden.webp"
              alt="Wedding mandap in a village courtyard in Saurashtra"
              style={{ objectPosition: '50% 50%' }}
              priority
            />
          </figure>
        </div>
        <div className="wp-hc">
          <h1>Wedding photographer for Surat families with Saurashtra roots</h1>
          <p>The Surat reception and the wedding back home, by one team.</p>
          <div className="wp-b">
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
