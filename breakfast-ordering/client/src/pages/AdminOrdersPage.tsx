import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Order, STATUS_MAP } from '../types';
import { useToast } from '../contexts/ToastContext';

const nextStatus: Record<string, string> = {
  pending: 'preparing',
  preparing: 'completed',
};

const statusLabel: Record<string, string> = {
  pending: '开始制作',
  preparing: '完成订单',
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  const fetchOrders = () => {
    api.getAdminOrders().then(data => {
      setOrders(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  };

  useEffect(fetchOrders, []);

  const handleStatusChange = async (id: number, currentStatus: string) => {
    const newStatus = nextStatus[currentStatus];
    if (!newStatus) return;
    try {
      await api.updateOrderStatus(id, newStatus);
      showToast(`订单 #${id} 状态已更新为「${STATUS_MAP[newStatus]}」`, 'success');
      fetchOrders();
    } catch (err: any) {
      showToast(err.message || '更新失败', 'error');
    }
  };

  const statusColor = (s: string) => {
    if (s === 'pending') return 'bg-yellow-100 text-yellow-700';
    if (s === 'preparing') return 'bg-blue-100 text-blue-700';
    return 'bg-green-100 text-green-700';
  };

  if (loading) {
    return <div className="text-center py-12 text-gray-400">加载中...</div>;
  }

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">⚙️ 订单管理</h1>

      {orders.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <div className="text-5xl mb-3">📋</div>
          <p>暂无订单</p>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b">
                  <th className="text-left px-4 py-3 font-medium text-gray-600">订单号</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">用户</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">餐品</th>
                  <th className="text-right px-4 py-3 font-medium text-gray-600">金额</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">状态</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">时间</th>
                  <th className="text-center px-4 py-3 font-medium text-gray-600">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {orders.map(order => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">#{order.id}</td>
                    <td className="px-4 py-3">{order.username}</td>
                    <td className="px-4 py-3 max-w-xs">
                      <div className="truncate">
                        {order.items.map(i => `${i.name}x${i.quantity}`).join(', ')}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right font-medium">¥{order.totalPrice.toFixed(2)}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColor(order.status)}`}>
                        {STATUS_MAP[order.status]}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-400 text-xs">{order.createdAt}</td>
                    <td className="px-4 py-3 text-center">
                      {order.status !== 'completed' ? (
                        <button
                          onClick={() => handleStatusChange(order.id, order.status)}
                          className="px-3 py-1 bg-breakfast-500 text-white rounded-lg text-xs hover:bg-breakfast-600 transition-colors"
                        >
                          {statusLabel[order.status]}
                        </button>
                      ) : (
                        <span className="text-green-500 text-xs">已完成</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
