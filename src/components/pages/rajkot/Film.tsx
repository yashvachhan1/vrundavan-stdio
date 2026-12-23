import { SplitHeading } from '@/components/ui/SplitHeading';
import { Clip } from '@/components/ui/Clip';

export function Film() {
  return (
    <section className="sec px-sec eng-vid" id="film">
      <SplitHeading text="A Rajkot wedding film" />
      <div className="wp-v" data-r="up">
        <Clip
          data-t="3"
          src="/videos/vrundavan-studio-wedding-film.mp4"
          poster="/images/wedding-film-still-couple-walking.webp"
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Wedding film"
        />
        <span className="wp-vt">
          <span className="ph">[Names]</span> · Rajkot · Tap for sound
        </span>
        <button type="button" className="wp-snd" data-snd="" aria-pressed="false">
          Tap for sound
        </button>
      </div>
    </section>
  );
}
