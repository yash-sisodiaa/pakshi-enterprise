import { describe, it, expect } from 'vitest';
import { filterProducts, getProductBySlug, getDiscountPercent } from '@/services/catalog';

describe('Catalog Service', () => {
  it('filters products by category and search query', () => {
    const earrings = filterProducts({ category: 'earrings' });
    expect(earrings.length).toBeGreaterThan(0);
    expect(earrings.every((p) => p.categorySlug === 'earrings')).toBe(true);

    const kundan = filterProducts({ search: 'kundan' });
    expect(kundan.length).toBeGreaterThan(0);
  });

  it('sorts products by price ascending and descending', () => {
    const asc = filterProducts({ sort: 'price-asc' });
    for (let i = 1; i < asc.length; i++) {
      expect(asc[i].sellingPrice).toBeGreaterThanOrEqual(asc[i - 1].sellingPrice);
    }

    const desc = filterProducts({ sort: 'price-desc' });
    for (let i = 1; i < desc.length; i++) {
      expect(desc[i].sellingPrice).toBeLessThanOrEqual(desc[i - 1].sellingPrice);
    }
  });

  it('filters out-of-stock products when inStockOnly is true', () => {
    const available = filterProducts({ inStockOnly: true });
    expect(available.every((p) => p.inStock && p.stock > 0)).toBe(true);
  });

  it('retrieves product by slug and calculates discount percentage', () => {
    const product = getProductBySlug('aaradhya-kundan-chandbali-earrings');
    expect(product).not.toBeNull();
    expect(getDiscountPercent(1299, 1899)).toBe(32);
    expect(getDiscountPercent(1000, 1000)).toBe(0);
  });
});
