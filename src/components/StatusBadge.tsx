import type { CourseStatus } from '../types';

const CLASS: Record<CourseStatus, string> = {
  Abierto: 'badge-green',
  'En curso': 'badge-blue',
  Finalizado: 'badge-gray',
};

export default function StatusBadge({ status }: { status: CourseStatus }) {
  return <span className={`badge ${CLASS[status]}`}>{status}</span>;
}
