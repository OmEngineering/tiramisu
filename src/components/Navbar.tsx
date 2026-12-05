import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { Menu, Phone, ShoppingBag, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/navigation';
import { SITE_CONFIG, getGeneralWhatsAppUrl } from '../config/site';
import { inertAttr, useOrder } from '../context/OrderContext';
import { BrandLogo } from './BrandLogo';
import { SocialIcon } from './SocialIcon';
import { SOFT_EASE } from './MotionPrimitives';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { mobileMenuOpen, setMobileMenuOpen, anyModalOpen, totalItems, totalPrice, openDrawer } =
    useOrder();
  const closeRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Handle Escape, move focus into drawer, and restore on close.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const opener = openRef.current;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      opener?.focus();
    };
  }, [mobileMenuOpen, setMobileMenuOpen]);

  return (
    <>
      <header
        {...inertAttr(anyModalOpen)}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,padding] duration-300 ease-soft ${
          scrolled ? 'border-line bg-white py-2.5' : 'border-transparent bg-transparent py-4'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 sm:px-6 lg:px-10">
          <a href="#top" className="inline-flex min-h-[44px] shrink-0 items-center py-1">
            <BrandLogo className="h-16 w-auto sm:h-20 lg:h-24" />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-4 lg:flex xl:gap-6">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 text-[13px] font-medium text-charcoal transition-colors duration-200 hover:text-espresso"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {totalItems > 0 ? (
              <button
                type="button"
                onClick={openDrawer}
                aria-label={`Review your order (${totalItems} items, ${SITE_CONFIG.currencySymbol}${totalPrice})`}
                className="hidden min-h-[44px] items-center gap-2 rounded bg-espresso px-5 text-[13px] font-medium text-white transition-colors duration-200 hover:bg-charcoal sm:inline-flex"
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
                Order ({totalItems}) · {SITE_CONFIG.currencySymbol}
                {totalPrice}
              </button>
            ) : (
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden min-h-[44px] items-center rounded bg-espresso px-5 text-[13px] font-medium text-white transition-colors duration-200 hover:bg-charcoal sm:inline-flex"
              >
                Order Now
              </a>
            )}
            <button
              ref={openRef}
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileMenuOpen}
              aria-haspopup="dialog"
              className="inline-flex h-11 w-11 items-center justify-center rounded border border-line bg-white text-espresso lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-espresso/20 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            <m.div
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: SOFT_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-xs flex-col overflow-y-auto bg-white px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4"
            >
              <div className="flex items-center justify-between border-b border-line pb-3">
                <BrandLogo className="h-24 w-auto" />
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded border border-line text-espresso"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </div>

              <nav aria-label="Mobile" className="mt-2 flex flex-col">
                {NAV_ITEMS.map((item, i) => (
                  <m.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i + 0.1, duration: 0.35, ease: SOFT_EASE }}
                    className="flex min-h-[56px] items-center border-b border-line font-serif text-2xl text-espresso"
                  >
                    {item.label}
                  </m.a>
                ))}
              </nav>

              <div className="mt-auto space-y-3 pt-8">
                {totalItems > 0 ? (
                  <button
                    type="button"
                    onClick={openDrawer}
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded bg-espresso px-6 text-sm font-medium text-white"
                  >
                    <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
                    Review Order ({totalItems})
                  </button>
                ) : (
                  <a
                    href={getGeneralWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded bg-espresso px-6 text-sm font-medium text-white"
                  >
                    <SocialIcon platform="whatsapp" className="h-4 w-4" />
                    Order on WhatsApp
                  </a>
                )}
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded border border-line px-6 text-sm font-medium text-espresso"
                >
                  <Phone className="h-4 w-4 text-gold" strokeWidth={1.75} />
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
