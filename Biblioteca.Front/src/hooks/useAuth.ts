import { useState, useCallback } from 'react';
import { jwtDecode } from 'jwt-decode';
import api from '../api/axiosInstance';
import type { AuthUser, LoginInput, UserInput } from '../types';

interface JwtClaims {
  nameid?: string;
  sub?: string;
  unique_name?: string;
  name?: string;
  'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'?: string;
  'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'?: string;
}

function decodeUser(token: string): AuthUser | null {
  try {
    const claims = jwtDecode<JwtClaims>(token);
    const idStr =
      claims.nameid ??
      claims.sub ??
      claims['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'];
    const name =
      claims.unique_name ??
      claims.name ??
      claims['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'];
    if (!idStr || !name) return null;
    return { id: parseInt(idStr, 10), name };
  } catch {
    return null;
  }
}

export function useAuth() {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('token'));
  const [user, setUser] = useState<AuthUser | null>(() => {
    const t = localStorage.getItem('token');
    return t ? decodeUser(t) : null;
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const login = useCallback(async (credentials: LoginInput): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.post<{ token: string }>('/auth/login', credentials);
      const newToken = response.data.token;
      localStorage.setItem('token', newToken);
      setToken(newToken);
      setUser(decodeUser(newToken));
      return true;
    } catch (err: unknown) {
      const axiosErr = err as { response?: { status?: number } };
      if (axiosErr.response?.status === 401) {
        setError('Credenciales inválidas');
      } else {
        setError('Error al iniciar sesión');
      }
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (input: UserInput): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      await api.post('/user', input);
      return true;
    } catch {
      setError('Error al crear la cuenta');
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  }, []);

  return {
    user,
    token,
    error,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!token,
  };
}
