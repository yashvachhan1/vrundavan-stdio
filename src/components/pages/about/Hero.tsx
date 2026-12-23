import { Photo } from '@/components/ui/Photo';

export function Hero() {
  return (
    <section className="px-top wp-top">
      <div className="wp-hero ab-hero">
        <Photo
          src="/images/groom-kissing-bride-lavender-lehenga.webp"
          alt="The Vrundavan Studio team at their studio in Junagadh"
          style={{ objectPosition: '50% 40%' }}
          priority
        />
        <div className="wp-hc">
          <h1>The people behind Vrundavan Studio</h1>
          <p>The faces you’ll see at your wedding.</p>
          <div className="wp-b">
            <a className="px-btn gold" href="#team">
              Meet the team
            </a>
            <a className="px-btn line" href="#studio">
              Visit the studio
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
