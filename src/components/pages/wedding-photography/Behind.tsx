import { SplitHeading } from '@/components/ui/SplitHeading';
import { Clip } from '@/components/ui/Clip';

export function Behind() {
  return (
    <section className="sec px-sec" id="behind">
      <SplitHeading text="Behind the camera" />
      <div className="wp-v wp-bh" data-r="up">
        <Clip
          data-t="12"
          src="/videos/vrundavan-studio-wedding-film.mp4"
          poster="/images/wedding-film-still-couple-walking.webp"
          muted
          loop
          playsInline
          autoPlay
          aria-label="Our team at a mandap"
        />
        <span className="wp-q">Close enough to catch it. Far enough not to block the pandit.</span>
      </div>
    </section>
  );
}
