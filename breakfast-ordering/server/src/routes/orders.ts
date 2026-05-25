import { Router, Response } from 'express';
import db from '../db';
import { AuthRequest, requireAuth, requireAdmin } from '../middleware/auth';

const router = Router();

router.post('/', requireAuth, (req: AuthRequest, res: Response) => {
  const { items, pickupMethod, note } = req.body;
  if (!items || !Array.isArray(items) || items.length === 0) {
    res.status(400).json({ error: '请至少选择一件餐品' });
    return;
  }
  if (!pickupMethod || !['dine-in', 'takeaway'].includes(pickupMethod)) {
    res.status(400).json({ error: '请选择取餐方式' });
    return;
  }

  let totalPrice = 0;
  for (const item of items) {
    const product = db.prepare('SELECT price FROM products WHERE id = ?').get(item.productId) as any;
    if (!product) {
      res.status(400).json({ error: `餐品 ${item.name} 不存在` });
      return;
    }
    totalPrice += product.price * item.quantity;
  }

  const result = db.prepare(
    'INSERT INTO orders (userId, items, totalPrice, pickupMethod, note) VALUES (?, ?, ?, ?, ?)'
  ).run(req.userId, JSON.stringify(items), Math.round(totalPrice * 100) / 100, pickupMethod, note || '');

  res.json({ id: result.lastInsertRowid, totalPrice: Math.round(totalPrice * 100) / 100 });
});

router.get('/', requireAuth, (req: AuthRequest, res: Response) => {
  const orders = db.prepare(
    'SELECT * FROM orders WHERE userId = ? ORDER BY createdAt DESC'
  ).all(req.userId);
  res.json((orders as any[]).map(o => ({ ...o, items: JSON.parse(o.items) })));
});

router.get('/admin', requireAuth, requireAdmin, (_req: AuthRequest, res: Response) => {
  const orders = db.prepare(
    `SELECT o.*, u.username FROM orders o
     JOIN users u ON o.userId = u.id
     ORDER BY o.createdAt DESC`
  ).all();
  res.json((orders as any[]).map(o => ({ ...o, items: JSON.parse(o.items) })));
});

router.patch('/:id/status', requireAuth, requireAdmin, (req: AuthRequest, res: Response) => {
  const { status } = req.body;
  if (!status || !['pending', 'preparing', 'completed'].includes(status)) {
    res.status(400).json({ error: '无效的订单状态' });
    return;
  }

  const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(req.params.id);
  if (!order) {
    res.status(404).json({ error: '订单不存在' });
    return;
  }

  db.prepare('UPDATE orders SET status = ? WHERE id = ?').run(status, req.params.id);
  res.json({ success: true });
});

export default router;
