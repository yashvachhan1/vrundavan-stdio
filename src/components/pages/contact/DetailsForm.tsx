import { SplitHeading } from '@/components/ui/SplitHeading';
import { Photo } from '@/components/ui/Photo';

export function DetailsForm() {
  return (
    <section className="sec px-sec" id="form">
      <SplitHeading text="Send your details" />
      <div className="nx-fm">
        <div className="nx-fp" data-r="up">
          <Photo
            src="/images/couple-entry-smoke-guns-black-white.webp"
            alt="A couple smiling together before their wedding"
            style={{ objectPosition: '50% 30%' }}
          />
          <h3>Or send your details here</h3>
        </div>
        <form className="nx-f" data-r="up">
          <p>The form opens WhatsApp with your message ready to send.</p>
          <label>
            Your name
            <input name="n" type="text" autoComplete="name" />
          </label>
          <label>
            Email
            <input name="e" type="email" autoComplete="email" />
          </label>
          <label>
            Wedding date
            <input name="d" type="text" placeholder="For example 12 February 2027" />
          </label>
          <label>
            City, venue and anything else we should know
            <textarea
              name="m"
              placeholder="Which event is on which day, the venue, your budget, and anything special like a Garba night or a drone"
            />
          </label>
          <button type="button" className="px-btn gold" data-nxsend="" data-ico="wa">
            Send on WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}
