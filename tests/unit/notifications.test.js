import { describe, it, expect, vi } from 'vitest';
import { renderEmailTemplate } from '@server/services/emailTemplates';
import { sendTransactionalEmail, savePushSubscription } from '@server/services/notifications';

describe('Email & Notification Service', () => {
  it('renders all required transactional email templates', () => {
    const orderMail = renderEmailTemplate('order_confirmation', {
      name: 'Ananya',
      orderNumber: 'PK-1001',
      grandTotal: 1299,
    });
    expect(orderMail.subject).toContain('PK-1001');
    expect(orderMail.html).toContain('Ananya');

    const shippedMail = renderEmailTemplate('order_shipped', {
      orderNumber: 'PK-1001',
      awbCode: 'DEL123456',
      courierName: 'Delhivery',
    });
    expect(shippedMail.html).toContain('DEL123456');
    expect(shippedMail.html).toContain('Delhivery');
  });

  it('runs in mock mode when SMTP is unconfigured and handles failures non-blockingly', async () => {
    const mockRes = await sendTransactionalEmail({
      to: 'customer@example.com',
      template: 'welcome',
      data: { name: 'Rhea' },
    });
    expect(mockRes.status).toBe('MOCKED');

    const failingTransporter = {
      sendMail: vi.fn().mockRejectedValue(new Error('SMTP connection timeout')),
    };
    const failRes = await sendTransactionalEmail({
      to: 'customer@example.com',
      template: 'payment_failed',
      data: { orderNumber: 'PK-1002' },
      transporterOverride: failingTransporter,
    });
    expect(failRes.status).toBe('FAILED');
    expect(failRes.error).toContain('SMTP connection timeout');
  });

  it('stores valid browser push subscriptions', () => {
    const res = savePushSubscription({ endpoint: 'https://fcm.googleapis.com/test-sub-1' });
    expect(res.count).toBeGreaterThanOrEqual(1);
    expect(() => savePushSubscription({})).toThrow();
  });
});
