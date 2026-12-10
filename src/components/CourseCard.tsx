import type { Course } from '../types';
import { formatDate, formatPrice } from '../utils/format';
import Icon from './Icon';
import StatusBadge from './StatusBadge';

export default function CourseCard({ course }: { course: Course }) {
  return (
    <article className="course-card">
      <div className="course-card-top">
        <span className="badge badge-soft">{course.category}</span>
        <StatusBadge status={course.status} />
      </div>
      <h3>{course.title}</h3>
      <p className="muted">{course.description}</p>
      <ul className="meta-list">
        <li><Icon name="user" size={16} /> {course.instructor}</li>
        <li><Icon name="laptop" size={16} /> {course.modality}</li>
        <li><Icon name="clock" size={16} /> {course.durationHours} horas</li>
        <li><Icon name="calendar" size={16} /> Inicia {formatDate(course.startDate)}</li>
        <li><Icon name="users" size={16} /> {course.capacity} cupos</li>
      </ul>
      <p className="price">{formatPrice(course.price)}</p>
    </article>
  );
}
