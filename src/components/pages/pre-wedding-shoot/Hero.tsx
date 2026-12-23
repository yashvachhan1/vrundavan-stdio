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
          aria-label="A pre-wedding film from Junagadh"
        />
        <button type="button" className="wp-snd" data-snd="" aria-pressed="false">
          Tap for sound
        </button>
        <div className="wp-hc">
          <h1>Pre-wedding shoot in Junagadh</h1>
          <p>Uparkot, Girnar, the sea or your own place. ₹15,000.</p>
          <div className="wp-b">
            <a className="px-btn gold" href="/custom-plan/">
              Plan my shoot
            </a>
            <a className="px-btn line" href="#reels">
              Watch reels
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
