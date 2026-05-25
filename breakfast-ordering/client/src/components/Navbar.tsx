import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { useState } from 'react';
import CartDrawer from './CartDrawer';

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const { totalCount } = useCart();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      <nav className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold text-breakfast-600">
            <span className="text-2xl">🍳</span>
            <span className="hidden sm:inline">元气早餐</span>
          </Link>

          <div className="flex items-center gap-1 sm:gap-3 text-sm">
            <Link to="/menu" className="px-3 py-2 rounded-lg hover:bg-breakfast-50 text-gray-700 hover:text-breakfast-600 transition-colors">
              📋 <span className="hidden sm:inline">菜单</span>
            </Link>

            <button
              onClick={() => setDrawerOpen(true)}
              className="px-3 py-2 rounded-lg hover:bg-breakfast-50 text-gray-700 hover:text-breakfast-600 transition-colors relative"
            >
              🛒 <span className="hidden sm:inline">购物车</span>
              {totalCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {totalCount > 9 ? '9+' : totalCount}
                </span>
              )}
            </button>

            {user ? (
              <div className="flex items-center gap-1 sm:gap-3">
                <Link to="/orders" className="px-3 py-2 rounded-lg hover:bg-breakfast-50 text-gray-700 hover:text-breakfast-600 transition-colors">
                  📦 <span className="hidden sm:inline">我的订单</span>
                </Link>
                {isAdmin && (
                  <Link to="/admin/orders" className="px-3 py-2 rounded-lg hover:bg-breakfast-50 text-breakfast-600 font-medium transition-colors">
                    ⚙️ <span className="hidden sm:inline">管理</span>
                  </Link>
                )}
                <span className="text-gray-500 text-xs hidden sm:inline">👤 {user.username}</span>
                <button onClick={handleLogout} className="px-3 py-2 text-gray-400 hover:text-red-500 transition-colors text-xs">
                  退出
                </button>
              </div>
            ) : (
              <Link to="/login" className="px-3 py-2 rounded-lg bg-breakfast-500 text-white hover:bg-breakfast-600 transition-colors text-sm">
                登录
              </Link>
            )}
          </div>
        </div>
      </nav>

      <CartDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
