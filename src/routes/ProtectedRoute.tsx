import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import type { Role } from '../types';

interface Props {
  /** Si se indica, solo ese rol puede acceder */
  role?: Role;
}

export default function ProtectedRoute({ role }: Props) {
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (role && user?.role !== role) return <Navigate to="/cursos" replace state={{ forbidden: true }} />;
  return <Outlet />;
}
