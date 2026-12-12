import express from 'express';
import { db } from '../lib/db.js';
import { requireAuth, requirePermission } from '../middleware/auth.js';
import {
  campaignSchema,
  categorySchema,
  couponSchema,
  getDashboardOverview,
  productSchema,
} from '../services/adminStore.js';

const router = express.Router();

router.use(requireAuth, requirePermission('admin:access'));

router.get('/overview', async (_req, res, next) => {
  try {
    const overview = await getDashboardOverview();
    res.json(overview);
  } catch (err) {
    next(err);
  }
});

// Categories CRUD
router.get('/categories', async (_req, res, next) => {
  try {
    const categories = await db.category.findMany({ orderBy: { sortOrder: 'asc' } });
    res.json({ categories });
  } catch (err) {
    next(err);
  }
});

router.post('/categories', requirePermission('products:write'), async (req, res, next) => {
  try {
    const data = categorySchema.parse(req.body);
    const category = await db.category.create({ data });
    res.status(201).json({ category });
  } catch (err) {
    next(err);
  }
});

router.delete('/categories/:id', requirePermission('products:write'), async (req, res, next) => {
  try {
    await db.category.delete({ where: { id: req.params.id } });
    res.json({ deleted: true });
  } catch (err) {
    next(err);
  }
});

// Products CRUD
router.get('/products', async (_req, res, next) => {
  try {
    const products = await db.product.findMany({
      include: { category: true, variants: { include: { inventory: true } }, images: true },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ products });
  } catch (err) {
    next(err);
  }
});

router.post('/products', requirePermission('products:write'), async (req, res, next) => {
  try {
    const data = productSchema.parse(req.body);
    const product = await db.product.create({
      data: {
        ...data,
        variants: {
          create: {
            name: 'Default',
            sku: `${data.sku}-DEF`,
            inventory: { create: { quantity: 0 } },
          },
        },
      },
    });
    await db.auditLog.create({
      data: { actorId: req.user.id, action: 'CREATE_PRODUCT', entity: 'Product', entityId: product.id },
    });
    res.status(201).json({ product });
  } catch (err) {
    next(err);
  }
});

// Inventory Adjustment (atomic transaction)
router.post('/inventory/adjust', requirePermission('products:write'), async (req, res, next) => {
  try {
    const { variantId, delta, reason } = req.body;
    if (!variantId || typeof delta !== 'number' || !reason) {
      return res.status(400).json({ error: 'variantId, numeric delta, and reason are required' });
    }
    const updated = await db.$transaction(async (tx) => {
      const inv = await tx.inventory.findUnique({ where: { variantId } });
      if (!inv) throw Object.assign(new Error('Inventory not found'), { status: 404 });
      const nextQty = inv.quantity + delta;
      if (nextQty < 0) throw Object.assign(new Error('Stock cannot be negative'), { status: 400 });

      const resInv = await tx.inventory.update({
        where: { id: inv.id },
        data: { quantity: nextQty },
      });
      await tx.inventoryMovement.create({
        data: { inventoryId: inv.id, delta, reason, actorId: req.user.id },
      });
      return resInv;
    });
    return res.json({ inventory: updated });
  } catch (err) {
    return next(err);
  }
});

// Coupons CRUD
router.get('/coupons', async (_req, res, next) => {
  try {
    const coupons = await db.coupon.findMany({ orderBy: { createdAt: 'desc' } });
    res.json({ coupons });
  } catch (err) {
    next(err);
  }
});

router.post('/coupons', requirePermission('campaigns:write'), async (req, res, next) => {
  try {
    const data = couponSchema.parse(req.body);
    const coupon = await db.coupon.create({ data });
    res.status(201).json({ coupon });
  } catch (err) {
    next(err);
  }
});

// Orders Management
router.get('/orders', async (_req, res, next) => {
  try {
    const orders = await db.order.findMany({
      include: { items: true, payments: true, shipments: true },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ orders });
  } catch (err) {
    next(err);
  }
});

router.patch('/orders/:id/status', requirePermission('orders:write'), async (req, res, next) => {
  try {
    const { status, note } = req.body;
    const order = await db.$transaction(async (tx) => {
      const updated = await tx.order.update({
        where: { id: req.params.id },
        data: { status },
      });
      await tx.orderStatusHistory.create({
        data: { orderId: updated.id, status, note, actorId: req.user.id },
      });
      return updated;
    });
    res.json({ order });
  } catch (err) {
    next(err);
  }
});

// Customers
router.get('/customers', async (_req, res, next) => {
  try {
    const customers = await db.user.findMany({
      where: { role: 'CUSTOMER' },
      select: { id: true, name: true, email: true, phone: true, isActive: true, createdAt: true },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ customers });
  } catch (err) {
    next(err);
  }
});

// Campaigns
router.get('/campaigns', async (_req, res, next) => {
  try {
    const campaigns = await db.campaign.findMany({
      include: { assets: true, rules: true },
      orderBy: [{ priority: 'desc' }, { startsAt: 'desc' }],
    });
    res.json({ campaigns });
  } catch (err) {
    next(err);
  }
});

router.post('/campaigns', requirePermission('campaigns:write'), async (req, res, next) => {
  try {
    const data = campaignSchema.parse(req.body);
    const campaign = await db.campaign.create({
      data: {
        ...data,
        startsAt: new Date(data.startsAt),
        endsAt: new Date(data.endsAt),
      },
    });
    await db.auditLog.create({
      data: { actorId: req.user.id, action: 'CREATE_CAMPAIGN', entity: 'Campaign', entityId: campaign.id },
    });
    res.status(201).json({ campaign });
  } catch (err) {
    next(err);
  }
});

// Store Settings
router.get('/settings', async (_req, res, next) => {
  try {
    const settings = await db.storeSettings.findUnique({ where: { id: 'default' } });
    res.json({ settings });
  } catch (err) {
    next(err);
  }
});

router.patch('/settings', requirePermission('settings:write'), async (req, res, next) => {
  try {
    const settings = await db.storeSettings.upsert({
      where: { id: 'default' },
      create: { id: 'default', ...req.body },
      update: req.body,
    });
    await db.auditLog.create({
      data: { actorId: req.user.id, action: 'UPDATE_SETTINGS', entity: 'StoreSettings', entityId: 'default' },
    });
    res.json({ settings });
  } catch (err) {
    next(err);
  }
});

export default router;
