import { Clip } from '@/components/ui/Clip';

export function Hero() {
  return (
    <section className="px-top wp-top">
      <div className="wp-hero">
        <Clip
          src="/videos/vrundavan-studio-wedding-film.mp4"
          poster="/images/wedding-film-still-couple-walking.webp"
          muted
          loop
          playsInline
          autoPlay
          aria-label="Bride laughing with her sisters before the ceremony, from a wedding film shot in Junagadh"
        />
        <div className="wp-hc">
          <h1>Cinematic wedding films and candid photography</h1>
          <p>A 3 to 5 minute film of your day, and the photos nobody posed for</p>
          <div className="wp-b">
            <button
              type="button"
              className="px-btn gold"
              data-snd=""
              data-off="Watch with sound"
              aria-pressed="false"
            >
              Watch with sound
            </button>
            <button type="button" className="px-btn line" data-wadd="cin" aria-pressed="false">
              <span>Add to my plan</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
