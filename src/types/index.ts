export type Role = 'admin' | 'guest';

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export type Modality = 'Presencial' | 'Virtual' | 'Híbrido';
export type CourseStatus = 'Abierto' | 'En curso' | 'Finalizado';

export interface Course {
  id: number;
  title: string;
  description: string;
  category: string;
  instructor: string;
  modality: Modality;
  durationHours: number;
  price: number;
  startDate: string;
  capacity: number;
  status: CourseStatus;
}

export type CourseInput = Omit<Course, 'id'>;

/** Valores del formulario (strings para los inputs) */
export interface CourseFormValues {
  title: string;
  description: string;
  category: string;
  instructor: string;
  modality: Modality;
  durationHours: string;
  price: string;
  startDate: string;
  capacity: string;
  status: CourseStatus;
}

export type CourseFormErrors = Partial<Record<keyof CourseFormValues, string>>;

export const MODALITIES: Modality[] = ['Presencial', 'Virtual', 'Híbrido'];
export const STATUSES: CourseStatus[] = ['Abierto', 'En curso', 'Finalizado'];
