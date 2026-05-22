import { useState, useCallback } from 'react';
import api from '../api/axiosInstance';
import type { User, UserInput } from '../types';

type ApiError = { response?: { data?: { error?: string } } };

function extractError(err: unknown, fallback: string): string {
  return (err as ApiError).response?.data?.error ?? fallback;
}

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get<User[]>('/user');
      setUsers(res.data);
    } catch {
      setError('Error al cargar los usuarios');
    } finally {
      setLoading(false);
    }
  }, []);

  const createUser = useCallback(async (input: UserInput): Promise<boolean> => {
    setError(null);
    try {
      await api.post('/user', input);
      const res = await api.get<User[]>('/user');
      setUsers(res.data);
      return true;
    } catch (err) {
      setError(extractError(err, 'Error al crear el usuario'));
      return false;
    }
  }, []);

  const updateUser = useCallback(async (id: number, input: UserInput): Promise<boolean> => {
    setError(null);
    try {
      await api.put(`/user/${id}`, input);
      const res = await api.get<User[]>('/user');
      setUsers(res.data);
      return true;
    } catch (err) {
      setError(extractError(err, 'Error al actualizar el usuario'));
      return false;
    }
  }, []);

  const deleteUser = useCallback(async (id: number): Promise<boolean> => {
    setError(null);
    try {
      await api.delete(`/user/${id}`);
      const res = await api.get<User[]>('/user');
      setUsers(res.data);
      return true;
    } catch (err) {
      setError(extractError(err, 'Error al eliminar el usuario'));
      return false;
    }
  }, []);

  return { users, loading, error, fetchUsers, createUser, updateUser, deleteUser };
}
