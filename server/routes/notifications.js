import express from 'express';
import { requireAuth, requirePermission } from '../middleware/auth.js';
import { renderEmailTemplate } from '../services/emailTemplates.js';
import { savePushSubscription, sendTransactionalEmail } from '../services/notifications.js';

const router = express.Router();

router.get('/vapid-public-key', (_req, res) => {
  res.json({ publicKey: process.env.VAPID_PUBLIC_KEY || null });
});

router.post('/subscribe', (req, res, next) => {
  try {
    const result = savePushSubscription(req.body);
    res.status(201).json({ subscribed: true, ...result });
  } catch (err) {
    err.status = 400;
    next(err);
  }
});

router.get('/templates/:name', requireAuth, requirePermission('admin:access'), (req, res, next) => {
  try {
    const rendered = renderEmailTemplate(req.params.name, req.query);
    res.json(rendered);
  } catch (err) {
    err.status = 404;
    next(err);
  }
});

router.post('/test-email', requireAuth, requirePermission('admin:access'), async (req, res) => {
  const { to, template = 'welcome', data = {} } = req.body;
  if (!to) {
    return res.status(400).json({ error: 'Recipient email (to) is required' });
  }
  const result = await sendTransactionalEmail({ to, template, data, userId: req.user.id });
  return res.json(result);
});

export default router;
