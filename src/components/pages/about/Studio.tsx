import { SplitHeading } from '@/components/ui/SplitHeading';
import { Photo } from '@/components/ui/Photo';

export function Studio() {
  return (
    <section className="sec px-sec" id="studio">
      <SplitHeading text="The studio" />
      <figure className="wp-r" data-r="up">
        <div className="wp-ri">
          <Photo
            src="/images/engaged-couple-brick-wall-bouquet.webp"
            alt="The front of Cosmic Complex, Zanzarda Chowkdi, Junagadh"
            style={{ objectPosition: '50% 50%' }}
          />
          <figcaption>
            <b>Visit the studio</b>
            <span>
              Shop No. A17, Cosmic Complex, Zanzarda Chowkdi, Junagadh ·{' '}
              <span className="ph">[10 am to 8 pm, Monday to Saturday]</span>
            </span>
          </figcaption>
        </div>
      </figure>
      <div className="ab3-2" style={{ marginTop: 'clamp(18px,2.4vw,32px)' }}>
        <figure className="ab-sc" data-r="up">
          <Photo
            src="/images/couple-walking-garden-lane-flower-bouquet.webp"
            alt="The wall of printed wedding albums at Vrundavan Studio"
          />
          <figcaption>
            <span className="ph">[The wall of printed albums]</span>
          </figcaption>
        </figure>
        <figure className="ab-sc" data-r="up" style={{ '--i': 1 }}>
          <Photo
            src="/images/bride-twirling-pastel-lehenga.webp"
            alt="The room where families watch their wedding films"
          />
          <figcaption>
            <span className="ph">[The room where families watch films]</span>
          </figcaption>
        </figure>
      </div>
      <div className="ab-map" data-r="up">
        <div className="ab-mf">
          <b>Vrundavan Studio</b>
          <span>Shop No. A17, Cosmic Complex, Zanzarda Chowkdi, Junagadh</span>
        </div>
        <iframe
          title="Vrundavan Studio on Google Maps"
          src="https://www.google.com/maps?q=Cosmic+Complex+Zanzarda+Chowkdi+Junagadh&amp;output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="row" data-r="up" style={{ marginTop: '30px' }}>
        <a
          className="px-btn gold"
          href="https://www.google.com/maps/dir/?api=1&amp;destination=Cosmic+Complex+Zanzarda+Chowkdi+Junagadh"
          data-ico="go"
        >
          Get directions
        </a>
        <a className="px-btn line" href="https://wa.me/918200778149" data-ico="wa">
          WhatsApp us
        </a>
      </div>
    </section>
  );
}
