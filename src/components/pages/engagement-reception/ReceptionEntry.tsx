import { Clip } from '@/components/ui/Clip';

export function ReceptionEntry() {
  return (
    <section className="sec px-sec eng-vid" id="rev">
      <div className="wp-v" data-r="up">
        <Clip
          data-t="12"
          src="/videos/vrundavan-studio-wedding-film.mp4"
          poster="/images/wedding-film-still-couple-walking.webp"
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Reception entry · 30 seconds"
        />
        <span className="wp-vt">Reception entry · 30 seconds</span>
        <button type="button" className="wp-snd" data-snd="" aria-pressed="false">
          Tap for sound
        </button>
      </div>
    </section>
  );
}
