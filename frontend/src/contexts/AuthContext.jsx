import { createContext, useContext, useEffect, useMemo, useState } from "react";

import { api, clearAuthSession, getStoredToken, getStoredUser, storeAuthSession } from "../api/api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser);
  const [token, setToken] = useState(getStoredToken);
  const [isLoadingSession, setIsLoadingSession] = useState(Boolean(getStoredToken()));

  useEffect(() => {
    async function refreshCurrentUser() {
      if (!token) {
        setIsLoadingSession(false);
        return;
      }

      try {
        const data = await api.getCurrentUser();
        setUser(data.user);
        storeAuthSession({ token, user: data.user });
      } catch (error) {
        clearAuthSession();
        setToken(null);
        setUser(null);
      } finally {
        setIsLoadingSession(false);
      }
    }

    refreshCurrentUser();
  }, [token]);

  async function login(credentials) {
    const data = await api.login(credentials);
    storeAuthSession(data);
    setToken(data.token);
    setUser(data.user);
    return data.user;
  }

  function logout() {
    clearAuthSession();
    setToken(null);
    setUser(null);
  }

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(user && token),
      isLoadingSession,
      login,
      logout
    }),
    [user, token, isLoadingSession]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth deve ser usado dentro de AuthProvider.");
  }

  return context;
}
