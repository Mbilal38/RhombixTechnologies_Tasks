'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createUser, verifyUser } from '@/app/actions/userActions';

const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  const signup = async (userData) => {
    const result = await createUser(userData);
    if (result.success) setUser(result.user);
    return result;
  };

  const login = async (email, password) => {
    const result = await verifyUser({ email, password });
    if (result.success) setUser(result.user);
    return result;
  };

  const logout = () => {
    setUser(null);
    router.push('/');
  };

  const requireAuth = (redirectTo = '/login') => {
    if (!loading && !user) router.push(redirectTo);
  };

  const requireAdmin = () => {
    if (!loading && (!user || !user.isAdmin)) router.push('/');
  };

  return (
    <UserContext.Provider
      value={{
        user,
        loading,
        signup,
        login,
        logout,
        requireAuth,
        requireAdmin,
        isAuthenticated: !!user,
        isAdmin: user?.isAdmin || false,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used within UserProvider');
  return context;
}