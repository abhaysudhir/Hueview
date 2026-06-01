import retailerCatalogJson from './retailer-catalog.json';
import { StyleAudience } from './types';

/** Broad color family for grouping similar colors */
export type RetailerColorFamily =
  | 'red'
  | 'yellow'
  | 'green'
  | 'blue'
  | 'purple'
  | 'light'
  | 'beige'
  | 'dark';

/** Clothing item from a retailer, tagged with color for matching */
export type RetailerProduct = {
  /** Unique product ID */
  id: string;
  /** Style audience (women/men) */
  audience: StyleAudience;
  /** Primary color of the item */
  color: string;
  /** Retailer name */
  retailer: string;
  /** Product name/title */
  title: string;
  /** Price string (e.g., "$49.99") */
  price: string;
  /** Product category (clothing type) */
  category: string;
  /** Deep link or purchase URL */
  url: string;
  /** Product image URL */
  imageUrl: string;
  /** Whether this is a sponsored listing */
  sponsored: boolean;
};

const RETAILER_PRODUCTS = retailerCatalogJson as RetailerProduct[];

/** Map of color family to keywords that match colors in that family */
const COLOR_FAMILY_KEYWORDS: Record<RetailerColorFamily, string[]> = {
  red: ['coral', 'red', 'papaya', 'watermelon', 'cranberry', 'rust'],
  yellow: ['yellow', 'mustard', 'gold', 'marigold', 'saffron', 'turmeric'],
  green: ['green', 'olive', 'jade', 'emerald', 'pine', 'forest'],
  blue: ['blue', 'teal', 'navy', 'cobalt', 'sapphire', 'periwinkle'],
  purple: ['purple', 'plum', 'berry', 'lavender', 'lilac', 'orchid', 'amethyst', 'magenta', 'fuchsia', 'mulberry', 'aubergine'],
  light: ['white', 'ivory', 'cream', 'oat', 'ecru'],
  beige: ['beige', 'camel', 'taupe', 'sand', 'greige', 'mushroom'],
  dark: [],
} as const;

function getProductKey(product: RetailerProduct): string {
  return [product.audience, product.retailer, product.title, product.url]
    .join('||')
    .toLowerCase();
}

/** Map a color name to its broad family for matching against products */
export function normalizeColorFamily(color: string): RetailerColorFamily {
  const normalized = color.toLowerCase();

  for (const [family, keywords] of Object.entries(COLOR_FAMILY_KEYWORDS)) {
    if (keywords.some(keyword => normalized.includes(keyword))) {
      return family as RetailerColorFamily;
    }
  }

  return 'dark';
}

/** Find products matching the given colors, prioritizing exact matches then family matches.
 * Returns one unique product per color, avoiding duplicates across requests. */
export function getRetailerProductsForColors(
  colors: string[],
  audience: StyleAudience
): Array<RetailerProduct & { requestedColor: string; colorLabel: string }> {
  const audienceProducts = RETAILER_PRODUCTS.filter((product) => product.audience === audience);
  const seenProductKeys = new Set<string>();
  const uniqueColors = Array.from(new Set(colors.map((color) => color.toLowerCase())));

  return uniqueColors.flatMap((normalizedColor) => {
    const exactMatches = audienceProducts.filter((product) => product.color === normalizedColor);
    const family = normalizeColorFamily(normalizedColor);
    const familyMatches = audienceProducts.filter(
      (product) => normalizeColorFamily(product.color) === family
    );
    const candidateGroups = [exactMatches, familyMatches];

    for (const candidates of candidateGroups) {
      const selectedProduct = candidates.find(
        (product) => !seenProductKeys.has(getProductKey(product))
      );

      if (selectedProduct) {
        seenProductKeys.add(getProductKey(selectedProduct));

        return [
          {
            ...selectedProduct,
            requestedColor: normalizedColor,
            colorLabel: selectedProduct.color,
          },
        ];
      }
    }

    return [];
  });
}
