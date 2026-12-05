import { useState } from 'react';
import { Check, Copy, Phone, ShoppingBag } from 'lucide-react';
import { SITE_CONFIG, getGeneralWhatsAppUrl, getProductWhatsAppUrl } from '../config/site';
import { useOrder } from '../context/OrderContext';
import { PRODUCTS } from '../data/products';
import { FadeInUp, SectionHeader } from './MotionPrimitives';
import { SocialIcon } from './SocialIcon';

export function ContactOrdering() {
  const { contact, currencySymbol } = SITE_CONFIG;
  const { totalItems, totalPrice, openDrawer } = useOrder();
  const [copiedPhone, setCopiedPhone] = useState(false);

  const copyPhone = async () => {
    try {
      await navigator.clipboard.writeText(contact.phoneDisplay);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2500);
    } catch {
      setCopiedPhone(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 border-y border-line bg-offwhite py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Contact & Ordering"
              title="Order Homemade Tiramisu on WhatsApp"
              description="Send us a message and we'll share the availability and ordering details."
              align="left"
            />

            <FadeInUp delay={0.1} className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              {totalItems > 0 ? (
                <button
                  type="button"
                  onClick={openDrawer}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded bg-espresso px-7 text-sm font-medium text-white transition-colors duration-200 hover:bg-charcoal"
                >
                  <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
                  Send Order ({totalItems} · {currencySymbol}
                  {totalPrice})
                </button>
              ) : (
                <a
                  href={getGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded bg-espresso px-7 text-sm font-medium text-white transition-colors duration-200 hover:bg-charcoal"
                >
                  <SocialIcon platform="whatsapp" className="h-4 w-4" />
                  Order on WhatsApp
                </a>
              )}
              <a
                href={contact.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded border border-espresso/25 bg-white px-7 text-sm font-medium text-espresso transition-colors duration-200 hover:border-espresso"
              >
                <Phone className="h-4 w-4 text-gold" strokeWidth={1.75} />
                Call Us
              </a>
            </FadeInUp>

            <FadeInUp delay={0.15} className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-4 text-sm text-charcoal">
              <p>
                Phone &amp; WhatsApp:{' '}
                <a
                  href={contact.phoneHref}
                  className="inline-flex min-h-[44px] items-center font-medium text-espresso hover:underline"
                >
                  {contact.phoneDisplay}
                </a>
              </p>
              <button
                type="button"
                onClick={copyPhone}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium text-gold-deep underline underline-offset-4 hover:text-espresso"
              >
                {copiedPhone ? (
                  <>
                    <Check className="h-3.5 w-3.5" strokeWidth={2} />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                    Copy number
                  </>
                )}
              </button>
            </FadeInUp>
          </div>

          <FadeInUp delay={0.1} className="lg:col-span-7">
            <div className="overflow-hidden rounded-md border border-line bg-white">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-cream px-5 py-4 sm:px-6">
                <h3 className="font-serif text-xl font-medium text-espresso">
                  Order a specific flavour
                </h3>
                {totalItems > 0 && (
                  <button
                    type="button"
                    onClick={openDrawer}
                    className="inline-flex min-h-[44px] items-center text-xs font-medium text-gold-deep underline underline-offset-4 hover:text-espresso"
                  >
                    Open multi-flavour order ({totalItems})
                  </button>
                )}
              </div>
              <ul className="divide-y divide-line">
                {PRODUCTS.map((product) => (
                  <li
                    key={product.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 sm:px-6"
                  >
                    <div>
                      <p className="font-serif text-lg font-medium text-espresso">{product.name}</p>
                      <p className="text-sm text-charcoal">
                        {currencySymbol}
                        {product.price}
                      </p>
                    </div>
                    <a
                      href={getProductWhatsAppUrl(product.name, product.price)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Order ${product.name} (${currencySymbol}${product.price}) on WhatsApp`}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded border border-espresso/25 px-4 text-[13px] font-medium text-espresso transition-colors duration-200 hover:border-espresso hover:bg-espresso hover:text-white"
                    >
                      <SocialIcon platform="whatsapp" className="h-3.5 w-3.5" />
                      Order on WhatsApp
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </FadeInUp>
        </div>
      </div>
    </section>
  );
}
