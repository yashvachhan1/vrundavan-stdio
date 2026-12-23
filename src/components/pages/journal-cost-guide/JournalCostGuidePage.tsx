import { PageShell } from '@/components/layout/PageShell';
import { Hero } from './Hero';
import { Article } from './Article';
import { Questions } from './Questions';
import { LastPhoto } from './LastPhoto';

export function JournalCostGuidePage() {
  return (
    <PageShell page="journal-cost-guide">
      <Hero />
      <Article />
      <Questions />
      <LastPhoto />
    </PageShell>
  );
}
