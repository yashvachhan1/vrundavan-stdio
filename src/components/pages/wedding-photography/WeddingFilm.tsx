import { SplitHeading } from '@/components/ui/SplitHeading';
import { Clip } from '@/components/ui/Clip';

export function WeddingFilm() {
  return (
    <section className="sec px-sec" id="film">
      <SplitHeading text="The same day as a film" />
      <div className="wp-v" data-r="up">
        <Clip
          src="/videos/vrundavan-studio-wedding-film.mp4"
          poster="/images/wedding-film-still-couple-walking.webp"
          muted
          loop
          playsInline
          autoPlay
          aria-label="A 60-second teaser from the same wedding"
        />
        <span className="wp-vt">
          <span className="ph">[Riya &amp; Harsh]</span> · Teaser · Junagadh
        </span>
        <button type="button" className="wp-snd" data-snd="" aria-pressed="false">
          Tap for sound
        </button>
      </div>
    </section>
  );
}
