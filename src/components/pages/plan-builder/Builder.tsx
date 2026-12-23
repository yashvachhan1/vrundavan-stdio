import { Photo } from '@/components/ui/Photo';

export function Builder() {
  return (
    <section className="sec px-sec pb-sec" id="builder">
      <ol className="pb-steps" aria-label="Progress">
        <li data-s="0">
          <i>1</i>
          <span>Pick events</span>
        </li>
        <li data-s="1">
          <i>2</i>
          <span>Your details</span>
        </li>
        <li data-s="2">
          <i>3</i>
          <span>Pay advance</span>
        </li>
        <li data-s="3">
          <i>4</i>
          <span>Done</span>
        </li>
      </ol>
      <div className="pb-p on" data-p="0">
        <div className="pb-h">
          <h2>Which events should we cover?</h2>
          <p>
            Tap each event you want. For each one, choose photos and video, photos only, or video
            only.
          </p>
        </div>
        <div className="pb-lay">
          <div className="pb-evs">
            <article className="pb-ev" data-id="pre" data-r="up" style={{ '--i': 0 }}>
              <button
                type="button"
                className="pb-pic"
                data-pick="pre"
                aria-pressed="false"
                data-ico="more"
                aria-label="Select Pre-wedding shoot"
              >
                <Photo
                  src="/images/pre-wedding-couple-lakeside.webp"
                  alt=""
                  style={{ objectPosition: '50% 45%' }}
                />
                <span className="pb-tick" aria-hidden="true" />
                <span className="pb-ov">
                  <h3>Pre-wedding shoot</h3>
                  <b>₹15,000</b>
                </span>
              </button>
              <p className="pb-inc">All couple photos, 1 reel, 10 days of stories. Travel extra.</p>
              <div className="pb-ctl">
                <div className="pb-in">
                  <div className="pb-seg" role="radiogroup" aria-label="Photos or video">
                    <button type="button" role="radio" aria-checked="true" data-fmt="both">
                      Photos and video
                    </button>
                    <button type="button" role="radio" aria-checked="false" data-fmt="photo">
                      Photos only
                    </button>
                    <button type="button" role="radio" aria-checked="false" data-fmt="video">
                      Video only
                    </button>
                  </div>
                  <p className="pb-hn">
                    <span className="ph">[Photos only and video only price for this event]</span>
                  </p>
                  <div className="pb-dr">
                    <span className="pb-dl">Add drone · ₹10,000 a day</span>
                    <div className="pb-st">
                      <button type="button" data-dr="-1" aria-label="One day less">
                        One day less
                      </button>
                      <output>0 days</output>
                      <button type="button" data-dr="1" aria-label="One day more">
                        One day more
                      </button>
                    </div>
                  </div>
                  <div className="pb-f">
                    <label>Pre-wedding shoot date</label>
                    <button
                      type="button"
                      className="pb-d"
                      data-ev="pre"
                      data-key="d1"
                      aria-label="Pre-wedding shoot date"
                    >
                      <span>Choose a date</span>
                    </button>
                    <div className="pb-cal" hidden />
                    <p className="pb-warn" hidden>
                      This date is already booked. WhatsApp us and we’ll tell you what we can do.
                    </p>
                  </div>
                </div>
              </div>
            </article>
            <article className="pb-ev" data-id="eng" data-r="up" style={{ '--i': 1 }}>
              <button
                type="button"
                className="pb-pic"
                data-pick="eng"
                aria-pressed="false"
                data-ico="more"
                aria-label="Select Engagement"
              >
                <Photo
                  src="/images/couple-wooden-door-flower-bouquet.webp"
                  alt=""
                  style={{ objectPosition: '50% 40%' }}
                />
                <span className="pb-tick" aria-hidden="true" />
                <span className="pb-ov">
                  <h3>Engagement</h3>
                  <b>₹23,000</b>
                </span>
              </button>
              <p className="pb-inc">All photos, couple photos, full video, 1 reel, 1 story.</p>
              <div className="pb-ctl">
                <div className="pb-in">
                  <div className="pb-seg" role="radiogroup" aria-label="Photos or video">
                    <button type="button" role="radio" aria-checked="true" data-fmt="both">
                      Photos and video
                    </button>
                    <button type="button" role="radio" aria-checked="false" data-fmt="photo">
                      Photos only
                    </button>
                    <button type="button" role="radio" aria-checked="false" data-fmt="video">
                      Video only
                    </button>
                  </div>
                  <div className="pb-dr">
                    <span className="pb-dl">Add drone · ₹10,000 a day</span>
                    <div className="pb-st">
                      <button type="button" data-dr="-1" aria-label="One day less">
                        One day less
                      </button>
                      <output>0 days</output>
                      <button type="button" data-dr="1" aria-label="One day more">
                        One day more
                      </button>
                    </div>
                  </div>
                  <div className="pb-f">
                    <label>Event date</label>
                    <button
                      type="button"
                      className="pb-d"
                      data-ev="eng"
                      data-key="d1"
                      aria-label="Event date"
                    >
                      <span>Choose a date</span>
                    </button>
                    <div className="pb-cal" hidden />
                    <p className="pb-warn" hidden>
                      This date is already booked. WhatsApp us and we’ll tell you what we can do.
                    </p>
                  </div>
                </div>
              </div>
            </article>
            <article className="pb-ev" data-id="wed" data-r="up" style={{ '--i': 0 }}>
              <button
                type="button"
                className="pb-pic"
                data-pick="wed"
                aria-pressed="false"
                data-ico="more"
                aria-label="Select Wedding (Lagna)"
              >
                <Photo
                  src="/images/bride-groom-wedding-portrait-red-saree.webp"
                  alt=""
                  style={{ objectPosition: '50% 40%' }}
                />
                <span className="pb-tick" aria-hidden="true" />
                <span className="pb-ov">
                  <h3>Wedding (Lagna)</h3>
                  <b>₹50,000</b>
                </span>
              </button>
              <p className="pb-inc">
                Every ritual, all photos, couple portraits, full video, 1 reel, 1 story.
              </p>
              <div className="pb-ctl">
                <div className="pb-in">
                  <div className="pb-seg" role="radiogroup" aria-label="Photos or video">
                    <button type="button" role="radio" aria-checked="true" data-fmt="both">
                      Photos and video
                    </button>
                    <button type="button" role="radio" aria-checked="false" data-fmt="photo">
                      Photos only
                    </button>
                    <button type="button" role="radio" aria-checked="false" data-fmt="video">
                      Video only
                    </button>
                  </div>
                  <div className="pb-dr">
                    <span className="pb-dl">Add drone · ₹10,000 a day</span>
                    <div className="pb-st">
                      <button type="button" data-dr="-1" aria-label="One day less">
                        One day less
                      </button>
                      <output>0 days</output>
                      <button type="button" data-dr="1" aria-label="One day more">
                        One day more
                      </button>
                    </div>
                  </div>
                  <div className="pb-f">
                    <label>Day 1: Mandap Mahurat or Pithi</label>
                    <button
                      type="button"
                      className="pb-d"
                      data-ev="wed"
                      data-key="d1"
                      aria-label="Day 1: Mandap Mahurat or Pithi"
                    >
                      <span>Choose a date</span>
                    </button>
                    <div className="pb-cal" hidden />
                    <p className="pb-warn" hidden>
                      This date is already booked. WhatsApp us and we’ll tell you what we can do.
                    </p>
                  </div>
                  <div className="pb-f">
                    <label>Day 2: Lagna, if it’s on a different day</label>
                    <button
                      type="button"
                      className="pb-d"
                      data-ev="wed"
                      data-key="d2"
                      aria-label="Day 2: Lagna, if it’s on a different day"
                    >
                      <span>Choose a date</span>
                    </button>
                    <div className="pb-cal" hidden />
                    <p className="pb-warn" hidden>
                      This date is already booked. WhatsApp us and we’ll tell you what we can do.
                    </p>
                  </div>
                </div>
              </div>
            </article>
            <article className="pb-ev" data-id="cin" data-r="up" style={{ '--i': 1 }}>
              <button
                type="button"
                className="pb-pic"
                data-pick="cin"
                aria-pressed="false"
                data-ico="more"
                aria-label="Select Cinematic and candid"
              >
                <Photo
                  src="/images/couple-entry-smoke-guns-black-white.webp"
                  alt=""
                  style={{ objectPosition: '50% 50%' }}
                />
                <span className="pb-tick" aria-hidden="true" />
                <span className="pb-ov">
                  <h3>Cinematic and candid</h3>
                  <b>₹60,000</b>
                </span>
              </button>
              <p className="pb-inc">
                Candid photos, a highlight film, a teaser reel, 4 stories. Added to the wedding day.
              </p>
              <div className="pb-ctl">
                <div className="pb-in">
                  <div className="pb-seg" role="radiogroup" aria-label="Photos or video">
                    <button type="button" role="radio" aria-checked="true" data-fmt="both">
                      Photos and video
                    </button>
                    <button type="button" role="radio" aria-checked="false" data-fmt="photo">
                      Photos only
                    </button>
                    <button type="button" role="radio" aria-checked="false" data-fmt="video">
                      Video only
                    </button>
                  </div>
                  <p className="pb-msg" hidden>
                    Cinematic and candid is added to the wedding day. Pick Wedding (Lagna) first.
                  </p>
                  <div className="pb-dr">
                    <span className="pb-dl">Add drone · ₹10,000 a day</span>
                    <div className="pb-st">
                      <button type="button" data-dr="-1" aria-label="One day less">
                        One day less
                      </button>
                      <output>0 days</output>
                      <button type="button" data-dr="1" aria-label="One day more">
                        One day more
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </article>
            <article className="pb-ev" data-id="rec" data-r="up" style={{ '--i': 0 }}>
              <button
                type="button"
                className="pb-pic"
                data-pick="rec"
                aria-pressed="false"
                data-ico="more"
                aria-label="Select Reception"
              >
                <Photo
                  src="/images/bride-entry-peacock-throne-fireworks.webp"
                  alt=""
                  style={{ objectPosition: '50% 45%' }}
                />
                <span className="pb-tick" aria-hidden="true" />
                <span className="pb-ov">
                  <h3>Reception</h3>
                  <b>₹23,000</b>
                </span>
              </button>
              <p className="pb-inc">Stage greetings, all photos, full video, 1 story.</p>
              <div className="pb-ctl">
                <div className="pb-in">
                  <div className="pb-seg" role="radiogroup" aria-label="Photos or video">
                    <button type="button" role="radio" aria-checked="true" data-fmt="both">
                      Photos and video
                    </button>
                    <button type="button" role="radio" aria-checked="false" data-fmt="photo">
                      Photos only
                    </button>
                    <button type="button" role="radio" aria-checked="false" data-fmt="video">
                      Video only
                    </button>
                  </div>
                  <div className="pb-dr">
                    <span className="pb-dl">Add drone · ₹10,000 a day</span>
                    <div className="pb-st">
                      <button type="button" data-dr="-1" aria-label="One day less">
                        One day less
                      </button>
                      <output>0 days</output>
                      <button type="button" data-dr="1" aria-label="One day more">
                        One day more
                      </button>
                    </div>
                  </div>
                  <div className="pb-f">
                    <label>Event date</label>
                    <button
                      type="button"
                      className="pb-d"
                      data-ev="rec"
                      data-key="d1"
                      aria-label="Event date"
                    >
                      <span>Choose a date</span>
                    </button>
                    <div className="pb-cal" hidden />
                    <p className="pb-warn" hidden>
                      This date is already booked. WhatsApp us and we’ll tell you what we can do.
                    </p>
                  </div>
                </div>
              </div>
            </article>
            <article className="pb-ev" data-id="bri" data-r="up" style={{ '--i': 1 }}>
              <button
                type="button"
                className="pb-pic"
                data-pick="bri"
                aria-pressed="false"
                data-ico="more"
                aria-label="Select Bride side"
              >
                <Photo
                  src="/images/bride-with-mother-and-sister.webp"
                  alt=""
                  style={{ objectPosition: '50% 50%' }}
                />
                <span className="pb-tick" aria-hidden="true" />
                <span className="pb-ov">
                  <h3>Bride side</h3>
                  <b>₹23,000</b>
                </span>
              </button>
              <p className="pb-inc">All photos and the full video of the bride’s side.</p>
              <div className="pb-ctl">
                <div className="pb-in">
                  <div className="pb-seg" role="radiogroup" aria-label="Photos or video">
                    <button type="button" role="radio" aria-checked="true" data-fmt="both">
                      Photos and video
                    </button>
                    <button type="button" role="radio" aria-checked="false" data-fmt="photo">
                      Photos only
                    </button>
                    <button type="button" role="radio" aria-checked="false" data-fmt="video">
                      Video only
                    </button>
                  </div>
                  <div className="pb-dr">
                    <span className="pb-dl">Add drone · ₹10,000 a day</span>
                    <div className="pb-st">
                      <button type="button" data-dr="-1" aria-label="One day less">
                        One day less
                      </button>
                      <output>0 days</output>
                      <button type="button" data-dr="1" aria-label="One day more">
                        One day more
                      </button>
                    </div>
                  </div>
                  <div className="pb-f">
                    <label>Event date</label>
                    <button
                      type="button"
                      className="pb-d"
                      data-ev="bri"
                      data-key="d1"
                      aria-label="Event date"
                    >
                      <span>Choose a date</span>
                    </button>
                    <div className="pb-cal" hidden />
                    <p className="pb-warn" hidden>
                      This date is already booked. WhatsApp us and we’ll tell you what we can do.
                    </p>
                  </div>
                </div>
              </div>
            </article>
            <p className="pb-note" data-r="up">
              <i className="pb-red" />
              Dates with a red line are already booked. If yours is one of them, WhatsApp us and
              we’ll tell you what we can do.
            </p>
          </div>
          <aside className="pb-sum" data-r="up">
            <h3>Your plan</h3>
            <ul className="pb-lines" />
            <p className="pb-empty">Pick at least one event to continue.</p>
            <div className="pb-r sub">
              <span>Subtotal</span>
              <b data-f="sub" />
            </div>
            <div className="pb-cp">
              <input
                type="text"
                placeholder="Coupon code"
                aria-label="Coupon code"
                autoComplete="off"
              />
              <button type="button" className="pb-ap">
                Apply
              </button>
            </div>
            <p className="pb-cm" hidden />
            <div className="pb-r disc" hidden>
              <span>Coupon</span>
              <b data-f="disc" />
            </div>
            <div className="pb-r tot">
              <span>Total</span>
              <b data-f="tot" />
            </div>
            <div className="pb-r adv">
              <span>Advance to hold your dates</span>
              <b data-f="adv" />
            </div>
            <p className="pb-s">
              ₹5,000 for plans under <span className="ph">[₹1,00,000]</span>, ₹10,000 for{' '}
              <span className="ph">[₹1,00,000]</span> and above
            </p>
            <div className="pb-r">
              <span>
                Balance: paid <span className="ph">[before final delivery]</span>
              </span>
              <b data-f="bal" />
            </div>
            <p className="pb-err" hidden>
              Pick at least one event to continue.
            </p>
            <button type="button" className="px-btn" data-go="1">
              Next: your details
            </button>
            <p className="pb-s c">Your dates are held once we confirm your advance.</p>
            <p className="pb-s c fine">
              Prices are from our current price list. Travel outside Junagadh district is extra.
            </p>
          </aside>
        </div>
      </div>
      <div className="pb-p" data-p="1">
        <div className="pb-h">
          <h2>Where and when is the wedding?</h2>
          <p>We check these dates against our calendar before we confirm anything.</p>
        </div>
        <form className="pb-form" noValidate>
          <label>
            Full name
            <input name="name" type="text" placeholder="e.g. Yash Patel" autoComplete="name" />
          </label>
          <label>
            Phone number (WhatsApp)
            <input name="phone" type="tel" placeholder="e.g. 98765 43210" autoComplete="tel" />
          </label>
          <label>
            Email
            <input
              name="email"
              type="email"
              placeholder="e.g. yash@example.com"
              autoComplete="email"
            />
          </label>
          <label>
            City and venue
            <input name="city" type="text" placeholder="e.g. Junagadh, Rajkot, Ahmedabad" />
          </label>
          <label className="w">
            Anything else we should know (optional)
            <textarea
              name="note"
              rows={3}
              placeholder="e.g. Garba night on the 12th, about 400 guests"
            />
          </label>
          <p className="pb-err" hidden>
            Please add your name and phone number so we can reach you.
          </p>
          <div className="pb-act">
            <button type="button" className="px-btn ghost" data-go="0">
              Back
            </button>
            <button type="submit" className="px-btn">
              Get my quote
            </button>
          </div>
        </form>
      </div>
      <div className="pb-p" data-p="2">
        <div className="pb-h">
          <h2>Pay the advance to hold your dates</h2>
          <p className="pb-qid">
            Your Quote ID is <b data-f="qid" />. Save it. You’ll need it to check your booking.
          </p>
        </div>
        <div className="pb-pay">
          <div className="pb-card">
            <div className="pb-r">
              <span>Total</span>
              <b data-f="tot" />
            </div>
            <div className="pb-r">
              <span>Advance now</span>
              <b data-f="adv" />
            </div>
            <div className="pb-r">
              <span>Balance later</span>
              <b data-f="bal" />
            </div>
          </div>
          <div className="pb-card">
            <p>Scan the QR code with any UPI app, or pay to the UPI ID below.</p>
            <div className="pb-qr">
              <span className="ph">[QR code]</span>
            </div>
            <div className="pb-upi">
              <b>
                <span className="ph">[your-upi-id@bank]</span>
              </b>
              <button type="button" className="px-btn ghost pb-cu">
                Copy UPI ID
              </button>
            </div>
            <p className="pb-s">
              <span className="ph">
                [Check that the UPI ID on this page is your real one before going live.]
              </span>
            </p>
          </div>
          <div className="pb-card pb-up">
            <p>Upload your payment screenshot. PNG, JPG or PDF, up to 10 MB.</p>
            <input type="file" accept="image/png,image/jpeg,application/pdf" hidden />
            <button type="button" className="px-btn ghost pb-ch">
              Choose file
            </button>
            <span className="pb-fn" />
            <p className="pb-err" hidden>
              Please upload the payment screenshot so we can match your payment.
            </p>
          </div>
          <div className="pb-act">
            <button type="button" className="px-btn pb-sub" disabled>
              Upload your screenshot to continue
            </button>
          </div>
        </div>
      </div>
      <div className="pb-p" data-p="3">
        <div className="pb-done">
          <Photo
            src="/images/bride-groom-raise-hands-wedding-stage.webp"
            alt="A couple laughing at their mandap"
            style={{ objectPosition: '50% 80%' }}
          />
          <div className="pb-dc">
            <h2>Got it. We’re checking your payment.</h2>
            <p>
              We’ll confirm on WhatsApp within <span className="ph">[24 hours]</span>. Your Quote ID
              is <b data-f="qid" />. Use it, or your phone number, to check your booking any time.
            </p>
            <div className="pb-act">
              <button type="button" className="px-btn gold pb-tr">
                Track my booking
              </button>
              <a className="px-btn line" href="/">
                Back to home
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="pb-bk" hidden />
    </section>
  );
}
