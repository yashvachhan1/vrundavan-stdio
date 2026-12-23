import { PageShell } from '@/components/layout/PageShell';
import { Hero } from './Hero';
import { WaysToReach } from './WaysToReach';
import { DetailsForm } from './DetailsForm';
import { FindStudio } from './FindStudio';
import { LastPhoto } from './LastPhoto';

export function ContactPage() {
  return (
    <PageShell page="contact">
      <Hero />
      <WaysToReach />
      <DetailsForm />
      <FindStudio />
      <LastPhoto />
    </PageShell>
  );
}
