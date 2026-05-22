import { NavLink } from 'react-router-dom';
import type { AuthUser } from '../types';

interface Props {
  user: AuthUser | null;
  onLogout: () => void;
}

export function Navbar({ user, onLogout }: Props) {
  return (
    <nav className="navbar">
      <span className="navbar-brand">Biblioteca</span>
      <div className="navbar-links">
        <NavLink to="/catalog" className={({ isActive }) => isActive ? 'active' : ''}>
          Catálogo
        </NavLink>
        <NavLink to="/users" className={({ isActive }) => isActive ? 'active' : ''}>
          Usuarios
        </NavLink>
      </div>
      <div className="navbar-user">
        <span>{user?.name}</span>
        <button onClick={onLogout} className="btn btn-outline btn-sm">Salir</button>
      </div>
    </nav>
  );
}
