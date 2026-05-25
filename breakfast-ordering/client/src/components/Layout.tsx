import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

export default function Layout() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-yellow-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-6">
        <Outlet />
      </main>
      <footer className="text-center py-6 text-gray-400 text-sm">
        🍳 元气早餐点餐系统 &copy; {new Date().getFullYear()} — 用美好早餐开启元气一天
      </footer>
    </div>
  );
}
