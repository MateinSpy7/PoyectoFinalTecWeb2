import { MODALITIES, STATUSES } from '../types';
import Icon from './Icon';

export interface Filters { search: string; category: string; modality: string; status: string }
export const emptyFilters: Filters = { search: '', category: '', modality: '', status: '' };

interface Props {
  filters: Filters;
  categories: string[];
  onChange: (f: Filters) => void;
}

export default function CourseFilters({ filters, categories, onChange }: Props) {
  const set = (k: keyof Filters, v: string) => onChange({ ...filters, [k]: v });
  return (
    <div className="filters" role="search">
      <div className="search-box">
        <Icon name="search" size={18} />
        <label htmlFor="f-search" className="sr-only">Buscar cursos</label>
        <input id="f-search" type="search" placeholder="Buscar por título o instructor…" value={filters.search} onChange={(e) => set('search', e.target.value)} />
      </div>
      <div>
        <label htmlFor="f-cat" className="sr-only">Categoría</label>
        <select id="f-cat" value={filters.category} onChange={(e) => set('category', e.target.value)}>
          <option value="">Todas las categorías</option>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="f-mod" className="sr-only">Modalidad</label>
        <select id="f-mod" value={filters.modality} onChange={(e) => set('modality', e.target.value)}>
          <option value="">Toda modalidad</option>
          {MODALITIES.map((m) => <option key={m}>{m}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="f-st" className="sr-only">Estado</label>
        <select id="f-st" value={filters.status} onChange={(e) => set('status', e.target.value)}>
          <option value="">Todo estado</option>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
    </div>
  );
}
