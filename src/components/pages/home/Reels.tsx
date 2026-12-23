import { SplitHeading } from '@/components/ui/SplitHeading';
import { Clip } from '@/components/ui/Clip';
import { Repeat } from '@/components/ui/Repeat';

export function Reels() {
  return (
    <section className="sec reelsec">
      <SplitHeading text="Reels" />
      <div data-r="up" className="reelw">
        <div className="reelt">
          <div className="rc" role="button" aria-label="Play reel" tabIndex={0}>
            <span>
              <Clip
                data-src="/videos/vrundavan-studio-wedding-film.mp4"
                data-t="0"
                poster="/images/couple-forehead-touch-portrait.webp"
                muted
                loop
                playsInline
              />
            </span>
            <i className="gp" aria-hidden="true" />
          </div>
          <div className="rc" role="button" aria-label="Play reel" tabIndex={0}>
            <span>
              <Clip
                data-src="/videos/vrundavan-studio-wedding-film.mp4"
                data-t="4"
                poster="/images/bride-twirling-pastel-lehenga.webp"
                muted
                loop
                playsInline
              />
            </span>
            <i className="gp" aria-hidden="true" />
          </div>
          <div className="rc" role="button" aria-label="Play reel" tabIndex={0}>
            <span>
              <Clip
                data-src="/videos/vrundavan-studio-wedding-film.mp4"
                data-t="12"
                poster="/images/bride-groom-garba-crowd-celebration.webp"
                muted
                loop
                playsInline
              />
            </span>
            <i className="gp" aria-hidden="true" />
          </div>
          <div className="rc" role="button" aria-label="Play reel" tabIndex={0}>
            <span>
              <Clip
                data-src="/videos/vrundavan-studio-wedding-film.mp4"
                data-t="15"
                poster="/images/groom-kissing-bride-lavender-lehenga.webp"
                muted
                loop
                playsInline
              />
            </span>
            <i className="gp" aria-hidden="true" />
          </div>
          <div className="rc" role="button" aria-label="Play reel" tabIndex={0}>
            <span>
              <Clip
                data-src="/videos/vrundavan-studio-wedding-film.mp4"
                data-t="2"
                poster="/images/bride-entry-peacock-throne-fireworks.webp"
                muted
                loop
                playsInline
              />
            </span>
            <i className="gp" aria-hidden="true" />
          </div>
          <div className="rc" role="button" aria-label="Play reel" tabIndex={0}>
            <span>
              <Clip
                data-src="/videos/vrundavan-studio-wedding-film.mp4"
                data-t="16"
                poster="/images/bride-mehndi-hands-rose-bouquet.webp"
                muted
                loop
                playsInline
              />
            </span>
            <i className="gp" aria-hidden="true" />
          </div>
          <Repeat times={3}>
            <div
              className="rc"
              role="button"
              aria-label="Play reel"
              tabIndex={-1}
              aria-hidden="true"
            >
              <span>
                <Clip
                  data-src="/videos/vrundavan-studio-wedding-film.mp4"
                  data-t="0"
                  poster="/images/couple-forehead-touch-portrait.webp"
                  muted
                  loop
                  playsInline
                />
              </span>
              <i className="gp" aria-hidden="true" />
            </div>
            <div
              className="rc"
              role="button"
              aria-label="Play reel"
              tabIndex={-1}
              aria-hidden="true"
            >
              <span>
                <Clip
                  data-src="/videos/vrundavan-studio-wedding-film.mp4"
                  data-t="4"
                  poster="/images/bride-twirling-pastel-lehenga.webp"
                  muted
                  loop
                  playsInline
                />
              </span>
              <i className="gp" aria-hidden="true" />
            </div>
            <div
              className="rc"
              role="button"
              aria-label="Play reel"
              tabIndex={-1}
              aria-hidden="true"
            >
              <span>
                <Clip
                  data-src="/videos/vrundavan-studio-wedding-film.mp4"
                  data-t="12"
                  poster="/images/bride-groom-garba-crowd-celebration.webp"
                  muted
                  loop
                  playsInline
                />
              </span>
              <i className="gp" aria-hidden="true" />
            </div>
            <div
              className="rc"
              role="button"
              aria-label="Play reel"
              tabIndex={-1}
              aria-hidden="true"
            >
              <span>
                <Clip
                  data-src="/videos/vrundavan-studio-wedding-film.mp4"
                  data-t="15"
                  poster="/images/groom-kissing-bride-lavender-lehenga.webp"
                  muted
                  loop
                  playsInline
                />
              </span>
              <i className="gp" aria-hidden="true" />
            </div>
            <div
              className="rc"
              role="button"
              aria-label="Play reel"
              tabIndex={-1}
              aria-hidden="true"
            >
              <span>
                <Clip
                  data-src="/videos/vrundavan-studio-wedding-film.mp4"
                  data-t="2"
                  poster="/images/bride-entry-peacock-throne-fireworks.webp"
                  muted
                  loop
                  playsInline
                />
              </span>
              <i className="gp" aria-hidden="true" />
            </div>
            <div
              className="rc"
              role="button"
              aria-label="Play reel"
              tabIndex={-1}
              aria-hidden="true"
            >
              <span>
                <Clip
                  data-src="/videos/vrundavan-studio-wedding-film.mp4"
                  data-t="16"
                  poster="/images/bride-mehndi-hands-rose-bouquet.webp"
                  muted
                  loop
                  playsInline
                />
              </span>
              <i className="gp" aria-hidden="true" />
            </div>
          </Repeat>
        </div>
        <div className="rpop" hidden role="dialog" aria-modal="true" aria-label="Reel">
          <div className="rpc">
            <Clip playsInline loop controls />
            <button type="button" className="rpx" aria-label="Close reel">
              ×
            </button>
          </div>
        </div>
      </div>
      <div data-r="up" className="row">
        <a className="btn" href="https://www.instagram.com/vrundavan_studio_junagadh">
          Follow @vrundavan_studio_junagadh
        </a>
      </div>
    </section>
  );
}
