import { SplitHeading } from '@/components/ui/SplitHeading';
import { Clip } from '@/components/ui/Clip';

export function Reel() {
  return (
    <section className="sec px-sec" id="reel">
      <SplitHeading text="An Ahmedabad reel" />
      <div className="pp-rls" style={{ maxWidth: '420px', margin: '0 auto' }}>
        <div className="pp-rl" data-r="up">
          <Clip
            data-t="6"
            src="/videos/vrundavan-studio-wedding-film.mp4"
            poster="/images/wedding-film-still-couple-walking.webp"
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="A pre-wedding reel shot in the pols of Ahmedabad"
          />
          <button type="button" className="wp-snd pp-sn" data-snd="" aria-pressed="false">
            Tap for sound
          </button>
        </div>
      </div>
    </section>
  );
}
