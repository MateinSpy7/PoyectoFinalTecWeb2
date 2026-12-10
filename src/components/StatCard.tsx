import Icon from './Icon';

interface Props { icon: string; label: string; value: string | number; tone?: 'blue' | 'green' }

export default function StatCard({ icon, label, value, tone = 'blue' }: Props) {
  return (
    <div className={`stat-card tone-${tone}`}>
      <span className="stat-icon"><Icon name={icon} size={22} /></span>
      <div>
        <p className="stat-value">{value}</p>
        <p className="stat-label">{label}</p>
      </div>
    </div>
  );
}
