import { SplitHeading } from '@/components/ui/SplitHeading';
import { Clip } from '@/components/ui/Clip';
import { Photo } from '@/components/ui/Photo';

export function WeddingDay() {
  return (
    <section className="sec px-sec eng-vid" id="day">
      <SplitHeading text="A wedding day, from our side" />
      <div className="wp-v" data-r="up">
        <Clip
          data-t="6"
          src="/videos/vrundavan-studio-wedding-film.mp4"
          poster="/images/wedding-film-still-couple-walking.webp"
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="A wedding day, from our side"
        />
        <span className="wp-vt">A wedding day, from our side · 60 seconds</span>
        <button type="button" className="wp-snd" data-snd="" aria-pressed="false">
          Tap for sound
        </button>
      </div>
      <ol className="ab3-tl" data-r="up">
        <li>
          <b>01</b>Arrive before the Pithi
        </li>
        <li>
          <b>02</b>Learn the ritual list
        </li>
        <li>
          <b>03</b>Shoot every ritual
        </li>
        <li>
          <b>04</b>Drone at the Jaan
        </li>
        <li>
          <b>05</b>Stay till the Vidaai
        </li>
        <li>
          <b>06</b>Pack up
        </li>
      </ol>
      <div className="wp-ms" style={{ marginTop: 'clamp(18px,2.4vw,32px)' }}>
        <button
          type="button"
          className="al-p wp-m"
          data-rit="Before the first ritual"
          data-r="up"
          style={{ '--i': 0 }}
        >
          <Photo
            src="/images/couple-holding-hands-poolside-heritage-cottages.webp"
            alt="Behind the scenes at a Gujarati wedding in Junagadh"
            style={{ objectPosition: '50% 40%' }}
          />
          <span>
            <span className="ph">[Before the first ritual]</span>
          </span>
        </button>
        <button
          type="button"
          className="al-p wp-m"
          data-rit="At the back of the mandap"
          data-r="up"
          style={{ '--i': 1 }}
        >
          <Photo
            src="/images/bride-groom-courtyard-wall-portrait.webp"
            alt="Behind the scenes at a Gujarati wedding in Junagadh"
            style={{ objectPosition: '50% 40%' }}
          />
          <span>
            <span className="ph">[At the back of the mandap]</span>
          </span>
        </button>
        <button
          type="button"
          className="al-p wp-m"
          data-rit="Two cards in every camera"
          data-r="up"
          style={{ '--i': 2 }}
        >
          <Photo
            src="/images/bride-entry-peacock-throne-fireworks.webp"
            alt="Behind the scenes at a Gujarati wedding in Junagadh"
            style={{ objectPosition: '50% 40%' }}
          />
          <span>
            <span className="ph">[Two cards in every camera]</span>
          </span>
        </button>
        <button
          type="button"
          className="al-p wp-m"
          data-rit="Going through the ritual list with the family"
          data-r="up"
          style={{ '--i': 0 }}
        >
          <Photo
            src="/images/groom-sindoor-ritual-bride-portrait.webp"
            alt="Behind the scenes at a Gujarati wedding in Junagadh"
            style={{ objectPosition: '50% 40%' }}
          />
          <span>
            <span className="ph">[Going through the ritual list with the family]</span>
          </span>
        </button>
        <button
          type="button"
          className="al-p wp-m"
          data-rit="The drone going up"
          data-r="up"
          style={{ '--i': 1 }}
        >
          <Photo
            src="/images/engaged-couple-embrace-garden.webp"
            alt="Behind the scenes at a Gujarati wedding in Junagadh"
            style={{ objectPosition: '50% 40%' }}
          />
          <span>
            <span className="ph">[The drone going up]</span>
          </span>
        </button>
        <button
          type="button"
          className="al-p wp-m"
          data-rit="Editing late at night"
          data-r="up"
          style={{ '--i': 2 }}
        >
          <Photo
            src="/images/couple-closeup-smile.webp"
            alt="Behind the scenes at a Gujarati wedding in Junagadh"
            style={{ objectPosition: '50% 40%' }}
          />
          <span>
            <span className="ph">[Editing late at night]</span>
          </span>
        </button>
      </div>
      <p className="pp-note" data-r="up">
        <span className="ph">[Keep only what’s true.]</span>
      </p>
    </section>
  );
}
