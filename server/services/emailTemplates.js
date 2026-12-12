function wrapLayout(title, bodyHtml) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
</head>
<body style="margin:0;padding:0;background-color:#faf8f5;font-family:Arial,sans-serif;color:#1e1e1e;">
  <table width="100%" cellpadding="0" cellspacing="0" style="padding:24px 12px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #e5dfd5;border-radius:12px;overflow:hidden;">
          <tr>
            <td style="background:#1e1e1e;padding:24px;text-align:center;">
              <h1 style="margin:0;color:#c9a96e;font-family:Georgia,serif;letter-spacing:4px;font-size:24px;text-transform:uppercase;">PAKSHI</h1>
              <p style="margin:4px 0 0;color:#faf8f5;font-size:11px;letter-spacing:2px;">FINE ARTIFICIAL JEWELLERY</p>
            </td>
          </tr>
          <tr>
            <td style="padding:32px 28px;font-size:14px;line-height:1.6;">
              ${bodyHtml}
            </td>
          </tr>
          <tr>
            <td style="background:#efeae2;padding:16px 28px;text-align:center;font-size:12px;color:#5c5852;">
              Need help? Email <a href="mailto:yashsisodia5062@gmail.com" style="color:#a8874c;">yashsisodia5062@gmail.com</a> or call +91 8979697810.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export const EMAIL_TEMPLATES = {
  welcome: ({ name = 'Customer' } = {}) => ({
    subject: 'Welcome to Pakshi Fine Jewellery',
    html: wrapLayout(
      'Welcome to Pakshi',
      `<h2 style="font-family:Georgia,serif;margin-top:0;">Namaste ${name},</h2>
       <p>Welcome to Pakshi. Your account is now active — explore our handcrafted 22K gold-plated kundan, polki, and demi-fine jewellery.</p>`
    ),
  }),

  password_reset: ({ name = 'Customer', resetUrl = '#' } = {}) => ({
    subject: 'Reset Your Pakshi Password',
    html: wrapLayout(
      'Password Reset',
      `<h2 style="font-family:Georgia,serif;margin-top:0;">Password Reset Request</h2>
       <p>Hi ${name}, click the button below to reset your password:</p>
       <p style="margin:24px 0;"><a href="${resetUrl}" style="background:#1e1e1e;color:#faf8f5;padding:12px 24px;text-decoration:none;border-radius:6px;">Reset Password</a></p>`
    ),
  }),

  order_confirmation: ({ name = 'Customer', orderNumber = 'PK-000', grandTotal = 0 } = {}) => ({
    subject: `Order Confirmed · #${orderNumber}`,
    html: wrapLayout(
      'Order Confirmed',
      `<h2 style="font-family:Georgia,serif;margin-top:0;">Thank you for your order, ${name}!</h2>
       <p>Your order <strong>#${orderNumber}</strong> for <strong>₹${Number(grandTotal).toLocaleString('en-IN')}</strong> has been confirmed.</p>`
    ),
  }),

  payment_successful: ({ orderNumber = 'PK-000', amount = 0 } = {}) => ({
    subject: `Payment Received · #${orderNumber}`,
    html: wrapLayout(
      'Payment Successful',
      `<h2 style="font-family:Georgia,serif;margin-top:0;">Payment Verified</h2>
       <p>We received your prepaid payment of <strong>₹${Number(amount).toLocaleString('en-IN')}</strong> for order <strong>#${orderNumber}</strong>.</p>`
    ),
  }),

  payment_failed: ({ orderNumber = 'PK-000', retryUrl = '#' } = {}) => ({
    subject: `Payment Failed · #${orderNumber}`,
    html: wrapLayout(
      'Payment Failed',
      `<h2 style="font-family:Georgia,serif;margin-top:0;">Payment Could Not Be Completed</h2>
       <p>Your payment for order <strong>#${orderNumber}</strong> did not go through. No amount was captured.</p>
       <p><a href="${retryUrl}" style="color:#a8874c;">Retry Payment</a></p>`
    ),
  }),

  order_processing: ({ orderNumber = 'PK-000' } = {}) => ({
    subject: `Order Being Prepared · #${orderNumber}`,
    html: wrapLayout(
      'Order Processing',
      `<h2 style="font-family:Georgia,serif;margin-top:0;">Crafting &amp; Quality Check</h2>
       <p>Your order <strong>#${orderNumber}</strong> is being carefully packed for dispatch.</p>`
    ),
  }),

  order_shipped: ({ orderNumber = 'PK-000', awbCode = 'N/A', courierName = 'Courier', trackingUrl = '#' } = {}) => ({
    subject: `Order Shipped · #${orderNumber}`,
    html: wrapLayout(
      'Order Shipped',
      `<h2 style="font-family:Georgia,serif;margin-top:0;">Your Pakshi Order Is On Its Way!</h2>
       <p>Order <strong>#${orderNumber}</strong> has been shipped via <strong>${courierName}</strong>.</p>
       <p>AWB / Tracking Code: <strong>${awbCode}</strong></p>
       <p><a href="${trackingUrl}" style="color:#a8874c;">Track Shipment</a></p>`
    ),
  }),

  order_delivered: ({ orderNumber = 'PK-000' } = {}) => ({
    subject: `Order Delivered · #${orderNumber}`,
    html: wrapLayout(
      'Order Delivered',
      `<h2 style="font-family:Georgia,serif;margin-top:0;">Delivered With Care</h2>
       <p>Your order <strong>#${orderNumber}</strong> has been delivered. We hope you love your Pakshi piece!</p>`
    ),
  }),

  refund_confirmation: ({ orderNumber = 'PK-000', amount = 0 } = {}) => ({
    subject: `Refund Initiated · #${orderNumber}`,
    html: wrapLayout(
      'Refund Confirmation',
      `<h2 style="font-family:Georgia,serif;margin-top:0;">Refund Processed</h2>
       <p>A refund of <strong>₹${Number(amount).toLocaleString('en-IN')}</strong> for order <strong>#${orderNumber}</strong> has been initiated to your original payment method.</p>`
    ),
  }),
};

export function renderEmailTemplate(templateName, data = {}) {
  const builder = EMAIL_TEMPLATES[templateName];
  if (!builder) {
    throw new Error(`Unknown email template: ${templateName}`);
  }
  return builder(data);
}
