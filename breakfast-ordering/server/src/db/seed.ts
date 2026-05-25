import bcrypt from 'bcryptjs';
import { getDb } from './index';

const products = [
  { name: '鲜肉大包', category: 'staple', price: 2.5, image: '🥟', description: '皮薄馅大，鲜嫩多汁', isPopular: 1, isAvailable: 1 },
  { name: '油条', category: 'staple', price: 1.5, image: '🥖', description: '金黄酥脆，现炸现卖', isPopular: 1, isAvailable: 1 },
  { name: '三明治', category: 'staple', price: 8.0, image: '🥪', description: '火腿鸡蛋三明治，营养均衡', isPopular: 0, isAvailable: 1 },
  { name: '煎饼果子', category: 'staple', price: 7.0, image: '🥞', description: '传统煎饼，薄脆可口', isPopular: 1, isAvailable: 1 },
  { name: '豆浆', category: 'drink', price: 3.0, image: '🥛', description: '现磨豆浆，香浓醇厚', isPopular: 1, isAvailable: 1 },
  { name: '咖啡', category: 'drink', price: 12.0, image: '☕', description: '现磨咖啡，提神醒脑', isPopular: 0, isAvailable: 1 },
  { name: '牛奶', category: 'drink', price: 5.0, image: '🍼', description: '鲜牛奶，补钙健康', isPopular: 0, isAvailable: 1 },
  { name: '茶叶蛋', category: 'snack', price: 2.0, image: '🥚', description: '卤汁入味，香气四溢', isPopular: 1, isAvailable: 1 },
  { name: '水果沙拉', category: 'snack', price: 10.0, image: '🥗', description: '新鲜水果，健康美味', isPopular: 0, isAvailable: 1 },
  { name: '油条豆浆套餐', category: 'combo', price: 4.0, image: '🎯', description: '油条+豆浆，经典早餐组合', isPopular: 1, isAvailable: 1 },
  { name: '元气早餐套餐', category: 'combo', price: 15.0, image: '💪', description: '包子+油条+豆浆+茶叶蛋，元气满满', isPopular: 1, isAvailable: 1 },
  { name: '营养三明治套餐', category: 'combo', price: 18.0, image: '🌯', description: '三明治+牛奶+水果沙拉，营养全面', isPopular: 0, isAvailable: 1 },
];

export async function seed() {
  const db = await getDb();

  const existing = db.prepare('SELECT COUNT(*) as cnt FROM products').get() as any;
  if (existing && existing.cnt > 0) {
    console.log('Database already seeded, skipping.');
    return;
  }

  console.log('Seeding database...');

  for (const p of products) {
    db.prepare(
      'INSERT INTO products (name, category, price, image, description, isPopular, isAvailable) VALUES (?, ?, ?, ?, ?, ?, ?)'
    ).run(p.name, p.category, p.price, p.image, p.description, p.isPopular, p.isAvailable);
  }
  console.log(`Inserted ${products.length} products.`);

  const adminHash = bcrypt.hashSync('admin123', 10);
  db.prepare('INSERT INTO users (username, password, role) VALUES (?, ?, ?)').run('admin', adminHash, 'admin');
  console.log('Admin user created (admin / admin123).');

  console.log('Seed complete.');
}
