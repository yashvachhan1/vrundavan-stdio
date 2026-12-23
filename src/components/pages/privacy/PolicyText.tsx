import { Photo } from '@/components/ui/Photo';

export function PolicyText() {
  return (
    <section className="sec px-sec">
      <p className="nx-dn" data-r="up">
        Last updated: <span className="ph">[date]</span>
      </p>
      <p className="nx-dl" data-r="up">
        In short: we ask only for what we need to plan and deliver your wedding, we don’t sell it,
        and you can ask us to delete it.
      </p>
      <div className="nx-doc">
        <section className="nx-ds" data-r="up">
          <i>01</i>
          <h2>What we collect</h2>
          <ul>
            <li>Your name, phone number and email</li>
            <li>Your event dates, city and venue</li>
            <li>Your Quote ID and the package you chose</li>
            <li>The payment screenshot you upload</li>
            <li>Messages you send us on WhatsApp or Instagram</li>
          </ul>
        </section>
        <section className="nx-ds" data-r="up">
          <i>02</i>
          <h2>Why we need it</h2>
          <p>
            To send your quote, hold your dates, match your payment, plan the day with you, and
            deliver your photos and videos.
          </p>
        </section>
        <section className="nx-ds" data-r="up">
          <i>03</i>
          <h2>Who can see it</h2>
          <p>
            Our studio team, and the companies that run our website and store our booking data{' '}
            <span className="ph">
              [name them: for example Supabase, Firebase and your hosting company]
            </span>
            . We don’t sell your details or share them for advertising.
          </p>
        </section>
        <section className="nx-ds" data-r="up">
          <i>04</i>
          <h2>Payment screenshots</h2>
          <p>
            We use them only to match your payment with our account.{' '}
            <span className="ph">[We delete them __ months after the event.]</span>
          </p>
        </section>
        <section className="nx-ds" data-r="up">
          <i>05</i>
          <h2>How long we keep it</h2>
          <p>
            <span className="ph">
              [Booking details for __ years for our accounts. Photo and video backups for __ months
              after delivery.]
            </span>
          </p>
        </section>
        <section className="nx-ds" data-r="up">
          <i>06</i>
          <h2>Your photos</h2>
          <p>
            We may show some photos and videos in our portfolio, as our Terms explain. If you want
            one taken down, message us and we’ll remove it.
          </p>
        </section>
        <section className="nx-ds" data-r="up">
          <i>07</i>
          <h2>Videos and posts from other sites</h2>
          <p>
            The site shows videos from YouTube and posts from Instagram. When you play them, those
            companies may set their own cookies.
          </p>
        </section>
        <section className="nx-ds" data-r="up">
          <i>08</i>
          <h2>What you can ask us</h2>
          <p>
            You can ask to see the details we hold about you, correct them, or delete them. WhatsApp
            +91 82007 78149 or email <span className="ph">[address]</span>, and we’ll reply within{' '}
            <span className="ph">[7 days]</span>.
          </p>
        </section>
        <section className="nx-ds" data-r="up">
          <i>09</i>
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
