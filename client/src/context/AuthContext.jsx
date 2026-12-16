import React, { useCallback, useEffect, useState } from "react";
import { TOKEN_STORAGE_KEY } from "../api/axios";
import { getProfileApi, loginApi, registerApi } from "../api/auth";
import { AuthContext } from "./authContextObject";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() =>
    localStorage.getItem(TOKEN_STORAGE_KEY)
  );
  const [loading, setLoading] = useState(Boolean(token));

  const saveSession = useCallback((nextToken, nextUser) => {
    localStorage.setItem(TOKEN_STORAGE_KEY, nextToken);
    setToken(nextToken);
    setUser(nextUser);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken(null);
    setUser(null);
  }, []);

  useEffect(() => {
    let active = true;
    const loadProfile = async () => {
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const data = await getProfileApi();
        if (active) {
          setUser(data.user);
        }
      } catch {
        if (active) {
          logout();
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadProfile();
    return () => {
      active = false;
    };
  }, [token, logout]);

  const login = async (credentials) => {
    const data = await loginApi(credentials);
    saveSession(data.token, data.user);
    return data;
  };

  const register = async (payload) => {
    const data = await registerApi(payload);
    saveSession(data.token, data.user);
    return data;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: Boolean(user && token),
        login,
        register,
        logout,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
