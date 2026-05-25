import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';

export default function HomePage() {
  const [popular, setPopular] = useState<Product[]>([]);

  useEffect(() => {
    api.getProducts().then(products => {
      setPopular((products as Product[]).filter(p => p.isPopular).slice(0, 6));
    }).catch(() => {});
  }, []);

  return (
    <div>
      {/* Hero 区域 */}
      <div className="text-center py-16 px-4">
        <div className="text-6xl mb-4">🍳</div>
        <h1 className="text-4xl font-bold text-gray-800 mb-3">元气早餐</h1>
        <p className="text-gray-500 text-lg mb-6">用一份温暖的早餐，开启元气满满的一天</p>
        <Link to="/menu" className="btn-primary inline-block text-lg px-10 py-3 rounded-full shadow-lg hover:shadow-xl">
          立即点餐
        </Link>
      </div>

      {/* 品类导航 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {[
          { label: '🥟 主食', cat: 'staple', color: 'from-orange-100 to-orange-200' },
          { label: '🥛 饮品', cat: 'drink', color: 'from-blue-100 to-blue-200' },
          { label: '🥚 小食', cat: 'snack', color: 'from-green-100 to-green-200' },
          { label: '💪 套餐', cat: 'combo', color: 'from-purple-100 to-purple-200' },
        ].map(c => (
          <Link
            key={c.cat}
            to={`/menu?category=${c.cat}`}
            className={`bg-gradient-to-br ${c.color} rounded-2xl p-6 text-center hover:scale-105 transition-transform shadow-md`}
          >
            <div className="text-2xl font-bold text-gray-700">{c.label}</div>
          </Link>
        ))}
      </div>

      {/* 热销餐品 */}
      {popular.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">🔥 热销早餐</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {popular.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
