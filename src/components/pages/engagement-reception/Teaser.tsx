import { Clip } from '@/components/ui/Clip';

export function Teaser() {
  return (
    <section className="sec px-sec eng-vid" id="etv">
      <div className="wp-v" data-r="up">
        <Clip
          data-t="2"
          src="/videos/vrundavan-studio-wedding-film.mp4"
          poster="/images/wedding-film-still-couple-walking.webp"
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Engagement teaser"
        />
        <span className="wp-vt">Engagement teaser</span>
        <button type="button" className="wp-snd" data-snd="" aria-pressed="false">
          Tap for sound
        </button>
      </div>
    </section>
  );
}
