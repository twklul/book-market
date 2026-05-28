import { createContext, useContext, useMemo, useCallback } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [users, setUsers] = useLocalStorage('bookmarket_auth', []);
  const [user, setUser] = useLocalStorage('bookmarket_current_user', null);

  const login = useCallback((username, password) => {
    const found = users.find(u => u.username === username && u.password === password);
    if (found) {
      setUser({ username: found.username });
      return true;
    }
    return false;
  }, [users, setUser]);

  const register = useCallback((username, password) => {
    if (users.find(u => u.username === username)) {
      return { success: false, error: '用户名已存在' };
    }
    if (password.length < 6) {
      return { success: false, error: '密码至少6位' };
    }
    const newUser = { username, password };
    setUsers(prev => [...prev, newUser]);
    setUser({ username });
    return { success: true };
  }, [users, setUsers, setUser]);

  const logout = useCallback(() => {
    setUser(null);
  }, [setUser]);

  const value = useMemo(() => ({
    user,
    login,
    register,
    logout,
  }), [user, login, register, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
