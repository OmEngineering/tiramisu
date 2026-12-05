import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/faq';
import { Collapsible } from './Collapsible';
import { FadeInUp, PlaceholderBadge, SectionHeader } from './MotionPrimitives';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section id="faq" className="scroll-mt-16 bg-white py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-10">
        <SectionHeader
          eyebrow="FAQ"
          title="Homemade Tiramisu FAQs"
          description="Answers to common questions. Where details are not confirmed yet, the answer is marked as a placeholder."
        />

        <FadeInUp delay={0.1} className="mt-10 divide-y divide-line border-y border-line sm:mt-12">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            return (
              <div key={item.id}>
                {/* Question is a real <h3> so the outline reads H1 → H2 → H3 */}
                <h3 className="font-serif text-xl font-medium leading-snug text-espresso sm:text-2xl">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex min-h-[44px] w-full items-center justify-between gap-4 py-5 text-left font-[inherit]"
                  >
                    <span>{item.question}</span>
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-gold"
                      aria-hidden="true"
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" strokeWidth={1.6} />
                      ) : (
                        <Plus className="h-4 w-4" strokeWidth={1.6} />
                      )}
                    </span>
                  </button>
                </h3>

                <Collapsible open={isOpen} id={panelId}>
                  <div className="pb-5 pr-12">
                    <p className="text-sm leading-relaxed text-charcoal sm:text-base">{item.answer}</p>
                    {item.isPlaceholder && (
                      <PlaceholderBadge className="mt-3">Placeholder answer</PlaceholderBadge>
                    )}
                  </div>
                </Collapsible>
              </div>
            );
          })}
        </FadeInUp>
      </div>
    </section>
  );
}
