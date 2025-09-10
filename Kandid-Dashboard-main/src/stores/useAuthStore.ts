import { create } from 'zustand';

interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => void;
  register: (email: string, password: string, name: string) => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  
  login: async (email: string, password: string) => {
    // Mock authentication - in real app would call API
    const mockUser: User = {
      id: '1',
      email,
      name: email.split('@')[0],
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${email}`
    };
    
    set({ user: mockUser, isAuthenticated: true });
  },
  
  loginWithGoogle: async () => {
    // Mock Google OAuth - in real app would use Better Auth
    const mockUser: User = {
      id: '1',
      email: 'user@example.com',
      name: 'Demo User',
      avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=Demo User'
    };
    
    set({ user: mockUser, isAuthenticated: true });
  },
  
  logout: () => {
    set({ user: null, isAuthenticated: false });
  },
  
  register: async (email: string, password: string, name: string) => {
    // Mock registration - in real app would call API
    const mockUser: User = {
      id: '1',
      email,
      name,
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${name}`
    };
    
    set({ user: mockUser, isAuthenticated: true });
  },
}));