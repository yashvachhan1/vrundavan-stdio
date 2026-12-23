import { SplitHeading } from '@/components/ui/SplitHeading';
import { Repeat } from '@/components/ui/Repeat';
import { Photo } from '@/components/ui/Photo';

export function PreWedding() {
  return (
    <section className="sec" data-gallery="">
      <SplitHeading text="Pre-wedding shoots" />
      <div data-r="up" className="vm">
        <div className="vc">
          <div>
            <Repeat times={2}>
              <a href="/pre-wedding-shoot/">
                <Photo src="/images/pre-wedding-beach-picnic-couple.webp" alt="Pre-wedding shoot" />
                <span>[Coast]</span>
              </a>
              <a href="/pre-wedding-shoot/">
                <Photo src="/images/family-group-photo-garden.webp" alt="Pre-wedding shoot" />
                <span>[Place]</span>
              </a>
              <a href="/pre-wedding-shoot/">
                <Photo src="/images/couple-dancing-chaniya-choli.webp" alt="Pre-wedding shoot" />
                <span>[Place]</span>
              </a>
              <a href="/pre-wedding-shoot/">
                <Photo
                  src="/images/couple-wooden-door-flower-bouquet.webp"
                  alt="Pre-wedding shoot"
                />
                <span>[Uparkot]</span>
              </a>
              <a href="/pre-wedding-shoot/">
                <Photo
                  src="/images/couple-holding-hands-poolside-heritage-cottages.webp"
                  alt="Pre-wedding shoot"
                />
                <span>[Place]</span>
              </a>
            </Repeat>
          </div>
        </div>
        <div className="vc">
          <div>
            <Repeat times={2}>
              <a href="/pre-wedding-shoot/">
                <Photo src="/images/bride-twirling-pastel-lehenga.webp" alt="Pre-wedding shoot" />
                <span>[Uparkot]</span>
              </a>
              <a href="/pre-wedding-shoot/">
                <Photo src="/images/couple-closeup-smile.webp" alt="Pre-wedding shoot" />
                <span>[Girnar]</span>
              </a>
              <a href="/pre-wedding-shoot/">
                <Photo src="/images/pre-wedding-couple-lakeside.webp" alt="Pre-wedding shoot" />
                <span>[Coast]</span>
              </a>
              <a href="/pre-wedding-shoot/">
                <Photo
                  src="/images/couple-walking-garden-lane-flower-bouquet.webp"
                  alt="Pre-wedding shoot"
                />
                <span>[Girnar]</span>
              </a>
            </Repeat>
          </div>
        </div>
        <div className="vc">
          <div>
            <Repeat times={2}>
              <a href="/pre-wedding-shoot/">
                <Photo
                  src="/images/couple-holding-hands-poolside-heritage-cottages.webp"
                  alt="Pre-wedding shoot"
                />
                <span>[Place]</span>
              </a>
              <a href="/pre-wedding-shoot/">
                <Photo
                  src="/images/couple-wooden-door-flower-bouquet.webp"
                  alt="Pre-wedding shoot"
                />
                <span>[Uparkot]</span>
              </a>
              <a href="/pre-wedding-shoot/">
                <Photo src="/images/couple-dancing-chaniya-choli.webp" alt="Pre-wedding shoot" />
                <span>[Place]</span>
              </a>
              <a href="/pre-wedding-shoot/">
                <Photo src="/images/family-group-photo-garden.webp" alt="Pre-wedding shoot" />
                <span>[Place]</span>
              </a>
              <a href="/pre-wedding-shoot/">
                <Photo src="/images/pre-wedding-beach-picnic-couple.webp" alt="Pre-wedding shoot" />
                <span>[Coast]</span>
              </a>
            </Repeat>
          </div>
        </div>
        <div className="vc">
          <div>
            <Repeat times={2}>
              <a href="/pre-wedding-shoot/">
                <Photo
                  src="/images/couple-walking-garden-lane-flower-bouquet.webp"
                  alt="Pre-wedding shoot"
                />
                <span>[Girnar]</span>
              </a>
              <a href="/pre-wedding-shoot/">
                <Photo src="/images/pre-wedding-couple-lakeside.webp" alt="Pre-wedding shoot" />
                <span>[Coast]</span>
              </a>
              <a href="/pre-wedding-shoot/">
                <Photo src="/images/couple-closeup-smile.webp" alt="Pre-wedding shoot" />
                <span>[Girnar]</span>
              </a>
              <a href="/pre-wedding-shoot/">
                <Photo src="/images/bride-twirling-pastel-lehenga.webp" alt="Pre-wedding shoot" />
                <span>[Uparkot]</span>
              </a>
            </Repeat>
            <a href="/pre-wedding-shoot/">
              <Photo
                src="/images/couple-walking-garden-lane-flower-bouquet.webp"
                alt="Pre-wedding shoot"
              />
              <span>[Girnar]</span>
            </a>
            <a href="/pre-wedding-shoot/">
              <Photo src="/images/pre-wedding-couple-lakeside.webp" alt="Pre-wedding shoot" />
              <span>[Coast]</span>
            </a>
          </div>
        </div>
        <div className="vc">
          <div>
            <Repeat times={2}>
              <a href="/pre-wedding-shoot/">
                <Photo src="/images/couple-dancing-chaniya-choli.webp" alt="Pre-wedding shoot" />
                <span>[Place]</span>
              </a>
              <a href="/pre-wedding-shoot/">
                <Photo src="/images/family-group-photo-garden.webp" alt="Pre-wedding shoot" />
                <span>[Place]</span>
              </a>
              <a href="/pre-wedding-shoot/">
                <Photo
                  src="/images/couple-wooden-door-flower-bouquet.webp"
                  alt="Pre-wedding shoot"
                />
                <span>[Uparkot]</span>
              </a>
              <a href="/pre-wedding-shoot/">
                <Photo src="/images/pre-wedding-beach-picnic-couple.webp" alt="Pre-wedding shoot" />
                <span>[Coast]</span>
              </a>
              <a href="/pre-wedding-shoot/">
                <Photo
                  src="/images/couple-holding-hands-poolside-heritage-cottages.webp"
                  alt="Pre-wedding shoot"
                />
                <span>[Place]</span>
              </a>
            </Repeat>
          </div>
        </div>
      </div>
      <div data-r="up" className="row">
        <a className="btn" href="/pre-wedding-shoot/">
          See pre-wedding shoots
        </a>
      </div>
    </section>
  );
}
