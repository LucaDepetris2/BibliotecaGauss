import { useEffect, useState } from 'react';
import { useBooks } from '../hooks/useBooks';
import { useRentals } from '../hooks/useRentals';
import { Modal } from '../components/Modal';
import type { AuthUser, Book, BookInput } from '../types';

interface Props {
  user: AuthUser;
}

const EMPTY_BOOK: BookInput = { name: '', author: '', status: 'Available' };

export function CatalogPage({ user }: Props) {
  const { books, loading: booksLoading, error: booksError, fetchBooks, createBook, updateBook, deleteBook } = useBooks();
  const { rentals, loading: rentalsLoading, error: rentalsError, fetchRentals, createRental, deleteRental } = useRentals();

  const [showModal, setShowModal] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [form, setForm] = useState<BookInput>(EMPTY_BOOK);

  useEffect(() => {
    fetchBooks();
    fetchRentals();
  }, [fetchBooks, fetchRentals]);

  const refresh = async () => {
    await fetchBooks();
    await fetchRentals();
  };

  const openCreate = () => {
    setEditingBook(null);
    setForm(EMPTY_BOOK);
    setShowModal(true);
  };

  const openEdit = (book: Book) => {
    setEditingBook(book);
    setForm({ name: book.name, author: book.author, status: book.status });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingBook(null);
    setForm(EMPTY_BOOK);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = editingBook
      ? await updateBook(editingBook.id, form)
      : await createBook(form);
    if (ok) closeModal();
  };

  const handleDelete = async (id: number) => {
    if (!confirm('¿Eliminar este libro?')) return;
    await deleteBook(id);
  };

  const handleRent = async (bookId: number) => {
    const ok = await createRental({ userId: user.id, bookId });
    if (ok) await refresh();
  };

  const handleReturn = async (rentalId: number) => {
    const ok = await deleteRental(rentalId);
    if (ok) await refresh();
  };

  const loading = booksLoading || rentalsLoading;
  const error = booksError || rentalsError;

  return (
    <div className="page">
      <div className="page-header">
        <h1>Catálogo de Libros</h1>
        <button className="btn btn-primary" onClick={openCreate}>+ Nuevo Libro</button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <div className="loading">Cargando...</div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Autor</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {books.length === 0 ? (
              <tr>
                <td colSpan={4} className="empty-row">No hay libros registrados</td>
              </tr>
            ) : (
              books.map((book) => {
                const myRental = rentals.find((r) => r.bookId === book.id && r.userId === user.id);
                const rentedByOther = book.status === 'Rented' && !myRental;

                return (
                  <tr key={book.id}>
                    <td>{book.name}</td>
                    <td>{book.author}</td>
                    <td>
                      <span className={`badge ${book.status === 'Available' ? 'badge-success' : 'badge-warning'}`}>
                        {book.status === 'Available' ? 'Disponible' : 'Rentado'}
                      </span>
                    </td>
                    <td className="actions">
                      <button className="btn btn-sm btn-secondary" onClick={() => openEdit(book)}>
                        Editar
                      </button>
                      <button className="btn btn-sm btn-danger" onClick={() => handleDelete(book.id)}>
                        Eliminar
                      </button>
                      {book.status === 'Available' && (
                        <button className="btn btn-sm btn-success" onClick={() => handleRent(book.id)}>
                          Rentar
                        </button>
                      )}
                      {myRental && (
                        <button className="btn btn-sm btn-warning" onClick={() => handleReturn(myRental.id)}>
                          Devolver
                        </button>
                      )}
                      {rentedByOther && (
                        <span className="badge badge-muted">No disponible</span>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      )}

      {showModal && (
        <Modal title={editingBook ? 'Editar Libro' : 'Nuevo Libro'} onClose={closeModal}>
          <form onSubmit={handleSubmit} className="form">
            <div className="form-group">
              <label htmlFor="book-name">Nombre</label>
              <input
                id="book-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="book-author">Autor</label>
              <input
                id="book-author"
                type="text"
                value={form.author}
                onChange={(e) => setForm((prev) => ({ ...prev, author: e.target.value }))}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="book-status">Estado</label>
              <select
                id="book-status"
                value={form.status}
                onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value }))}
              >
                <option value="Available">Disponible</option>
                <option value="Rented">Rentado</option>
              </select>
            </div>
            <div className="form-actions">
              <button type="button" className="btn btn-secondary" onClick={closeModal}>
                Cancelar
              </button>
              <button type="submit" className="btn btn-primary">
                {editingBook ? 'Guardar' : 'Crear'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
