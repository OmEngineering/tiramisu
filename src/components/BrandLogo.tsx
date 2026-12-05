import { SITE_CONFIG } from '../config/site';
import { asset } from '../utils/asset';

const LOGOS = {
  wide: {
    file: 'images/logo-the-vella-of-tiramisu.png',
    width: 960,
    height: 960,
  },
  mark: {
    file: 'images/logo-the-vella-of-tiramisu-mark.png',
    width: 640,
    height: 640,
  },
} as const;

/** The supplied lockup. Alt text carries the name printed on the artwork. */
export function BrandLogo({
  variant = 'wide',
  className = '',
}: {
  variant?: keyof typeof LOGOS;
  className?: string;
}) {
  const logo = LOGOS[variant];

  return (
    <img
      src={asset(logo.file)}
      width={logo.width}
      height={logo.height}
      alt={`${SITE_CONFIG.brandName} — ${SITE_CONFIG.logoTagline}`}
      className={className}
    />
  );
}
