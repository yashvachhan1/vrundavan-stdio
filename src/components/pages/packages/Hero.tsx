import { Photo } from '@/components/ui/Photo';

export function Hero() {
  return (
    <section className="px-top">
      <div className="px-hero">
        <div className="px-hl">
          <h1>Wedding photography packages and prices</h1>
          <p>Every price on one page. Tap a package to see what’s in it.</p>
          <div className="px-hb">
            <a className="px-btn" href="#packages">
              See the packages
            </a>
            <a className="px-btn ghost" href="#combos">
              Popular combinations
            </a>
          </div>
          <ul className="px-hp">
            <li>
              <span>Pre-wedding</span>
              <b>₹15,000</b>
            </li>
            <li>
              <span>Engagement</span>
              <b>₹23,000</b>
            </li>
            <li>
              <span>Wedding</span>
              <b>₹50,000</b>
            </li>
          </ul>
        </div>
        <div className="px-col">
          <figure className="px-t t1">
            <Photo
              src="/images/pre-wedding-couple-lakeside.webp"
              alt="Pre-wedding photo"
              style={{ objectPosition: '50% 40%' }}
              priority
            />
            <figcaption>Pre-wedding</figcaption>
          </figure>
          <figure className="px-t t2">
            <Photo
              src="/images/engaged-couple-embrace-garden.webp"
              alt="Engagement photo"
              style={{ objectPosition: '50% 35%' }}
              priority
            />
            <figcaption>Engagement</figcaption>
          </figure>
          <figure className="px-t t3">
            <Photo
              src="/images/bride-groom-wedding-portrait-red-saree.webp"
              alt="Wedding photo"
              style={{ objectPosition: '50% 35%' }}
              priority
            />
            <figcaption>Wedding</figcaption>
          </figure>
          <figure className="px-t t4">
            <Photo
              src="/images/bride-entry-peacock-throne-fireworks.webp"
              alt="Reception photo"
              style={{ objectPosition: '50% 55%' }}
              priority
            />
            <figcaption>Reception</figcaption>
          </figure>
          <figure className="px-t t5">
            <Photo
              src="/images/wedding-film-still-couple-walking.webp"
              alt="Film still"
              style={{ objectPosition: '50% 40%' }}
              priority
            />
            <figcaption>Film</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
