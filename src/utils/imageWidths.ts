export const IMAGE_WIDTHS = [480, 768, 1024];

/**
 * Responsive widths generated for an image of `originalWidth` pixels.
 * MUST match scripts/optimize-images.mjs.
 */
export function imageWidths(originalWidth: number): number[] {
  return [...IMAGE_WIDTHS.filter((w) => w < originalWidth), originalWidth];
}
