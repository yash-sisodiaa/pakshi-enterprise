import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import { addressSchema, calculateOrderTotals } from '../services/pricing.js';

const router = express.Router();

const DEMO_COUPONS = [
  {
    code: 'PAKSHI10',
    discountType: 'PERCENTAGE',
    discountValue: 10,
    minOrderValue: 999,
    maxDiscount: 500,
    perCustomerLimit: 2,
    usedCount: 0,
    isActive: true,
  },
];

// All checkout endpoints require authenticated customer (no guest checkout)
router.use(requireAuth);

router.post('/quote', (req, res, next) => {
  try {
    const { items, couponCode } = req.body;
    const coupon = couponCode
      ? DEMO_COUPONS.find((c) => c.code === couponCode.toUpperCase().trim()) || { isActive: false }
      : null;

    const quote = calculateOrderTotals({ items, coupon });
    res.json({ quote });
  } catch (err) {
    err.status = 400;
    next(err);
  }
});

router.post('/create-order', (req, res, next) => {
  try {
    const { items, couponCode, address, paymentMethod } = req.body;
    if (paymentMethod && paymentMethod.toUpperCase() === 'COD') {
      return res.status(400).json({ error: 'Cash on Delivery (COD) is not supported. Prepaid only.' });
    }

    const validAddress = addressSchema.parse(address);
    const coupon = couponCode
      ? DEMO_COUPONS.find((c) => c.code === couponCode.toUpperCase().trim()) || null
      : null;

    const totals = calculateOrderTotals({ items, coupon });

    return res.status(201).json({
      order: {
        orderNumber: `PK-${Date.now()}`,
        userId: req.user.id,
        status: 'PENDING_PAYMENT',
        paymentStatus: 'PENDING',
        shippingAddress: validAddress,
        ...totals,
      },
    });
  } catch (err) {
    err.status = 400;
    return next(err);
  }
});

export default router;
