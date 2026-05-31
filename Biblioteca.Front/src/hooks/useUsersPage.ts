import { useEffect, useState, useCallback } from 'react';
import { useUsers } from './useUsers';
import type { FormEvent } from 'react';
import type { User, UserInput } from '../types';

const EMPTY_USER: UserInput = { name: '', password: '' };

export function useUsersPage() {
  const { users, loading, error, fetchUsers, createUser, updateUser, deleteUser } = useUsers();
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [form, setForm] = useState<UserInput>(EMPTY_USER);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const openCreate = useCallback(() => {
    setEditingUser(null);
    setForm(EMPTY_USER);
    setShowModal(true);
  }, []);

  const openEdit = useCallback((user: User) => {
    setEditingUser(user);
    setForm({ name: user.name, password: '' });
    setShowModal(true);
  }, []);

  const closeModal = useCallback(() => {
    setShowModal(false);
    setEditingUser(null);
    setForm(EMPTY_USER);
  }, []);

  const handleSubmit = useCallback(async (e: FormEvent) => {
    e.preventDefault();
    const ok = editingUser
      ? await updateUser(editingUser.id, form)
      : await createUser(form);
    if (ok) closeModal();
  }, [editingUser, form, updateUser, createUser, closeModal]);

  const handleDelete = useCallback(async (id: number) => {
    if (!confirm('¿Eliminar este usuario?')) return;
    await deleteUser(id);
  }, [deleteUser]);

  return {
    users,
    loading,
    error,
    showModal,
    editingUser,
    form,
    setForm,
    openCreate,
    openEdit,
    closeModal,
    handleSubmit,
    handleDelete,
  };
}
