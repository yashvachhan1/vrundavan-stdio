import { SplitHeading } from '@/components/ui/SplitHeading';
import { Photo } from '@/components/ui/Photo';

export function Combinations() {
  return (
    <section className="sec px-sec" id="combos">
      <SplitHeading text="Popular combinations" />
      <div className="px-combos">
        <article className="px-combo" data-r="up">
          <div className="px-cph">
            <Photo
              src="/images/wedding-guests-clapping-candlelight.webp"
              alt=""
              style={{ objectPosition: '50% 40%' }}
            />
          </div>
          <div className="px-cbd">
            <h3>Engagement, wedding and reception</h3>
            <b className="px-cp">₹96,000</b>
            <div className="px-chips">
              <span>Engagement</span>
              <span>Wedding (Lagna)</span>
              <span>Reception</span>
            </div>
            <button
              type="button"
              className="px-btn gold"
              data-combo="eng,wed,rec"
              aria-pressed="false"
            >
              <span>Use this plan</span>
            </button>
          </div>
        </article>
        <article className="px-combo" data-r="up">
          <div className="px-cph">
            <Photo
              src="/images/couple-holding-hands-poolside-heritage-cottages.webp"
              alt=""
              style={{ objectPosition: '50% 50%' }}
            />
          </div>
          <div className="px-cbd">
            <h3>Plus a pre-wedding shoot</h3>
            <b className="px-cp">₹1,11,000</b>
            <div className="px-chips">
              <span>Pre-wedding shoot</span>
              <span>Engagement</span>
              <span>Wedding (Lagna)</span>
              <span>Reception</span>
            </div>
            <button
              type="button"
              className="px-btn gold"
              data-combo="pre,eng,wed,rec"
              aria-pressed="false"
            >
              <span>Use this plan</span>
            </button>
          </div>
        </article>
        <article className="px-combo" data-r="up">
          <div className="px-cph">
            <Photo
              src="/images/bride-groom-pink-wall-lantern.webp"
              alt=""
              style={{ objectPosition: '50% 45%' }}
            />
          </div>
          <div className="px-cbd">
            <h3>Everything, with cinematic &amp; candid</h3>
            <b className="px-cp">₹1,71,000</b>
            <div className="px-chips">
              <span>Pre-wedding shoot</span>
              <span>Engagement</span>
              <span>Wedding (Lagna)</span>
              <span>Cinematic &amp; candid</span>
              <span>Reception</span>
            </div>
            <button
              type="button"
              className="px-btn gold"
              data-combo="pre,eng,wed,cin,rec"
              aria-pressed="false"
            >
              <span>Use this plan</span>
            </button>
          </div>
        </article>
      </div>
      <div className="row" data-r="up" style={{ marginTop: '30px' }}>
        <a className="px-btn" href="#packages">
          Build your own plan
        </a>
      </div>
    </section>
  );
}
