import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import type { AuthUser, LoginInput } from '../types';

interface Props {
  onLogin: (credentials: LoginInput) => Promise<boolean>;
  user: AuthUser | null;
  error: string | null;
  loading: boolean;
}

export function LoginPage({ onLogin, user, error, loading }: Props) {
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState<LoginInput>({ name: '', password: '' });
  const registered = (location.state as { registered?: boolean } | null)?.registered;

  useEffect(() => {
    if (user) navigate('/catalog', { replace: true });
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await onLogin(form);
    if (success) navigate('/catalog', { replace: true });
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Biblioteca</h1>
        <p className="login-subtitle">Ingresá tus credenciales para continuar</p>

        {registered && <div className="alert alert-success">Cuenta creada. Ya podés iniciar sesión.</div>}
        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label htmlFor="username">Usuario</label>
            <input
              id="username"
              type="text"
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="Nombre de usuario"
              autoFocus
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              id="password"
              type="password"
              value={form.password}
              onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
              placeholder="Contraseña"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
          </button>
        </form>

        <p className="auth-link">
          ¿No tenés cuenta? <Link to="/register">Registrate</Link>
        </p>
      </div>
    </div>
  );
}
