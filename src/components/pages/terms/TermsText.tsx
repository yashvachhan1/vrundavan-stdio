import { Photo } from '@/components/ui/Photo';

export function TermsText() {
  return (
    <section className="sec px-sec">
      <p className="nx-dn" data-r="up">
        Last updated: <span className="ph">[date]</span>
      </p>
      <p className="nx-dl" data-r="up">
        Please read these before you pay the advance. Paying the advance means you agree to them.{' '}
        <span className="ph">[Have a lawyer read this page before it goes live.]</span>
      </p>
      <div className="nx-doc">
        <section className="nx-ds" data-r="up">
          <i>01</i>
          <h2>Booking</h2>
          <p>
            Your booking is confirmed only after we receive the advance and confirm it to you. Until
            then, the date can go to someone else.
          </p>
        </section>
        <section className="nx-ds" data-r="up">
          <i>02</i>
          <h2>The advance</h2>
          <p>
            The advance is ₹5,000 for plans under <span className="ph">[₹1,00,000]</span> and
            ₹10,000 for plans of <span className="ph">[₹1,00,000]</span> or more. It can’t be
            refunded unless we agree otherwise in writing.
          </p>
        </section>
        <section className="nx-ds" data-r="up">
          <i>03</i>
          <h2>The balance</h2>
          <p>
            The rest of the amount is due <span className="ph">[before final delivery]</span>. We
            hand over the final photos and videos once it’s paid.
          </p>
        </section>
        <section className="nx-ds" data-r="up">
          <i>04</i>
          <h2>Prices and travel</h2>
          <p>
            Prices are from our price list on the day you book. Travel and stay outside Junagadh
            district cost extra, and we tell you the amount before you pay the advance.{' '}
            <span className="ph">[Say whether prices include GST.]</span>
          </p>
        </section>
        <section className="nx-ds" data-r="up">
          <i>05</i>
          <h2>Delivery</h2>
          <p>
            Delivery time depends on the package and the season. We give you the expected dates in
            writing when you book.
          </p>
        </section>
        <section className="nx-ds" data-r="up">
          <i>06</i>
          <h2>Raw files</h2>
          <p>
            We give raw, unedited files only if we agree to it before the event. If we do, you need
            to collect them within 30 days of the event.
          </p>
        </section>
        <section className="nx-ds" data-r="up">
          <i>07</i>
          <h2>How you can use the photos and videos</h2>
          <p>
            They’re for your personal use: your home, your family, your own social media. Using them
            for business, ads or anything you sell needs our written permission.
          </p>
        </section>
        <section className="nx-ds" data-r="up">
          <i>08</i>
          <h2>How we can use them</h2>
          <p>
            We may show some photos and videos in our portfolio, on our website and on Instagram. If
            you’d rather we didn’t, tell us in writing before delivery and we won’t.
          </p>
        </section>
        <section className="nx-ds" data-r="up">
          <i>09</i>
          <h2>Things outside our control</h2>
          <p>
            We aren’t responsible for photos or video we couldn’t take because of weather, venue
            rules, power cuts or technical problems outside our control.{' '}
            <span className="ph">
              [Say what you do if your own equipment fails, for example backup cameras and memory
              cards.]
            </span>
          </p>
        </section>
        <section className="nx-ds" data-r="up">
          <i>10</i>
          <h2>Changes and cancellations</h2>
          <p>
            <span className="ph">
              [Write your rule for date changes and cancellations, so both sides know what happens.]
            </span>
          </p>
        </section>
        <section className="nx-ds" data-r="up">
          <i>11</i>
          <h2>Contact</h2>
          <div className="nx-sm">
            <Photo
              src="/images/engaged-couple-brick-wall-bouquet.webp"
              alt="The front of the Vrundavan Studio in Junagadh"
            />
            <p>
              Vrundavan Studio, Shop No. A17, Cosmic Complex, Zanzarda Chowkdi, Junagadh, Gujarat{' '}
              <span className="ph">[PIN]</span>. WhatsApp +91 82007 78149.
            </p>
          </div>
        </section>
      </div>
    </section>
  );
}
