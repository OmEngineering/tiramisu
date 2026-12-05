import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  OrderMessageLine,
  OrderPreference,
  buildMultiOrderWhatsAppMessage,
  getMultiOrderWhatsAppUrl,
} from '../config/site';
import { PRODUCTS } from '../data/products';

const STORAGE_KEY = 'vella-order-v1';

interface SavedOrder {
  quantities: Record<string, number>;
  preference: OrderPreference;
  note: string;
}

interface OrderContextValue {
  quantities: Record<string, number>;
  preference: OrderPreference;
  note: string;
  drawerOpen: boolean;
  mobileMenuOpen: boolean;
  anyModalOpen: boolean;
  lines: (OrderMessageLine & { id: string })[];
  totalItems: number;
  totalPrice: number;
  orderMessage: string;
  whatsappUrl: string;
  increment: (id: string) => void;
  decrement: (id: string) => void;
  setPreference: (pref: OrderPreference) => void;
  setNote: (note: string) => void;
  clearOrder: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  setMobileMenuOpen: (open: boolean) => void;
}

const OrderContext = createContext<OrderContextValue | null>(null);

export function OrderProvider({ children }: { children: ReactNode }) {
  // Always start empty so SSR HTML and initial client hydration match 100%.
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [preference, setPreference] = useState<OrderPreference>('ask');
  const [note, setNote] = useState('');
  const [hydrated, setHydrated] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Restore draft order after mount (survives Instagram/WhatsApp WebView reloads).
  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SavedOrder>;
        if (parsed.quantities && typeof parsed.quantities === 'object') {
          const validIds = new Set(PRODUCTS.filter((p) => !p.soldOut).map((p) => p.id));
          const clean: Record<string, number> = {};
          for (const [k, v] of Object.entries(parsed.quantities)) {
            if (validIds.has(k) && typeof v === 'number' && v > 0 && v <= 50) {
              clean[k] = Math.floor(v);
            }
          }
          setQuantities(clean);
        }
        if (parsed.preference && ['ask', 'pickup', 'delivery'].includes(parsed.preference)) {
          setPreference(parsed.preference);
        }
        if (typeof parsed.note === 'string') {
          setNote(parsed.note.slice(0, 160));
        }
      }
    } catch {
      // Ignore storage errors (private mode / blocked storage)
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload: SavedOrder = { quantities, preference, note };
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage errors
    }
  }, [hydrated, quantities, preference, note]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen || mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen, mobileMenuOpen]);

  const increment = useCallback((id: string) => {
    setQuantities((prev) => ({ ...prev, [id]: Math.min(50, (prev[id] ?? 0) + 1) }));
  }, []);

  const decrement = useCallback((id: string) => {
    setQuantities((prev) => {
      const nextQty = (prev[id] ?? 0) - 1;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: nextQty };
    });
  }, []);

  const clearOrder = useCallback(() => {
    setQuantities({});
    setPreference('ask');
    setNote('');
    setDrawerOpen(false);
  }, []);

  const openDrawer = useCallback(() => {
    setMobileMenuOpen(false);
    setDrawerOpen(true);
  }, []);

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const lines = useMemo(
    () =>
      PRODUCTS.filter((p) => (quantities[p.id] ?? 0) > 0).map((p) => ({
        id: p.id,
        name: p.name,
        price: p.price,
        quantity: quantities[p.id]!,
      })),
    [quantities],
  );

  const totalItems = useMemo(() => lines.reduce((sum, l) => sum + l.quantity, 0), [lines]);
  const totalPrice = useMemo(
    () => lines.reduce((sum, l) => sum + l.price * l.quantity, 0),
    [lines],
  );

  const orderMessage = useMemo(
    () => buildMultiOrderWhatsAppMessage(lines, preference, note),
    [lines, preference, note],
  );
  const whatsappUrl = useMemo(() => getMultiOrderWhatsAppUrl(orderMessage), [orderMessage]);

  const value: OrderContextValue = {
    quantities,
    preference,
    note,
    drawerOpen,
    mobileMenuOpen,
    anyModalOpen: drawerOpen || mobileMenuOpen,
    lines,
    totalItems,
    totalPrice,
    orderMessage,
    whatsappUrl,
    increment,
    decrement,
    setPreference,
    setNote,
    clearOrder,
    openDrawer,
    closeDrawer,
    setMobileMenuOpen,
  };

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrder(): OrderContextValue {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error('useOrder must be used inside OrderProvider');
  return ctx;
}

/** React 18 helper: sets HTML `inert` when true and omits it when false. */
export function inertAttr(isInert: boolean): Record<string, string | undefined> {
  return isInert ? { inert: '', 'aria-hidden': 'true' } : {};
}
