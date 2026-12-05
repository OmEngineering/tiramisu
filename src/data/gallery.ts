export interface GalleryItem {
  id: string;
  /** Image file name (no extension) */
  image: string;
  alt: string;
}

/** All gallery photos are square. */
export const GALLERY_IMAGE_SIZE = { width: 1024, height: 1024 } as const;

/**
 * PLACEHOLDER IMAGES — these are stand-in dessert photos for the Instagram
 * section. Replace with real photos of the business's tiramisu.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-1',
    image: 'tiramisu-spoonful-white-dish',
    alt: 'Spoonful of homemade tiramisu lifted from a white dish, dusted with cocoa',
  },
  {
    id: 'gallery-2',
    image: 'tiramisu-espresso-coffee-beans',
    alt: 'Homemade tiramisu in a glass beside an espresso cup and coffee beans',
  },
  {
    id: 'gallery-3',
    image: 'biscoff-tiramisu-caramel-drizzle',
    alt: 'Biscoff spread drizzled over a layered Biscoff tiramisu in a glass',
  },
  {
    id: 'gallery-4',
    image: 'four-tiramisu-flavours-tray',
    alt: 'Four homemade tiramisu glasses in different flavours on a wooden tray',
  },
  {
    id: 'gallery-5',
    image: 'tiramisu-glasses-marble-tray',
    alt: 'Two glasses of homemade layered tiramisu on a white marble tray beside cocoa powder',
  },
  {
    id: 'gallery-6',
    image: 'tiramisu-slice-creamy-layers',
    alt: 'Cut slice of homemade tiramisu showing creamy layers, served with a fork on a white plate',
  },
];
