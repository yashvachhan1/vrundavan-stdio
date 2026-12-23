import { Photo } from '@/components/ui/Photo';

export function Hero() {
  return (
    <section className="px-top wp-top">
      <div className="wp-hero er-hero">
        <Photo
          src="/images/bride-groom-raise-hands-wedding-stage.webp"
          alt="Couple exchanging rings at an engagement ceremony in Junagadh"
          style={{ objectPosition: '50% 40%' }}
          priority
        />
        <div className="wp-hc">
          <h1>Engagement and reception photography in Junagadh</h1>
          <p>₹23,000 each. All photos and the full video.</p>
          <div className="wp-b">
            <button type="button" className="px-btn gold" data-wadd="eng,rec" aria-pressed="false">
              <span>Add to my plan</span>
            </button>
            <a className="px-btn line" href="https://wa.me/918200778149" data-ico="wa">
              WhatsApp us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
