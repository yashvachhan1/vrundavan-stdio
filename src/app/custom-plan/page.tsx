import type { Metadata } from 'next';
import { PlanBuilderPage } from '@/components/pages/plan-builder/PlanBuilderPage';
import { JsonLd } from '@/components/seo/JsonLd';
import { metadataFor } from '@/lib/metadata';
import { schemaFor } from '@/lib/schema';
import '@/styles/pages/plan-builder.css';

export const metadata: Metadata = metadataFor('plan-builder');

export default function Page() {
  return (
    <>
      <JsonLd data={schemaFor('plan-builder')} />
      <PlanBuilderPage />
    </>
  );
}
