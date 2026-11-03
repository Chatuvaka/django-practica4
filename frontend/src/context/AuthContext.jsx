import React, { useState, useEffect, createContext } from 'react';
import { setToken, getToken, removeToken } from '../api/token';
import { getMeApi } from '../api/user';

export const AuthContext = createContext({
  auth: undefined,
  user: null,
  login: () => null,
  logout: () => null,
});

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(undefined); // undefined: cargando, null: no autenticado, { token, me }: autenticado

  useEffect(() => {
    (async () => {
      const token = getToken();
      if (!token) {
        setAuth(null);
      } else {
        try {
          const me = await getMeApi(token);
          setAuth({ token, me });
        } catch (error) {
          console.warn('Token inválido o expirado. Cerrando sesión...', error);
          logout();
        }
      }
    })();
  }, []);

  const login = async (token) => {
    setToken(token);
    try {
      const me = await getMeApi(token);
      setAuth({ token, me });
      return me;
    } catch (error) {
      logout();
      throw error;
    }
  };

  const logout = () => {
    removeToken();
    setAuth(null);
  };

  const valueContext = {
    auth,
    user: auth?.me || null,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={valueContext}>
      {children}
    </AuthContext.Provider>
  );
}

