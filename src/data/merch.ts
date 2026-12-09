// Miftah Merch — products, prices and designs (approved by Hannah, 2026-12-09).
// Fulfilment: Fourthwall print-on-demand. Checkout is Fourthwall's hosted checkout.
//
// Brand rules for designs: deep green/black with gold; no faces or living figures.
// The only words on a design besides names are the tagline "Knowledge is the key to success".
// Any other religious wording comes from Hannah only — never add or source text here.

export type DesignId = 'branding-key' | 'key-to-light' | 'crescent';

export const MERCH_DESIGNS: { id: DesignId; name: string; source: string | null }[] = [
  { id: 'branding-key', name: 'MIFTAH branding key', source: 'brand/miftah-branding-key.png' },
  // Hannah supplies the Key to Light artwork file. Until then the tile reads "Design coming soon".
  { id: 'key-to-light', name: 'Key to Light', source: null },
  { id: 'crescent', name: 'Miftah Learning Corner crescent', source: 'brand/miftah-learning-corner-logo-dark-transparent.png' },
];

export interface MerchProduct {
  slug: string;
  name: string;
  kind: string;
  /** Selling price in USD (approved). */
  price: number;
  /** The Fourthwall product it is printed on. */
  blank: string;
  designs: DesignId[];
  apparel: boolean;
  /** Fourthwall product page. Fill in from the shop; only shown when MERCH.status is 'open'. */
  productUrl: string;
  /** Rows copied from Fourthwall's published size chart only. null = not added yet. */
  sizeGuide: { headers: string[]; rows: string[][] } | null;
}

const ALL: DesignId[] = ['branding-key', 'key-to-light', 'crescent'];

export const MERCH_PRODUCTS: MerchProduct[] = [
  { slug: 'hoodie', name: 'Miftah Hoodie', kind: 'Hoodie', price: 55, blank: 'Cotton Heritage Unisex Premium Hoodie', designs: ALL, apparel: true, productUrl: '', sizeGuide: null },
  { slug: 'tee', name: 'Miftah Tee', kind: 'T-shirt', price: 30, blank: 'Bella+Canvas 3001 Unisex Tee', designs: ALL, apparel: true, productUrl: '', sizeGuide: null },
  { slug: 'tote', name: 'Miftah Tote', kind: 'Tote bag', price: 32, blank: 'Econscious Eco-Friendly Tote', designs: ALL, apparel: false, productUrl: '', sizeGuide: null },
  { slug: 'sticker', name: 'Miftah Sticker', kind: 'Sticker', price: 6, blank: 'Kiss-cut sticker', designs: ALL, apparel: false, productUrl: '', sizeGuide: null },
];

/** Twitch subscriber discount, set up by Hannah in Fourthwall (all tiers, auto-applied). */
export const TWITCH_SUB_DISCOUNT = 10;

export const SIZE_GUIDE_MISSING = "[Size guide: to be added from Fourthwall's chart]";
