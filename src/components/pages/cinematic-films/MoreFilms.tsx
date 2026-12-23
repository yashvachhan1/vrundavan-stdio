import { SplitHeading } from '@/components/ui/SplitHeading';
import { Clip } from '@/components/ui/Clip';

export function MoreFilms() {
  return (
    <section className="sec px-sec eng-vid" id="films">
      <SplitHeading text="More films" />
      <div className="cc-fs">
        <div className="cc-f" data-r="up">
          <div className="wp-v">
            <Clip
              data-t="0"
              src="/videos/vrundavan-studio-wedding-film.mp4"
              poster="/images/wedding-film-still-couple-walking.webp"
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Wedding film 1"
            />
            <button type="button" className="wp-snd" data-snd="" aria-pressed="false">
              Tap for sound
            </button>
          </div>
          <p className="cc-cap">
            <span className="ph">[Names] · [City] · [4 min]</span>
          </p>
        </div>
        <div className="cc-f" data-r="up">
          <div className="wp-v">
            <Clip
              data-t="6"
              src="/videos/vrundavan-studio-wedding-film.mp4"
              poster="/images/wedding-film-still-couple-walking.webp"
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Wedding film 2"
            />
            <button type="button" className="wp-snd" data-snd="" aria-pressed="false">
              Tap for sound
            </button>
          </div>
          <p className="cc-cap">
            <span className="ph">[Names] · [City] · [4 min]</span>
          </p>
        </div>
        <div className="cc-f" data-r="up">
          <div className="wp-v">
            <Clip
              data-t="12"
              src="/videos/vrundavan-studio-wedding-film.mp4"
              poster="/images/wedding-film-still-couple-walking.webp"
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Wedding film 3"
            />
            <button type="button" className="wp-snd" data-snd="" aria-pressed="false">
              Tap for sound
            </button>
          </div>
          <p className="cc-cap">
            <span className="ph">[Names] · [City] · [4 min]</span>
          </p>
        </div>
      </div>
    </section>
  );
}
