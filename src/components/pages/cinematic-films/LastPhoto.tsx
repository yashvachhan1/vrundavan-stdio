import { Photo } from '@/components/ui/Photo';

export function LastPhoto() {
  return (
    <section className="sec px-lastw">
      <div className="px-last" data-r="up">
        <Photo
          src="/images/wedding-film-still-couple-walking.webp"
          alt="A still from a wedding film"
          style={{ objectPosition: '50% 40%' }}
        />
        <div className="px-lc">
          <h2>See your wedding as a film</h2>
          <div className="px-lb">
            <button type="button" className="px-btn gold" data-wadd="cin" aria-pressed="false">
              <span>Add to my plan</span>
            </button>
            <a className="px-btn line" href="https://wa.me/918200778149" data-ico="wa">
              WhatsApp us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
