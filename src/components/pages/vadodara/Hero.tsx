import { Photo } from '@/components/ui/Photo';

export function Hero() {
  return (
    <section className="px-top wp-top">
      <div className="wp-hero">
        <Photo
          src="/images/groom-sindoor-ritual-bride-portrait.webp"
          alt="Guests dancing Garba in circles at a wedding in Vadodara"
          style={{ objectPosition: '50% 40%' }}
          priority
        />
        <div className="wp-hc">
          <h1>Wedding photographer in Vadodara</h1>
          <p>Garba nights, weddings and pre-wedding shoots. We stay till the last song.</p>
          <div className="wp-b">
            <a className="px-btn gold" href="https://wa.me/918200778149" data-ico="wa">
              Check my date
            </a>
            <a className="px-btn line" href="#wall">
              See Vadodara weddings
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
