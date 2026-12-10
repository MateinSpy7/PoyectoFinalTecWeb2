import type { CourseFormErrors, CourseFormValues, LoginCredentials } from '../types';
import { MODALITIES, STATUSES } from '../types';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateLogin(v: LoginCredentials): Partial<Record<keyof LoginCredentials, string>> {
  const e: Partial<Record<keyof LoginCredentials, string>> = {};
  if (!v.email.trim()) e.email = 'El correo es obligatorio';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Ingresa un correo válido (ej. nombre@dominio.com)';
  if (!v.password) e.password = 'La contraseña es obligatoria';
  else if (v.password.length < 6) e.password = 'La contraseña debe tener al menos 6 caracteres';
  return e;
}

export function validateCourse(v: CourseFormValues): CourseFormErrors {
  const e: CourseFormErrors = {};
  const text = (key: 'title' | 'description' | 'category' | 'instructor', label: string, min: number) => {
    const val = v[key].trim();
    if (!val) e[key] = `${label} es obligatorio`;
    else if (val.length < min) e[key] = `${label} debe tener al menos ${min} caracteres`;
  };
  text('title', 'El título', 5);
  text('description', 'La descripción', 10);
  text('category', 'La categoría', 3);
  text('instructor', 'El instructor', 3);
  if (v.instructor.trim() && !/^[\p{L}\p{M}.\s'-]+$/u.test(v.instructor.trim()))
    e.instructor = 'El instructor solo puede contener letras y espacios';

  const num = (key: 'durationHours' | 'price' | 'capacity', label: string, min: number, integer: boolean) => {
    const raw = v[key].trim();
    if (!raw) { e[key] = `${label} es obligatorio`; return; }
    const n = Number(raw);
    if (!Number.isFinite(n)) e[key] = `${label} debe ser un número válido`;
    else if (integer && !Number.isInteger(n)) e[key] = `${label} debe ser un número entero`;
    else if (n < min) e[key] = `${label} debe ser ${min === 0 ? 'mayor o igual a 0' : 'mayor o igual a ' + min}`;
  };
  num('durationHours', 'La duración', 1, true);
  num('price', 'El precio', 0, false);
  num('capacity', 'El cupo', 1, true);

  if (!v.startDate) e.startDate = 'La fecha de inicio es obligatoria';
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(v.startDate) || Number.isNaN(Date.parse(v.startDate)))
    e.startDate = 'Fecha inválida';
  if (!MODALITIES.includes(v.modality)) e.modality = 'Selecciona una modalidad';
  if (!STATUSES.includes(v.status)) e.status = 'Selecciona un estado';
  return e;
}
