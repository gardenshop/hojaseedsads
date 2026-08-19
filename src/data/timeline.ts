import {CATEGORY_ORDER, WINTER_PRODUCTS, WinterProduct} from './winter-products';

/**
 * Deterministic frame layout for HojaWinterTransformation90.
 * Computed once so Root.tsx (duration) and the composition (sequencing)
 * never drift out of sync.
 */

export const FPS = 30;
export const OPENING_FRAMES = 90; // ~3s
export const ENDING_FRAMES = 135; // ~4.5s
export const HERO_DURATION = 45; // 1.5s
export const NORMAL_DURATION = 32; // ~1.07s
export const CATEGORY_GAP = 14; // brief continuous-motion breathing room between chapters

export interface TimedProduct extends WinterProduct {
  from: number; // frame relative to the start of the product stream
  duration: number;
  isFirstInCategory: boolean;
  isLastInCategory: boolean;
}

function buildProductStream(): {items: TimedProduct[]; totalFrames: number} {
  let cursor = 0;
  const items: TimedProduct[] = [];

  CATEGORY_ORDER.forEach((category) => {
    const products = WINTER_PRODUCTS.filter((p) => p.category === category);
    products.forEach((product, index) => {
      const duration = product.hero ? HERO_DURATION : NORMAL_DURATION;
      items.push({
        ...product,
        from: cursor,
        duration,
        isFirstInCategory: index === 0,
        isLastInCategory: index === products.length - 1,
      });
      cursor += duration;
    });
    cursor += CATEGORY_GAP;
  });

  // Remove the trailing gap after the final category.
  cursor -= CATEGORY_GAP;

  return {items, totalFrames: cursor};
}

export const {items: PRODUCT_STREAM, totalFrames: PRODUCT_STREAM_FRAMES} = buildProductStream();

export const PRODUCTS_START = OPENING_FRAMES;
export const ENDING_START = PRODUCTS_START + PRODUCT_STREAM_FRAMES;
export const TOTAL_DURATION = ENDING_START + ENDING_FRAMES;

export const HERO_COUNT = WINTER_PRODUCTS.filter((p) => p.hero).length;
export const NORMAL_COUNT = WINTER_PRODUCTS.length - HERO_COUNT;
