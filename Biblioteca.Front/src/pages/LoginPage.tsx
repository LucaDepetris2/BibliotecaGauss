import { Link } from 'react-router-dom';
import { useLoginPage } from '../hooks/useLoginPage';
import type { AuthUser, LoginInput } from '../types';

interface Props {
  onLogin: (credentials: LoginInput) => Promise<boolean>;
  user: AuthUser | null;
  error: string | null;
  loading: boolean;
}

export function LoginPage({ onLogin, user, error, loading }: Props) {
  const { form, setForm, handleSubmit, registered } = useLoginPage({ onLogin, user });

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
