import { SplitHeading } from '@/components/ui/SplitHeading';
import { Clip } from '@/components/ui/Clip';

export function AlbumFilm() {
  return (
    <section className="sec px-sec eng-vid" id="afilm">
      <SplitHeading text="The film" />
      <div className="wp-v" data-r="up">
        <Clip
          data-t="0"
          src="/videos/vrundavan-studio-wedding-film.mp4"
          poster="/images/wedding-film-still-couple-walking.webp"
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="The couple’s highlight film"
        />
        <span className="wp-vt">
          <span className="ph">[Riya &amp; Harsh]</span> · Highlight film
        </span>
        <button type="button" className="wp-snd" data-snd="" aria-pressed="false">
          Tap for sound
        </button>
      </div>
    </section>
  );
}
