import { useState, useCallback } from 'react';
import api from '../api/axiosInstance';
import type { Book, BookInput } from '../types';

type ApiError = { response?: { data?: { error?: string } } };

function extractError(err: unknown, fallback: string): string {
  return (err as ApiError).response?.data?.error ?? fallback;
}

export function useBooks() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchBooks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get<Book[]>('/book');
      setBooks(res.data);
    } catch {
      setError('Error al cargar los libros');
    } finally {
      setLoading(false);
    }
  }, []);

  const createBook = useCallback(async (input: BookInput): Promise<boolean> => {
    setError(null);
    try {
      await api.post('/book', input);
      const res = await api.get<Book[]>('/book');
      setBooks(res.data);
      return true;
    } catch (err) {
      setError(extractError(err, 'Error al crear el libro'));
      return false;
    }
  }, []);

  const updateBook = useCallback(async (id: number, input: BookInput): Promise<boolean> => {
    setError(null);
    try {
      await api.put(`/book/${id}`, input);
      const res = await api.get<Book[]>('/book');
      setBooks(res.data);
      return true;
    } catch (err) {
      setError(extractError(err, 'Error al actualizar el libro'));
      return false;
    }
  }, []);

  const deleteBook = useCallback(async (id: number): Promise<boolean> => {
    setError(null);
    try {
      await api.delete(`/book/${id}`);
      const res = await api.get<Book[]>('/book');
      setBooks(res.data);
      return true;
    } catch (err) {
      setError(extractError(err, 'Error al eliminar el libro'));
      return false;
    }
  }, []);

  return { books, loading, error, fetchBooks, createBook, updateBook, deleteBook };
}
