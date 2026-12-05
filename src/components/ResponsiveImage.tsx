import { asset } from '../utils/asset';
import { imageWidths } from '../utils/imageWidths';

interface ResponsiveImageProps {
  /** File name without extension (see /image-src and `npm run images`) */
  name: string;
  /** Intrinsic pixel size of the original — sets aspect ratio and prevents layout shift */
  width: number;
  height: number;
  alt: string;
  /** Tells the browser how wide the image is displayed, so it downloads the right size */
  sizes: string;
  /** true only for the above-the-fold (LCP) image: eager + high fetch priority */
  priority?: boolean;
  className?: string;
}

/** Responsive AVIF + WebP (480 / 768 / 1024 / original) with an optimised JPG fallback. */
export function ResponsiveImage({
  name,
  width,
  height,
  alt,
  sizes,
  priority = false,
  className,
}: ResponsiveImageProps) {
  const widths = imageWidths(width);
  const avifSrcSet = widths.map((w) => `${asset(`images/${name}-${w}.avif`)} ${w}w`).join(', ');
  const webpSrcSet = widths.map((w) => `${asset(`images/${name}-${w}.webp`)} ${w}w`).join(', ');

  // React 18 doesn't know `fetchpriority`; pass it as a lowercase DOM attribute.
  const loadingProps = priority
    ? ({ fetchpriority: 'high' } as Record<string, string>)
    : { loading: 'lazy' as const };

  return (
    <picture className="contents">
      <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      <img
        src={asset(`images/${name}.jpg`)}
        width={width}
        height={height}
        alt={alt}
        decoding="async"
        className={className}
        {...loadingProps}
      />
    </picture>
  );
}
