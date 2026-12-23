import type { ImgHTMLAttributes } from 'react';
import { photoSizes } from '@/content/photo-sizes';

type PhotoProps = ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
  alt: string;
  /** Set on photos in the first screen: they load straight away. All others load lazily. */
  priority?: boolean;
};

export function Photo({ src, alt, priority = false, ...rest }: PhotoProps) {
  const [width, height] = photoSizes[src] ?? [];
  return (
    <img
      width={width}
      height={height}
      {...rest}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      src={src}
      alt={alt}
    />
  );
}
