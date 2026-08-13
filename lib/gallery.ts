/**
 * Gallery images — single source of truth for the /gallery page.
 *
 * Drop new JPG/PNG/WebP files into `/public/images/gallery/` then add
 * (or re-order) entries below. The path is what Next/Image loads, the
 * `alt` text is what screen readers and Google see, and `category`
 * groups images into the filter chips on the gallery page.
 *
 * To add a new image:
 *   1. Copy the file to  public/images/gallery/
 *   2. Add an entry below with src/alt/category
 *   3. Save — the gallery page picks it up automatically.
 *
 * To remove or reorder: edit the array below. The order shown here is
 * the order rendered on the page (newest at the top is recommended).
 */
export type GalleryCategory =
  | 'Warehouse'
  | 'Products'
  | 'Delivery'
  | 'Service'
  | 'Office';

export interface GalleryImage {
  src: string;
  alt: string;
  category: GalleryCategory;
  /** Optional caption shown beneath the image in lightbox view. */
  caption?: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Warehouse',
  'Products',
  'Delivery',
  'Service',
  'Office',
];

/**
 * Edit this list to manage what the /gallery page shows. Images that are
 * missing on disk will render a broken thumbnail — keep this array in
 * sync with `/public/images/gallery/`.
 */
export const GALLERY_IMAGES: GalleryImage[] = [
  {
    src: '/images/gallery/warehouse-1.jpg',
    alt: 'Our Pune warehouse — fully stocked AC inventory',
    category: 'Warehouse',
    caption: 'Pune main warehouse — split, window and inverter ACs.',
  },
  {
    src: '/images/gallery/warehouse-2.jpg',
    alt: 'Fridge and appliance storage racks',
    category: 'Warehouse',
    caption: 'Refrigerator line-up ready for dispatch.',
  },
  {
    src: '/images/gallery/product-split-ac.jpg',
    alt: '1.5 ton split AC ready for rental',
    category: 'Products',
    caption: 'Tested, cleaned and packed 1.5T split AC.',
  },
  {
    src: '/images/gallery/product-fridge.jpg',
    alt: 'Double-door refrigerator in our catalogue',
    category: 'Products',
    caption: 'Frost-free double-door fridge, 260L.',
  },
  {
    src: '/images/gallery/delivery-1.jpg',
    alt: 'Delivery van loading at the warehouse',
    category: 'Delivery',
    caption: 'Same-day dispatch across metro cities.',
  },
  {
    src: '/images/gallery/delivery-2.jpg',
    alt: 'Technician installing an AC at customer site',
    category: 'Service',
    caption: 'On-site installation by certified technicians.',
  },
  {
    src: '/images/gallery/office.jpg',
    alt: 'AC Cooler on Rent office reception',
    category: 'Office',
    caption: 'Walk into our Kondhwa, Pune office.',
  },
];
