/**
 * ============================================================================
 * CENTRALIZED BRAND & BUSINESS CONFIGURATION
 * ============================================================================
 * Edit this file to update contact details, WhatsApp messages, location and
 * Instagram across the whole website.
 *
 * Temporary content is marked explicitly so it is not presented as confirmed.
 */

export const SITE_CONFIG = {
  brandName: 'The Vella of Tiramisu',
  wordmark: 'THE VELLA OF TIRAMISU',
  /** Line printed on the logo lockup */
  logoTagline: 'Test of Italy',
  tagline: 'Homemade Vegetarian Tiramisu',
  shortDescription:
    'Homemade vegetarian tiramisu in India with an Italian-inspired sensibility. Order tiramisu on WhatsApp.',
  currencySymbol: '₹',

  /** CONFIRMED contact details */
  contact: {
    phoneDisplay: '+91 8469878558',
    phoneHref: 'tel:+918469878558',
    whatsappBaseUrl: 'https://wa.me/918469878558',
    generalOrderMessage:
      'Hello! I would like to order from The Vella of Tiramisu. Please share the availability and ordering details.',
  },

  /**
   * Optional: add your 14-digit FSSAI Registration / License number once ready.
   * Leave empty to keep it hidden.
   */
  fssaiNumber: '',

  location: {
    isTemporary: false,
    setupNote: 'Visit us at AR Mall, opposite Panvelpoint in Mota Varachha, Surat.',
    addressLines: [
      'AR Mall, opposite Panvelpoint',
      'Mota Varachha, Surat, Gujarat 394105',
    ],
    hours: 'Evenings from 7:00 PM',
    postalAddress: {
      streetAddress: 'AR Mall, opposite Panvelpoint, Mota Varachha',
      addressLocality: 'Surat',
      addressRegion: 'Gujarat',
      postalCode: '394105',
      addressCountry: 'IN',
    },
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=AR%20Mall%2C%20Mota%20Varachha%2C%20Surat%2C%20Gujarat%20394105',
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.9129587573675!2d72.87053857533964!3d21.235299880466403!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04fa33d615b5d%3A0x13e224a83374a500!2sAR%20Mall!5e0!3m2!1sen!2sin!4v1796437652521!5m2!1sen!2sin',
    whatsappMessage:
      'Hello! I would like to know the location and pickup details for The Vella of Tiramisu.',
  },

  instagram: {
    isTemporary: false,
    handle: '@the_villa_of_tiramisu',
    url: 'https://www.instagram.com/the_villa_of_tiramisu/',
  },
} as const;

/** WhatsApp link with the general prefilled order message (or a custom one). */
export function getGeneralWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage ?? SITE_CONFIG.contact.generalOrderMessage);
  return `${SITE_CONFIG.contact.whatsappBaseUrl}?text=${text}`;
}

/** WhatsApp link prefilled with a specific product name + price. */
export function getProductWhatsAppUrl(productName: string, price: number): string {
  const message = `Hello! I would like to order ${productName} (${SITE_CONFIG.currencySymbol}${price}) from ${SITE_CONFIG.brandName}. Please share the availability and ordering details.`;
  return `${SITE_CONFIG.contact.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export type OrderPreference = 'ask' | 'pickup' | 'delivery';

export const ORDER_PREFERENCE_LABELS: Record<OrderPreference, string> = {
  ask: 'Ask on WhatsApp',
  pickup: 'Pickup (near shopping mall)',
  delivery: 'Delivery (check availability)',
};

export interface OrderMessageLine {
  name: string;
  price: number;
  quantity: number;
}

/** Formats a clean itemized WhatsApp order message (no confirmation promised upfront). */
export function buildMultiOrderWhatsAppMessage(
  lines: OrderMessageLine[],
  preference: OrderPreference,
  note?: string,
): string {
  const s = SITE_CONFIG.currencySymbol;
  const total = lines.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemLines = lines.map(
    (item) => `- ${item.quantity}x ${item.name} (${s}${item.price}) = ${s}${item.price * item.quantity}`,
  );

  const parts = [
    `Hello! I would like to order from ${SITE_CONFIG.brandName}:`,
    ...itemLines,
    `Estimated total: ${s}${total}`,
  ];

  if (preference !== 'ask') {
    parts.push(`Preference: ${ORDER_PREFERENCE_LABELS[preference]}`);
  }
  const cleanNote = note?.trim();
  if (cleanNote) {
    parts.push(`Note: ${cleanNote}`);
  }
  parts.push('Please share availability, total and ordering details.');
  return parts.join('\n');
}

export function getMultiOrderWhatsAppUrl(message: string): string {
  return `${SITE_CONFIG.contact.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
