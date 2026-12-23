import { SplitHeading } from '@/components/ui/SplitHeading';
import { Photo } from '@/components/ui/Photo';

export function Team() {
  return (
    <section className="sec px-sec" id="team">
      <SplitHeading text="The team" />
      <div className="ab3-t">
        <figure className="wp-r" data-r="up">
          <div className="wp-ri">
            <Photo
              src="/images/wedding-guests-clapping-candlelight.webp"
              alt="[Name], lead photographer at Vrundavan Studio, Junagadh"
              style={{ objectPosition: '50% 35%' }}
            />
            <figcaption>
              <i>01</i>
              <b>
                <span className="ph">[Name]</span>
              </b>
              <span>
                Lead photographer · <span className="ph">[Name]</span> is usually the one on a chair
                at the back of the mandap.
              </span>
            </figcaption>
          </div>
        </figure>
        <figure className="wp-r" data-r="up">
          <div className="wp-ri">
            <Photo
              src="/images/couple-entry-smoke-guns-black-white.webp"
              alt="[Name], cinematographer at Vrundavan Studio, Junagadh"
              style={{ objectPosition: '50% 35%' }}
            />
            <figcaption>
              <i>02</i>
              <b>
                <span className="ph">[Name]</span>
              </b>
              <span>
                Cinematographer · <span className="ph">[Name]</span> finds the angle before the
                ritual starts.
              </span>
            </figcaption>
          </div>
        </figure>
        <figure className="wp-r" data-r="up">
          <div className="wp-ri">
            <Photo
              src="/images/bride-groom-garba-crowd-celebration.webp"
              alt="[Name], candid photographer at Vrundavan Studio, Junagadh"
              style={{ objectPosition: '50% 35%' }}
            />
            <figcaption>
              <i>03</i>
              <b>
                <span className="ph">[Name]</span>
              </b>
              <span>
                Candid photographer · <span className="ph">[Name]</span> is the one laughing with
                your family.
              </span>
            </figcaption>
          </div>
        </figure>
        <figure className="wp-r" data-r="up">
          <div className="wp-ri">
            <Photo
              src="/images/couple-wooden-door-flower-bouquet.webp"
              alt="[Name], editor at Vrundavan Studio, Junagadh"
              style={{ objectPosition: '50% 35%' }}
            />
            <figcaption>
              <i>04</i>
              <b>
                <span className="ph">[Name]</span>
              </b>
              <span>
                Editor · <span className="ph">[Name]</span> goes through every photo, late at night.
              </span>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
