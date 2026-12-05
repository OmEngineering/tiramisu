export interface Product {
  id: string;
  name: string;
  price: number; // in INR
  /** Image file name (no extension) — see /image-src and `npm run images` */
  image: string;
  imageAlt: string;
  /**
   * DRAFT COPY — the brief did not include product descriptions, so these are
   * short, neutral drafts based only on the flavour name. Edit freely.
   */
  description: string;
  /** PLACEHOLDER ingredient list — replace with the real recipe ingredients. */
  ingredients: string[];
  /** Optional once confirmed, e.g. '150g Jar · Serves 1' */
  servingSize?: string;
  /** Optional quick stock switch, e.g. true when a flavour is sold out for the day */
  soldOut?: boolean;
}

/** Pixel size of all product photos (keeps layout shift at zero). */
export const PRODUCT_IMAGE_SIZE = { width: 1152, height: 864 } as const;

/** Shown next to every ingredient list. Set to false once ingredients are confirmed. */
export const INGREDIENTS_ARE_PLACEHOLDERS = true;


export const PRODUCTS: Product[] = [
  {
    id: 'classic-tiramisu',
    name: 'Classic Tiramisu',
    price: 149,
    image: 'classic-tiramisu-homemade',
    imageAlt:
      'Homemade vegetarian Classic Tiramisu in a clear glass with creamy layers and a dusting of cocoa',
    description: 'The familiar favourite — creamy layers with coffee and a dusting of cocoa.',
    ingredients: ['Ladyfinger biscuits', 'Coffee', 'Mascarpone cream', 'Cocoa powder'],
  },
  {
    id: 'chocolate-tiramisu',
    name: 'Chocolate Tiramisu',
    price: 179,
    image: 'chocolate-tiramisu-homemade',
    imageAlt:
      'Homemade vegetarian Chocolate Tiramisu with dark chocolate layers and chocolate curls on top',
    description: 'A chocolate-forward take on tiramisu for those who love a richer flavour.',
    ingredients: ['Ladyfinger biscuits', 'Coffee', 'Mascarpone cream', 'Chocolate'],
  },
  {
    id: 'oreo-tiramisu',
    name: 'Oreo Tiramisu',
    price: 199,
    image: 'oreo-tiramisu-homemade',
    imageAlt:
      'Homemade vegetarian Oreo Tiramisu with creamy layers, Oreo cookie crumble and half an Oreo on top',
    description: 'Creamy tiramisu layers with Oreo cookie crumble for a playful twist.',
    ingredients: ['Ladyfinger biscuits', 'Coffee', 'Mascarpone cream', 'Oreo cookies'],
  },
  {
    id: 'biscoff-tiramisu',
    name: 'Biscoff Tiramisu',
    price: 229,
    image: 'biscoff-tiramisu-homemade',
    imageAlt:
      'Homemade vegetarian Biscoff Tiramisu topped with Biscoff spread, biscuit crumble and a whole Biscoff biscuit',
    description: 'Creamy tiramisu layers with a Biscoff twist, topped with Biscoff biscuit.',
    ingredients: ['Ladyfinger biscuits', 'Coffee', 'Mascarpone cream', 'Biscoff biscuits & spread'],
  },
];
