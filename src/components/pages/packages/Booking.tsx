import { SplitHeading } from '@/components/ui/SplitHeading';

export function Booking() {
  return (
    <section className="sec px-sec" id="booking">
      <SplitHeading text="How booking works" />
      <div className="px-steps">
        <div className="px-step" data-r="up" style={{ '--i': 0 }}>
          <div className="px-ph">
            <p className="px-t">Your plan</p>
            <ul className="px-pl">
              <li>
                <s />
                Engagement<em>₹23,000</em>
              </li>
              <li>
                <s />
                Wedding<em>₹50,000</em>
              </li>
              <li>
                <s />
                Reception<em>₹23,000</em>
              </li>
            </ul>
            <div className="px-tot">
              <span>Total</span>
              <b>₹96,000</b>
            </div>
          </div>
          <span className="px-n">1</span>
          <h3>Build your plan</h3>
        </div>
        <div className="px-step" data-r="up" style={{ '--i': 1 }}>
          <div className="px-ph">
            <p className="px-t">Pay your advance</p>
            <b className="px-big">₹5,000</b>
            <span className="px-pill">By UPI</span>
            <div className="px-bar">Pay now</div>
          </div>
          <span className="px-n">2</span>
          <h3>Pay ₹5,000 or ₹10,000 by UPI</h3>
        </div>
        <div className="px-step" data-r="up" style={{ '--i': 2 }}>
          <div className="px-ph">
            <p className="px-t">Vrundavan Studio</p>
            <div className="px-bub">Your date is confirmed.</div>
            <div className="px-bub me">Thank you!</div>
          </div>
          <span className="px-n">3</span>
          <h3>We confirm your date on WhatsApp</h3>
        </div>
      </div>
      <p className="px-fine" data-r="up">
        Balance <span className="ph">[before final delivery]</span>. The advance can’t be refunded
        unless we agree in writing. Travel outside Junagadh district is extra.
      </p>
    </section>
  );
}
