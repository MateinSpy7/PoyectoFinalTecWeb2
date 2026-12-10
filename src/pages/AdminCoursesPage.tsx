import { useMemo, useState } from 'react';
import ConfirmDialog from '../components/ConfirmDialog';
import CourseFilters, { emptyFilters, type Filters } from '../components/CourseFilters';
import CourseForm from '../components/CourseForm';
import DashboardLayout from '../components/DashboardLayout';
import Icon from '../components/Icon';
import Modal from '../components/Modal';
import Spinner from '../components/Spinner';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';
import { useToast } from '../context/ToastContext';
import { useCourses } from '../hooks/useCourses';
import { useSeo } from '../hooks/useSeo';
import { courseService } from '../services/courseService';
import { getErrorMessage } from '../services/http';
import type { Course, CourseInput } from '../types';
import { formatDate, formatPrice } from '../utils/format';

const PAGE_SIZE = 8;

export default function AdminCoursesPage() {
  useSeo('Gestión de cursos', 'Panel de administración para crear, editar y eliminar cursos de capacitación.');
  const toast = useToast();
  const { courses, loading, error, reload } = useCourses();
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState<Course | null>(null);
  const [creating, setCreating] = useState(false);
  const [deleting, setDeleting] = useState<Course | null>(null);
  const [busy, setBusy] = useState(false);

  const categories = useMemo(() => [...new Set(courses.map((c) => c.category))].sort(), [courses]);
  const filtered = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    return courses.filter((c) =>
      (!q || c.title.toLowerCase().includes(q) || c.instructor.toLowerCase().includes(q)) &&
      (!filters.category || c.category === filters.category) &&
      (!filters.modality || c.modality === filters.modality) &&
      (!filters.status || c.status === filters.status));
  }, [courses, filters]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const changeFilters = (f: Filters) => { setFilters(f); setPage(1); };

  const save = async (data: CourseInput) => {
    setBusy(true);
    try {
      if (editing) {
        await courseService.update(editing.id, data);
        toast.success('Curso actualizado correctamente');
      } else {
        await courseService.create(data);
        toast.success('Curso creado correctamente');
      }
      setEditing(null); setCreating(false);
      await reload();
    } catch (e) {
      toast.error(getErrorMessage(e));
    } finally { setBusy(false); }
  };

  const remove = async () => {
    if (!deleting) return;
    setBusy(true);
    try {
      await courseService.remove(deleting.id);
      toast.success('Curso eliminado correctamente');
      setDeleting(null);
      await reload();
    } catch (e) {
      toast.error(getErrorMessage(e));
    } finally { setBusy(false); }
  };

  const open = courses.filter((c) => c.status === 'Abierto').length;
  const totalCupos = courses.reduce((s, c) => s + c.capacity, 0);

  return (
    <DashboardLayout>
      <div className="page-head">
        <div>
          <h1>Gestión de cursos</h1>
          <p className="muted">Crea, edita y elimina los cursos de capacitación.</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setCreating(true)}>
          <Icon name="plus" size={18} /> Nuevo curso
        </button>
      </div>

      <section className="stats" aria-label="Resumen">
        <StatCard icon="book" label="Cursos totales" value={courses.length} />
        <StatCard icon="check" label="Inscripción abierta" value={open} tone="green" />
        <StatCard icon="users" label="Cupos totales" value={totalCupos} />
        <StatCard icon="award" label="Categorías" value={categories.length} tone="green" />
      </section>

      <CourseFilters filters={filters} categories={categories} onChange={changeFilters} />

      {loading ? <Spinner /> : error ? (
        <div className="alert alert-error" role="alert"><Icon name="alert" size={18} /> {error} <button className="btn btn-sm btn-ghost" onClick={reload}>Reintentar</button></div>
      ) : filtered.length === 0 ? (
        <p className="empty">No se encontraron cursos con esos filtros.</p>
      ) : (
        <>
          <div className="table-wrap">
            <table className="table">
              <caption className="sr-only">Listado de cursos</caption>
              <thead>
                <tr>
                  <th scope="col">Curso</th><th scope="col">Categoría</th><th scope="col">Instructor</th>
                  <th scope="col">Modalidad</th><th scope="col">Inicio</th><th scope="col">Precio</th>
                  <th scope="col">Estado</th><th scope="col"><span className="sr-only">Acciones</span></th>
                </tr>
              </thead>
              <tbody>
                {visible.map((c) => (
                  <tr key={c.id}>
                    <td data-label="Curso"><strong>{c.title}</strong><br /><small className="muted">{c.durationHours} h · {c.capacity} cupos</small></td>
                    <td data-label="Categoría">{c.category}</td>
                    <td data-label="Instructor">{c.instructor}</td>
                    <td data-label="Modalidad">{c.modality}</td>
                    <td data-label="Inicio">{formatDate(c.startDate)}</td>
                    <td data-label="Precio">{formatPrice(c.price)}</td>
                    <td data-label="Estado"><StatusBadge status={c.status} /></td>
                    <td className="actions-cell">
                      <div className="actions">
                        <button type="button" className="icon-btn" onClick={() => setEditing(c)} aria-label={`Editar ${c.title}`} title="Editar"><Icon name="edit" size={18} /></button>
                        <button type="button" className="icon-btn danger" onClick={() => setDeleting(c)} aria-label={`Eliminar ${c.title}`} title="Eliminar"><Icon name="trash" size={18} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <nav className="pagination" aria-label="Paginación">
            <button type="button" className="btn btn-ghost btn-sm" disabled={current === 1} onClick={() => setPage(current - 1)}>← Anterior</button>
            <span>Página {current} de {pages} · {filtered.length} cursos</span>
            <button type="button" className="btn btn-ghost btn-sm" disabled={current === pages} onClick={() => setPage(current + 1)}>Siguiente →</button>
          </nav>
        </>
      )}

      {(creating || editing) && (
        <Modal title={editing ? 'Editar curso' : 'Nuevo curso'} size="lg" onClose={() => { setCreating(false); setEditing(null); }}>
          <CourseForm course={editing} saving={busy} onSubmit={save} onCancel={() => { setCreating(false); setEditing(null); }} />
        </Modal>
      )}
      {deleting && (
        <ConfirmDialog
          title="Eliminar curso"
          message={`¿Seguro que deseas eliminar "${deleting.title}"? Esta acción no se puede deshacer.`}
          loading={busy}
          onConfirm={remove}
          onCancel={() => setDeleting(null)}
        />
      )}
    </DashboardLayout>
  );
}
