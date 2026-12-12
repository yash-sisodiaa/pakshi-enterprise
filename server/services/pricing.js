import { z } from 'zod';
import { SAMPLE_PRODUCTS } from './catalog.js';

export const addressSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().regex(/^[6-9][0-9]{9}$/, 'Valid 10-digit Indian mobile number required'),
  line1: z.string().min(5, 'Shipping address is required'),
  line2: z.string().optional(),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  pincode: z.string().regex(/^[1-9][0-9]{5}$/, 'Valid 6-digit Indian PIN code required'),
});

const DEFAULT_SETTINGS = {
  freeShippingThreshold: 999,
  defaultShippingFee: 79,
  gstRatePercent: 3,
};

export function roundINR(amount) {
  return Math.round((Number(amount) + Number.EPSILON) * 100) / 100;
}

export function validateCoupon(coupon, subtotal, now = new Date(), userUsageCount = 0) {
  if (!coupon || !coupon.isActive) {
    return { valid: false, reason: 'Coupon is inactive or does not exist' };
  }
  if (coupon.startsAt && new Date(coupon.startsAt) > now) {
    return { valid: false, reason: 'Coupon is not active yet' };
  }
  if (coupon.expiresAt && new Date(coupon.expiresAt) < now) {
    return { valid: false, reason: 'Coupon has expired' };
  }
  if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
    return { valid: false, reason: 'Coupon usage limit reached' };
  }
  if (coupon.perCustomerLimit && userUsageCount >= coupon.perCustomerLimit) {
    return { valid: false, reason: 'Per-customer coupon limit reached' };
  }
  const minOrder = Number(coupon.minOrderValue || 0);
  if (subtotal < minOrder) {
    return { valid: false, reason: `Minimum order of ₹${minOrder} required` };
  }

  let discount = 0;
  if (coupon.discountType === 'PERCENTAGE') {
    discount = (subtotal * Number(coupon.discountValue)) / 100;
    if (coupon.maxDiscount) {
      discount = Math.min(discount, Number(coupon.maxDiscount));
    }
  } else {
    discount = Number(coupon.discountValue);
  }

  discount = Math.min(roundINR(discount), subtotal);
  return { valid: true, discount };
}

export function calculateOrderTotals({
  items = [],
  coupon = null,
  userUsageCount = 0,
  settings = DEFAULT_SETTINGS,
  productLookup = SAMPLE_PRODUCTS,
}) {
  if (!items.length) {
    throw new Error('Cart is empty');
  }

  let subtotal = 0;
  const lineItems = items.map((item) => {
    const product = productLookup.find((p) => p.id === item.productId);
    if (!product) {
      throw new Error(`Product not found: ${item.productId}`);
    }
    if (!product.inStock || product.stock < item.quantity) {
      throw new Error(`Insufficient stock for ${product.name}`);
    }
    const qty = Math.max(1, Math.floor(Number(item.quantity)));
    const unitPrice = Number(product.sellingPrice);
    const lineTotal = roundINR(unitPrice * qty);
    subtotal = roundINR(subtotal + lineTotal);

    return {
      productId: product.id,
      productName: product.name,
      variantId: item.variantId || null,
      variantName: item.variantName || null,
      sku: product.sku,
      unitPrice,
      quantity: qty,
      lineTotal,
    };
  });

  let discountTotal = 0;
  let couponError = null;
  if (coupon) {
    const check = validateCoupon(coupon, subtotal, new Date(), userUsageCount);
    if (check.valid) {
      discountTotal = check.discount;
    } else {
      couponError = check.reason;
    }
  }

  const discountedSubtotal = roundINR(Math.max(0, subtotal - discountTotal));
  const freeThreshold = Number(settings.freeShippingThreshold ?? 999);
  const shippingFee = Number(settings.defaultShippingFee ?? 79);
  const shippingTotal = discountedSubtotal >= freeThreshold ? 0 : shippingFee;

  const gstRate = Number(settings.gstRatePercent ?? 3);
  const taxTotal = roundINR((discountedSubtotal * gstRate) / 100);
  const grandTotal = roundINR(discountedSubtotal + shippingTotal + taxTotal);

  return {
    lineItems,
    subtotal,
    discountTotal,
    couponError,
    shippingTotal,
    taxTotal,
    grandTotal,
    currency: 'INR',
  };
}
