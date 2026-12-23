import { Photo } from '@/components/ui/Photo';

export function BookingDesk() {
  return (
    <section className="sec px-sec pb-sec" id="bk">
      <ol className="pb-steps" aria-label="Progress">
        <li data-s="0">
          <i>1</i>
          <span>Find booking</span>
        </li>
        <li data-s="1">
          <i>2</i>
          <span>Pick a date</span>
        </li>
        <li data-s="2">
          <i>3</i>
          <span>Your details</span>
        </li>
        <li data-s="3">
          <i>4</i>
          <span>Pay advance</span>
        </li>
      </ol>
      <div className="pb-p on" data-p="0">
        <div className="pb-h">
          <h2>Let’s find your booking</h2>
          <p>
            Enter your Quote ID, phone number or email. If you’ve booked before, we’ll show your
            booking. If not, we’ll start a new one.
          </p>
        </div>
        <form className="pb-form bt-find" noValidate>
          <label className="w">
            <span className="sr">Quote ID, phone or email</span>
            <input
              name="q"
              type="text"
              placeholder="Quote ID, phone or email (e.g. 989D4715)"
              autoComplete="off"
            />
          </label>
          <p className="pb-err" hidden />
          <div className="pb-act">
            <button type="submit" className="px-btn">
              Continue
            </button>
          </div>
        </form>
      </div>
      <div className="pb-p" data-p="1">
        <div className="pb-h">
          <h2>Pick your date</h2>
          <p>
            Dates with a red line are already booked. For more than one event, pick the first date
            here and tell us the rest in the next step.
          </p>
        </div>
        <div className="bt-cal pb-f">
          <div className="pb-cal" data-main="" />
          <p className="pb-warn" hidden>
            This date is already booked. WhatsApp us and we’ll tell you what we can do.
          </p>
        </div>
        <div className="pb-act bt-c">
          <button type="button" className="px-btn ghost" data-go="0">
            Back
          </button>
          <button type="button" className="px-btn" data-go="2">
            Next
          </button>
        </div>
        <p className="pb-err bt-c" hidden>
          Please pick a date.
        </p>
      </div>
      <div className="pb-p" data-p="2">
        <div className="pb-h">
          <h2>Tell us about you and the event</h2>
        </div>
        <form className="pb-form bt-det" noValidate>
          <label>
            Full name
            <input name="name" type="text" autoComplete="name" />
          </label>
          <label>
            Phone number (WhatsApp)
            <input name="phone" type="tel" autoComplete="tel" />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" />
          </label>
          <label>
            Package
            <select name="pkg">
              <option value="pre">Pre-wedding shoot (₹15,000)</option>
              <option value="eng">Engagement (₹23,000)</option>
              <option value="wed">Wedding (Lagna) (₹50,000)</option>
              <option value="cin">Wedding with cinematic and candid (₹1,10,000)</option>
              <option value="rec">Reception (₹23,000)</option>
              <option value="bri">Bride side (₹23,000)</option>
              <option value="plan">A plan we agreed on WhatsApp (enter the total)</option>
              <option value="else">Something else: corporate, birthday or family shoot</option>
            </select>
          </label>
          <label className="w" data-tot="" hidden>
            Total we agreed (₹)
            <input name="tot" type="text" inputMode="numeric" placeholder="e.g. 85000" />
          </label>
          <p className="pb-err" hidden>
            Please add your name and phone number so we can reach you.
          </p>
          <div className="pb-act">
            <button type="button" className="px-btn ghost" data-go="1">
              Back
            </button>
            <button type="submit" className="px-btn">
              Next: pay the advance
            </button>
          </div>
        </form>
      </div>
      <div className="pb-p" data-p="3">
        <div className="pb-h">
          <h2>Pay the advance to hold your date</h2>
          <p>
            You’re nearly done. Pay the advance and upload the screenshot. Your booking is saved, so
            you can come back and finish later with your phone number or email.
          </p>
        </div>
        <div className="pb-pay">
          <div className="pb-card">
            <div className="pb-r">
              <span>Your Quote ID</span>
              <b data-f="qid" />
            </div>
            <div className="pb-r">
              <span>Advance to pay now</span>
              <b data-f="adv" />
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
          <p className="pb-ok" hidden>
            Payment sent. We’ll check it and confirm on WhatsApp within{' '}
            <span className="ph">[24 hours]</span>.
          </p>
        </div>
      </div>
      <div className="pb-p" data-p="4">
        <div className="pb-h">
          <h2>Your booking</h2>
        </div>
        <div className="bt-bk">
          <Photo alt="" src="" />
          <div className="bt-bc" />
        </div>
        <div className="pb-act bt-c">
          <a className="px-btn ghost" href="#">
            Look up another booking
          </a>
        </div>
      </div>
    </section>
  );
}
