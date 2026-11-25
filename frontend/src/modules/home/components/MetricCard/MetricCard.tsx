import './MetricCard.css';

export interface MetricCardProps {
  title: string;
  value: string | number;
  change: string;
  type?: 'up' | 'down' | 'neutral'; // 'type' opcional con valores exactos
}

export function MetricCard({ title, value, change, type = 'neutral' }: MetricCardProps) {
  return (
    <div className="metric-card">
      <div className="metric-header">
        <span>{title}</span>
      </div>
      <div className="metric-body">
        <h3 className="metric-value">{value}</h3>
        <span className={`metric-change type-${type}`}>
          {type === 'up' && '▲ '}
          {type === 'down' && '▼ '}
          {type === 'neutral' && '● '}
          {change}
        </span>
      </div>
    </div>
  );
}

export default MetricCard;