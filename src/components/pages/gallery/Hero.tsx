import { Photo } from '@/components/ui/Photo';

export function Hero() {
  return (
    <section className="px-top wp-top">
      <div className="wp-hero">
        <div className="ga-grid">
          <Photo
            src="/images/groom-kissing-bride-lavender-lehenga.webp"
            alt="A photo from a real wedding album in Junagadh"
            style={{ objectPosition: '50% 35%' }}
            priority
          />
          <Photo
            src="/images/bride-groom-raise-hands-wedding-stage.webp"
            alt="A photo from a real wedding album in Junagadh"
            style={{ objectPosition: '50% 35%' }}
            priority
          />
          <Photo
            src="/images/couple-wooden-door-flower-bouquet.webp"
            alt="A photo from a real wedding album in Junagadh"
            style={{ objectPosition: '50% 35%' }}
            priority
          />
          <Photo
            src="/images/pre-wedding-beach-picnic-couple.webp"
            alt="A photo from a real wedding album in Junagadh"
            style={{ objectPosition: '50% 35%' }}
            priority
          />
          <Photo
            src="/images/engaged-couple-embrace-garden.webp"
            alt="A photo from a real wedding album in Junagadh"
            style={{ objectPosition: '50% 35%' }}
            priority
          />
          <Photo
            src="/images/engaged-couple-brick-wall-bouquet.webp"
            alt="A photo from a real wedding album in Junagadh"
            style={{ objectPosition: '50% 35%' }}
            priority
          />
          <Photo
            src="/images/pre-wedding-couple-lakeside.webp"
            alt="A photo from a real wedding album in Junagadh"
            style={{ objectPosition: '50% 35%' }}
            priority
          />
          <Photo
            src="/images/bride-entry-peacock-throne-fireworks.webp"
            alt="A photo from a real wedding album in Junagadh"
            style={{ objectPosition: '50% 35%' }}
            priority
          />
        </div>
        <div className="wp-hc">
          <h1>Wedding photos from Junagadh and across Gujarat</h1>
          <p>Every album is a real wedding. Open one to see the whole day.</p>
        </div>
      </div>
    </section>
  );
}
