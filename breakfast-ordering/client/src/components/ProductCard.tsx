import { useCart } from '../contexts/CartContext';
import { useToast } from '../contexts/ToastContext';
import { Product } from '../types';

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const { items, addItem } = useCart();
  const { showToast } = useToast();
  const inCart = items.find(i => i.productId === product.id);

  const handleAdd = () => {
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    showToast(`${product.image} ${product.name} 已加入购物车`, 'success');
  };

  return (
    <div className="card group">
      <div className="h-32 bg-gradient-to-br from-orange-100 to-yellow-100 flex items-center justify-center relative">
        <span className="text-5xl group-hover:scale-110 transition-transform duration-200">{product.image}</span>
        {product.isPopular === 1 && (
          <span className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
            🔥 热卖
          </span>
        )}
      </div>
      <div className="p-3">
        <div className="flex items-start justify-between mb-1">
          <h3 className="font-bold text-gray-800">{product.name}</h3>
          <span className="text-breakfast-500 font-bold text-lg">¥{product.price}</span>
        </div>
        <p className="text-gray-400 text-xs mb-3">{product.description}</p>
        <button
          onClick={handleAdd}
          disabled={!!inCart}
          className={`w-full py-2 rounded-lg text-sm font-medium transition-all ${
            inCart
              ? 'bg-green-100 text-green-600 cursor-default'
              : 'bg-breakfast-500 text-white hover:bg-breakfast-600'
          }`}
        >
          {inCart ? `✓ 已添加 (${inCart.quantity})` : '+ 加入购物车'}
        </button>
      </div>
    </div>
  );
}
