import { z } from 'zod';
import { db } from '../lib/db.js';
import { logger } from '../lib/logger.js';

export const productSchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  description: z.string().min(5),
  categoryId: z.string().min(1),
  sellingPrice: z.number().positive(),
  originalPrice: z.number().positive(),
  sku: z.string().min(2),
  isVisible: z.boolean().optional().default(true),
  isFeatured: z.boolean().optional().default(false),
  weightGrams: z.number().int().positive().optional().default(50),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
});

export const categorySchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  description: z.string().optional(),
  sortOrder: z.number().int().optional().default(0),
  isActive: z.boolean().optional().default(true),
});

export const couponSchema = z.object({
  code: z.string().min(3).transform((s) => s.toUpperCase().trim()),
  description: z.string().optional(),
  discountType: z.enum(['PERCENTAGE', 'FIXED']),
  discountValue: z.number().positive(),
  minOrderValue: z.number().min(0).optional().default(0),
  maxDiscount: z.number().positive().nullable().optional(),
  usageLimit: z.number().int().positive().nullable().optional(),
  perCustomerLimit: z.number().int().positive().optional().default(1),
  expiresAt: z.string().datetime().nullable().optional(),
  isActive: z.boolean().optional().default(true),
});

export const campaignSchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  description: z.string().optional(),
  status: z.enum(['DRAFT', 'SCHEDULED', 'ACTIVE', 'PAUSED', 'ARCHIVED']).optional().default('DRAFT'),
  priority: z.number().int().optional().default(0),
  startsAt: z.string().datetime(),
  endsAt: z.string().datetime(),
  timezone: z.string().optional().default('Asia/Kolkata'),
  announcementBar: z.string().optional(),
  headline: z.string().optional(),
  subtitle: z.string().optional(),
  ctaText: z.string().optional(),
  ctaUrl: z.string().optional(),
  allowStacking: z.boolean().optional().default(false),
});

export async function getDashboardOverview() {
  if (!process.env.DATABASE_URL) {
    return {
      dbConnected: false,
      metrics: {
        totalRevenue: 0,
        totalOrders: 0,
        totalCustomers: 0,
        totalProducts: 0,
        pendingOrders: 0,
        processingOrders: 0,
        shippedOrders: 0,
        deliveredOrders: 0,
        cancelledOrders: 0,
      },
      lowStockProducts: [],
      recentOrders: [],
    };
  }

  try {
    const [
      revenueAgg,
      totalOrders,
      totalCustomers,
      totalProducts,
      statusGroups,
      recentOrders,
      lowStock,
    ] = await Promise.all([
      db.order.aggregate({
        where: { paymentStatus: 'PAID' },
        _sum: { grandTotal: true },
      }),
      db.order.count(),
      db.user.count({ where: { role: 'CUSTOMER' } }),
      db.product.count(),
      db.order.groupBy({ by: ['status'], _count: { status: true } }),
      db.order.findMany({
        take: 10,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          orderNumber: true,
          customerName: true,
          grandTotal: true,
          status: true,
          paymentStatus: true,
          createdAt: true,
        },
      }),
      db.inventory.findMany({
        where: { quantity: { lte: 5 } },
        take: 10,
        include: {
          variant: {
            include: { product: { select: { name: true, sku: true } } },
          },
        },
      }),
    ]);

    const statusMap = Object.fromEntries(
      statusGroups.map((g) => [g.status, g._count.status])
    );

    return {
      dbConnected: true,
      metrics: {
        totalRevenue: Number(revenueAgg._sum.grandTotal || 0),
        totalOrders,
        totalCustomers,
        totalProducts,
        pendingOrders: statusMap.PENDING_PAYMENT || 0,
        processingOrders: statusMap.PROCESSING || 0,
        shippedOrders: statusMap.SHIPPED || 0,
        deliveredOrders: statusMap.DELIVERED || 0,
        cancelledOrders: statusMap.CANCELLED || 0,
      },
      lowStockProducts: lowStock.map((inv) => ({
        id: inv.id,
        sku: inv.variant.sku,
        productName: inv.variant.product.name,
        variantName: inv.variant.name,
        quantity: inv.quantity,
      })),
      recentOrders,
    };
  } catch (err) {
    logger.error('Failed to fetch dashboard overview', { message: err.message });
    throw err;
  }
}
