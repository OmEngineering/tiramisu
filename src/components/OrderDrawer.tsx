import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { Check, Copy, Minus, Plus, X } from 'lucide-react';
import {
  ORDER_PREFERENCE_LABELS,
  OrderPreference,
  SITE_CONFIG,
} from '../config/site';
import { useOrder } from '../context/OrderContext';
import { SOFT_EASE } from './MotionPrimitives';
import { SocialIcon } from './SocialIcon';

const PREFERENCES: { id: OrderPreference; short: string }[] = [
  { id: 'ask', short: 'Ask on WhatsApp' },
  { id: 'pickup', short: 'Pickup (near mall)' },
  { id: 'delivery', short: 'Delivery (ask)' },
];

export function OrderDrawer() {
  const {
    drawerOpen,
    closeDrawer,
    lines,
    totalPrice,
    preference,
    setPreference,
    note,
    setNote,
    increment,
    decrement,
    clearOrder,
    orderMessage,
    whatsappUrl,
  } = useOrder();

  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      previousFocusRef.current?.focus();
    };
  }, [drawerOpen, closeDrawer]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(orderMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  const s = SITE_CONFIG.currencySymbol;

  return (
    <AnimatePresence>
      {drawerOpen && (
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[60] bg-espresso/25"
          onClick={closeDrawer}
        >
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label="Your order summary"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: SOFT_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="ml-auto flex h-full w-full max-w-md flex-col bg-white pb-[max(1.25rem,env(safe-area-inset-bottom))]"
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <div>
                <h2 className="font-serif text-2xl font-medium text-espresso">Your Order</h2>
                <p className="text-xs text-charcoal">
                  Sends directly to WhatsApp — we confirm availability before payment.
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={closeDrawer}
                aria-label="Close order summary"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded border border-line text-espresso hover:border-espresso"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <p className="font-serif text-2xl text-espresso">No flavours selected yet</p>
                <p className="mt-2 max-w-xs text-sm text-charcoal">
                  Pick any tiramisu flavour from the menu to build your WhatsApp order.
                </p>
                <a
                  href="#menu"
                  onClick={closeDrawer}
                  className="mt-6 inline-flex min-h-[48px] items-center justify-center rounded bg-espresso px-6 text-sm font-medium text-white"
                >
                  Browse Menu
                </a>
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
                  <ul className="divide-y divide-line">
                    {lines.map((item) => (
                      <li key={item.id} className="flex items-center justify-between gap-3 py-3.5 first:pt-0">
                        <div className="min-w-0">
                          <p className="font-serif text-lg font-medium text-espresso">{item.name}</p>
                          <p className="text-xs text-charcoal">
                            {s}
                            {item.price} each · Line total {s}
                            {item.price * item.quantity}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center rounded border border-line bg-offwhite">
                          <button
                            type="button"
                            onClick={() => decrement(item.id)}
                            aria-label={`Decrease ${item.name} quantity`}
                            className="flex h-11 w-11 items-center justify-center text-espresso hover:bg-cream"
                          >
                            <Minus className="h-3.5 w-3.5" strokeWidth={1.75} />
                          </button>
                          <span className="min-w-[1.75rem] text-center text-sm font-medium text-espresso">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => increment(item.id)}
                            aria-label={`Increase ${item.name} quantity`}
                            className="flex h-11 w-11 items-center justify-center text-espresso hover:bg-cream"
                          >
                            <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-gold-deep">
                      Pickup or Delivery Preference
                    </p>
                    <div
                      role="group"
                      aria-label="Pickup or delivery preference"
                      className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3"
                    >
                      {PREFERENCES.map((opt) => {
                        const active = preference === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            aria-pressed={active}
                            title={ORDER_PREFERENCE_LABELS[opt.id]}
                            onClick={() => setPreference(opt.id)}
                            className={`flex min-h-[44px] items-center justify-center rounded border px-3 text-center text-xs font-medium transition-colors ${
                              active
                                ? 'border-espresso bg-espresso text-white'
                                : 'border-line bg-white text-espresso hover:border-espresso/40'
                            }`}
                          >
                            {opt.short}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="order-note"
                      className="block text-[11px] font-medium uppercase tracking-[0.15em] text-gold-deep"
                    >
                      Preferred time or note (optional)
                    </label>
                    <input
                      id="order-note"
                      type="text"
                      maxLength={160}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="e.g. Today evening, or any dietary question"
                      className="mt-2 min-h-[44px] w-full rounded border border-line bg-white px-3.5 text-sm text-espresso placeholder:text-charcoal/50 focus:border-espresso focus:outline-none"
                    />
                  </div>

                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-gold-deep">
                      Message Preview
                    </p>
                    <pre className="mt-2 whitespace-pre-wrap rounded border border-line bg-offwhite p-3.5 font-sans text-xs leading-relaxed text-charcoal">
                      {orderMessage}
                    </pre>
                  </div>
                </div>

                <div className="border-t border-line bg-white px-6 pt-4">
                  <div className="mb-3 flex items-baseline justify-between">
                    <span className="text-sm text-charcoal">Estimated total</span>
                    <span className="font-serif text-2xl font-medium text-espresso">
                      {s}
                      {totalPrice}
                    </span>
                  </div>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded bg-espresso px-6 text-sm font-medium text-white transition-colors hover:bg-charcoal"
                  >
                    <SocialIcon platform="whatsapp" className="h-4 w-4" />
                    Send Order on WhatsApp
                  </a>

                  <div className="mt-2.5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded border border-line px-4 text-xs font-medium text-espresso transition-colors hover:border-espresso"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-gold-deep" strokeWidth={2} />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-gold-deep" strokeWidth={1.75} />
                          Copy Order Message
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={clearOrder}
                      className="inline-flex min-h-[44px] items-center justify-center px-3 text-xs font-medium text-charcoal underline underline-offset-4 hover:text-espresso"
                    >
                      Clear
                    </button>
                  </div>
                  {copied && (
                    <p role="status" className="mt-2 text-center text-xs text-charcoal">
                      Paste into WhatsApp or SMS to {SITE_CONFIG.contact.phoneDisplay}.
                    </p>
                  )}
                </div>
              </>
            )}
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
