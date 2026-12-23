import { SplitHeading } from '@/components/ui/SplitHeading';

export function Story() {
  return (
    <section className="sec px-sec" id="story">
      <SplitHeading text="The story" />
      <div className="al-st" data-r="up">
        <p>
          <span className="ph">[How they met, in one line.]</span>
        </p>
        <p>
          <span className="ph">[The venue and the city, in one line.]</span>
        </p>
        <p>
          <span className="ph">
            [One moment we’ll remember. For example: the grandmother who joined the Garba circle and
            stayed till midnight.]
          </span>
        </p>
      </div>
    </section>
  );
}
