import { Photo } from '@/components/ui/Photo';

export function Hero() {
  return (
    <section className="px-top pb-top">
      <div className="pb-hero bt-hero">
        <Photo
          src="/images/bride-groom-raise-hands-wedding-stage.webp"
          alt="A couple’s hands at the mandap"
          style={{ objectPosition: '50% 70%' }}
          priority
        />
        <div className="pb-hh">
          <h1>Book your date or track your booking</h1>
          <p>Already spoken to us? Book here. Just looking at prices? Build your plan first.</p>
          <a className="px-btn gold" href="/custom-plan/">
            Not sure yet? Build your plan →
          </a>
        </div>
      </div>
    </section>
  );
}
