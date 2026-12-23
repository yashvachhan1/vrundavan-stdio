import { SplitHeading } from '@/components/ui/SplitHeading';
import { Photo } from '@/components/ui/Photo';

export function WhatWeDo() {
  return (
    <section className="sec px-sec" id="do">
      <SplitHeading text="What we do, and what we don’t" />
      <div className="ab-dd">
        <figure className="ab-dc" data-r="up">
          <Photo
            src="/images/couple-forehead-touch-portrait.webp"
            alt="The Vrundavan team standing quietly at the side of the mandap"
            style={{ objectPosition: '50% 40%' }}
          />
          <figcaption>
            <h3>We do</h3>
            <ul className="ab-y">
              <li>Learn your rituals first</li>
              <li>Stay till the Vidaai</li>
              <li>Put prices in writing</li>
              <li>Speak Gujarati, Hindi or English</li>
            </ul>
          </figcaption>
        </figure>
        <figure className="ab-dc" data-r="up" style={{ '--i': 1 }}>
          <Photo
            src="/images/bride-with-mother-and-sister.webp"
            alt="A family laughing at the camera at their wedding in Junagadh"
            style={{ objectPosition: '50% 35%' }}
          />
          <figcaption>
            <h3>We don’t</h3>
            <ul className="ab-n">
              <li>Stop the ceremony for a photo</li>
              <li>Post your photos if you’ve said no</li>
              <li>Add charges after the wedding</li>
            </ul>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
