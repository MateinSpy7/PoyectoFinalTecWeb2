import { useState, type FormEvent } from 'react';
import type { Course, CourseFormErrors, CourseFormValues, CourseInput } from '../types';
import { MODALITIES, STATUSES } from '../types';
import { validateCourse } from '../utils/validators';
import FormField from './FormField';

interface Props {
  course?: Course | null;
  saving: boolean;
  onSubmit: (data: CourseInput) => void;
  onCancel: () => void;
}

const empty: CourseFormValues = {
  title: '', description: '', category: '', instructor: '', modality: 'Virtual',
  durationHours: '', price: '', startDate: '', capacity: '', status: 'Abierto',
};

const fromCourse = (c: Course): CourseFormValues => ({
  title: c.title, description: c.description, category: c.category, instructor: c.instructor,
  modality: c.modality, durationHours: String(c.durationHours), price: String(c.price),
  startDate: c.startDate, capacity: String(c.capacity), status: c.status,
});

export default function CourseForm({ course, saving, onSubmit, onCancel }: Props) {
  const [values, setValues] = useState<CourseFormValues>(course ? fromCourse(course) : empty);
  const [errors, setErrors] = useState<CourseFormErrors>({});

  const set = <K extends keyof CourseFormValues>(key: K, value: CourseFormValues[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validateCourse(values);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    onSubmit({
      title: values.title.trim(),
      description: values.description.trim(),
      category: values.category.trim(),
      instructor: values.instructor.trim(),
      modality: values.modality,
      status: values.status,
      durationHours: Number(values.durationHours),
      price: Number(values.price),
      capacity: Number(values.capacity),
      startDate: values.startDate,
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="modal-body form-grid">
        <div className="span-2">
          <FormField id="title" label="Título del curso" error={errors.title} required>
            {(p) => <input {...p} type="text" value={values.title} maxLength={120} onChange={(e) => set('title', e.target.value)} />}
          </FormField>
        </div>
        <div className="span-2">
          <FormField id="description" label="Descripción" error={errors.description} required hint="Mínimo 10 caracteres">
            {(p) => <textarea {...p} rows={3} value={values.description} maxLength={400} onChange={(e) => set('description', e.target.value)} />}
          </FormField>
        </div>
        <FormField id="category" label="Categoría" error={errors.category} required>
          {(p) => <input {...p} type="text" list="categories" value={values.category} onChange={(e) => set('category', e.target.value)} />}
        </FormField>
        <datalist id="categories">
          {['Tecnología', 'Gestión', 'Habilidades Blandas', 'Finanzas', 'Marketing', 'Seguridad', 'Idiomas', 'Ofimática'].map((c) => <option key={c} value={c} />)}
        </datalist>
        <FormField id="instructor" label="Instructor" error={errors.instructor} required>
          {(p) => <input {...p} type="text" value={values.instructor} onChange={(e) => set('instructor', e.target.value)} />}
        </FormField>
        <FormField id="modality" label="Modalidad" error={errors.modality} required>
          {(p) => (
            <select {...p} value={values.modality} onChange={(e) => set('modality', e.target.value as CourseFormValues['modality'])}>
              {MODALITIES.map((m) => <option key={m}>{m}</option>)}
            </select>
          )}
        </FormField>
        <FormField id="status" label="Estado" error={errors.status} required>
          {(p) => (
            <select {...p} value={values.status} onChange={(e) => set('status', e.target.value as CourseFormValues['status'])}>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
          )}
        </FormField>
        <FormField id="durationHours" label="Duración (horas)" error={errors.durationHours} required>
          {(p) => <input {...p} type="number" min={1} step={1} inputMode="numeric" value={values.durationHours} onChange={(e) => set('durationHours', e.target.value)} />}
        </FormField>
        <FormField id="price" label="Precio (Bs.)" error={errors.price} required>
          {(p) => <input {...p} type="number" min={0} step="0.01" inputMode="decimal" value={values.price} onChange={(e) => set('price', e.target.value)} />}
        </FormField>
        <FormField id="startDate" label="Fecha de inicio" error={errors.startDate} required>
          {(p) => <input {...p} type="date" value={values.startDate} onChange={(e) => set('startDate', e.target.value)} />}
        </FormField>
        <FormField id="capacity" label="Cupo máximo" error={errors.capacity} required>
          {(p) => <input {...p} type="number" min={1} step={1} inputMode="numeric" value={values.capacity} onChange={(e) => set('capacity', e.target.value)} />}
        </FormField>
      </div>
      <footer className="modal-footer">
        <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancelar</button>
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? 'Guardando…' : course ? 'Guardar cambios' : 'Crear curso'}
        </button>
      </footer>
    </form>
  );
}
