import { Photo } from '@/components/ui/Photo';

export function Article() {
  return (
    <section className="sec px-sec">
      <article className="nx-art">
        <p className="nx-by" data-r="up">
          <span className="ph">[Author name, role]</span> · Last updated{' '}
          <span className="ph">[date]</span> · <span className="ph">[__]</span> min read
        </p>
        <div className="nx-sa" data-r="up">
          <b>Short answer</b>At Vrundavan Studio, a wedding day is ₹50,000 for all photos and the
          full video. A pre-wedding shoot is ₹15,000, and engagement or reception is ₹23,000 each.
          Travel outside Junagadh district is extra.
        </div>
        <section className="nx-ar" data-r="up">
          <h2>Our prices in Junagadh</h2>
          <p>
            These are the prices on our list today. Each one shows exactly what you get, and your
            quote lists the same things before you pay.
          </p>
          <table className="nx-tb">
            <thead>
              <tr>
                <th>Package</th>
                <th>What’s in it</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Pre-wedding shoot</td>
                <td>All couple photos, 1 reel, 10 days of stories</td>
                <td>₹15,000</td>
              </tr>
              <tr>
                <td>Engagement</td>
                <td>All photos, full video, 1 reel, 1 story</td>
                <td>₹23,000</td>
              </tr>
              <tr>
                <td>Reception</td>
                <td>All photos, full video, 1 reel, 1 story</td>
                <td>₹23,000</td>
              </tr>
              <tr>
                <td>Wedding (Lagna)</td>
                <td>Every ritual, all photos, full video, 1 reel, 1 story</td>
                <td>₹50,000</td>
              </tr>
              <tr>
                <td>Cinematic and candid</td>
                <td>Highlight film and candid coverage, added to the Wedding package</td>
                <td>₹60,000</td>
              </tr>
              <tr>
                <td>Drone</td>
                <td>Added to any event, per day</td>
                <td>₹10,000</td>
              </tr>
            </tbody>
          </table>
          <figure className="nx-ap">
            <Photo
              src="/images/family-group-photo-garden.webp"
              alt="A mandap with both families at a wedding in Junagadh"
              loading="lazy"
              style={{ objectPosition: '50% 40%' }}
            />
          </figure>
        </section>
        <section className="nx-ar" data-r="up">
          <h2>What makes any studio’s price go up or down</h2>
          <ul>
            <li>
              How many events: a wedding day with a Pithi and a Garba night needs more time than one
              ritual day.
            </li>
            <li>Photos only, video only, or both.</li>
            <li>The size of the team on the day.</li>
            <li>Travel and stay outside the studio’s own city.</li>
            <li>
              Add-ons like a drone, a highlight film or printed albums{' '}
              <span className="ph">[confirm what you offer]</span>.
            </li>
          </ul>
          <figure className="nx-ap">
            <Photo
              src="/images/bride-groom-courtyard-wall-portrait.webp"
              alt="A photographer working beside the mandap"
              loading="lazy"
              style={{ objectPosition: '50% 40%' }}
            />
          </figure>
        </section>
        <section className="nx-ar" data-r="up">
          <h2>What to ask before paying</h2>
          <ul>
            <li>What exactly do the photos and video include?</li>
            <li>How much is the advance, and what happens if the date changes?</li>
            <li>When is the balance due?</li>
            <li>When will we get the teaser, photos and film?</li>
            <li>Is travel included, and how is it worked out?</li>
            <li>Do we get the raw files?</li>
          </ul>
          <figure className="nx-ap">
            <Photo
              src="/images/bride-entry-peacock-throne-fireworks.webp"
              alt="A printed album open on a table beside a pen drive"
              loading="lazy"
              style={{ objectPosition: '50% 40%' }}
            />
          </figure>
        </section>
        <section className="nx-ar nx-wd" data-r="up">
          <h2>What we’d do</h2>
          <p>
            <span className="ph">
              [Our honest advice in a few lines. For example: book the wedding day first, then add
              the pre-wedding shoot once the dates are fixed, and put the questions above to every
              studio you talk to, us included.]
            </span>
          </p>
        </section>
      </article>
    </section>
  );
}
