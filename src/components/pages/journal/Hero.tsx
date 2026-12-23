import { Photo } from '@/components/ui/Photo';

export function Hero() {
  return (
    <section className="px-top wp-top">
      <div className="wp-hero">
        <Photo
          src="/images/groom-kissing-bride-lavender-lehenga.webp"
          alt="A couple at their wedding in Junagadh"
          style={{ objectPosition: '50% 40%' }}
          priority
        />
        <div className="wp-hc">
          <h1>Wedding planning guides</h1>
          <p>
            What we’ve learned from <span className="ph">[__]</span> weddings, for families planning
            their own.
          </p>
          <div className="wp-b">
            <a className="px-btn gold" href="#posts">
              Read the guides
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
