import { SplitHeading } from '@/components/ui/SplitHeading';
import { Clip } from '@/components/ui/Clip';

export function HighlightFilms() {
  return (
    <section className="sec px-sec" id="hf">
      <SplitHeading text="Highlight films" />
      <div className="fr-hs">
        <div className="fr-it" data-r="up">
          <div className="fr-v">
            <Clip
              data-t="0"
              src="/videos/vrundavan-studio-wedding-film.mp4"
              poster="/images/wedding-film-still-couple-walking.webp"
              playsInline
              preload="metadata"
              aria-label="Wedding film"
            />
            <button type="button" className="fr-pl" data-play="" aria-label="Play with sound">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
          </div>
          <p className="cc-cap">
            <span className="ph">[Riya &amp; Harsh]</span> · Junagadh ·{' '}
            <span className="ph">[4 min]</span>
          </p>
        </div>
        <div className="fr-it" data-r="up">
          <div className="fr-v">
            <Clip
              data-t="5"
              src="/videos/vrundavan-studio-wedding-film.mp4"
              poster="/images/wedding-film-still-couple-walking.webp"
              playsInline
              preload="metadata"
              aria-label="Wedding film"
            />
            <button type="button" className="fr-pl" data-play="" aria-label="Play with sound">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
          </div>
          <p className="cc-cap">
            <span className="ph">[Riya &amp; Harsh]</span> · Junagadh ·{' '}
            <span className="ph">[4 min]</span>
          </p>
        </div>
        <div className="fr-it" data-r="up">
          <div className="fr-v">
            <Clip
              data-t="12"
              src="/videos/vrundavan-studio-wedding-film.mp4"
              poster="/images/wedding-film-still-couple-walking.webp"
              playsInline
              preload="metadata"
              aria-label="Wedding film"
            />
            <button type="button" className="fr-pl" data-play="" aria-label="Play with sound">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
          </div>
          <p className="cc-cap">
            <span className="ph">[Riya &amp; Harsh]</span> · Junagadh ·{' '}
            <span className="ph">[4 min]</span>
          </p>
        </div>
        <div className="fr-it" data-r="up">
          <div className="fr-v">
            <Clip
              data-t="14"
              src="/videos/vrundavan-studio-wedding-film.mp4"
              poster="/images/wedding-film-still-couple-walking.webp"
              playsInline
              preload="metadata"
              aria-label="Wedding film"
            />
            <button type="button" className="fr-pl" data-play="" aria-label="Play with sound">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
          </div>
          <p className="cc-cap">
            <span className="ph">[Riya &amp; Harsh]</span> · Junagadh ·{' '}
            <span className="ph">[4 min]</span>
          </p>
        </div>
        <div className="fr-it" data-r="up">
          <div className="fr-v">
            <Clip
              data-t="3"
              src="/videos/vrundavan-studio-wedding-film.mp4"
              poster="/images/wedding-film-still-couple-walking.webp"
              playsInline
              preload="metadata"
              aria-label="Wedding film"
            />
            <button type="button" className="fr-pl" data-play="" aria-label="Play with sound">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
          </div>
          <p className="cc-cap">
            <span className="ph">[Riya &amp; Harsh]</span> · Junagadh ·{' '}
            <span className="ph">[4 min]</span>
          </p>
        </div>
        <div className="fr-it" data-r="up">
          <div className="fr-v">
            <Clip
              data-t="7"
              src="/videos/vrundavan-studio-wedding-film.mp4"
              poster="/images/wedding-film-still-couple-walking.webp"
              playsInline
              preload="metadata"
              aria-label="Wedding film"
            />
            <button type="button" className="fr-pl" data-play="" aria-label="Play with sound">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
          </div>
          <p className="cc-cap">
            <span className="ph">[Riya &amp; Harsh]</span> · Junagadh ·{' '}
            <span className="ph">[4 min]</span>
          </p>
        </div>
      </div>
      <p className="pp-note pp-n2" data-r="up">
        <span className="ph">
          [Put each full film on YouTube with a title like “Gujarati Wedding Highlight Film,
          Junagadh | Vrundavan Studio” and a short description, then show it here. Families search
          YouTube for wedding films too.]
        </span>
      </p>
    </section>
  );
}
