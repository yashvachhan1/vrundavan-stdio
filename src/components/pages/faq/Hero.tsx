import { Photo } from '@/components/ui/Photo';

export function Hero() {
  return (
    <section className="px-top wp-top">
      <div className="wp-hero">
        <Photo
          src="/images/bride-groom-raise-hands-wedding-stage.webp"
          alt="Couple looking through a wedding album with the Vrundavan Studio team in Junagadh"
          style={{ objectPosition: '50% 40%' }}
          priority
        />
        <div className="wp-hc">
          <h1>Questions families ask us</h1>
          <p>Short answers. If yours isn’t here, ask us on WhatsApp.</p>
          <div className="wp-b">
            <a className="px-btn gold" href="https://wa.me/918200778149" data-ico="wa">
              WhatsApp us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
