import { Photo } from '@/components/ui/Photo';

export function Albums() {
  return (
    <section className="sec px-sec" id="albums">
      <div className="ga-fs" data-r="up">
        <div className="ga-fl" role="group" aria-label="Type">
          <button type="button" data-ft="All" aria-pressed="true">
            All
          </button>
          <button type="button" data-ft="Wedding" aria-pressed="false">
            Weddings
          </button>
          <button type="button" data-ft="Pre-wedding" aria-pressed="false">
            Pre-wedding
          </button>
          <button type="button" data-ft="Engagement" aria-pressed="false">
            Engagement
          </button>
          <button type="button" data-ft="Reception" aria-pressed="false">
            Reception
          </button>
        </div>
        <div className="ga-fl" role="group" aria-label="Place">
          <button type="button" data-fc="Junagadh" aria-pressed="false">
            Junagadh
          </button>
          <button type="button" data-fc="Rajkot" aria-pressed="false">
            Rajkot
          </button>
          <button type="button" data-fc="Ahmedabad" aria-pressed="false">
            Ahmedabad
          </button>
          <button type="button" data-fc="Vadodara" aria-pressed="false">
            Vadodara
          </button>
          <button type="button" data-fc="Surat" aria-pressed="false">
            Surat
          </button>
          <button type="button" data-fc="Other places" aria-pressed="false">
            Other places
          </button>
        </div>
      </div>
      <div className="ga-cs">
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Wedding"
          data-c="Junagadh"
        >
          <Photo
            src="/images/groom-kissing-bride-lavender-lehenga.webp"
            alt="Album cover: wedding in Junagadh"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Wedding · Junagadh
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Pre-wedding"
          data-c="Rajkot"
        >
          <Photo
            src="/images/couple-wooden-door-flower-bouquet.webp"
            alt="Album cover: pre-wedding in Rajkot"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Pre-wedding · Rajkot
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Engagement"
          data-c="Ahmedabad"
        >
          <Photo
            src="/images/couple-holding-hands-poolside-heritage-cottages.webp"
            alt="Album cover: engagement in Ahmedabad"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Engagement · Ahmedabad
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Reception"
          data-c="Vadodara"
        >
          <Photo
            src="/images/engaged-couple-embrace-garden.webp"
            alt="Album cover: reception in Vadodara"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Reception · Vadodara
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Wedding"
          data-c="Other places"
        >
          <Photo
            src="/images/couple-forehead-touch-portrait.webp"
            alt="Album cover: wedding in Other places"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Wedding · Other places
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Pre-wedding"
          data-c="Junagadh"
        >
          <Photo
            src="/images/engaged-couple-brick-wall-bouquet.webp"
            alt="Album cover: pre-wedding in Junagadh"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Pre-wedding · Junagadh
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Engagement"
          data-c="Rajkot"
        >
          <Photo
            src="/images/couple-closeup-smile.webp"
            alt="Album cover: engagement in Rajkot"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Engagement · Rajkot
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Reception"
          data-c="Ahmedabad"
        >
          <Photo
            src="/images/couple-walking-garden-lane-flower-bouquet.webp"
            alt="Album cover: reception in Ahmedabad"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Reception · Ahmedabad
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Wedding"
          data-c="Surat"
        >
          <Photo
            src="/images/bride-twirling-pastel-lehenga.webp"
            alt="Album cover: wedding in Surat"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Wedding · Surat
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Pre-wedding"
          data-c="Other places"
        >
          <Photo
            src="/images/couple-dancing-chaniya-choli.webp"
            alt="Album cover: pre-wedding in Other places"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Pre-wedding · Other places
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Engagement"
          data-c="Junagadh"
        >
          <Photo
            src="/images/pre-wedding-beach-picnic-couple.webp"
            alt="Album cover: engagement in Junagadh"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Engagement · Junagadh
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Reception"
          data-c="Rajkot"
        >
          <Photo
            src="/images/pre-wedding-couple-lakeside.webp"
            alt="Album cover: reception in Rajkot"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Reception · Rajkot
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Wedding"
          data-c="Vadodara"
        >
          <Photo
            src="/images/wedding-rings-closeup.webp"
            alt="Album cover: wedding in Vadodara"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Wedding · Vadodara
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Pre-wedding"
          data-c="Surat"
        >
          <Photo
            src="/images/bride-groom-courtyard-wall-portrait.webp"
            alt="Album cover: pre-wedding in Surat"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Pre-wedding · Surat
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Engagement"
          data-c="Other places"
        >
          <Photo
            src="/images/bride-mehndi-hands-rose-bouquet.webp"
            alt="Album cover: engagement in Other places"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Engagement · Other places
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Reception"
          data-c="Junagadh"
        >
          <Photo
            src="/images/wedding-guests-clapping-candlelight.webp"
            alt="Album cover: reception in Junagadh"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Reception · Junagadh
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Wedding"
          data-c="Ahmedabad"
        >
          <Photo
            src="/images/couple-entry-smoke-guns-black-white.webp"
            alt="Album cover: wedding in Ahmedabad"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Wedding · Ahmedabad
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Pre-wedding"
          data-c="Vadodara"
        >
          <Photo
            src="/images/bride-groom-garba-crowd-celebration.webp"
            alt="Album cover: pre-wedding in Vadodara"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Pre-wedding · Vadodara
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Engagement"
          data-c="Surat"
        >
          <Photo
            src="/images/bride-entry-peacock-throne-fireworks.webp"
            alt="Album cover: engagement in Surat"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Engagement · Surat
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Reception"
          data-c="Other places"
        >
          <Photo
            src="/images/groom-sindoor-ritual-bride-portrait.webp"
            alt="Album cover: reception in Other places"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Reception · Other places
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Wedding"
          data-c="Rajkot"
        >
          <Photo
            src="/images/bride-groom-raise-hands-wedding-stage.webp"
            alt="Album cover: wedding in Rajkot"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Wedding · Rajkot
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Pre-wedding"
          data-c="Ahmedabad"
        >
          <Photo
            src="/images/family-group-photo-garden.webp"
            alt="Album cover: pre-wedding in Ahmedabad"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Pre-wedding · Ahmedabad
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Engagement"
          data-c="Vadodara"
        >
          <Photo
            src="/images/bride-with-mother-and-sister.webp"
            alt="Album cover: engagement in Vadodara"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Engagement · Vadodara
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Reception"
          data-c="Surat"
        >
          <Photo
            src="/images/bride-groom-wedding-portrait-red-saree.webp"
            alt="Album cover: reception in Surat"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Reception · Surat
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Wedding"
          data-c="Junagadh"
        >
          <Photo
            src="/images/bride-groom-pink-wall-lantern.webp"
            alt="Album cover: wedding in Junagadh"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Wedding · Junagadh
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Pre-wedding"
          data-c="Rajkot"
        >
          <Photo
            src="/images/groom-kissing-bride-lavender-lehenga.webp"
            alt="Album cover: pre-wedding in Rajkot"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Pre-wedding · Rajkot
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Engagement"
          data-c="Ahmedabad"
        >
          <Photo
            src="/images/couple-wooden-door-flower-bouquet.webp"
            alt="Album cover: engagement in Ahmedabad"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Engagement · Ahmedabad
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Reception"
          data-c="Vadodara"
        >
          <Photo
            src="/images/couple-holding-hands-poolside-heritage-cottages.webp"
            alt="Album cover: reception in Vadodara"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Reception · Vadodara
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Wedding"
          data-c="Other places"
        >
          <Photo
            src="/images/engaged-couple-embrace-garden.webp"
            alt="Album cover: wedding in Other places"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Wedding · Other places
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Pre-wedding"
          data-c="Junagadh"
        >
          <Photo
            src="/images/couple-forehead-touch-portrait.webp"
            alt="Album cover: pre-wedding in Junagadh"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Pre-wedding · Junagadh
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Engagement"
          data-c="Rajkot"
        >
          <Photo
            src="/images/engaged-couple-brick-wall-bouquet.webp"
            alt="Album cover: engagement in Rajkot"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Engagement · Rajkot
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Reception"
          data-c="Ahmedabad"
        >
          <Photo
            src="/images/couple-closeup-smile.webp"
            alt="Album cover: reception in Ahmedabad"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Reception · Ahmedabad
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Wedding"
          data-c="Surat"
        >
          <Photo
            src="/images/couple-walking-garden-lane-flower-bouquet.webp"
            alt="Album cover: wedding in Surat"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Wedding · Surat
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Pre-wedding"
          data-c="Other places"
        >
          <Photo
            src="/images/bride-twirling-pastel-lehenga.webp"
            alt="Album cover: pre-wedding in Other places"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Pre-wedding · Other places
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Engagement"
          data-c="Junagadh"
        >
          <Photo
            src="/images/couple-dancing-chaniya-choli.webp"
            alt="Album cover: engagement in Junagadh"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Engagement · Junagadh
          </span>
        </a>
        <a
          className="ga-c"
          href="/gallery/riya-harsh-wedding-junagadh/"
          data-t="Reception"
          data-c="Rajkot"
        >
          <Photo
            src="/images/pre-wedding-beach-picnic-couple.webp"
            alt="Album cover: reception in Rajkot"
            style={{ objectPosition: '50% 35%' }}
            loading="lazy"
          />
          <span>
            <span className="ph">[Riya &amp; Harsh]</span> · Reception · Rajkot
          </span>
        </a>
      </div>
      <p className="pp-note ga-empty" hidden>
        No albums here yet.
      </p>
      <div className="row" style={{ marginTop: '34px' }}>
        <button type="button" className="px-btn line ga-lm">
          <span>Show more albums</span>
        </button>
      </div>
    </section>
  );
}
