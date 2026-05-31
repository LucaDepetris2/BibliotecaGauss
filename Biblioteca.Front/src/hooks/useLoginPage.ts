import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import type { FormEvent } from 'react';
import type { AuthUser, LoginInput } from '../types';

interface Options {
  onLogin: (credentials: LoginInput) => Promise<boolean>;
  user: AuthUser | null;
}

export function useLoginPage({ onLogin, user }: Options) {
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState<LoginInput>({ name: '', password: '' });
  const registered = (location.state as { registered?: boolean } | null)?.registered;

  useEffect(() => {
    if (user) navigate('/catalog', { replace: true });
  }, [user, navigate]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const success = await onLogin(form);
    if (success) navigate('/catalog', { replace: true });
  };

  return { form, setForm, handleSubmit, registered };
}
