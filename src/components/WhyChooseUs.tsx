import { ChefHat, Heart, Layers, Leaf } from 'lucide-react';
import { HIGHLIGHTS, Highlight } from '../data/features';
import { SectionHeader, StaggerContainer, StaggerItem } from './MotionPrimitives';

const ICONS: Record<Highlight['icon'], typeof ChefHat> = {
  'chef-hat': ChefHat,
  leaf: Leaf,
  layers: Layers,
  heart: Heart,
};

export function WhyChooseUs() {
  return (
    <section id="why-us" className="scroll-mt-16 bg-white py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <SectionHeader
          eyebrow="Why Choose Us"
          title="Why Choose Our Homemade Vegetarian Tiramisu"
          description="No big promises — just homemade vegetarian tiramisu, made with care."
        />

        <StaggerContainer
          stagger={0.08}
          className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4"
        >
          {HIGHLIGHTS.map((item) => {
            const Icon = ICONS[item.icon];
            return (
              <StaggerItem
                key={item.id}
                className="rounded-md border border-line bg-white p-6 transition-colors duration-300 hover:border-gold/60 sm:p-7"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-cream text-gold">
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <h3 className="mt-5 font-serif text-2xl font-medium leading-snug text-espresso sm:mt-6">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal">{item.description}</p>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
