import { SplitHeading } from '@/components/ui/SplitHeading';
import { Clip } from '@/components/ui/Clip';

export function Reels() {
  return (
    <section className="sec px-sec" id="reels">
      <SplitHeading text="Reels" />
      <div className="pp-rls">
        <div className="pp-rl" data-r="up" style={{ '--i': 0 }}>
          <Clip
            data-t="6"
            src="/videos/vrundavan-studio-wedding-film.mp4"
            poster="/images/wedding-film-still-couple-walking.webp"
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Pre-wedding reel 1"
          />
          <button type="button" className="wp-snd pp-sn" data-snd="" aria-pressed="false">
            Tap for sound
          </button>
        </div>
        <div className="pp-rl" data-r="up" style={{ '--i': 1 }}>
          <Clip
            data-t="12"
            src="/videos/vrundavan-studio-wedding-film.mp4"
            poster="/images/wedding-film-still-couple-walking.webp"
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Pre-wedding reel 2"
          />
          <button type="button" className="wp-snd pp-sn" data-snd="" aria-pressed="false">
            Tap for sound
          </button>
        </div>
        <div className="pp-rl" data-r="up" style={{ '--i': 2 }}>
          <Clip
            data-t="17"
            src="/videos/vrundavan-studio-wedding-film.mp4"
            poster="/images/wedding-film-still-couple-walking.webp"
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Pre-wedding reel 3"
          />
          <button type="button" className="wp-snd pp-sn" data-snd="" aria-pressed="false">
            Tap for sound
          </button>
        </div>
      </div>
    </section>
  );
}
