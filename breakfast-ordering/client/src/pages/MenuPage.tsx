import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../services/api';
import { Product, CATEGORY_MAP } from '../types';
import ProductCard from '../components/ProductCard';

const categories = ['all', 'staple', 'drink', 'snack', 'combo'];

export default function MenuPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const activeCategory = searchParams.get('category') || 'all';
  const [searchText, setSearchText] = useState(searchParams.get('search') || '');

  useEffect(() => {
    setLoading(true);
    api.getProducts(
      activeCategory !== 'all' ? activeCategory : undefined,
      searchParams.get('search') || undefined
    ).then(data => {
      setProducts(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [activeCategory, searchParams.get('search')]);

  const handleCategory = (cat: string) => {
    const params: Record<string, string> = {};
    if (cat !== 'all') params.category = cat;
    if (searchParams.get('search')) params.search = searchParams.get('search')!;
    setSearchParams(params);
  };

  const handleSearch = () => {
    const params: Record<string, string> = {};
    if (activeCategory !== 'all') params.category = activeCategory;
    if (searchText.trim()) params.search = searchText.trim();
    setSearchParams(params);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">📋 早餐菜单</h1>

      <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => handleCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeCategory === cat
                ? 'bg-breakfast-500 text-white'
                : 'bg-white text-gray-600 hover:bg-breakfast-50'
            }`}
          >
            {CATEGORY_MAP[cat]}
          </button>
        ))}
      </div>

      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={searchText}
          onChange={e => setSearchText(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSearch()}
          placeholder="搜索餐品..."
          className="input-field flex-1"
        />
        <button onClick={handleSearch} className="btn-primary">搜索</button>
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-400">加载中...</div>
      ) : products.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <div className="text-5xl mb-3">🍽️</div>
          <p>没有找到相关餐品</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {products.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
