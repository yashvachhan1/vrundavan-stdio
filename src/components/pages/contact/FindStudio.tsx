import { SplitHeading } from '@/components/ui/SplitHeading';
import { Photo } from '@/components/ui/Photo';

export function FindStudio() {
  return (
    <section className="sec px-sec" id="map">
      <SplitHeading text="Find the studio" />
      <div className="nx-mp">
        <div className="nx-fp" data-r="up">
          <Photo
            src="/images/engaged-couple-brick-wall-bouquet.webp"
            alt="The front of Cosmic Complex seen from the road at Zanzarda Chowkdi"
            style={{ objectPosition: '50% 50%' }}
          />
          <h3>Look for Cosmic Complex at Zanzarda Chowkdi</h3>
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
      </div>
      <div className="nx-row" data-r="up">
        <a
          className="px-btn gold"
          href="https://www.google.com/maps/dir/?api=1&amp;destination=Cosmic+Complex+Zanzarda+Chowkdi+Junagadh"
          data-ico="go"
        >
          Get directions
        </a>
      </div>
    </section>
  );
}
