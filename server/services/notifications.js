import nodemailer from 'nodemailer';
import webpush from 'web-push';
import { db } from '../lib/db.js';
import { logger } from '../lib/logger.js';
import { renderEmailTemplate } from './emailTemplates.js';

function createTransporter() {
  if (process.env.SMTP_USER && process.env.SMTP_PASS) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }
  return null;
}

if (process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY) {
  webpush.setVapidDetails(
    `mailto:${process.env.SUPPORT_EMAIL || 'yashsisodia5062@gmail.com'}`,
    process.env.VAPID_PUBLIC_KEY,
    process.env.VAPID_PRIVATE_KEY
  );
}

const pushSubscriptions = new Map();

export function savePushSubscription(sub) {
  if (!sub || !sub.endpoint) {
    throw new Error('Invalid push subscription');
  }
  pushSubscriptions.set(sub.endpoint, sub);
  return { count: pushSubscriptions.size };
}

export async function sendWebPushBroadcast({ title, body, url = '/' }) {
  if (!process.env.VAPID_PUBLIC_KEY || !process.env.VAPID_PRIVATE_KEY) {
    logger.info('Web Push in mock mode (VAPID keys not configured)', { title, subscribers: pushSubscriptions.size });
    return { sent: 0, mocked: true };
  }

  let sent = 0;
  for (const [endpoint, sub] of pushSubscriptions.entries()) {
    try {
      await webpush.sendNotification(sub, JSON.stringify({ title, body, url }));
      sent += 1;
    } catch (err) {
      logger.warn('Web Push delivery failed', { endpoint, message: err.message });
    }
  }
  return { sent, mocked: false };
}

export async function sendTransactionalEmail({
  to,
  template,
  data = {},
  userId = null,
  transporterOverride = null,
}) {
  const { subject, html } = renderEmailTemplate(template, data);
  const transporter = transporterOverride || createTransporter();

  let status = 'SENT';
  let errorMsg = null;

  try {
    if (!transporter) {
      status = 'MOCKED';
      logger.info('Email notification logged (SMTP not configured — mock mode)', {
        to,
        template,
        subject,
      });
    } else {
      await transporter.sendMail({
        from: process.env.SMTP_FROM || `"Pakshi Jewellery" <${process.env.SMTP_USER || 'yashsisodia5062@gmail.com'}>`,
        to,
        subject,
        html,
      });
      logger.info('Transactional email sent', { to, template, subject });
    }
  } catch (err) {
    status = 'FAILED';
    errorMsg = err.message;
    // Never throw — email failure must not break order processing
    logger.error('Transactional email failed (non-blocking)', {
      to,
      template,
      error: err.message,
    });
  }

  if (process.env.DATABASE_URL) {
    try {
      await db.notification.create({
        data: {
          userId,
          channel: 'EMAIL',
          recipient: to,
          subject,
          template,
          status,
          error: errorMsg,
        },
      });
    } catch (dbErr) {
      logger.warn('Could not persist notification log', { message: dbErr.message });
    }
  }

  return { status, subject, error: errorMsg };
}
