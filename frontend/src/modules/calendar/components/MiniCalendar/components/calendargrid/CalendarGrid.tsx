import React from 'react';
import { WEEK_DAYS } from '../../constants/calendar.constants';
import './CalendarGrid.css';
interface CalendarGridProps {
  days: (number | null)[]; /*Lista que combina casillas vacías y días numéricos del mes.*/
  year: number; /*Año actualmente visualizado en el calendario. */
  month: number; /*Índice del mes actualmente visualizado*/
  selectedDate: Date | null;
  onDayClick: (day: number | null) => void;
}

/* Componente que renderiza la rejilla del minicalendario, incluyendo 
 * los encabezados de la semana (Dom-Sáb) y los botones de cada día.
 */
export const CalendarGrid: React.FC<CalendarGridProps> = ({
  days,
  year,
  month,
  selectedDate,
  onDayClick,
}) => (
  <div className="mini-calendar-grid">
    {WEEK_DAYS.map((day) => (
      <div key={day} className="mini-calendar-weekday">{day}</div>
    ))}

    {days.map((day, index) => {
      const isSelected =
        day !== null &&
        selectedDate &&
        selectedDate.getFullYear() === year &&
        selectedDate.getMonth() === month &&
        selectedDate.getDate() === day;

      return (
        <button
          key={`${index}-${day}`}
          type="button"
          onClick={() => onDayClick(day)}
          className={`mini-calendar-day ${isSelected ? 'selected' : ''}`}
          disabled={day === null}
        >
          {day ?? ''}
        </button>
      );
    })}
  </div>
);