import { createContext } from './core/context';
import { smoothScroll, listenToScroll } from './core/smooth-scroll';
import { cursor } from './core/cursor';
import { photoShine } from './core/photo-shine';
import { hideScrollbars } from './core/hide-scrollbars';
import { siteMenu } from './core/site-menu';
import { floatingHeader } from './core/floating-header';
import { samePageLinks } from './core/same-page-links';
import { videos } from './core/videos';
import { animationLoop } from './core/animation-loop';

/** Starts a page's behaviour and returns the function that stops it. */
export function mountPage(page) {
  const ctx = createContext(page);
  if (!ctx.root) return () => {};
  smoothScroll(ctx);
  cursor(ctx);
  photoShine(ctx);
  hideScrollbars(ctx);
  siteMenu(ctx);
  floatingHeader(ctx);
  samePageLinks(ctx);
  videos(ctx);
  (page.features || []).forEach((feature) => feature(ctx));
  listenToScroll(ctx);
  animationLoop(ctx);
  return ctx.dispose;
}
