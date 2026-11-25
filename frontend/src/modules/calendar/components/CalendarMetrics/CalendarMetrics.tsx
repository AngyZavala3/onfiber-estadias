/* src/modules/calendar/components/CalendarMetrics/CalendarMetrics.tsx */
import React from 'react';
import './CalendarMetrics.css';

interface CalendarMetricsProps {
  total: number;
  pending: number;
  completed: number;
  cancelled?: number;
}

export const CalendarMetrics: React.FC<CalendarMetricsProps> = ({
  total,
  pending,
  completed,
  cancelled = 0,
}) => {
  return (
    <div className="kpi-metrics-row">
      <div className="kpi-card kpi-total">
        <span>Total Ordenes</span>
        <h2>{total}</h2>
      </div>
      
      <div className="kpi-card kpi-pending">
        <span>Pendientes</span>
        <h2>{pending}</h2>
      </div>
      
      <div className="kpi-card kpi-completed">
        <span>Completadas</span>
        <h2>{completed}</h2>
      </div>

      <div className="kpi-card kpi-cancelled">
        <span>Canceladas</span>
        <h2>{cancelled}</h2>
      </div>
    </div>
  );
};

export default CalendarMetrics;