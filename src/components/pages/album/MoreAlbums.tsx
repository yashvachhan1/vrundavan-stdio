export function MoreAlbums() {
  return (
    <section className="sec px-sec">
      <dl className="al-fa" data-r="up">
        <div>
          <dt>Events</dt>
          <dd>
            <span className="ph">[3]</span>
          </dd>
        </div>
        <div>
          <dt>Date</dt>
          <dd>
            <span className="ph">[December 2026]</span>
          </dd>
        </div>
        <div>
          <dt>Venue</dt>
          <dd>
            <span className="ph">[Venue]</span>
          </dd>
        </div>
        <div>
          <dt>City</dt>
          <dd>Junagadh</dd>
        </div>
        <div>
          <dt>Package</dt>
          <dd>
            <span className="ph">[Wedding (Lagna) + Cinematic &amp; candid]</span>
          </dd>
        </div>
      </dl>
      <div className="row al-bt" data-r="up">
        <a className="px-btn gold" href="/custom-plan/">
          Plan a wedding like this
        </a>
        <a className="px-btn line" href="#">
          Previous album
        </a>
        <a className="px-btn line" href="#">
          Next album
        </a>
      </div>
      <p className="pp-note pp-n2" data-r="up">
        <span className="ph">
          [Publish an album only after the couple says yes in writing. Use first names only unless
          they agree to more.]
        </span>
      </p>
    </section>
  );
}
