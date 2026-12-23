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
          aria-label="The newest wedding highlight film"
        />
        <div className="wp-hc">
          <h1>Wedding films and reels</h1>
          <p>From weddings in Junagadh and across Gujarat. Turn the sound on.</p>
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
            <a className="px-btn line" href="/cinematic-wedding-films/">
              See cinematic &amp; candid
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
