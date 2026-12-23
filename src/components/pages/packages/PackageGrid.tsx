import { SplitHeading } from '@/components/ui/SplitHeading';
import { Photo } from '@/components/ui/Photo';

export function PackageGrid() {
  return (
    <section className="sec px-sec" id="packages">
      <SplitHeading text="Packages" />
      <p className="px-sub" data-r="up">
        Tap a card to see what’s included, then add it to your plan.
      </p>
      <div className="px-grid">
        <article className="px-card" data-r="up" style={{ '--i': 0 }}>
          <button
            type="button"
            className="px-open"
            data-open="pre"
            data-ico="more"
            aria-label="See what is in the Pre-wedding shoot package"
          >
            <Photo
              src="/images/pre-wedding-beach-picnic-couple.webp"
              alt=""
              style={{ objectPosition: '50% 60%' }}
            />
            <span className="px-ov">
              <h3>Pre-wedding shoot</h3>
              <b>₹15,000</b>
              <span>All couple photos · 1 reel</span>
            </span>
          </button>
          <div className="px-ft">
            <button type="button" className="px-more" data-open="pre">
              See what’s included
            </button>
            <button type="button" className="px-add" data-add="pre" aria-pressed="false">
              <span>Add to my plan</span>
            </button>
          </div>
        </article>
        <article className="px-card" data-r="up" style={{ '--i': 1 }}>
          <button
            type="button"
            className="px-open"
            data-open="eng"
            data-ico="more"
            aria-label="See what is in the Engagement package"
          >
            <Photo
              src="/images/couple-wooden-door-flower-bouquet.webp"
              alt=""
              style={{ objectPosition: '50% 45%' }}
            />
            <span className="px-ov">
              <h3>Engagement</h3>
              <b>₹23,000</b>
              <span>All photos · full video</span>
            </span>
          </button>
          <div className="px-ft">
            <button type="button" className="px-more" data-open="eng">
              See what’s included
            </button>
            <button type="button" className="px-add" data-add="eng" aria-pressed="false">
              <span>Add to my plan</span>
            </button>
          </div>
        </article>
        <article className="px-card" data-r="up" style={{ '--i': 2 }}>
          <button
            type="button"
            className="px-open"
            data-open="wed"
            data-ico="more"
            aria-label="See what is in the Wedding (Lagna) package"
          >
            <Photo
              src="/images/bride-groom-wedding-portrait-red-saree.webp"
              alt=""
              style={{ objectPosition: '50% 40%' }}
            />
            <span className="px-ov">
              <h3>Wedding (Lagna)</h3>
              <b>₹50,000</b>
              <span>Every ritual · full video</span>
            </span>
          </button>
          <div className="px-ft">
            <button type="button" className="px-more" data-open="wed">
              See what’s included
            </button>
            <button type="button" className="px-add" data-add="wed" aria-pressed="false">
              <span>Add to my plan</span>
            </button>
          </div>
        </article>
        <article className="px-card" data-r="up" style={{ '--i': 0 }}>
          <button
            type="button"
            className="px-open"
            data-open="cin"
            data-ico="more"
            aria-label="See what is in the Cinematic and candid package"
          >
            <Photo
              src="/images/couple-entry-smoke-guns-black-white.webp"
              alt=""
              style={{ objectPosition: '50% 50%' }}
            />
            <span className="px-ov">
              <h3>Cinematic &amp; candid</h3>
              <b>₹60,000</b>
              <span>Highlight film · candid photos</span>
            </span>
          </button>
          <div className="px-ft">
            <button type="button" className="px-more" data-open="cin">
              See what’s included
            </button>
            <button type="button" className="px-add" data-add="cin" aria-pressed="false">
              <span>Add to my plan</span>
            </button>
          </div>
        </article>
        <article className="px-card" data-r="up" style={{ '--i': 1 }}>
          <button
            type="button"
            className="px-open"
            data-open="rec"
            data-ico="more"
            aria-label="See what is in the Reception package"
          >
            <Photo
              src="/images/bride-entry-peacock-throne-fireworks.webp"
              alt=""
              style={{ objectPosition: '50% 50%' }}
            />
            <span className="px-ov">
              <h3>Reception</h3>
              <b>₹23,000</b>
              <span>All photos · full video</span>
            </span>
          </button>
          <div className="px-ft">
            <button type="button" className="px-more" data-open="rec">
              See what’s included
            </button>
            <button type="button" className="px-add" data-add="rec" aria-pressed="false">
              <span>Add to my plan</span>
            </button>
          </div>
        </article>
        <article className="px-card" data-r="up" style={{ '--i': 2 }}>
          <button
            type="button"
            className="px-open"
            data-open="bri"
            data-ico="more"
            aria-label="See what is in the Bride side package"
          >
            <Photo
              src="/images/bride-with-mother-and-sister.webp"
              alt=""
              style={{ objectPosition: '50% 50%' }}
            />
            <span className="px-ov">
              <h3>Bride side</h3>
              <b>₹23,000</b>
              <span>All photos · full video</span>
            </span>
          </button>
          <div className="px-ft">
            <button type="button" className="px-more" data-open="bri">
              See what’s included
            </button>
            <button type="button" className="px-add" data-add="bri" aria-pressed="false">
              <span>Add to my plan</span>
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}
