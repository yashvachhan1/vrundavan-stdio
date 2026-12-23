import { PageShell } from '@/components/layout/PageShell';
import { Hero } from './Hero';
import { Team } from './Team';
import { WeddingDay } from './WeddingDay';
import { WhatWeDo } from './WhatWeDo';
import { Studio } from './Studio';
import { Questions } from './Questions';
import { LastPhoto } from './LastPhoto';

export function AboutPage() {
  return (
    <PageShell page="about">
      <Hero />
      <Team />
      <WeddingDay />
      <WhatWeDo />
      <Studio />
      <Questions />
      <LastPhoto />
    </PageShell>
  );
}
