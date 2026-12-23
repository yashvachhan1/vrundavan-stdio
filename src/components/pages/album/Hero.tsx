import { Photo } from '@/components/ui/Photo';

export function Hero() {
  return (
    <section className="px-top wp-top">
      <div className="wp-hero al-hero">
        <Photo
          src="/images/bride-groom-raise-hands-wedding-stage.webp"
          alt="The couple on their wedding day at [Venue], Junagadh"
          style={{ objectPosition: '50% 35%' }}
          priority
        />
        <div className="wp-hc">
          <h1>
            <span className="ph">[Riya &amp; Harsh]</span> · Wedding at{' '}
            <span className="ph">[Venue]</span>, Junagadh
          </h1>
          <p>
            <span className="ph">[December 2026 · 3 events]</span>
          </p>
        </div>
      </div>
    </section>
  );
}
