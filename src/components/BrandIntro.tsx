import { STORY_IMAGE } from '../data/images';
import { FadeInUp } from './MotionPrimitives';
import { ResponsiveImage } from './ResponsiveImage';

const FACTS = [
  { value: 'Homemade', label: 'Prepared at home' },
  { value: 'Vegetarian', label: 'Every flavour' },
  { value: 'Four', label: 'Flavours to choose' },
];

export function BrandIntro() {
  return (
    <section id="story" className="scroll-mt-16 bg-white py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-20">
          <FadeInUp className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <div className="overflow-hidden rounded-md border border-line bg-cream">
              <ResponsiveImage
                {...STORY_IMAGE}
                sizes="(min-width: 1024px) 460px, (min-width: 448px) 448px, 100vw"
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-soft hover:scale-[1.03]"
              />
            </div>
          </FadeInUp>

          <FadeInUp delay={0.1} className="lg:col-span-7">
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-gold-deep">
              Our Story
            </span>
            <h2 className="mt-3 text-balance font-serif text-[2rem] font-medium leading-[1.12] text-espresso sm:text-4xl lg:text-5xl">
              Not Just Dessert. An Experience.
            </h2>
            <span className="mt-5 block h-px w-12 bg-gold" aria-hidden="true" />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-charcoal">
              <p>
                The Vella of Tiramisu is a homemade vegetarian tiramisu business with an
                Italian-inspired sensibility. Each flavour on our menu is prepared at home with
                care, with one simple idea in mind: to turn every bite into a beautiful moment.
              </p>
              <p>
                Visit us at AR Mall in Mota Varachha, Surat, or order tiramisu directly on WhatsApp.
              </p>
            </div>

            <dl className="mt-8 grid grid-cols-3 divide-x divide-line border-y border-line sm:mt-10">
              {FACTS.map((fact) => (
                <div key={fact.value} className="px-3 py-5 first:pl-0 sm:px-6">
                  <dt className="font-serif text-xl font-medium text-espresso min-[400px]:text-2xl sm:text-3xl">
                    {fact.value}
                  </dt>
                  <dd className="mt-1 text-xs text-charcoal">{fact.label}</dd>
                </div>
              ))}
            </dl>
          </FadeInUp>
        </div>
      </div>
    </section>
  );
}
