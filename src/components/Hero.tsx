import { SITE_CONFIG, getGeneralWhatsAppUrl } from '../config/site';
import { HERO_IMAGE } from '../data/images';
import { PRODUCTS } from '../data/products';
import { ResponsiveImage } from './ResponsiveImage';
import { SocialIcon } from './SocialIcon';

/**
 * Hero. Performance notes:
 *  - the photo and <h1> are NOT animated (no opacity-0 start) so LCP isn't delayed;
 *  - the photo is preloaded in <head> and marked fetchpriority=high;
 *  - the remaining text uses a CSS-only entrance (see `.hero-rise` in index.css).
 */
export function Hero() {
  const startingPrice = Math.min(...PRODUCTS.map((p) => p.price));
  const delay = (seconds: number) => ({ animationDelay: `${seconds}s` });

  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-white lg:justify-center">
      {/* Photography: below the text on mobile, full-bleed behind it on desktop */}
      <div className="relative order-2 aspect-[4/3] w-full sm:aspect-[16/9] lg:absolute lg:inset-0 lg:aspect-auto">
        <ResponsiveImage
          {...HERO_IMAGE}
          sizes="100vw"
          priority
          className="h-full w-full object-cover object-[72%_center] lg:object-[68%_center] xl:object-[75%_center]"
        />
        {/* Soft white fade so text stays readable over the photo (desktop only) */}
        <div
          className="absolute inset-0 hidden bg-gradient-to-r from-white from-35% via-white/70 via-50% to-transparent lg:block"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 top-0 hidden h-28 bg-gradient-to-b from-white/80 to-transparent lg:block"
          aria-hidden="true"
        />
      </div>

      <div className="relative order-1 mx-auto w-full max-w-7xl px-5 pb-10 pt-28 sm:px-6 sm:pb-12 sm:pt-40 lg:px-10 lg:pb-36 lg:pt-44">
        <div className="max-w-xl">
          <h1 className="font-serif font-medium text-espresso">
            <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-gold-deep font-sans">
              {SITE_CONFIG.tagline}
              <span className="sr-only">. </span>
            </span>
            <span className="mt-4 block text-balance text-[2.5rem] leading-[1.05] sm:text-6xl lg:text-[4.25rem] xl:text-7xl">
              A Little Taste of Italian Indulgence.
            </span>
          </h1>

          <p
            style={delay(0.15)}
            className="hero-rise mt-5 max-w-md text-base leading-relaxed text-charcoal sm:mt-6 sm:text-lg"
          >
            Discover the art of homemade vegetarian tiramisu, crafted to turn every bite into a
            beautiful moment.
          </p>

          <div style={delay(0.25)} className="hero-rise mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row">
            <a
              href="#menu"
              className="inline-flex min-h-[48px] items-center justify-center rounded bg-espresso px-8 text-sm font-medium text-white transition-colors duration-200 hover:bg-charcoal"
            >
              Explore Our Menu
            </a>
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded border border-espresso/25 bg-white px-8 text-sm font-medium text-espresso transition-colors duration-200 hover:border-espresso"
            >
              <SocialIcon platform="whatsapp" className="h-4 w-4" />
              Order on WhatsApp
            </a>
          </div>

          <p
            style={delay(0.35)}
            className="hero-rise mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium uppercase tracking-[0.12em] text-charcoal sm:mt-10"
          >
            <span>Homemade</span>
            <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
            <span>Vegetarian</span>
            <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
            <span>Four flavours</span>
            <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
            <span>
              From {SITE_CONFIG.currencySymbol}
              {startingPrice}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
