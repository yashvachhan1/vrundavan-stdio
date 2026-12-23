import { Photo } from '@/components/ui/Photo';

export function AllThree() {
  return (
    <section className="sec px-sec" id="all">
      <div className="wp-br pp-bt" data-r="up">
        <div className="pp-bp">
          <Photo
            src="/images/bride-groom-pink-wall-lantern.webp"
            alt="The couple at their engagement"
            style={{ objectPosition: '50% 40%' }}
          />
          <Photo
            src="/images/family-group-photo-garden.webp"
            alt="The couple at their wedding"
            style={{ objectPosition: '50% 50%' }}
          />
          <Photo
            src="/images/bride-groom-raise-hands-wedding-stage.webp"
            alt="The couple at their reception"
            style={{ objectPosition: '50% 40%' }}
          />
        </div>
        <div className="wp-bc">
          <h2>Engagement + wedding + reception</h2>
          <b>₹96,000</b>
          <p>One team, one look</p>
          <a className="px-btn gold" href="/custom-plan/">
            Build my plan
          </a>
        </div>
      </div>
    </section>
  );
}
