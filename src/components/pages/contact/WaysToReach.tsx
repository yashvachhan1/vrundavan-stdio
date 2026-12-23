import { SplitHeading } from '@/components/ui/SplitHeading';
import { Photo } from '@/components/ui/Photo';

export function WaysToReach() {
  return (
    <section className="sec px-sec" id="reach">
      <SplitHeading text="Ways to reach us" />
      <div className="nx-ct">
        <a className="nx-c" href="https://wa.me/918200778149" data-r="up" style={{ '--i': 0 }}>
          <Photo
            src="/images/couple-holding-hands-poolside-heritage-cottages.webp"
            alt="A phone showing a chat with the studio"
          />
          <div>
            <b>WhatsApp or call</b>
            <strong>+91 82007 78149</strong>
            <span>
              We reply within <span className="ph">[2 hours]</span> during studio hours.
            </span>
          </div>
        </a>
        <a
          className="nx-c"
          href="https://www.google.com/maps/dir/?api=1&amp;destination=Cosmic+Complex+Zanzarda+Chowkdi+Junagadh"
          data-r="up"
          style={{ '--i': 1 }}
        >
          <Photo
            src="/images/engaged-couple-brick-wall-bouquet.webp"
            alt="Inside the Vrundavan Studio in Junagadh"
          />
          <div>
            <b>Visit the studio</b>
            <strong>
              Shop No. A17, Cosmic Complex, Zanzarda Chowkdi, Junagadh, Gujarat{' '}
              <span className="ph">[PIN]</span>
            </strong>
            <span>
              <span className="ph">[Near __, a landmark people know]</span> · Open{' '}
              <span className="ph">[10 am to 8 pm, Monday to Saturday]</span>
            </span>
          </div>
        </a>
        <a
          className="nx-c"
          href="https://instagram.com/vrundavan_studio_junagadh"
          data-r="up"
          style={{ '--i': 0 }}
        >
          <Photo
            src="/images/couple-forehead-touch-portrait.webp"
            alt="A grid of recent Instagram posts from Vrundavan Studio"
          />
          <div>
            <b>Instagram</b>
            <strong>@vrundavan_studio_junagadh</strong>
            <span>A grid of our six most recent posts.</span>
          </div>
        </a>
        <a className="nx-c" href="mailto:info@vrundavanstudio.com" data-r="up" style={{ '--i': 1 }}>
          <Photo src="/images/bride-twirling-pastel-lehenga.webp" alt="A printed wedding album" />
          <div>
            <b>Email</b>
            <strong>
              <span className="ph">[info@vrundavanstudio.com]</span>
            </strong>
            <span>
              <span className="ph">[Check this inbox works before going live.]</span>
            </span>
          </div>
        </a>
      </div>
    </section>
  );
}
