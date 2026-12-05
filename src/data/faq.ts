import { SITE_CONFIG } from '../config/site';
import { PRODUCTS } from './products';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  /** true = policy not confirmed yet; the site shows a "Placeholder answer" tag */
  isPlaceholder?: boolean;
}

const flavourList = PRODUCTS.map(
  (p) => `${p.name.replace(' Tiramisu', '')} (${SITE_CONFIG.currencySymbol}${p.price})`,
).join(', ');

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'vegetarian',
    question: 'Is your homemade tiramisu vegetarian?',
    answer: 'Yes. The Villa of Tiramisu is a homemade vegetarian tiramisu business.',
  },
  {
    id: 'flavours',
    question: 'Which tiramisu flavours do you offer?',
    answer: `We currently offer four homemade tiramisu flavours: ${flavourList}.`,
  },
  {
    id: 'ordering',
    question: 'How do I order tiramisu on WhatsApp?',
    answer: `Tap any "Order on WhatsApp" button and a message with the flavour and price will be filled in for you, or call us on ${SITE_CONFIG.contact.phoneDisplay}. You can also visit us at AR Mall, Mota Varachha, Surat.`,
  },
  {
    id: 'location',
    question: 'Where are you located?',
    answer:
      'We are at AR Mall, opposite Panvelpoint, Mota Varachha, Surat, Gujarat 394105. We are open in the evenings from 7:00 PM.',
  },
  {
    id: 'allergens',
    question: 'What about allergens?',
    answer:
      'Allergen information has not been finalised yet. If you have an allergy or dietary concern, please message us on WhatsApp before ordering.',
    isPlaceholder: true,
  },
  {
    id: 'storage',
    question: 'How should I store my tiramisu?',
    answer: 'Storage and serving guidance will be confirmed soon. Please ask us when you place your order.',
    isPlaceholder: true,
  },
  {
    id: 'custom-orders',
    question: 'Do you take custom orders?',
    answer:
      'Please message us on WhatsApp to ask about custom or larger orders. Availability will be confirmed by the business.',
    isPlaceholder: true,
  },
];
