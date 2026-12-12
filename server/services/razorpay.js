import crypto from 'crypto';
import Razorpay from 'razorpay';
import { logger } from '../lib/logger.js';

function getRazorpayClient() {
  if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
    return new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
  }
  return null;
}

export function verifyRazorpaySignature({
  razorpayOrderId,
  razorpayPaymentId,
  razorpaySignature,
  secret = process.env.RAZORPAY_KEY_SECRET,
}) {
  if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature || !secret) {
    return false;
  }
  const body = `${razorpayOrderId}|${razorpayPaymentId}`;
  const expected = crypto.createHmac('sha256', secret).update(body).digest('hex');
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(razorpaySignature));
}

export function verifyWebhookSignature({
  rawBody,
  signature,
  webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET,
}) {
  if (!rawBody || !signature || !webhookSecret) {
    return false;
  }
  const expected = crypto.createHmac('sha256', webhookSecret).update(rawBody).digest('hex');
  if (expected.length !== signature.length) return false;
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
}

export async function createRazorpayOrder({ amountInINR, receipt, notes = {} }) {
  const amountPaise = Math.round(Number(amountInINR) * 100);
  if (amountPaise <= 0) {
    throw new Error('Payment amount must be greater than zero');
  }

  const client = getRazorpayClient();
  if (!client) {
    logger.info('Razorpay in test/mock mode (API keys not configured)', { receipt, amountPaise });
    return {
      id: `order_mock_${Date.now()}`,
      amount: amountPaise,
      currency: 'INR',
      receipt,
      mocked: true,
    };
  }

  return client.orders.create({
    amount: amountPaise,
    currency: 'INR',
    receipt,
    notes,
  });
}

export async function issueRazorpayRefund({ paymentId, amountInINR, notes = {} }) {
  const client = getRazorpayClient();
  if (!client) {
    logger.info('Razorpay refund in test/mock mode', { paymentId, amountInINR });
    return {
      id: `rfnd_mock_${Date.now()}`,
      payment_id: paymentId,
      amount: Math.round(Number(amountInINR) * 100),
      status: 'processed',
      mocked: true,
    };
  }

  return client.payments.refund(paymentId, {
    amount: Math.round(Number(amountInINR) * 100),
    notes,
  });
}
