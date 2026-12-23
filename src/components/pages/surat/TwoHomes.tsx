import { SplitHeading } from '@/components/ui/SplitHeading';
import { Photo } from '@/components/ui/Photo';

export function TwoHomes() {
  return (
    <section className="sec px-sec" id="homes">
      <SplitHeading text="Two homes, one wedding" />
      <div className="nx-prs">
        <figure className="nx-pr" data-r="up" style={{ '--i': 0 }}>
          <div className="nx-pi">
            <Photo
              src="/images/couple-walking-garden-lane-flower-bouquet.webp"
              alt="The Surat event"
              style={{ objectPosition: '50% 40%' }}
            />
            <Photo
              src="/images/family-group-photo-garden.webp"
              alt="The wedding in the village"
              style={{ objectPosition: '50% 40%' }}
            />
            <span className="nx-ao" aria-hidden="true">
              →
            </span>
          </div>
          <figcaption>
            <span className="ph">[Names]</span> · Surat and <span className="ph">[village]</span>
          </figcaption>
        </figure>
        <figure className="nx-pr" data-r="up" style={{ '--i': 1 }}>
          <div className="nx-pi">
            <Photo
              src="/images/couple-wooden-door-flower-bouquet.webp"
              alt="The Surat event"
              style={{ objectPosition: '50% 40%' }}
            />
            <Photo
              src="/images/couple-forehead-touch-portrait.webp"
              alt="The wedding in the village"
              style={{ objectPosition: '50% 40%' }}
            />
            <span className="nx-ao" aria-hidden="true">
              →
            </span>
          </div>
          <figcaption>
            <span className="ph">[Names]</span> · Surat and <span className="ph">[village]</span>
          </figcaption>
        </figure>
        <figure className="nx-pr" data-r="up" style={{ '--i': 2 }}>
          <div className="nx-pi">
            <Photo
              src="/images/groom-kissing-bride-lavender-lehenga.webp"
              alt="The Surat event"
              style={{ objectPosition: '50% 40%' }}
            />
            <Photo
              src="/images/couple-closeup-smile.webp"
              alt="The wedding in the village"
              style={{ objectPosition: '50% 40%' }}
            />
            <span className="nx-ao" aria-hidden="true">
              →
            </span>
          </div>
          <figcaption>
            <span className="ph">[Names]</span> · Surat and <span className="ph">[village]</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
