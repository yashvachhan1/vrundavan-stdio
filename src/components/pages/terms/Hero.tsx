import { Photo } from '@/components/ui/Photo';

export function Hero() {
  return (
    <section className="px-top wp-top">
      <div className="wp-hero nx-band">
        <Photo
          src="/images/family-group-photo-garden.webp"
          alt="Two families together at a mandap in Junagadh"
          style={{ objectPosition: '50% 40%' }}
          priority
        />
        <div className="wp-hc">
          <h1>Booking terms and conditions</h1>
        </div>
      </div>
    </section>
  );
}
