import { useState } from 'react';
import { ChevronDown, Leaf, Minus, Plus } from 'lucide-react';
import {
  INGREDIENTS_ARE_PLACEHOLDERS,
  PRODUCTS,
  PRODUCT_IMAGE_SIZE,
  Product,
} from '../data/products';
import { SITE_CONFIG, getProductWhatsAppUrl } from '../config/site';
import { useOrder } from '../context/OrderContext';
import { Collapsible } from './Collapsible';
import { PlaceholderBadge, SectionHeader, StaggerContainer, StaggerItem } from './MotionPrimitives';
import { ResponsiveImage } from './ResponsiveImage';
import { SocialIcon } from './SocialIcon';

function ProductCard({ product }: { product: Product }) {
  const [open, setOpen] = useState(false);
  const panelId = `ingredients-${product.id}`;
  const { quantities, increment, decrement, openDrawer } = useOrder();
  const qty = quantities[product.id] ?? 0;
  const s = SITE_CONFIG.currencySymbol;

  return (
    // <article id=…> lets the MenuItem schema deep-link to each flavour (#classic-tiramisu…)
    <StaggerItem
      as="article"
      id={product.id}
      className="group flex h-full scroll-mt-20 flex-col overflow-hidden rounded-md border border-line bg-white transition-colors duration-300 hover:border-gold/60"
    >
      <div className="relative overflow-hidden bg-cream">
        <ResponsiveImage
          name={product.image}
          {...PRODUCT_IMAGE_SIZE}
          alt={product.imageAlt}
          sizes="(min-width: 1280px) 282px, (min-width: 640px) 45vw, 100vw"
          className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.04]"
        />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-sm bg-white/95 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-espresso">
          <Leaf className="h-3 w-3 text-gold" strokeWidth={1.75} />
          Vegetarian
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-serif text-2xl font-medium leading-tight text-espresso">
          {product.name}
        </h3>
        <p className="mt-1 text-lg font-medium text-espresso">
          {s}
          {product.price}
        </p>
        {/* Plain-text dietary label beside each dish for AI search and scannability */}
        <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.12em] text-gold-deep">
          Homemade · Vegetarian{product.servingSize ? ` · ${product.servingSize}` : ''}
        </p>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal">{product.description}</p>

        <div className="mt-5 border-t border-line pt-1">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={panelId}
            className="flex min-h-[44px] w-full items-center justify-between gap-2 text-left text-xs font-medium uppercase tracking-[0.12em] text-espresso"
          >
            <span className="flex items-center gap-2">
              Ingredients
              {INGREDIENTS_ARE_PLACEHOLDERS && <PlaceholderBadge>Placeholder</PlaceholderBadge>}
            </span>
            <ChevronDown
              className={`h-4 w-4 shrink-0 text-gold transition-transform duration-300 ${
                open ? 'rotate-180' : ''
              }`}
              strokeWidth={1.75}
            />
          </button>

          <Collapsible open={open} id={panelId}>
            <ul className="space-y-1.5 pb-1 pt-2 text-sm text-charcoal">
              {product.ingredients.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            {INGREDIENTS_ARE_PLACEHOLDERS && (
              <p className="mt-2 text-xs italic text-charcoal/80">
                Placeholder list — final ingredients to be confirmed.
              </p>
            )}
          </Collapsible>
        </div>

        <div className="mt-auto pt-4">
          {product.soldOut ? (
            <button
              type="button"
              disabled
              className="flex min-h-[48px] w-full cursor-not-allowed items-center justify-center rounded border border-line bg-offwhite px-5 text-sm font-medium text-charcoal/60"
            >
              Currently Unavailable
            </button>
          ) : qty === 0 ? (
            <>
              <button
                type="button"
                onClick={() => increment(product.id)}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded bg-espresso px-5 text-sm font-medium text-white transition-colors duration-200 hover:bg-charcoal"
              >
                <Plus className="h-4 w-4" strokeWidth={1.75} />
                Add to Order
              </button>
              <a
                href={getProductWhatsAppUrl(product.name, product.price)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 flex min-h-[44px] w-full items-center justify-center gap-1.5 text-xs font-medium text-charcoal transition-colors hover:text-espresso"
              >
                <SocialIcon platform="whatsapp" className="h-3.5 w-3.5" />
                Order just this one on WhatsApp
              </a>
            </>
          ) : (
            <>
              <div className="flex min-h-[48px] w-full items-center justify-between rounded border border-espresso bg-cream/60">
                <button
                  type="button"
                  onClick={() => decrement(product.id)}
                  aria-label={`Remove one ${product.name}`}
                  className="flex h-12 w-12 items-center justify-center text-espresso transition-colors hover:bg-cream"
                >
                  <Minus className="h-4 w-4" strokeWidth={1.75} />
                </button>
                <span className="text-sm font-medium text-espresso">
                  {qty} in order · {s}
                  {qty * product.price}
                </span>
                <button
                  type="button"
                  onClick={() => increment(product.id)}
                  aria-label={`Add one more ${product.name}`}
                  className="flex h-12 w-12 items-center justify-center text-espresso transition-colors hover:bg-cream"
                >
                  <Plus className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
              <button
                type="button"
                onClick={openDrawer}
                className="mt-1 flex min-h-[44px] w-full items-center justify-center text-xs font-medium text-gold-deep underline underline-offset-4 transition-colors hover:text-espresso"
              >
                Review &amp; Send Order
              </button>
            </>
          )}
        </div>
      </div>
    </StaggerItem>
  );
}

export function SignatureMenu() {
  return (
    <section
      id="menu"
      className="scroll-mt-16 border-y border-line bg-offwhite py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <SectionHeader
          eyebrow="Signature Menu"
          title="Classic, Biscoff, Chocolate & Oreo Tiramisu"
          description="Four homemade vegetarian tiramisu flavours. Add one or more flavours to build a WhatsApp order, or tap to order a single flavour right away."
        />

        <StaggerContainer
          stagger={0.09}
          className="mx-auto mt-10 grid max-w-md gap-5 sm:mt-14 sm:max-w-none sm:grid-cols-2 sm:gap-6 xl:grid-cols-4"
        >
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
