import React, { createContext, useContext, useState, useCallback } from 'react';

export type UserRole = 'visitor' | 'client' | 'annonceur' | 'agent' | 'agence' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  role: UserRole;
  verified: boolean;
  memberSince: string;
  favorites: string[];
  subscription?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role?: UserRole) => Promise<boolean>;
  register: (data: RegisterData) => Promise<boolean>;
  logout: () => void;
  toggleFavorite: (listingId: string) => void;
  isFavorite: (listingId: string) => boolean;
}

interface RegisterData {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: UserRole;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const mockUsers: User[] = [
  { id: 'user-1', name: 'Jean Kombou', email: 'jean@email.cm', phone: '+237 6 95 42 18 37', avatar: '/assets/avatar-agent-1.jpg', role: 'client', verified: true, memberSince: '2025', favorites: ['listing-1', 'listing-3'], subscription: 'gratuit' },
  { id: 'user-2', name: 'Marie Nkolo', email: 'marie@email.cm', phone: '+237 6 82 15 69 44', avatar: '/assets/avatar-agent-2.jpg', role: 'agent', verified: true, memberSince: '2024', favorites: [], subscription: 'standard' },
  { id: 'admin-1', name: 'Admin CAMIMO', email: 'admin@camimo.cm', phone: '+237 6 77 11 22 33', role: 'admin', verified: true, memberSince: '2023', favorites: [], subscription: 'premium' },
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = useCallback(async (email: string, _password: string, role?: UserRole): Promise<boolean> => {
    const foundUser = mockUsers.find(u => u.email === email);
    if (foundUser) {
      if (role && foundUser.role !== role) {
        foundUser.role = role;
      }
      setUser(foundUser);
      return true;
    }
    // Auto-create user for demo
    const newUser: User = {
      id: `user-${Date.now()}`,
      name: email.split('@')[0],
      email,
      phone: '+237 6 XX XX XX XX',
      role: role || 'client',
      verified: false,
      memberSince: '2026',
      favorites: [],
    };
    setUser(newUser);
    return true;
  }, []);

  const register = useCallback(async (data: RegisterData): Promise<boolean> => {
    const newUser: User = {
      id: `user-${Date.now()}`,
      name: data.name,
      email: data.email,
      phone: data.phone,
      role: data.role,
      verified: false,
      memberSince: '2026',
      favorites: [],
      subscription: 'gratuit',
    };
    setUser(newUser);
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const toggleFavorite = useCallback((listingId: string) => {
    setUser(prev => {
      if (!prev) return prev;
      const favorites = prev.favorites.includes(listingId)
        ? prev.favorites.filter(id => id !== listingId)
        : [...prev.favorites, listingId];
      return { ...prev, favorites };
    });
  }, []);

  const isFavorite = useCallback((listingId: string) => {
    return user?.favorites.includes(listingId) || false;
  }, [user]);

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      login,
      register,
      logout,
      toggleFavorite,
      isFavorite,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
