import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { User } from '../types';
import { api } from '../services/api';

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (username: string, password: string) => Promise<void>;
  register: (username: string, password: string) => Promise<void>;
  logout: () => void;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

function loadAuth(): { user: User; token: string } | null {
  const stored = localStorage.getItem('auth');
  if (!stored) return null;
  try {
    return JSON.parse(stored);
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useState(loadAuth);

  const login = useCallback(async (username: string, password: string) => {
    const data = await api.login(username, password);
    const newAuth = { user: data.user, token: data.token };
    localStorage.setItem('auth', JSON.stringify(newAuth));
    setAuth(newAuth);
  }, []);

  const register = useCallback(async (username: string, password: string) => {
    const data = await api.register(username, password);
    const newAuth = { user: data.user, token: data.token };
    localStorage.setItem('auth', JSON.stringify(newAuth));
    setAuth(newAuth);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('auth');
    setAuth(null);
  }, []);

  return (
    <AuthContext.Provider value={{
      user: auth?.user || null,
      token: auth?.token || null,
      login,
      register,
      logout,
      isAdmin: auth?.user?.role === 'admin',
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
}
