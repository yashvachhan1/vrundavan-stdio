import { Photo } from '@/components/ui/Photo';

export function Hero() {
  return (
    <section className="px-top wp-top">
      <div className="wp-hero nx-band">
        <Photo
          src="/images/engaged-couple-embrace-garden.webp"
          alt="A couple looking at their wedding photos on a phone"
          style={{ objectPosition: '50% 40%' }}
          priority
        />
        <div className="wp-hc">
          <h1>Privacy policy</h1>
        </div>
      </div>
    </section>
  );
}
