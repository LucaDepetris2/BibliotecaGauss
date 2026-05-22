import { useState, useCallback } from 'react';
import api from '../api/axiosInstance';
import type { Rental, RentalInput } from '../types';

export function useRentals() {
  const [rentals, setRentals] = useState<Rental[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchRentals = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get<Rental[]>('/rental');
      setRentals(res.data);
    } catch {
      setError('Error al cargar los alquileres');
    } finally {
      setLoading(false);
    }
  }, []);

  const createRental = useCallback(async (input: RentalInput): Promise<boolean> => {
    setError(null);
    try {
      await api.post('/rental', input);
      return true;
    } catch (err: unknown) {
      const data = (err as { response?: { data?: { error?: string } } }).response?.data;
      setError(data?.error ?? 'Error al rentar el libro');
      return false;
    }
  }, []);

  const deleteRental = useCallback(async (id: number): Promise<boolean> => {
    setError(null);
    try {
      await api.delete(`/rental/${id}`);
      return true;
    } catch {
      setError('Error al devolver el libro');
      return false;
    }
  }, []);

  return { rentals, loading, error, fetchRentals, createRental, deleteRental };
}
