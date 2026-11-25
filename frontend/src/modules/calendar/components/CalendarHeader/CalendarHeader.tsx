import React from 'react';
import './CalendarHeader.css';

interface CalendarHeaderProps {
  monthLabel?: string;
  onPrevMonth?: () => void;
  onNextMonth?: () => void;
}

export const CalendarHeader: React.FC<CalendarHeaderProps> = ({ monthLabel }) => (
  <div className="calendar-actions-bar">
    <h2>Gestión de Órdenes de Trabajo</h2>
    {monthLabel && (
      <div className="month-navigation">
        <span className="month-label">{monthLabel}</span>
      </div>
    )}
  </div>
);