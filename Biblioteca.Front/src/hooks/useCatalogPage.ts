import { useEffect, useState, useCallback } from 'react';
import { useBooks } from './useBooks';
import { useRentals } from './useRentals';
import type { FormEvent } from 'react';
import type { AuthUser, Book, BookInput } from '../types';

const EMPTY_BOOK: BookInput = { name: '', author: '', status: 'Available' };

export function useCatalogPage(user: AuthUser) {
  const { books, loading: booksLoading, error: booksError, fetchBooks, createBook, updateBook, deleteBook } = useBooks();
  const { rentals, loading: rentalsLoading, error: rentalsError, fetchRentals, createRental, deleteRental } = useRentals();

  const [showModal, setShowModal] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [form, setForm] = useState<BookInput>(EMPTY_BOOK);

  useEffect(() => {
    fetchBooks();
    fetchRentals();
  }, [fetchBooks, fetchRentals]);

  const refresh = useCallback(async () => {
    await fetchBooks();
    await fetchRentals();
  }, [fetchBooks, fetchRentals]);

  const openCreate = useCallback(() => {
    setEditingBook(null);
    setForm(EMPTY_BOOK);
    setShowModal(true);
  }, []);

  const openEdit = useCallback((book: Book) => {
    setEditingBook(book);
    setForm({ name: book.name, author: book.author, status: book.status });
    setShowModal(true);
  }, []);

  const closeModal = useCallback(() => {
    setShowModal(false);
    setEditingBook(null);
    setForm(EMPTY_BOOK);
  }, []);

  const handleSubmit = useCallback(async (e: FormEvent) => {
    e.preventDefault();
    const ok = editingBook
      ? await updateBook(editingBook.id, form)
      : await createBook(form);
    if (ok) closeModal();
  }, [editingBook, form, updateBook, createBook, closeModal]);

  const handleDelete = useCallback(async (id: number) => {
    if (!confirm('¿Eliminar este libro?')) return;
    await deleteBook(id);
  }, [deleteBook]);

  const handleRent = useCallback(async (bookId: number) => {
    const ok = await createRental({ userId: user.id, bookId });
    if (ok) await refresh();
  }, [user.id, createRental, refresh]);

  const handleReturn = useCallback(async (rentalId: number) => {
    const ok = await deleteRental(rentalId);
    if (ok) await refresh();
  }, [deleteRental, refresh]);

  return {
    books,
    rentals,
    loading: booksLoading || rentalsLoading,
    error: booksError || rentalsError,
    showModal,
    editingBook,
    form,
    setForm,
    openCreate,
    openEdit,
    closeModal,
    handleSubmit,
    handleDelete,
    handleRent,
    handleReturn,
  };
}
