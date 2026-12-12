import express from 'express';
import { requireAuth, requirePermission } from '../middleware/auth.js';
import {
  calculateReviewSummary,
  isEligibleForReturn,
  returnRequestSchema,
  reviewSchema,
} from '../services/operations.js';

const router = express.Router();

const inMemoryReviews = [];
const inMemoryReturns = [];

router.get('/reviews/:productId', (req, res) => {
  const reviews = inMemoryReviews.filter(
    (r) => r.productId === req.params.productId && r.isApproved
  );
  res.json({
    summary: calculateReviewSummary(reviews),
    reviews,
  });
});

router.post('/reviews', requireAuth, (req, res, next) => {
  try {
    const data = reviewSchema.parse(req.body);
    const duplicate = inMemoryReviews.find(
      (r) => r.productId === data.productId && r.userId === req.user.id
    );
    if (duplicate) {
      return res.status(409).json({ error: 'You have already reviewed this product.' });
    }
    const review = {
      id: `rev-${Date.now()}`,
      ...data,
      userId: req.user.id,
      userName: req.user.name || 'Verified Customer',
      isVerifiedPurchase: true,
      isApproved: true,
      adminReply: null,
      createdAt: new Date().toISOString(),
    };
    inMemoryReviews.unshift(review);
    return res.status(201).json({ review });
  } catch (err) {
    err.status = 400;
    return next(err);
  }
});

router.patch('/reviews/:id', requireAuth, requirePermission('products:write'), (req, res) => {
  const review = inMemoryReviews.find((r) => r.id === req.params.id);
  if (!review) {
    return res.status(404).json({ error: 'Review not found' });
  }
  if (typeof req.body.isApproved === 'boolean') {
    review.isApproved = req.body.isApproved;
  }
  if (typeof req.body.adminReply === 'string') {
    review.adminReply = req.body.adminReply;
  }
  return res.json({ review });
});

router.post('/returns', requireAuth, (req, res, next) => {
  try {
    const data = returnRequestSchema.parse(req.body);
    if (req.body.deliveredAt && !isEligibleForReturn(req.body.deliveredAt)) {
      return res.status(400).json({ error: 'Return window (7 days) has expired.' });
    }
    const request = {
      id: `ret-${Date.now()}`,
      ...data,
      userId: req.user.id,
      status: 'REQUESTED',
      createdAt: new Date().toISOString(),
    };
    inMemoryReturns.unshift(request);
    return res.status(201).json({ returnRequest: request });
  } catch (err) {
    err.status = 400;
    return next(err);
  }
});

router.patch('/returns/:id', requireAuth, requirePermission('orders:write'), (req, res) => {
  const ret = inMemoryReturns.find((r) => r.id === req.params.id);
  if (!ret) {
    return res.status(404).json({ error: 'Return request not found' });
  }
  ret.status = req.body.status || ret.status;
  ret.adminNotes = req.body.adminNotes || ret.adminNotes;
  return res.json({ returnRequest: ret });
});

export default router;
