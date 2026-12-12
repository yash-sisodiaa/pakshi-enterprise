import express from 'express';
import { requireAuth, requirePermission } from '../middleware/auth.js';
import { logger } from '../lib/logger.js';
import {
  createRazorpayOrder,
  issueRazorpayRefund,
  verifyRazorpaySignature,
  verifyWebhookSignature,
} from '../services/razorpay.js';

const router = express.Router();

// Track processed webhook event IDs for idempotency
const processedWebhookEvents = new Set();
const paymentRecords = new Map();

router.post('/create-order', requireAuth, async (req, res, next) => {
  try {
    const { orderNumber, amount } = req.body;
    if (!orderNumber || !amount || Number(amount) <= 0) {
      return res.status(400).json({ error: 'Valid orderNumber and positive amount are required' });
    }
    const rzpOrder = await createRazorpayOrder({
      amountInINR: Number(amount),
      receipt: orderNumber,
      notes: { userId: req.user.id },
    });
    paymentRecords.set(rzpOrder.id, {
      orderNumber,
      userId: req.user.id,
      amount: Number(amount),
      status: 'PENDING',
    });
    return res.status(201).json({
      razorpayOrder: rzpOrder,
      keyId: process.env.RAZORPAY_KEY_ID || null,
    });
  } catch (err) {
    return next(err);
  }
});

router.post('/verify', requireAuth, (req, res) => {
  const { razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body;
  const isValid = verifyRazorpaySignature({
    razorpayOrderId,
    razorpayPaymentId,
    razorpaySignature,
  });
  if (!isValid) {
    logger.warn('Razorpay signature verification failed', { razorpayOrderId });
    return res.status(400).json({ verified: false, error: 'Invalid payment signature' });
  }

  const record = paymentRecords.get(razorpayOrderId);
  if (record) {
    record.status = 'PAID';
    record.razorpayPaymentId = razorpayPaymentId;
  }
  return res.json({ verified: true, status: 'PAID' });
});

router.post('/webhook', express.raw({ type: 'application/json' }), (req, res) => {
  const signature = req.headers['x-razorpay-signature'];
  const rawBody = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);

  if (!verifyWebhookSignature({ rawBody, signature })) {
    return res.status(400).json({ error: 'Invalid webhook signature' });
  }

  const payload = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  const eventId = req.headers['x-razorpay-event-id'] || `${payload.event}:${payload.payload?.payment?.entity?.id}`;

  if (processedWebhookEvents.has(eventId)) {
    return res.json({ status: 'duplicate_ignored' });
  }
  processedWebhookEvents.add(eventId);

  logger.info('Razorpay webhook processed', { event: payload.event, eventId });
  return res.json({ status: 'processed' });
});

router.post('/refund', requireAuth, requirePermission('refunds:issue'), async (req, res, next) => {
  try {
    const { paymentId, amount, reason } = req.body;
    if (!paymentId || !amount || Number(amount) <= 0) {
      return res.status(400).json({ error: 'paymentId and positive amount are required' });
    }
    const refund = await issueRazorpayRefund({
      paymentId,
      amountInINR: Number(amount),
      notes: { reason: reason || 'Customer refund', actorId: req.user.id },
    });
    return res.status(201).json({ refund });
  } catch (err) {
    return next(err);
  }
});

export default router;
