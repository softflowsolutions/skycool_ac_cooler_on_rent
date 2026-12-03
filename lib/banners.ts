/**
 * Homepage Promotional Banners
 * ============================
 *
 * The `<BannerCarousel />` displays wide promotional banner assets from
 * `public/banner/`. Promotional copy and CTAs are baked into the banner images.
 *
 * Title/subtitle/cta fields are kept for accessibility (alt text), navigation
 * links (`ctaLink`), and optional future overlays.
 */

export interface Banner {
  /** Unique stable id used as React key. */
  id: string;
  /** Banner image URL served from `public/banner/`. */
  image: string;
  /** Accessible title / alt text and optional future headline. */
  title?: string;
  /** Supporting copy — not currently rendered. */
  subtitle?: string;
  /** CTA button label — not currently rendered. */
  ctaText?: string;
  /** Destination link when clicking the banner. */
  ctaLink?: string;
  /** Optional badge — not currently rendered. */
  badge?: string;
}

/**
 * Autoplay interval (ms) for the banner carousel.
 */
export const BANNER_AUTOPLAY_MS = 4500;

export const BANNERS: Banner[] = [
  {
    id: 'ac-rental-welcome-offer',
    image: '/banner/AC%20Rental%20Welcome%20Offer.png',
    title: 'All Types of AC on Rent — Welcome Offer',
    subtitle: 'Split, Window, Portable, Tower, and Cassette ACs available on rent.',
    ctaText: 'Rent AC Now',
    ctaLink: '/rent/air-conditioners',
    badge: 'Welcome Offer',
  },
  {
    id: 'cooler-rentals-summer-offer',
    image: '/banner/Cooler%20Rentals%20Summer%20Offer%20Banner.png',
    title: 'All Types of Cooler on Rent — Welcome Offer',
    subtitle: 'Powerful cooling and affordable cooler rentals for home and commercial use.',
    ctaText: 'Rent Cooler Now',
    ctaLink: '/rent/air-coolers',
    badge: 'Summer Offer',
  },
  {
    id: 'complete-ac-solutions',
    image: '/banner/Complete%20AC%20Solutions%20by%20RENTBIGBAZAR.png',
    title: 'Complete AC Solutions — Repair, Installation, Maintenance & AMC',
    subtitle: 'Skilled technicians, on-time service, affordable pricing, and 24x7 support.',
    ctaText: 'Book AC Service',
    ctaLink: '/service/ac',
    badge: 'AC Services',
  },
  {
    id: 'fridge-rentals-welcome-offer',
    image: '/banner/Fridge%20Rentals_%20Welcome%20Summer%20Offer.png',
    title: 'All Types of Fridge on Rent — Welcome Offer',
    subtitle: 'Single Door, Double Door, and Side-by-Side refrigerators on rent.',
    ctaText: 'Explore Fridges',
    ctaLink: '/rent/refrigerators',
    badge: 'Summer Offer',
  },
  {
    id: 'washing-machine-rental-welcome-offer',
    image: '/banner/Washing%20Machine%20Rental%20Welcome%20Offer.png',
    title: 'All Types of Washing Machine on Rent — Welcome Offer',
    subtitle: 'Front load, top load, and semi-automatic washing machines on rent.',
    ctaText: 'Explore Washing Machines',
    ctaLink: '/rent/washing-machines',
    badge: 'Welcome Offer',
  },
  {
    id: 'refrigerator-services-care',
    image: '/banner/Refrigerator%20Services%20Professional%20Care%20Banner.png',
    title: 'Refrigerator Services — Complete Refrigerator Care',
    subtitle: 'Repair, installation, maintenance, gas refilling, and AMC services.',
    ctaText: 'Book Refrigerator Service',
    ctaLink: '/service/fridge',
    badge: 'Services',
  },
  {
    id: 'washing-machine-services',
    image: '/banner/Washing%20Machine%20Services%20by%20RentBigBazar.png',
    title: 'Washing Machine Services — Complete Care',
    subtitle: 'Repair, installation, drainage & leakage repair, and drum cleaning.',
    ctaText: 'Book Washing Machine Service',
    ctaLink: '/service/washing-machines',
    badge: 'Services',
  },
  {
    id: 'ac-technician-partner-program',
    image: '/banner/AC%20Technician%20Partner%20Program%20Banner.png',
    title: 'AC Technicians Wanted — Technician Partner Program',
    subtitle: 'Get regular AC repair, maintenance, and installation work.',
    ctaText: 'Register Now',
    ctaLink: '/contact/technician',
    badge: 'Partner Program',
  },
  {
    id: 'ac-technician-partner-recruitment',
    image: '/banner/AC%20Technician%20Partner%20Recruitment%20Banner.png',
    title: 'AC Technicians Wanted — Join Our Technician Partner Network',
    subtitle: 'Priority service opportunities and unlimited leads for AC technicians.',
    ctaText: 'Register Now',
    ctaLink: '/contact/technician',
    badge: 'Hiring',
  },
  {
    id: 'fridge-technicians-wanted',
    image: '/banner/Fridge%20Technicians%20Wanted.png',
    title: 'Fridge Technicians Wanted — Get Regular Fridge Service Work',
    subtitle: 'Join our technician partner network for fridge repair, maintenance, and installation.',
    ctaText: 'Register Now',
    ctaLink: '/contact/technician',
    badge: 'Hiring',
  },
  {
    id: 'washing-machine-technicians-wanted',
    image: '/banner/Washing%20Machine%20Technicians%20Wanted%20Banner.png',
    title: 'Washing Machine Technicians Wanted — Partner Recruitment',
    subtitle: 'Get regular washing machine repair, maintenance, and installation work.',
    ctaText: 'Register Now',
    ctaLink: '/contact/technician',
    badge: 'Hiring',
  },
];
