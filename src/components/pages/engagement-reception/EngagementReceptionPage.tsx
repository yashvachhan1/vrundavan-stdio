import { PageShell } from '@/components/layout/PageShell';
import { Hero } from './Hero';
import { Engagement } from './Engagement';
import { Teaser } from './Teaser';
import { Reception } from './Reception';
import { ReceptionEntry } from './ReceptionEntry';
import { AllThree } from './AllThree';
import { Questions } from './Questions';
import { LastPhoto } from './LastPhoto';

export function EngagementReceptionPage() {
  return (
    <PageShell page="engagement-reception">
      <Hero />
      <Engagement />
      <Teaser />
      <Reception />
      <ReceptionEntry />
      <AllThree />
      <Questions />
      <LastPhoto />
    </PageShell>
  );
}
