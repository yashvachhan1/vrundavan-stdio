import { PageShell } from '@/components/layout/PageShell';
import { Hero } from './Hero';
import { PolicyText } from './PolicyText';

export function PrivacyPage() {
  return (
    <PageShell page="privacy">
      <Hero />
      <PolicyText />
    </PageShell>
  );
}
