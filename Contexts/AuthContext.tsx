'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '@/lib/api';
import { useRouter } from 'next/navigation';

interface User {
  id: string;
  email: string;
  name: string;
  isPremium: boolean;
  createdAt: string;
  payments?: any[];
}

interface AuthContextType {
  user: User | null;
  accessToken: string | null;
  loading: boolean;
  signin: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  signout: () => void;
  refreshUserData: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    const refreshToken = localStorage.getItem('refreshToken');

    if (token) {
      authApi.getCurrentUser(token)
        .then(data => {
          if (data.user) {
            setUser(data.user);
            setAccessToken(token);
          } else {
            localStorage.removeItem('accessToken');
            localStorage.removeItem('refreshToken');
          }
        })
        .catch(() => {
          if (refreshToken) {
            authApi.refreshToken(refreshToken)
              .then(data => {
                if (data.accessToken) {
                  localStorage.setItem('accessToken', data.accessToken);
                  setAccessToken(data.accessToken);
                  return authApi.getCurrentUser(data.accessToken);
                }
              })
              .then(data => {
                if (data?.user) {
                  setUser(data.user);
                }
              })
              .catch(() => {
                localStorage.removeItem('accessToken');
                localStorage.removeItem('refreshToken');
              });
          }
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const signin = async (email: string, password: string) => {
    const data = await authApi.signin({ email, password });
    if (data.error) throw new Error(data.error);
    
    localStorage.setItem('accessToken', data.accessToken);
    localStorage.setItem('refreshToken', data.refreshToken);
    setAccessToken(data.accessToken);
    setUser(data.user);
    router.push('/home');
  };

  const signup = async (name: string, email: string, password: string) => {
    const data = await authApi.signup({ name, email, password });
    if (data.error) throw new Error(data.error);
    
    localStorage.setItem('accessToken', data.accessToken);
    localStorage.setItem('refreshToken', data.refreshToken);
    setAccessToken(data.accessToken);
    setUser(data.user);
    router.push('/home');
  };

  const signout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    setUser(null);
    setAccessToken(null);
    router.push('/');
  };

  const refreshUserData = async () => {
    if (accessToken) {
      const data = await authApi.getCurrentUser(accessToken);
      if (data.user) setUser(data.user);
    }
  };

  return (
    <AuthContext.Provider value={{ user, accessToken, loading, signin, signup, signout, refreshUserData }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
