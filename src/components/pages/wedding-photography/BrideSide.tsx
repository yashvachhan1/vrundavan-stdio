import { Photo } from '@/components/ui/Photo';

export function BrideSide() {
  return (
    <section className="sec px-sec" id="bride">
      <div className="wp-br" data-r="up">
        <div className="wp-bp">
          <Photo
            src="/images/groom-sindoor-ritual-bride-portrait.webp"
            alt="The bride getting ready"
            style={{ objectPosition: '50% 30%' }}
          />
          <Photo
            src="/images/bride-with-mother-and-sister.webp"
            alt="The Vidaai at a Gujarati wedding"
            style={{ objectPosition: '50% 40%' }}
          />
        </div>
        <div className="wp-bc">
          <h2>Booking for the bride’s side?</h2>
          <b>₹23,000</b>
          <p>All photos and the full video</p>
          <button type="button" className="px-btn gold" data-wadd="bri" aria-pressed="false">
            <span>Add bride side</span>
          </button>
        </div>
      </div>
    </section>
  );
}
