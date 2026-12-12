import { describe, it, expect } from 'vitest';
import { addressSchema, calculateOrderTotals, validateCoupon } from '@server/services/pricing';

describe('Pricing & Checkout Validation', () => {
  it('calculates subtotal, free shipping above ₹999, and 3% GST accurately', () => {
    const totals = calculateOrderTotals({
      items: [{ productId: 'prod-1', quantity: 1 }], // ₹1299
    });
    expect(totals.subtotal).toBe(1299);
    expect(totals.shippingTotal).toBe(0);
    expect(totals.taxTotal).toBe(38.97);
    expect(totals.grandTotal).toBe(1337.97);
  });

  it('charges ₹79 shipping below ₹999 threshold', () => {
    const totals = calculateOrderTotals({
      items: [{ productId: 'prod-3', quantity: 1 }], // ₹699
    });
    expect(totals.subtotal).toBe(699);
    expect(totals.shippingTotal).toBe(79);
  });

  it('enforces coupon min order, max cap, and expiry', () => {
    const coupon = {
      code: 'PAKSHI10',
      discountType: 'PERCENTAGE',
      discountValue: 10,
      minOrderValue: 999,
      maxDiscount: 200,
      isActive: true,
    };
    expect(validateCoupon(coupon, 500).valid).toBe(false);
    expect(validateCoupon(coupon, 3000).discount).toBe(200);
    expect(validateCoupon({ ...coupon, expiresAt: '2020-01-01T00:00:00Z' }, 2000).valid).toBe(false);
  });

  it('validates Indian shipping address and 6-digit PIN code', () => {
    const valid = addressSchema.parse({
      fullName: 'Ananya Sharma',
      email: 'ananya@example.com',
      phone: '9876543210',
      line1: '12 MG Road, Johari Bazaar',
      city: 'Jaipur',
      state: 'Rajasthan',
      pincode: '302003',
    });
    expect(valid.pincode).toBe('302003');
    expect(() =>
      addressSchema.parse({ ...valid, pincode: '000123' })
    ).toThrow();
  });
});
