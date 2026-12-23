import type { VideoHTMLAttributes } from 'react';

type ClipProps = VideoHTMLAttributes<HTMLVideoElement> & {
  'data-src'?: string;
  'data-t'?: string;
  'data-big'?: string;
  'data-film'?: string;
};

/**
 * A film or reel. Films that play by themselves show their poster first, and
 * behaviours/core/videos.js loads the file once the page is ready.
 */
export function Clip({ src, autoPlay, muted, ...rest }: ClipProps) {
  return (
    <video
      {...rest}
      muted={muted}
      data-muted={muted ? '' : undefined}
      src={autoPlay ? undefined : src}
      data-autosrc={autoPlay ? src : undefined}
    />
  );
}
