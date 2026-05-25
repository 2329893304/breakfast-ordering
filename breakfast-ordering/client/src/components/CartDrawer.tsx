import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function CartDrawer({ open, onClose }: Props) {
  const { items, removeItem, updateQuantity, totalPrice, totalCount } = useCart();
  const navigate = useNavigate();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black bg-opacity-30" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slideRight">
        <div className="p-4 border-b flex items-center justify-between">
          <h2 className="text-lg font-bold">🛒 购物车 ({totalCount})</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl">&times;</button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="text-center text-gray-400 py-12">
              <div className="text-5xl mb-3">🛒</div>
              <p>购物车空空如也</p>
              <p className="text-sm mt-1">去菜单页挑选美味早餐吧！</p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {items.map(item => (
                <div key={item.productId} className="flex items-center gap-3 bg-gray-50 rounded-lg p-3">
                  <span className="text-2xl">{item.image}</span>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm truncate">{item.name}</div>
                    <div className="text-breakfast-500 text-sm">¥{item.price}</div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      className="w-7 h-7 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center text-sm"
                    >
                      -
                    </button>
                    <span className="w-8 text-center text-sm">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      className="w-7 h-7 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center text-sm"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(item.productId)}
                    className="text-gray-400 hover:text-red-500 text-sm"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t p-4 space-y-3">
            <div className="flex justify-between text-lg font-bold">
              <span>合计</span>
              <span className="text-breakfast-600">¥{totalPrice.toFixed(2)}</span>
            </div>
            <button
              onClick={() => { onClose(); navigate('/cart'); }}
              className="btn-primary w-full text-center block"
            >
              去购物车结算
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
