import React from 'react';
import { useMiniCalendar } from './hooks/useMiniCalendar';
import { MonthPicker } from '../MiniCalendar/components/monthpicker/MonthPicker';
import { YearPicker } from '../MiniCalendar/components/yearpicker/YearPicker';
import { CalendarGrid } from '../MiniCalendar/components/calendargrid/CalendarGrid';
import './MiniCalendar.css';

interface MiniCalendarProps {
  selectedDate: Date | null;/*Fecha seleccionada.*/
  onSelectDate: (date: Date) => void;
}

/*la navegación rápida entre días, meses y años.
 */
export const MiniCalendar: React.FC<MiniCalendarProps> = ({ selectedDate, onSelectDate }) => {
  // Lógica de estado
  const {
    calendarData,
    showMonthPicker,
    showYearPicker,
    toggleMonthPicker,
    toggleYearPicker,
    selectMonth,
    selectYear,
    handleDayClick,
  } = useMiniCalendar(selectedDate, onSelectDate);

  return (
    <div className="mini-calendar-card">
      <div className="mini-calendar-header">
        <button type="button" className="mini-calendar-header-button" onClick={toggleMonthPicker}>
          {calendarData.monthLabel}
        </button>
        <button type="button" className="mini-calendar-header-button" onClick={toggleYearPicker}>
          {calendarData.year}
        </button>
      </div>

      {showMonthPicker && (
        <MonthPicker currentMonth={calendarData.month} onSelectMonth={selectMonth} />
      )}

      {showYearPicker && (
        <YearPicker currentYear={calendarData.year} onSelectYear={selectYear} />
      )}

      <CalendarGrid
        days={calendarData.days}
        year={calendarData.year}
        month={calendarData.month}
        selectedDate={selectedDate}
        onDayClick={handleDayClick}
      />
    </div>
  );
};