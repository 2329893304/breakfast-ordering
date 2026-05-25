import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Order, STATUS_MAP, PICKUP_MAP } from '../types';

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getOrders().then(data => {
      setOrders(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const statusColor = (s: string) => {
    if (s === 'pending') return 'bg-yellow-100 text-yellow-700';
    if (s === 'preparing') return 'bg-blue-100 text-blue-700';
    return 'bg-green-100 text-green-700';
  };

  if (loading) {
    return <div className="text-center py-12 text-gray-400">加载中...</div>;
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">📦 我的订单</h1>

      {orders.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">📦</div>
          <p className="text-gray-400 text-lg">还没有订单</p>
          <p className="text-gray-300 text-sm mt-1">去菜单逛逛，为自己点一份美味早餐吧</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => (
            <div key={order.id} className="card p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <span className="text-sm text-gray-400">订单 #{order.id}</span>
                  <span className={`ml-2 px-2 py-0.5 rounded-full text-xs font-medium ${statusColor(order.status)}`}>
                    {STATUS_MAP[order.status]}
                  </span>
                </div>
                <span className="text-sm text-gray-400">{order.createdAt}</span>
              </div>

              <div className="divide-y">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 py-2 text-sm">
                    <span>{item.image}</span>
                    <span className="flex-1">{item.name}</span>
                    <span className="text-gray-400">x{item.quantity}</span>
                    <span className="font-medium">¥{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between mt-3 pt-3 border-t text-sm">
                <span>
                  <span className="text-gray-400">取餐：</span>
                  {PICKUP_MAP[order.pickupMethod]}
                  {order.note && <span className="text-gray-400 ml-2">备注：{order.note}</span>}
                </span>
                <span className="text-lg font-bold text-breakfast-600">¥{order.totalPrice.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
