import express from 'express';
import cors from 'cors';
import { logger } from './lib/logger.js';
import { CATEGORIES, filterProducts, getProductBySlug } from './services/catalog.js';
import adminRouter from './routes/admin.js';
import checkoutRouter from './routes/checkout.js';
import supportRouter from './routes/support.js';
import notificationsRouter from './routes/notifications.js';
import operationsRouter from './routes/operations.js';
import paymentsRouter from './routes/payments.js';

const app = express();
const PORT = process.env.API_PORT || 4000;

app.use(cors({ origin: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000', credentials: true }));
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'pakshi-express-backend', timestamp: new Date().toISOString() });
});

app.get('/api/categories', (_req, res) => {
  res.json({ categories: CATEGORIES });
});

app.get('/api/products', (req, res) => {
  const { category, search, minPrice, maxPrice, inStock, sort } = req.query;
  const products = filterProducts({
    category,
    search,
    minPrice,
    maxPrice,
    inStockOnly: inStock === 'true',
    sort,
  });
  res.json({ products, total: products.length });
});

app.get('/api/products/:slug', (req, res) => {
  const product = getProductBySlug(req.params.slug);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  return res.json({ product });
});

app.use('/api/admin', adminRouter);
app.use('/api/checkout', checkoutRouter);
app.use('/api/support', supportRouter);
app.use('/api/notifications', notificationsRouter);
app.use('/api/operations', operationsRouter);
app.use('/api/payments', paymentsRouter);

app.use((err, _req, res, _next) => {
  logger.error('Express server error', { message: err.message });
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    logger.info(`Pakshi Express backend running on http://localhost:${PORT}`);
  });
}

export default app;
