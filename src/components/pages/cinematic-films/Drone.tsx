import { Clip } from '@/components/ui/Clip';

export function Drone() {
  return (
    <section className="sec px-sec eng-vid" id="drone">
      <div className="wp-v" data-r="up">
        <Clip
          data-t="2"
          src="/videos/vrundavan-studio-wedding-film.mp4"
          poster="/images/wedding-film-still-couple-walking.webp"
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="A 10-second drone clip from above"
        />
        <div className="wp-pc">
          <p>Drone</p>
          <b>₹10,000 a day</b>
        </div>
      </div>
    </section>
  );
}
