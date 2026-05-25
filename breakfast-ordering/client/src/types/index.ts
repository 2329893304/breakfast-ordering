export interface User {
  id: number;
  username: string;
  role: 'user' | 'admin';
}

export interface AuthState {
  user: User | null;
  token: string | null;
}

export interface Product {
  id: number;
  name: string;
  category: 'staple' | 'drink' | 'snack' | 'combo';
  price: number;
  image: string;
  description: string;
  isPopular: number;
  isAvailable: number;
}

export interface CartItem {
  productId: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export interface Order {
  id: number;
  userId: number;
  username?: string;
  items: CartItem[];
  totalPrice: number;
  status: 'pending' | 'preparing' | 'completed';
  pickupMethod: 'dine-in' | 'takeaway';
  note: string;
  createdAt: string;
}

export const CATEGORY_MAP: Record<string, string> = {
  all: '全部',
  staple: '主食',
  drink: '饮品',
  snack: '小食',
  combo: '套餐',
};

export const STATUS_MAP: Record<string, string> = {
  pending: '已下单',
  preparing: '制作中',
  completed: '已完成',
};

export const PICKUP_MAP: Record<string, string> = {
  'dine-in': '堂食',
  takeaway: '打包',
};
