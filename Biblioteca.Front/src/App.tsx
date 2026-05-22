import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Navbar } from './components/Navbar';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { CatalogPage } from './pages/CatalogPage';
import { UsersPage } from './pages/UsersPage';

function App() {
  const { user, error, loading, login, register, logout, isAuthenticated } = useAuth();

  return (
    <BrowserRouter>
      {isAuthenticated && <Navbar user={user} onLogout={logout} />}
      <Routes>
        <Route
          path="/login"
          element={<LoginPage onLogin={login} user={user} error={error} loading={loading} />}
        />
        <Route
          path="/register"
          element={<RegisterPage onRegister={register} error={error} loading={loading} />}
        />
        <Route
          path="/catalog"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              {user && <CatalogPage user={user} />}
            </ProtectedRoute>
          }
        />
        <Route
          path="/users"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <UsersPage />
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<Navigate to="/catalog" replace />} />
        <Route path="*" element={<Navigate to="/catalog" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
