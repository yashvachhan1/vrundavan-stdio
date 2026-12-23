import { SplitHeading } from '@/components/ui/SplitHeading';
import { Photo } from '@/components/ui/Photo';

export function Packages() {
  return (
    <section className="sec pks" id="packages" style={{ backgroundColor: '#f6f3ee' }}>
      <SplitHeading text="Packages" />
      <div className="pkg">
        <div data-r="up" style={{ '--i': 0 }} className="pk">
          <span className="pki">
            <Photo
              src="/images/engaged-couple-brick-wall-bouquet.webp"
              alt="Pre-wedding couple shoot"
            />
          </span>
          <h3>Pre-wedding shoot</h3>
          <b>₹15,000</b>
          <p>All couple photos, 1 reel, 10 days of stories</p>
          <a className="pkb" href="/custom-plan/">
            Build your plan
          </a>
        </div>
        <div data-r="up" style={{ '--i': 1 }} className="pk feat">
          <span className="pki">
            <Photo
              src="/images/bride-groom-raise-hands-wedding-stage.webp"
              alt="Varmala moment at a wedding"
            />
          </span>
          <h3>Wedding (Lagna)</h3>
          <b>₹50,000</b>
          <p>Every ritual, all photos, full video, 1 reel</p>
          <a className="pkb" href="/custom-plan/">
            Build your plan
          </a>
        </div>
        <div data-r="up" style={{ '--i': 2 }} className="pk">
          <span className="pki">
            <Photo
              src="/images/groom-kissing-bride-lavender-lehenga.webp"
              alt="Couple laughing by the water"
            />
          </span>
          <h3>Cinematic &amp; candid</h3>
          <b>₹60,000</b>
          <p>Highlight film, teaser reel, candid photos</p>
          <a className="pkb" href="/custom-plan/">
            Build your plan
          </a>
        </div>
      </div>
      <div data-r="up" className="row">
        <a className="btn alt" href="/packages/">
          See what’s included
        </a>
      </div>
    </section>
  );
}
