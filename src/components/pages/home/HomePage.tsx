import { PageShell } from '@/components/layout/PageShell';
import { Hero } from './Hero';
import { OurWork } from './OurWork';
import { WhatWeShoot } from './WhatWeShoot';
import { OneWedding } from './OneWedding';
import { Films } from './Films';
import { PreWedding } from './PreWedding';
import { Packages } from './Packages';
import { Reels } from './Reels';
import { Team } from './Team';
import { Couples } from './Couples';
import { Questions } from './Questions';
import { CheckDate } from './CheckDate';

export function HomePage() {
  return (
    <PageShell page="home" className="v">
      <Hero />
      <OurWork />
      <WhatWeShoot />
      <OneWedding />
      <Films />
      <PreWedding />
      <Packages />
      <Reels />
      <Team />
      <Couples />
      <Questions />
      <CheckDate />
    </PageShell>
  );
}
