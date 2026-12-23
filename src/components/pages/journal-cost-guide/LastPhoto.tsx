import { Photo } from '@/components/ui/Photo';

export function LastPhoto() {
  return (
    <section className="sec px-lastw">
      <div className="px-last" data-r="up">
        <Photo
          src="/images/couple-holding-hands-poolside-heritage-cottages.webp"
          alt="A couple during a pre-wedding shoot in Junagadh"
          style={{ objectPosition: '50% 55%' }}
        />
        <div className="px-lc">
          <h2>See our packages</h2>
          <div className="px-lb">
            <a className="px-btn gold" href="/packages/">
              See packages
            </a>
            <a className="px-btn line" href="/custom-plan/">
              Build my plan
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
