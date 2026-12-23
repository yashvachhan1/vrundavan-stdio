import { PageShell } from '@/components/layout/PageShell';
import { Hero } from './Hero';
import { Guides } from './Guides';
import { LastPhoto } from './LastPhoto';

export function JournalPage() {
  return (
    <PageShell page="journal">
      <Hero />
      <Guides />
      <LastPhoto />
    </PageShell>
  );
}
