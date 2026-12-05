import { GALLERY_IMAGE_SIZE, GALLERY_ITEMS } from '../data/gallery';
import { SITE_CONFIG } from '../config/site';
import {
  FadeInUp,
  SectionHeader,
  StaggerContainer,
  StaggerItem,
} from './MotionPrimitives';
import { ResponsiveImage } from './ResponsiveImage';
import { SocialIcon } from './SocialIcon';

export function InstagramGallery() {
  const { instagram } = SITE_CONFIG;

  return (
    <section id="instagram" className="scroll-mt-16 bg-white py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <SectionHeader
          eyebrow="Instagram"
          title="Homemade Tiramisu on Instagram"
          description="A little look at homemade tiramisu. The photos below are placeholders for now."
        >
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <span className="text-sm font-medium text-espresso">{instagram.handle}</span>
          </div>
        </SectionHeader>

        <StaggerContainer
          stagger={0.07}
          className="mt-10 grid grid-cols-2 gap-2.5 sm:mt-12 sm:gap-4 lg:grid-cols-3"
        >
          {GALLERY_ITEMS.map((item) => (
            <StaggerItem key={item.id}>
              <figure className="group overflow-hidden rounded-md border border-line bg-cream">
                <ResponsiveImage
                  name={item.image}
                  {...GALLERY_IMAGE_SIZE}
                  alt={item.alt}
                  sizes="(min-width: 1280px) 390px, (min-width: 1024px) 32vw, 50vw"
                  className="aspect-square w-full object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.05]"
                />
              </figure>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeInUp delay={0.1} className="mt-8 flex justify-center sm:mt-10">
          <a
            href={instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center gap-2.5 rounded border border-espresso px-7 text-sm font-medium text-espresso transition-colors duration-200 hover:bg-espresso hover:text-white"
          >
            <SocialIcon platform="instagram" className="h-4 w-4" />
            Follow Us
          </a>
        </FadeInUp>
      </div>
    </section>
  );
}
