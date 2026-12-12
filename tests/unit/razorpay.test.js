import crypto from 'crypto';
import { describe, it, expect } from 'vitest';
import {
  verifyRazorpaySignature,
  verifyWebhookSignature,
  createRazorpayOrder,
} from '@server/services/razorpay';

describe('Razorpay Payment Integration', () => {
  it('verifies valid HMAC-SHA256 payment signatures and rejects tampered ones', () => {
    const secret = 'test_rzp_secret_123';
    const orderId = 'order_test_001';
    const paymentId = 'pay_test_001';
    const validSig = crypto
      .createHmac('sha256', secret)
      .update(`${orderId}|${paymentId}`)
      .digest('hex');

    expect(
      verifyRazorpaySignature({
        razorpayOrderId: orderId,
        razorpayPaymentId: paymentId,
        razorpaySignature: validSig,
        secret,
      })
    ).toBe(true);

    expect(
      verifyRazorpaySignature({
        razorpayOrderId: orderId,
        razorpayPaymentId: paymentId,
        razorpaySignature: '0'.repeat(64),
        secret,
      })
    ).toBe(false);
  });

  it('verifies Razorpay webhook signatures', () => {
    const webhookSecret = 'whsec_test_999';
    const rawBody = JSON.stringify({ event: 'payment.captured' });
    const sig = crypto.createHmac('sha256', webhookSecret).update(rawBody).digest('hex');

    expect(verifyWebhookSignature({ rawBody, signature: sig, webhookSecret })).toBe(true);
    expect(verifyWebhookSignature({ rawBody, signature: 'bad', webhookSecret })).toBe(false);
  });

  it('creates mock Razorpay order in paise when keys are absent and rejects <= 0', async () => {
    const order = await createRazorpayOrder({ amountInINR: 1299, receipt: 'PK-100' });
    expect(order.amount).toBe(129900);
    expect(order.currency).toBe('INR');
    await expect(createRazorpayOrder({ amountInINR: 0, receipt: 'PK-0' })).rejects.toThrow();
  });
});
