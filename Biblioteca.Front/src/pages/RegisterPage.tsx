import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import type { UserInput } from '../types';

interface Props {
  onRegister: (input: UserInput) => Promise<boolean>;
  error: string | null;
  loading: boolean;
}

export function RegisterPage({ onRegister, error, loading }: Props) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', password: '', confirm: '' });
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (form.password !== form.confirm) {
      setValidationError('Las contraseñas no coinciden');
      return;
    }

    const success = await onRegister({ name: form.name, password: form.password });
    if (success) navigate('/login', { state: { registered: true } });
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Biblioteca</h1>
        <p className="login-subtitle">Creá tu cuenta para empezar</p>

        {(validationError || error) && (
          <div className="alert alert-error">{validationError ?? error}</div>
        )}

        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label htmlFor="reg-name">Usuario</label>
            <input
              id="reg-name"
              type="text"
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="Nombre de usuario"
              autoFocus
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="reg-password">Contraseña</label>
            <input
              id="reg-password"
              type="password"
              value={form.password}
              onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
              placeholder="Contraseña"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="reg-confirm">Confirmar contraseña</label>
            <input
              id="reg-confirm"
              type="password"
              value={form.confirm}
              onChange={(e) => setForm((prev) => ({ ...prev, confirm: e.target.value }))}
              placeholder="Repetí la contraseña"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? 'Creando cuenta...' : 'Crear cuenta'}
          </button>
        </form>

        <p className="auth-link">
          ¿Ya tenés cuenta? <Link to="/login">Iniciá sesión</Link>
        </p>
      </div>
    </div>
  );
}
