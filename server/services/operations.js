import { z } from 'zod';

export const reviewSchema = z.object({
  productId: z.string().min(1),
  rating: z.number().int().min(1).max(5),
  title: z.string().min(2).max(120).optional(),
  comment: z.string().min(5).max(1000),
});

export const returnRequestSchema = z.object({
  orderId: z.string().min(1),
  reason: z.string().min(5).max(500),
  photos: z.array(z.string().url()).max(5).optional(),
});

export function isEligibleForReturn(deliveredAt, returnWindowDays = 7, now = new Date()) {
  if (!deliveredAt) return false;
  const delivered = new Date(deliveredAt);
  const diffMs = now.getTime() - delivered.getTime();
  const diffDays = diffMs / (1000 * 60 * 60 * 24);
  return diffDays >= 0 && diffDays <= returnWindowDays;
}

export function calculateReviewSummary(reviews = []) {
  const approved = reviews.filter((r) => r.isApproved !== false);
  if (!approved.length) {
    return { averageRating: 0, totalReviews: 0 };
  }
  const sum = approved.reduce((acc, r) => acc + r.rating, 0);
  return {
    averageRating: Math.round((sum / approved.length) * 10) / 10,
    totalReviews: approved.length,
  };
}

export const csvProductRowSchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  sku: z.string().min(2),
  categorySlug: z.string().min(2),
  sellingPrice: z.coerce.number().positive(),
  originalPrice: z.coerce.number().positive(),
  stock: z.coerce.number().int().min(0).default(0),
});
