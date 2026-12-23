import { SplitHeading } from '@/components/ui/SplitHeading';
import { Photo } from '@/components/ui/Photo';

export function Difference() {
  return (
    <section className="sec px-sec" id="diff">
      <SplitHeading text="See the difference" />
      <div className="cc-ds">
        <figure className="cc-d" data-r="up">
          <div className="cc-di">
            <Photo
              src="/images/family-group-photo-garden.webp"
              alt="A posed family photo at a Gujarati wedding"
              style={{ objectPosition: '50% 50%' }}
            />
          </div>
          <figcaption>
            <b>Traditional</b>
            <span>In the wedding package</span>
          </figcaption>
        </figure>
        <figure className="cc-d" data-r="up">
          <div className="cc-di">
            <Photo
              src="/images/wedding-guests-clapping-candlelight.webp"
              alt="An unposed laugh during a wedding ritual"
              style={{ objectPosition: '50% 40%' }}
            />
          </div>
          <figcaption>
            <b>Candid</b>
            <span>In cinematic &amp; candid</span>
          </figcaption>
        </figure>
        <figure className="cc-d" data-r="up">
          <div className="cc-di">
            <Photo
              src="/images/wedding-film-still-couple-walking.webp"
              alt="A still from the wedding film"
              style={{ objectPosition: '50% 50%' }}
            />
          </div>
          <figcaption>
            <b>Cinematic film</b>
            <span>In cinematic &amp; candid</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
