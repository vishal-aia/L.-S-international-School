import React, { createContext, useContext, useEffect, useState } from 'react';

interface AuthContextType {
  user: any | null;
  isAdmin: boolean;
  loading: boolean;
  login: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAdmin: false,
  loading: true,
  login: () => {},
  logout: () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<any | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check local storage for admin session
    const adminSession = localStorage.getItem('ls_admin_session');
    if (adminSession === 'true') {
      setUser({ uid: 'mock-admin-uid', email: 'admin@lsinternational.edu' });
      setIsAdmin(true);
    } else {
      setUser(null);
      setIsAdmin(false);
    }
    setLoading(false);
  }, []);

  const login = () => {
    localStorage.setItem('ls_admin_session', 'true');
    setUser({ uid: 'mock-admin-uid', email: 'admin@lsinternational.edu' });
    setIsAdmin(true);
  };

  const logout = () => {
    localStorage.removeItem('ls_admin_session');
    setUser(null);
    setIsAdmin(false);
  };

  return (
    <AuthContext.Provider value={{ user, isAdmin, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
