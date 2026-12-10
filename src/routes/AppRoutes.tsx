import { Route, Routes } from 'react-router-dom';
import AdminCoursesPage from '../pages/AdminCoursesPage';
import AdminUsersPage from '../pages/AdminUsersPage';
import CatalogPage from '../pages/CatalogPage';
import LandingPage from '../pages/LandingPage';
import LoginPage from '../pages/LoginPage';
import NotFoundPage from '../pages/NotFoundPage';
import ProtectedRoute from './ProtectedRoute';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />

      {/* Rutas privadas (cualquier usuario autenticado) */}
      <Route element={<ProtectedRoute />}>
        <Route path="/cursos" element={<CatalogPage />} />
      </Route>

      {/* Rutas solo para administrador */}
      <Route element={<ProtectedRoute role="admin" />}>
        <Route path="/admin" element={<AdminCoursesPage />} />
        <Route path="/admin/usuarios" element={<AdminUsersPage />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
