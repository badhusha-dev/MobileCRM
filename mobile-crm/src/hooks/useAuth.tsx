import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authService } from '../services/auth.service';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  signIn: async () => {},
  signOut: async () => {},
  isLoading: true,
});

export const useAuth = () => useContext(AuthContext);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const savedUser = await authService.getUser();
      setUser(savedUser);
    } catch (error) {
      console.error('Failed to check auth:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const signIn = async (email: string, password: string) => {
    const hasuraUrl = process.env.EXPO_PUBLIC_HASURA_URL || 'https://my-hasura-instance.hasura.app/v1/graphql';
    const adminSecret = process.env.EXPO_PUBLIC_HASURA_ADMIN_SECRET || 'secret123';
    
    const { user: loggedInUser } = await authService.login(
      email,
      password,
      hasuraUrl,
      adminSecret
    );
    setUser(loggedInUser);
  };

  const signOut = async () => {
    await authService.clearAuth();
    setUser(null);
  };

  const value = {
    user,
    signIn,
    signOut,
    isLoading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
