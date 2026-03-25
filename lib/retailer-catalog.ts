import retailerCatalogJson from './retailer-catalog.json';
import { StyleAudience } from './types';

export type RetailerColorFamily =
  | 'red'
  | 'yellow'
  | 'green'
  | 'blue'
  | 'purple'
  | 'light'
  | 'beige'
  | 'dark';

export type RetailerProduct = {
  id: string;
  audience: StyleAudience;
  color: string;
  retailer: string;
  title: string;
  price: string;
  category: string;
  url: string;
  imageUrl: string;
  sponsored: boolean;
};

const RETAILER_PRODUCTS = retailerCatalogJson as RetailerProduct[];

function getProductKey(product: RetailerProduct): string {
  return [product.audience, product.retailer, product.title, product.url]
    .join('||')
    .toLowerCase();
}

export function normalizeColorFamily(color: string): RetailerColorFamily {
  const normalized = color.toLowerCase();

  if (
    normalized.includes('coral') ||
    normalized.includes('red') ||
    normalized.includes('papaya') ||
    normalized.includes('watermelon') ||
    normalized.includes('cranberry') ||
    normalized.includes('rust')
  ) {
    return 'red';
  }

  if (
    normalized.includes('yellow') ||
    normalized.includes('mustard') ||
    normalized.includes('gold') ||
    normalized.includes('marigold') ||
    normalized.includes('saffron') ||
    normalized.includes('turmeric')
  ) {
    return 'yellow';
  }

  if (
    normalized.includes('green') ||
    normalized.includes('olive') ||
    normalized.includes('jade') ||
    normalized.includes('emerald') ||
    normalized.includes('pine') ||
    normalized.includes('forest')
  ) {
    return 'green';
  }

  if (
    normalized.includes('blue') ||
    normalized.includes('teal') ||
    normalized.includes('navy') ||
    normalized.includes('cobalt') ||
    normalized.includes('sapphire') ||
    normalized.includes('periwinkle')
  ) {
    return 'blue';
  }

  if (
    normalized.includes('purple') ||
    normalized.includes('plum') ||
    normalized.includes('berry') ||
    normalized.includes('lavender') ||
    normalized.includes('lilac') ||
    normalized.includes('orchid') ||
    normalized.includes('amethyst') ||
    normalized.includes('magenta') ||
    normalized.includes('fuchsia') ||
    normalized.includes('mulberry') ||
    normalized.includes('aubergine')
  ) {
    return 'purple';
  }

  if (
    normalized.includes('white') ||
    normalized.includes('ivory') ||
    normalized.includes('cream') ||
    normalized.includes('oat') ||
    normalized.includes('ecru')
  ) {
    return 'light';
  }

  if (
    normalized.includes('beige') ||
    normalized.includes('camel') ||
    normalized.includes('taupe') ||
    normalized.includes('sand') ||
    normalized.includes('greige') ||
    normalized.includes('mushroom')
  ) {
    return 'beige';
  }

  return 'dark';
}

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
