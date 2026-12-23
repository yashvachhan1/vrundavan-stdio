import { SplitHeading } from '@/components/ui/SplitHeading';
import { Clip } from '@/components/ui/Clip';
import { Photo } from '@/components/ui/Photo';

export function Couples() {
  return (
    <section className="sec tst" id="couples">
      <p data-r="up" className="tbadge">
        Testimonials
      </p>
      <SplitHeading text="Couples" />
      <p data-r="up" className="tintro">
        The kindest words come from the couples themselves.
      </p>
      <div className="tgrid">
        <div className="tcol">
          <div data-r="left" style={{ '--i': 0 }}>
            <button type="button" className="tv" aria-label="Play couple film 1">
              <Clip
                data-src="/videos/vrundavan-studio-wedding-film.mp4"
                data-t="0"
                poster="/images/couple-forehead-touch-portrait.webp"
                muted
                loop
                playsInline
              />
              <span className="tvc">
                <b>[Couple names]</b>
                <span>[When this film was shot]</span>
              </span>
              <span className="tvp" aria-hidden="true" />
            </button>
          </div>
          <div data-r="left" style={{ '--i': 1 }}>
            <article className="tcard">
              <div className="ttop">
                <Photo src="/images/couple-wooden-door-flower-bouquet.webp" alt="" />
                <span aria-hidden="true">”</span>
              </div>
              <h3>[Couple names]</h3>
              <p className="tstars" aria-label="Star rating">
                ★★★★★
              </p>
              <p className="tq">
                [Paste this couple’s Google review here. Two or three sentences look best. A longer
                review is shortened to a few lines, and the Read more link opens the rest of their
                words so nothing is lost.]
              </p>
              <button type="button" className="tmore" aria-expanded="false">
                Read more
              </button>
            </article>
          </div>
          <div data-r="left" style={{ '--i': 2 }}>
            <article className="tcard">
              <div className="ttop">
                <Photo src="/images/bride-groom-wedding-portrait-red-saree.webp" alt="" />
                <span aria-hidden="true">”</span>
              </div>
              <h3>[Couple names]</h3>
              <p className="tstars" aria-label="Star rating">
                ★★★★★
              </p>
              <p className="tq">[Paste a short line from this couple’s Google review here.]</p>
            </article>
          </div>
        </div>
        <div className="tcol">
          <div data-r="up" style={{ '--i': 0 }}>
            <article className="tcard">
              <div className="ttop">
                <Photo src="/images/groom-kissing-bride-lavender-lehenga.webp" alt="" />
                <span aria-hidden="true">”</span>
              </div>
              <h3>[Couple names]</h3>
              <p className="tstars" aria-label="Star rating">
                ★★★★★
              </p>
              <p className="tq">
                [Paste this couple’s Google review here. Two or three sentences look best. A longer
                review is shortened to a few lines, and the Read more link opens the rest of their
                words so nothing is lost.]
              </p>
              <button type="button" className="tmore" aria-expanded="false">
                Read more
              </button>
            </article>
          </div>
          <div data-r="up" style={{ '--i': 1 }}>
            <article className="tcard">
              <div className="ttop">
                <Photo src="/images/bride-groom-raise-hands-wedding-stage.webp" alt="" />
                <span aria-hidden="true">”</span>
              </div>
              <h3>[Couple names]</h3>
              <p className="tstars" aria-label="Star rating">
                ★★★★★
              </p>
              <p className="tq">[Paste a short line from this couple’s Google review here.]</p>
            </article>
          </div>
          <div data-r="up" style={{ '--i': 2 }}>
            <button type="button" className="tv" aria-label="Play couple film 2">
              <Clip
                data-src="/videos/vrundavan-studio-wedding-film.mp4"
                data-t="4"
                poster="/images/bride-twirling-pastel-lehenga.webp"
                muted
                loop
                playsInline
              />
              <span className="tvc">
                <b>[Couple names]</b>
                <span>[When this film was shot]</span>
              </span>
              <span className="tvp" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="tcol">
          <div data-r="right" style={{ '--i': 0 }}>
            <article className="tcard">
              <div className="ttop">
                <Photo src="/images/engaged-couple-brick-wall-bouquet.webp" alt="" />
                <span aria-hidden="true">”</span>
              </div>
              <h3>[Couple names]</h3>
              <p className="tstars" aria-label="Star rating">
                ★★★★★
              </p>
              <p className="tq">[Paste a short line from this couple’s Google review here.]</p>
            </article>
          </div>
          <div data-r="right" style={{ '--i': 1 }}>
            <button type="button" className="tv" aria-label="Play couple film 3">
              <Clip
                data-src="/videos/vrundavan-studio-wedding-film.mp4"
                data-t="12"
                poster="/images/bride-groom-garba-crowd-celebration.webp"
                muted
                loop
                playsInline
              />
              <span className="tvc">
                <b>[Couple names]</b>
                <span>[When this film was shot]</span>
              </span>
              <span className="tvp" aria-hidden="true" />
            </button>
          </div>
          <div data-r="right" style={{ '--i': 2 }}>
            <article className="tcard">
              <div className="ttop">
                <Photo src="/images/bride-entry-peacock-throne-fireworks.webp" alt="" />
                <span aria-hidden="true">”</span>
              </div>
              <h3>[Couple names]</h3>
              <p className="tstars" aria-label="Star rating">
                ★★★★★
              </p>
              <p className="tq">
                [Paste this couple’s Google review here. Two or three sentences look best. A longer
                review is shortened to a few lines, and the Read more link opens the rest of their
                words so nothing is lost.]
              </p>
              <button type="button" className="tmore" aria-expanded="false">
                Read more
              </button>
            </article>
          </div>
        </div>
      </div>
      <div data-r="up" className="row">
        <a className="btn alt" href="#">
          Read our Google reviews
        </a>
      </div>
      <div className="rpop tpop" hidden role="dialog" aria-modal="true" aria-label="Couple film">
        <div className="rpc">
          <Clip playsInline loop controls />
          <button type="button" className="rpx" aria-label="Close film">
            ×
          </button>
        </div>
      </div>
    </section>
  );
}
