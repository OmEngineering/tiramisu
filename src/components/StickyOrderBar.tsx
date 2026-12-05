import { useEffect, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { Phone, ShoppingBag } from 'lucide-react';
import { SITE_CONFIG, getGeneralWhatsAppUrl } from '../config/site';
import { useOrder } from '../context/OrderContext';
import { SOFT_EASE } from './MotionPrimitives';
import { SocialIcon } from './SocialIcon';

/**
 * Mobile-only sticky bottom bar (desktop uses the fixed header's Order button so
 * cards and footer never get covered).
 */
export function StickyOrderBar() {
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const reduce = useReducedMotion();
  const { totalItems, totalPrice, openDrawer } = useOrder();

  useEffect(() => {
    const onScroll = () => setScrolledPastHero(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const hasOrder = totalItems > 0;
  const show = hasOrder || scrolledPastHero;

  return (
    <AnimatePresence>
      {show && (
        <m.div
          initial={{ y: reduce ? 0 : 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: reduce ? 0 : 80, opacity: 0 }}
          transition={{ duration: 0.3, ease: SOFT_EASE }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 md:hidden"
        >
          {hasOrder ? (
            <div className="mx-auto flex max-w-md items-center justify-between gap-4 md:gap-5">
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-gold-deep">
                  Your Order
                </p>
                <p className="truncate text-sm font-medium text-espresso">
                  {totalItems} {totalItems === 1 ? 'item' : 'items'} · {SITE_CONFIG.currencySymbol}
                  {totalPrice}
                </p>
              </div>
              <button
                type="button"
                onClick={openDrawer}
                className="flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded bg-espresso px-5 text-sm font-medium text-white transition-colors hover:bg-charcoal"
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
                Review Order
              </button>
            </div>
          ) : (
            <div className="mx-auto flex max-w-md gap-3">
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded bg-espresso px-4 text-sm font-medium text-white"
              >
                <SocialIcon platform="whatsapp" className="h-4 w-4" />
                Order on WhatsApp
              </a>
              <a
                href={SITE_CONFIG.contact.phoneHref}
                aria-label={`Call ${SITE_CONFIG.contact.phoneDisplay}`}
                className="flex min-h-[48px] items-center justify-center gap-2 rounded border border-espresso/25 bg-white px-5 text-sm font-medium text-espresso"
              >
                <Phone className="h-4 w-4 text-gold" strokeWidth={1.75} />
                Call
              </a>
            </div>
          )}
        </m.div>
      )}
    </AnimatePresence>
  );
}
