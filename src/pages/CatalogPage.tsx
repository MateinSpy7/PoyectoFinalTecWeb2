import { useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import CourseCard from '../components/CourseCard';
import CourseFilters, { emptyFilters, type Filters } from '../components/CourseFilters';
import DashboardLayout from '../components/DashboardLayout';
import Icon from '../components/Icon';
import Spinner from '../components/Spinner';
import { useAuth } from '../context/AuthContext';
import { useCourses } from '../hooks/useCourses';
import { useSeo } from '../hooks/useSeo';

export default function CatalogPage() {
  useSeo('Catálogo de cursos', 'Explora el catálogo de cursos de capacitación disponibles en CapacitaPro.');
  const { isAdmin } = useAuth();
  const location = useLocation();
  const forbidden = (location.state as { forbidden?: boolean } | null)?.forbidden;
  const { courses, loading, error, reload } = useCourses();
  const [filters, setFilters] = useState<Filters>(emptyFilters);

  const categories = useMemo(() => [...new Set(courses.map((c) => c.category))].sort(), [courses]);
  const filtered = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    return courses.filter((c) =>
      (!q || c.title.toLowerCase().includes(q) || c.instructor.toLowerCase().includes(q)) &&
      (!filters.category || c.category === filters.category) &&
      (!filters.modality || c.modality === filters.modality) &&
      (!filters.status || c.status === filters.status));
  }, [courses, filters]);

  return (
    <DashboardLayout>
      {forbidden && (
        <div className="alert alert-error" role="alert"><Icon name="lock" size={18} /> No tienes permisos para acceder a esa sección.</div>
      )}
      <div className="page-head">
        <div>
          <h1>Catálogo de cursos</h1>
          <p className="muted">Consulta los cursos disponibles. {!isAdmin && 'Tu rol de invitado es de solo lectura.'}</p>
        </div>
        {isAdmin && <Link to="/admin" className="btn btn-primary">Ir a gestión</Link>}
      </div>

      <CourseFilters filters={filters} categories={categories} onChange={setFilters} />

      {loading ? <Spinner /> : error ? (
        <div className="alert alert-error" role="alert"><Icon name="alert" size={18} /> {error} <button className="btn btn-sm btn-ghost" onClick={reload}>Reintentar</button></div>
      ) : filtered.length === 0 ? (
        <p className="empty">No se encontraron cursos con esos filtros.</p>
      ) : (
        <>
          <p className="muted result-count" aria-live="polite">{filtered.length} curso{filtered.length !== 1 && 's'}</p>
          <div className="grid grid-3">
            {filtered.map((c) => <CourseCard key={c.id} course={c} />)}
          </div>
        </>
      )}
    </DashboardLayout>
  );
}
