import { Photo } from '@/components/ui/Photo';

export function Hero() {
  return (
    <section className="px-top wp-top">
      <div className="wp-hero">
        <Photo
          src="/images/bride-groom-raise-hands-wedding-stage.webp"
          alt="Couple’s hands joined during the Hast Melap at a Gujarati wedding in Junagadh"
          style={{ objectPosition: '50% 40%' }}
          priority
        />
        <div className="wp-hc">
          <h1>Gujarati wedding photography in Junagadh</h1>
          <p>Every ritual and the full video, for ₹50,000</p>
          <div className="wp-b">
            <a className="px-btn gold" href="/book/">
              Check my date
            </a>
            <a className="px-btn line" href="#wedding">
              See a full wedding
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
