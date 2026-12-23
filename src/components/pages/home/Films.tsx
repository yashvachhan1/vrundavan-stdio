import { SplitHeading } from '@/components/ui/SplitHeading';
import { Photo } from '@/components/ui/Photo';

export function Films() {
  return (
    <section className="sec">
      <div>
        <SplitHeading text="One wedding, ritual by ritual" />
        <div className="fanw" data-scrub="view" data-still="0.5" suppressHydrationWarning>
          <div className="fan">
            <figure style={{ '--i': 0 }}>
              <Photo src="/images/groom-sindoor-ritual-bride-portrait.webp" alt="Pithi" />
              <figcaption>Pithi</figcaption>
            </figure>
            <figure style={{ '--i': 1 }}>
              <Photo src="/images/wedding-rings-closeup.webp" alt="Mandap Mahurat" />
              <figcaption>Mandap Mahurat</figcaption>
            </figure>
            <figure style={{ '--i': 2 }}>
              <Photo src="/images/bride-groom-garba-crowd-celebration.webp" alt="Garba" />
              <figcaption>Garba</figcaption>
            </figure>
            <figure style={{ '--i': 3 }}>
              <Photo src="/images/bride-with-mother-and-sister.webp" alt="Mameru" />
              <figcaption>Mameru</figcaption>
            </figure>
            <figure style={{ '--i': 4 }}>
              <Photo src="/images/couple-entry-smoke-guns-black-white.webp" alt="Jaan" />
              <figcaption>Jaan</figcaption>
            </figure>
            <figure style={{ '--i': 5 }}>
              <Photo src="/images/wedding-guests-clapping-candlelight.webp" alt="Ponkhvu" />
              <figcaption>Ponkhvu</figcaption>
            </figure>
            <figure style={{ '--i': 6 }}>
              <Photo src="/images/bride-groom-wedding-portrait-red-saree.webp" alt="Kanyadaan" />
              <figcaption>Kanyadaan</figcaption>
            </figure>
            <figure style={{ '--i': 7 }}>
              <Photo src="/images/bride-mehndi-hands-rose-bouquet.webp" alt="Hast Melap" />
              <figcaption>Hast Melap</figcaption>
            </figure>
            <figure style={{ '--i': 8 }}>
              <Photo src="/images/bride-groom-raise-hands-wedding-stage.webp" alt="Mangal Fera" />
              <figcaption>Mangal Fera</figcaption>
            </figure>
            <figure style={{ '--i': 9 }}>
              <Photo src="/images/bride-groom-pink-wall-lantern.webp" alt="Vidaai" />
              <figcaption>Vidaai</figcaption>
            </figure>
          </div>
        </div>
        <div className="row">
          <a className="btn" href="/gallery/riya-harsh-wedding-junagadh/">
            Open the full album
          </a>
        </div>
      </div>
    </section>
  );
}
