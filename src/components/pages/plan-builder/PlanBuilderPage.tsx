import { PageShell } from '@/components/layout/PageShell';
import { Hero } from './Hero';
import { Builder } from './Builder';

export function PlanBuilderPage() {
  return (
    <PageShell page="plan-builder">
      <Hero />
      <Builder />
    </PageShell>
  );
}
