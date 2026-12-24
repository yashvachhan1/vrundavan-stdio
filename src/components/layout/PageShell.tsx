import type { ReactNode } from 'react';
import type { PageKey } from '@/content/pages';
import { PageBehaviour } from './PageBehaviour';
import { SiteFooter } from './SiteFooter';
import { SiteHeader, SiteMenu } from './SiteHeader';

/**
 * Runs before the first paint, so animated sections start hidden instead of
 * flashing. behaviours/core/animation-loop.js keeps the same values up to date.
 */
const beforePaint = `(function(){var v=document.querySelector('.v');if(!v)return;var h=innerHeight,t=h>1600,s=t||matchMedia('(prefers-reduced-motion: reduce)').matches;v.classList.add(s?'still':'play');v.style.setProperty('--vh',(t?760:h)+'px');v.style.setProperty('--vh-live',(t?760:h)+'px');v.style.setProperty('--vw',v.clientWidth+'px');v.querySelectorAll('[data-scrub=pin]').forEach(function(e){var p=(s?+(e.dataset.still||.5):0).toFixed(4);e.dataset.p=p;e.style.setProperty('--p',p)})})()`;

type PageShellProps = { page: PageKey; className?: string; children: ReactNode };

/** Every page sits in this shell, so header and footer are the same everywhere. */
export function PageShell({ page, className = 'v px', children }: PageShellProps) {
  return (
    <>
      <div className={className} suppressHydrationWarning>
        <SiteHeader page={page} />
        {children}
        <SiteFooter />
      </div>
      <SiteMenu page={page} />
      <script dangerouslySetInnerHTML={{ __html: beforePaint }} />
      <PageBehaviour page={page} />
    </>
  );
}
