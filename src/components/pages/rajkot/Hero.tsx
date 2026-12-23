import { Photo } from '@/components/ui/Photo';

export function Hero() {
  return (
    <section className="px-top wp-top">
      <div className="wp-hero">
        <Photo
          src="/images/couple-wooden-door-flower-bouquet.webp"
          alt="Groom’s Jaan arriving at a party plot in Rajkot"
          style={{ objectPosition: '50% 40%' }}
          priority
        />
        <div className="wp-hc">
          <h1>Wedding photographer in Rajkot</h1>
          <p>A Junagadh studio about two hours away. Same packages, plus travel.</p>
          <div className="wp-b">
            <a className="px-btn gold" href="https://wa.me/918200778149" data-ico="wa">
              Check my date
            </a>
            <a className="px-btn line" href="#film">
              See Rajkot weddings
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
