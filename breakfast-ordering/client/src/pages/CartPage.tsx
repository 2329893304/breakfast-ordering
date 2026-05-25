import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice, totalCount } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto text-center py-16">
        <div className="text-6xl mb-4">🛒</div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">购物车空空如也</h1>
        <p className="text-gray-400 mb-6">还没挑选早餐吗？快去看看有什么好吃的吧</p>
        <Link to="/menu" className="btn-primary inline-block">去菜单逛逛</Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">🛒 购物车 ({totalCount})</h1>

      <div className="card p-4 mb-4 divide-y">
        {items.map(item => (
          <div key={item.productId} className="flex items-center gap-4 py-4">
            <span className="text-3xl">{item.image}</span>
            <div className="flex-1 min-w-0">
              <div className="font-bold text-gray-800">{item.name}</div>
              <div className="text-breakfast-500 font-medium">¥{item.price}</div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center font-bold"
              >
                -
              </button>
              <span className="w-10 text-center font-medium">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center font-bold"
              >
                +
              </button>
            </div>
            <div className="text-right min-w-[80px]">
              <div className="font-bold text-breakfast-600">¥{(item.price * item.quantity).toFixed(2)}</div>
            </div>
            <button
              onClick={() => removeItem(item.productId)}
              className="text-gray-400 hover:text-red-500 text-lg"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <div className="card p-4 flex items-center justify-between">
        <div>
          <div className="text-sm text-gray-400">共 {totalCount} 件</div>
          <div className="text-2xl font-bold text-breakfast-600">¥{totalPrice.toFixed(2)}</div>
        </div>
        <Link to="/checkout" className="btn-primary text-lg px-8">去结算</Link>
      </div>
    </div>
  );
}
