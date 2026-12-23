import { PageShell } from '@/components/layout/PageShell';
import { Hero } from './Hero';
import { TermsText } from './TermsText';

export function TermsPage() {
  return (
    <PageShell page="terms">
      <Hero />
      <TermsText />
    </PageShell>
  );
}
