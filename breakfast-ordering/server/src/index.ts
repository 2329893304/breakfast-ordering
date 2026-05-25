import express from 'express';
import cors from 'cors';
import { getDb } from './db';
import { seed } from './db/seed';
import authRoutes from './routes/auth';
import productRoutes from './routes/products';
import orderRoutes from './routes/orders';

async function main() {
  // Initialize database before starting server
  await getDb();
  await seed();

  const app = express();
  const PORT = process.env.PORT || 3001;

  app.use(cors());
  app.use(express.json());

  app.use('/api/auth', authRoutes);
  app.use('/api/products', productRoutes);
  app.use('/api/orders', orderRoutes);

  app.get('/', (_req, res) => {
    res.json({ message: '🍳 元气早餐 API 服务器', frontend: 'http://localhost:5173', endpoints: ['/api/auth', '/api/products', '/api/orders'] });
  });

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.listen(PORT, () => {
    console.log(`🍳 元气早餐服务器运行在 http://localhost:${PORT}`);
  });
}

main().catch(err => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
