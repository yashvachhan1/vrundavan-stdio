import { SplitHeading } from '@/components/ui/SplitHeading';
import { Clip } from '@/components/ui/Clip';

export function WhatWeShoot() {
  return (
    <section className="sec ww" style={{ backgroundColor: '#f6f3ee' }}>
      <SplitHeading text="What we shoot" />
      <div className="wg">
        <a data-r="up" style={{ '--i': 0 }} className="wc" href="#packages">
          <span className="wm">
            <Clip
              data-src="/videos/vrundavan-studio-wedding-film.mp4"
              data-t="0"
              poster="/images/bride-groom-raise-hands-wedding-stage.webp"
              muted
              loop
              playsInline
            />
          </span>
          <span className="wt">
            <em>01</em>
            <h3>Wedding · ₹50,000</h3>
            <span className="wd">Every ritual, all photos, full video, 1 reel</span>
          </span>
        </a>
        <a data-r="up" style={{ '--i': 1 }} className="wc" href="#packages">
          <span className="wm">
            <Clip
              data-src="/videos/vrundavan-studio-wedding-film.mp4"
              data-t="4"
              poster="/images/pre-wedding-beach-picnic-couple.webp"
              muted
              loop
              playsInline
            />
          </span>
          <span className="wt">
            <em>02</em>
            <h3>Pre-wedding shoot · ₹15,000</h3>
            <span className="wd">All couple photos, 1 reel, 10 days of stories</span>
          </span>
        </a>
        <a data-r="up" style={{ '--i': 2 }} className="wc" href="#packages">
          <span className="wm">
            <Clip
              data-src="/videos/vrundavan-studio-wedding-film.mp4"
              data-t="12"
              poster="/images/engaged-couple-embrace-garden.webp"
              muted
              loop
              playsInline
            />
          </span>
          <span className="wt">
            <em>03</em>
            <h3>Engagement &amp; reception · ₹23,000 each</h3>
            <span className="wd">All photos, full video, 1 story</span>
          </span>
        </a>
        <a data-r="up" style={{ '--i': 3 }} className="wc" href="#packages">
          <span className="wm">
            <Clip
              data-src="/videos/vrundavan-studio-wedding-film.mp4"
              data-t="15"
              poster="/images/bride-entry-peacock-throne-fireworks.webp"
              muted
              loop
              playsInline
            />
          </span>
          <span className="wt">
            <em>04</em>
            <h3>Cinematic film &amp; candid · ₹60,000</h3>
            <span className="wd">Highlight film, teaser reel, candid photos</span>
          </span>
        </a>
      </div>
    </section>
  );
}
