import { SplitHeading } from '@/components/ui/SplitHeading';
import { Clip } from '@/components/ui/Clip';

export function Reels() {
  return (
    <section className="sec px-sec eng-vid" id="rl">
      <SplitHeading text="Reels" />
      <div className="fr-rs">
        <div className="fr-rl" data-r="up" style={{ '--i': 0 }}>
          <Clip
            data-t="0"
            src="/videos/vrundavan-studio-wedding-film.mp4"
            poster="/images/wedding-film-still-couple-walking.webp"
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Wedding reel 1"
          />
        </div>
        <div className="fr-rl" data-r="up" style={{ '--i': 1 }}>
          <Clip
            data-t="2"
            src="/videos/vrundavan-studio-wedding-film.mp4"
            poster="/images/wedding-film-still-couple-walking.webp"
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Wedding reel 2"
          />
        </div>
        <div className="fr-rl" data-r="up" style={{ '--i': 2 }}>
          <Clip
            data-t="4"
            src="/videos/vrundavan-studio-wedding-film.mp4"
            poster="/images/wedding-film-still-couple-walking.webp"
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Wedding reel 3"
          />
        </div>
        <div className="fr-rl" data-r="up" style={{ '--i': 3 }}>
          <Clip
            data-t="6"
            src="/videos/vrundavan-studio-wedding-film.mp4"
            poster="/images/wedding-film-still-couple-walking.webp"
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Wedding reel 4"
          />
        </div>
        <div className="fr-rl" data-r="up" style={{ '--i': 0 }}>
          <Clip
            data-t="12"
            src="/videos/vrundavan-studio-wedding-film.mp4"
            poster="/images/wedding-film-still-couple-walking.webp"
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Wedding reel 5"
          />
        </div>
        <div className="fr-rl" data-r="up" style={{ '--i': 1 }}>
          <Clip
            data-t="13"
            src="/videos/vrundavan-studio-wedding-film.mp4"
            poster="/images/wedding-film-still-couple-walking.webp"
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Wedding reel 6"
          />
        </div>
        <div className="fr-rl" data-r="up" style={{ '--i': 2 }}>
          <Clip
            data-t="14"
            src="/videos/vrundavan-studio-wedding-film.mp4"
            poster="/images/wedding-film-still-couple-walking.webp"
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Wedding reel 7"
          />
        </div>
        <div className="fr-rl" data-r="up" style={{ '--i': 3 }}>
          <Clip
            data-t="15"
            src="/videos/vrundavan-studio-wedding-film.mp4"
            poster="/images/wedding-film-still-couple-walking.webp"
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Wedding reel 8"
          />
        </div>
        <div className="fr-rl" data-r="up" style={{ '--i': 0 }}>
          <Clip
            data-t="16"
            src="/videos/vrundavan-studio-wedding-film.mp4"
            poster="/images/wedding-film-still-couple-walking.webp"
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Wedding reel 9"
          />
        </div>
        <div className="fr-rl" data-r="up" style={{ '--i': 1 }}>
          <Clip
            data-t="17"
            src="/videos/vrundavan-studio-wedding-film.mp4"
            poster="/images/wedding-film-still-couple-walking.webp"
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Wedding reel 10"
          />
        </div>
        <div className="fr-rl" data-r="up" style={{ '--i': 2 }}>
          <Clip
            data-t="18"
            src="/videos/vrundavan-studio-wedding-film.mp4"
            poster="/images/wedding-film-still-couple-walking.webp"
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Wedding reel 11"
          />
        </div>
        <div className="fr-rl" data-r="up" style={{ '--i': 3 }}>
          <Clip
            data-t="3"
            src="/videos/vrundavan-studio-wedding-film.mp4"
            poster="/images/wedding-film-still-couple-walking.webp"
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Wedding reel 12"
          />
        </div>
      </div>
      <div className="row" data-r="up" style={{ marginTop: '34px' }}>
        <a
          className="px-btn gold"
          href="https://instagram.com/vrundavan_studio_junagadh"
          data-ico="go"
        >
          Follow @vrundavan_studio_junagadh
        </a>
      </div>
    </section>
  );
}
