import { Photo } from '@/components/ui/Photo';

export function Hero() {
  return (
    <section className="px-top wp-top">
      <div className="wp-hero">
        <Photo
          src="/images/bride-twirling-pastel-lehenga.webp"
          alt="Couple at a carved wooden doorway in an Ahmedabad pol during a pre-wedding shoot"
          style={{ objectPosition: '50% 45%' }}
          priority
        />
        <div className="wp-hc">
          <h1>Wedding photographer for Ahmedabad couples</h1>
          <p>Pre-wedding in Ahmedabad, wedding back home in Saurashtra. One team.</p>
          <div className="wp-b">
            <a className="px-btn gold" href="/custom-plan/">
              Plan my shoot
            </a>
            <a className="px-btn line" href="https://wa.me/918200778149" data-ico="wa">
              Check my date
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
