import { PageShell } from '@/components/layout/PageShell';
import { Hero } from './Hero';
import { BookingDesk } from './BookingDesk';

export function BookAndTrackPage() {
  return (
    <PageShell page="book-and-track">
      <Hero />
      <BookingDesk />
    </PageShell>
  );
}
