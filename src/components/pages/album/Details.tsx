import { Photo } from '@/components/ui/Photo';

export function Details() {
  return (
    <section className="sec px-sec">
      <div className="wp-pk al-rv" data-r="up">
        <Photo
          src="/images/bride-groom-courtyard-wall-portrait.webp"
          alt="The couple"
          style={{ objectPosition: '50% 40%' }}
        />
        <div className="wp-pc">
          <p>
            “<span className="ph">[One line from the couple.]</span>”
          </p>
          <span>
            <span className="ph">[Riya &amp; Harsh]</span>
          </span>
        </div>
      </div>
    </section>
  );
}
