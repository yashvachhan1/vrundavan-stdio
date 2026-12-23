import { PageShell } from '@/components/layout/PageShell';
import { Hero } from './Hero';
import { BookingPayment } from './BookingPayment';
import { PackagesPrices } from './PackagesPrices';
import { WeddingDay } from './WeddingDay';
import { Delivery } from './Delivery';
import { Travel } from './Travel';
import { PhotosPrivacy } from './PhotosPrivacy';
import { LastPhoto } from './LastPhoto';

export function FaqPage() {
  return (
    <PageShell page="faq">
      <Hero />
      <BookingPayment />
      <PackagesPrices />
      <WeddingDay />
      <Delivery />
      <Travel />
      <PhotosPrivacy />
      <LastPhoto />
    </PageShell>
  );
}
