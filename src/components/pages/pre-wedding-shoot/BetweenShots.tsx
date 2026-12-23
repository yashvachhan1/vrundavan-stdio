import { SplitHeading } from '@/components/ui/SplitHeading';
import { Photo } from '@/components/ui/Photo';

export function BetweenShots() {
  return (
    <section className="sec px-sec" id="between">
      <SplitHeading text="Between the shots" />
      <div className="wp-br pp-bt" data-r="up">
        <div className="pp-bp">
          <Photo
            src="/images/couple-closeup-smile.webp"
            alt="The couple laughing between shots"
            style={{ objectPosition: '50% 40%' }}
          />
          <Photo
            src="/images/couple-forehead-touch-portrait.webp"
            alt="A chai break during a pre-wedding shoot"
            style={{ objectPosition: '50% 35%' }}
          />
          <Photo
            src="/images/couple-walking-garden-lane-flower-bouquet.webp"
            alt="An outfit change between shots"
            style={{ objectPosition: '50% 45%' }}
          />
        </div>
        <div className="wp-bc">
          <h2>“We’re not models.”</h2>
          <b>You don’t need to be.</b>
        </div>
      </div>
    </section>
  );
}
