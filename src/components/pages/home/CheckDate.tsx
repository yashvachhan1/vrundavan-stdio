import { Photo } from '@/components/ui/Photo';

export function CheckDate() {
  return (
    <section className="sec cta">
      <div data-r="up" className="ctab">
        <div className="ctal">
          <h2>Is your date free?</h2>
          <p>
            +91 82007 78149
            <br />
            Zanzarda Chowkdi, Junagadh
          </p>
          <a className="btn ctaw" href="https://wa.me/918200778149">
            WhatsApp us
          </a>
          <div className="arch">
            <Photo
              src="/images/couple-holding-hands-poolside-heritage-cottages.webp"
              alt="Couple walking away hand in hand"
            />
          </div>
        </div>
        <form className="ctaf">
          <p className="pick">Tap your wedding date</p>
          <div className="calh">
            <button type="button" className="cn" data-d="-1" aria-label="Previous month">
              ‹
            </button>
            <b className="cm" aria-live="polite" />
            <button type="button" className="cn" data-d="1" aria-label="Next month">
              ›
            </button>
          </div>
          <div className="cw" aria-hidden="true">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
            <span>Sun</span>
          </div>
          <div className="cg" />
          <label className="wide">
            Wedding date
            <input
              name="date"
              type="text"
              readOnly
              inputMode="none"
              placeholder="Pick a date"
              autoComplete="off"
              aria-haspopup="dialog"
            />
          </label>
          <label>
            Your name
            <input name="name" type="text" autoComplete="name" />
          </label>
          <label>
            City
            <input name="city" type="text" autoComplete="address-level2" />
          </label>
          <button className="btn ctas" type="submit">
            Send on WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}
