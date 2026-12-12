import { describe, it, expect } from 'vitest';
import { productSchema, couponSchema, campaignSchema } from '@server/services/adminStore';

describe('Admin Validation Schemas', () => {
  it('validates product creation payload', () => {
    const valid = productSchema.parse({
      name: 'Kundan Jhumka',
      slug: 'kundan-jhumka',
      description: 'Handcrafted festive jhumka earrings',
      categoryId: 'cat-earrings',
      sellingPrice: 1299,
      originalPrice: 1699,
      sku: 'PK-EAR-099',
    });
    expect(valid.sellingPrice).toBe(1299);
    expect(() =>
      productSchema.parse({ name: 'A', slug: 'a', description: 'short', categoryId: '', sellingPrice: -10, originalPrice: 100, sku: '1' })
    ).toThrow();
  });

  it('normalizes coupon code to uppercase', () => {
    const coupon = couponSchema.parse({
      code: '  diwali15 ',
      discountType: 'PERCENTAGE',
      discountValue: 15,
    });
    expect(coupon.code).toBe('DIWALI15');
  });

  it('validates campaign scheduling with Asia/Kolkata default', () => {
    const camp = campaignSchema.parse({
      name: 'Diwali Sale',
      slug: 'diwali-sale',
      startsAt: '2026-10-20T00:00:00.000Z',
      endsAt: '2026-10-25T23:59:59.000Z',
    });
    expect(camp.timezone).toBe('Asia/Kolkata');
    expect(camp.allowStacking).toBe(false);
  });
});
