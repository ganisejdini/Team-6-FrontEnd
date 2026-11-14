import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import * as authApi from '../api/authApi.js';
import { getStoredUser, setStoredUser } from '../utils/storage.js';

const AuthContext = createContext(null);

/**
 * Keeps the logged-in user for the whole app.
 * @param {{children: React.ReactNode}} props
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredUser());

  const login = useCallback(async (email, password) => {
    const u = await authApi.login(email, password);
    setStoredUser(u);
    setUser(u);
    return u;
  }, []);

  const logout = useCallback(() => {
    setStoredUser(null);
    setUser(null);
  }, []);

  /** Replaces the stored user after a profile update. */
  const refreshUser = useCallback((u) => {
    setStoredUser(u);
    setUser(u);
  }, []);

  const value = useMemo(() => ({ user, login, logout, refreshUser }), [user, login, logout, refreshUser]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/** @returns {{user: Object|null, login: Function, logout: Function, refreshUser: Function}} */
export const useAuth = () => useContext(AuthContext);
