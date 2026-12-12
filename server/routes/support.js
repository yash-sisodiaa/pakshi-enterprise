import express from 'express';
import { z } from 'zod';
import { logger } from '../lib/logger.js';

const router = express.Router();

const querySchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().regex(/^[6-9][0-9]{9}$/, 'Valid 10-digit mobile number required'),
  orderNumber: z.string().optional(),
  topic: z.enum(['Order Issue', 'Product Inquiry', 'Return / Refund', 'Bulk / Bridal', 'Other']),
  message: z.string().min(10, 'Please describe your query (min 10 characters)'),
});

router.post('/query', (req, res, next) => {
  try {
    const data = querySchema.parse(req.body);
    const ticketId = `PK-QRY-${Date.now().toString().slice(-6)}`;
    logger.info('Customer support query received', {
      ticketId,
      topic: data.topic,
      email: data.email,
      orderNumber: data.orderNumber || null,
    });
    res.status(201).json({
      ticketId,
      supportEmail: 'yashsisodia5062@gmail.com',
      supportPhone: '8979697810',
      message: 'Your query has been submitted. Our team will reach out shortly.',
    });
  } catch (err) {
    err.status = 400;
    next(err);
  }
});

export default router;
