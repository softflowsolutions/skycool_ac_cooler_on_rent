export interface PricingPlan {
  label: string;
  price: number;
  durationMonths?: number;
  durationDays?: number;
  perMonthEquivalent?: number;
  save?: number;
  note?: string;
  isPopular?: boolean;
}

export interface ProductPricing {
  monthly: number;
  quarterly: number;
  halfYearly: number;
  yearly: number;
  /** 1-day rate — only set for short-term rentals (portable / tower AC / cooler). */
  daily?: number;
  /** 15-day rate — only set for short-term rentals (portable AC). */
  fifteenDay?: number;
  /** 4-month package price. */
  fourMonth?: number;
  /** 6-month package price. */
  sixMonth?: number;
  /** 12-month package price. */
  twelveMonth?: number;
  /** 2-month package price. */
  twoMonth?: number;
  /** 3-month package price. */
  threeMonth?: number;
  /** Custom text for 1 day price e.g. "per Ton per day 5000/-" */
  oneDayPriceText?: string;
  /** Structured package plans according to price sheet. */
  plans?: PricingPlan[];
  /** Optional custom unit label e.g. "package" or "/month" */
  unitLabel?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  subCategory: string;
  brand: string;
  images: string[];
  description: string;
  longDescription: string;
  specifications: Record<string, string>;
  pricing: ProductPricing;
  deposit: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  /** When true, product is marked "Coming Soon", price is hidden, and enquiries are disabled. */
  comingSoon?: boolean;
  /** Notes like "All brand same price" or "Installation included" */
  pricingNote?: string;
  /** Shipping/transportation note from price sheet */
  shippingNote?: string;
  /** Installation note */
  installationNote?: string;
  tags: string[];
  features: string[];
  energyRating: string;
  warranty: string;
  capacity: string;
  type: string;
}

/**
 * Top-level rent category slug. The Home Appliances brief lists 10 main
 * categories plus a `combo` placeholder; legacy `'ac' | 'fridge'` are kept
 * so the older `/rent/ac` and `/rent/fridge` URLs continue to render.
 *
 * `Service.category` deliberately does NOT use this union — services are
 * only ever grouped under `'ac'` (cool/heat) or `'fridge'` (cold storage).
 */
export type ProductCategory =
  | 'air-conditioners'
  | 'air-coolers'
  | 'washing-machines'
  | 'refrigerators'
  | 'inverters'
  | 'geysers'
  | 'water-purifiers'
  | 'microwaves-ovens'
  | 'room-heaters'
  | 'induction-cooktops'
  | 'combo'
  | 'ac'
  | 'fridge';

/**
 * Slugs accepted on `/service/[category]`. The new appliance URLs use the
 * full Home Appliances slugs (`air-conditioners`, `refrigerators`, etc.).
 * Legacy `'ac'` and `'fridge'` are kept so older links keep resolving.
 */
export type ServiceCategorySlug =
  | 'air-conditioners'
  | 'air-coolers'
  | 'washing-machines'
  | 'refrigerators'
  | 'inverters'
  | 'geysers'
  | 'water-purifiers'
  | 'microwaves-ovens'
  | 'room-heaters'
  | 'induction-cooktops'
  | 'ac'
  | 'fridge';

export interface Service {
  id: string;
  slug: string;
  name: string;
  category: ServiceCategorySlug;
  subCategory: string;
  description: string;
  longDescription: string;
  startingPrice: number;
  images: string[];
  features: string[];
  duration: string;
  warranty: string;
  rating: number;
  reviewCount: number;
  comingSoon?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  rating: number;
  text: string;
  avatar?: string;
  product?: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: 'rental' | 'service' | 'payments' | 'general';
}

export interface Enquiry {
  name: string;
  phone: string;
  email: string;
  address: string;
  category: 'rent' | 'service';
  subCategory: string;
  parentCategory?: string;
  product: string;
  quantity?: number;
  duration?: string;
  preferredDate?: string;
  preferredTime?: string;
  message?: string;
  city?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  parent: string | null;
  icon: string;
  description?: string;
  image?: string;
}