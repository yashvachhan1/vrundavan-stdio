import { Photo } from '@/components/ui/Photo';

export function Hero() {
  return (
    <section className="px-top pb-top">
      <div className="pb-hero">
        <Photo
          src="/images/couple-holding-hands-poolside-heritage-cottages.webp"
          alt="A couple walking hand in hand"
          style={{ objectPosition: '50% 62%' }}
          priority
        />
        <div className="pb-hh">
          <h1>Build your wedding plan and see the price</h1>
          <p>
            Pick your events. The total updates as you go. Nothing is booked until you pay the
            advance.
          </p>
        </div>
        <aside className="pb-trk" id="track">
          <h2>Already booked?</h2>
          <p>Track your booking</p>
          <form className="pb-tf" noValidate>
            <input
              type="text"
              name="q"
              placeholder="Quote ID, phone or email"
              aria-label="Quote ID, phone or email"
              autoComplete="off"
            />
            <button type="submit" className="px-btn gold">
              Find my booking
            </button>
          </form>
          <p className="pb-tmsg" hidden>
            We couldn’t find a booking with that. Check the Quote ID in your WhatsApp message, or
            try the phone number you booked with.
          </p>
        </aside>
      </div>
    </section>
  );
}
