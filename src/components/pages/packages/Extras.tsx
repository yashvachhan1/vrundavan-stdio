import { SplitHeading } from '@/components/ui/SplitHeading';

export function Extras() {
  return (
    <section className="sec px-sec" id="extras">
      <SplitHeading text="Extras" />
      <div className="px-exts">
        <div className="px-ext" data-r="up" style={{ '--i': 0 }}>
          <i>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="2.2" />
              <path d="M10 10.2 6.6 6.8M14 10.2l3.4-3.4M10 13.8l-3.4 3.4M14 13.8l3.4 3.4" />
              <circle cx="5.2" cy="5.4" r="2.2" />
              <circle cx="18.8" cy="5.4" r="2.2" />
              <circle cx="5.2" cy="18.6" r="2.2" />
              <circle cx="18.8" cy="18.6" r="2.2" />
            </svg>
          </i>
          <h3>Drone</h3>
          <b>
            ₹10,000 <small>a day</small>
          </b>
        </div>
        <div className="px-ext" data-r="up" style={{ '--i': 1 }}>
          <i>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 8h3l1.6-2.2h6.8L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" />
              <circle cx="12" cy="13" r="3.6" />
            </svg>
          </i>
          <h3>Photos only or video only</h3>
          <b>
            Half <small>the package price</small>
          </b>
          <p>Not for the pre-wedding shoot.</p>
        </div>
        <div className="px-ext" data-r="up" style={{ '--i': 2 }}>
          <i>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 4.5h11.5A2.5 2.5 0 0 1 19 7v12.5H7.5A2.5 2.5 0 0 1 5 17V4.5z" />
              <path d="M5 17a2.5 2.5 0 0 1 2.5-2.5H19" />
            </svg>
          </i>
          <h3>Printed album</h3>
          <b>
            <span className="ph">[₹____]</span>
          </b>
          <p>
            <span className="ph">[or remove this tile]</span>
          </p>
        </div>
      </div>
    </section>
  );
}
