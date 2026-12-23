import { Photo } from '@/components/ui/Photo';

export function Hero() {
  return (
    <section className="px-top wp-top">
      <div className="wp-hero">
        <Photo
          src="/images/engaged-couple-brick-wall-bouquet.webp"
          alt="Vrundavan Studio at Cosmic Complex, Zanzarda Chowkdi, Junagadh"
          style={{ objectPosition: '50% 50%' }}
          priority
        />
        <div className="wp-hc">
          <h1>Contact Vrundavan Studio</h1>
          <p>Send your dates on WhatsApp. We’ll check the calendar.</p>
          <div className="wp-b">
            <a className="px-btn gold" href="https://wa.me/918200778149" data-ico="wa">
              WhatsApp +91 82007 78149
            </a>
            <a className="px-btn line" href="tel:+918200778149">
              Call us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
