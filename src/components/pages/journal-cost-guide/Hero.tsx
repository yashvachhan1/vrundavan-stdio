import { Photo } from '@/components/ui/Photo';

export function Hero() {
  return (
    <section className="px-top wp-top">
      <div className="wp-hero">
        <Photo
          src="/images/family-group-photo-garden.webp"
          alt="A wedding mandap in Junagadh with both families"
          style={{ objectPosition: '50% 60%' }}
          priority
        />
        <div className="wp-hc">
          <h1>How much does wedding photography cost in Junagadh?</h1>
          <p>A guide from Vrundavan Studio, with our real prices.</p>
          <div className="wp-b">
            <a className="px-btn gold" href="/packages/">
              See packages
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
