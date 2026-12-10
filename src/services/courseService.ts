import http from './http';
import type { Course, CourseInput } from '../types';

export const courseService = {
  getAll: () => http.get<Course[]>('/courses').then((r) => r.data),
  getById: (id: number) => http.get<Course>(`/courses/${id}`).then((r) => r.data),
  create: (data: CourseInput) => http.post<Course>('/courses', data).then((r) => r.data),
  update: (id: number, data: CourseInput) => http.put<Course>(`/courses/${id}`, data).then((r) => r.data),
  remove: (id: number) => http.delete(`/courses/${id}`).then(() => undefined),
};
