import React from 'react';
import { WEEK_DAYS } from '../../constants/calendar.constants';
import './CalendarWeekDays.css';

export const CalendarWeekDays: React.FC = () => (
  <>
    {WEEK_DAYS.map((day) => (
      <div key={day} className="calendar-week-header">
        {day}
      </div>
    ))}
  </>
);