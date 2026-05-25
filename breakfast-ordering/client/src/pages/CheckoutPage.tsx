import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useToast } from '../contexts/ToastContext';
import { api } from '../services/api';
import { PICKUP_MAP } from '../types';

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [pickupMethod, setPickupMethod] = useState<'dine-in' | 'takeaway'>('dine-in');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto text-center py-16">
        <div className="text-6xl mb-4">📋</div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">没有可下单的餐品</h1>
        <p className="text-gray-400">请先添加餐品到购物车</p>
      </div>
    );
  }

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      await api.createOrder(
        items.map(i => ({ productId: i.productId, name: i.name, price: i.price, quantity: i.quantity })),
        pickupMethod,
        note
      );
      clearCart();
      showToast('下单成功！', 'success');
      navigate('/orders');
    } catch (err: any) {
      showToast(err.message || '下单失败', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">📋 确认订单</h1>

      {/* 订单明细 */}
      <div className="card p-4 mb-4">
        <h2 className="font-bold text-gray-700 mb-3">餐品明细</h2>
        <div className="divide-y">
          {items.map(item => (
            <div key={item.productId} className="flex items-center gap-3 py-3">
              <span className="text-2xl">{item.image}</span>
              <span className="flex-1 text-sm">{item.name}</span>
              <span className="text-gray-400 text-sm">x{item.quantity}</span>
              <span className="font-medium">¥{(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div className="text-right text-xl font-bold text-breakfast-600 mt-3 border-t pt-3">
          合计：¥{totalPrice.toFixed(2)}
        </div>
      </div>

      {/* 取餐方式 */}
      <div className="card p-4 mb-4">
        <h2 className="font-bold text-gray-700 mb-3">取餐方式</h2>
        <div className="flex gap-3">
          {(['dine-in', 'takeaway'] as const).map(method => (
            <button
              key={method}
              onClick={() => setPickupMethod(method)}
              className={`flex-1 py-3 rounded-lg border-2 font-medium transition-colors ${
                pickupMethod === method
                  ? 'border-breakfast-500 bg-breakfast-50 text-breakfast-600'
                  : 'border-gray-200 text-gray-500 hover:border-gray-300'
              }`}
            >
              {method === 'dine-in' ? '🍽️ 堂食' : '🛍️ 打包'}
            </button>
          ))}
        </div>
      </div>

      {/* 备注 */}
      <div className="card p-4 mb-6">
        <h2 className="font-bold text-gray-700 mb-3">备注</h2>
        <textarea
          value={note}
          onChange={e => setNote(e.target.value)}
          className="input-field"
          rows={3}
          placeholder="如：少糖、去冰、多加辣..."
        />
      </div>

      <button
        onClick={handleSubmit}
        disabled={submitting}
        className="btn-primary w-full text-lg py-3"
      >
        {submitting ? '提交中...' : `确认下单 ¥${totalPrice.toFixed(2)}`}
      </button>
    </div>
  );
}
