import { SplitHeading } from '@/components/ui/SplitHeading';
import { Photo } from '@/components/ui/Photo';

export function Team() {
  return (
    <section className="sec tm">
      <SplitHeading text="Behind the camera" />
      <p className="tml">
        The same few people stay with your family from the first ritual to the last dance, so nobody
        on the day is a stranger.
      </p>
      <div className="tmg">
        <figure className="tmf">
          <Photo
            src="/images/couple-entry-smoke-guns-black-white.webp"
            alt="The team on a wedding day"
          />
          <figcaption>This is us on your wedding day</figcaption>
        </figure>
        <div className="tmr">
          <p className="tmk">Who is behind the lens</p>
          <ul className="tmc">
            <li>
              <i>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 8h4l2-3h6l2 3h4v11H3zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
                </svg>
              </i>
              <div>
                <b>Candid photographers</b>
                <span>
                  Quietly at the back of the mandap, catching the moments no one poses for.
                </span>
              </div>
            </li>
            <li>
              <i>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 6h11v12H4zM15 10l5-3v10l-5-3" />
                </svg>
              </i>
              <div>
                <b>Film crew</b>
                <span>
                  Walking backwards in front of the Jaan, so the whole procession is on film.
                </span>
              </div>
            </li>
            <li>
              <i>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3v8M8 7l4-4 4 4M5 21h14M7 17h10" />
                </svg>
              </i>
              <div>
                <b>Drone and aerial</b>
                <span>The drone goes up for the wide view of the venue and the crowd.</span>
              </div>
            </li>
          </ul>
          <p className="all">
            <a href="/about/">Meet the team →</a>
          </p>
        </div>
      </div>
    </section>
  );
}
