import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { FormEvent } from 'react';
import type { UserInput } from '../types';

interface Options {
  onRegister: (input: UserInput) => Promise<boolean>;
}

export function useRegisterPage({ onRegister }: Options) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', password: '', confirm: '' });
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (form.password !== form.confirm) {
      setValidationError('Las contraseñas no coinciden');
      return;
    }

    const success = await onRegister({ name: form.name, password: form.password });
    if (success) navigate('/login', { state: { registered: true } });
  };

  return { form, setForm, validationError, handleSubmit };
}
