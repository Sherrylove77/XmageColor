import { create } from 'zustand';
import { User } from '../types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, username: string) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  login: async (email: string, password: string) => {
    set({ isLoading: true });
    // 模拟登录延迟
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const user: User = {
      id: 'user-1',
      email,
      username: email.split('@')[0] || 'Learner',
      createdAt: new Date(),
    };
    set({ user, isAuthenticated: true, isLoading: false });
  },
  register: async (email: string, password: string, username: string) => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const user: User = {
      id: 'user-' + Date.now(),
      email,
      username,
      createdAt: new Date(),
    };
    set({ user, isAuthenticated: true, isLoading: false });
  },
  logout: () => {
    set({ user: null, isAuthenticated: false });
  },
}));
