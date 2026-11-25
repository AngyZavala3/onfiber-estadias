import React from 'react';
import './CalendarHeader.css';

interface CalendarHeaderProps {
  monthLabel?: string;
}

export const CalendarHeader: React.FC<CalendarHeaderProps> = ({ monthLabel }) => (
  <div className="calendar-header-bar">
    <div className="calendar-navigation">
      <h3 className="month-title">{monthLabel}</h3>
    </div>
  </div>
);