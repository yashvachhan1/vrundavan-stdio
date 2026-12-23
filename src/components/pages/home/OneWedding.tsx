import { SplitHeading } from '@/components/ui/SplitHeading';
import { Clip } from '@/components/ui/Clip';
import { Photo } from '@/components/ui/Photo';

export function OneWedding() {
  return (
    <section className="sec" data-scrub="view" data-still="0.6" suppressHydrationWarning>
      <SplitHeading text="Films" />
      <div data-r="up" className="grow">
        <button type="button" className="screen">
          <Clip
            data-src="/videos/vrundavan-studio-wedding-film.mp4"
            data-t="0"
            poster="/images/wedding-film-still-couple-walking.webp"
            muted
            loop
            playsInline
            data-big=""
          />
          <span className="flabel">
            [Riya &amp; Harsh] · Highlight film · Junagadh · Tap for sound
          </span>
          <i className="gp snd" aria-hidden="true" />
        </button>
        <button
          type="button"
          className="fsb"
          aria-label="Open the films viewer"
          title="Full screen"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />
          </svg>
        </button>
      </div>
      <div className="orbs">
        <button type="button" data-t="6" aria-label="Play film 2" style={{ '--i': 0 }}>
          <Photo src="/images/engaged-couple-brick-wall-bouquet.webp" alt="" />
          <i className="gp" aria-hidden="true" />
        </button>
        <button type="button" data-t="12" aria-label="Play film 3" style={{ '--i': 1 }}>
          <Photo src="/images/couple-closeup-smile.webp" alt="" />
          <i className="gp" aria-hidden="true" />
        </button>
        <button type="button" data-t="18" aria-label="Play film 4" style={{ '--i': 2 }}>
          <Photo src="/images/couple-walking-garden-lane-flower-bouquet.webp" alt="" />
          <i className="gp" aria-hidden="true" />
        </button>
      </div>
      <p className="all">
        <a href="/films/">All films →</a>
      </p>
    </section>
  );
}
