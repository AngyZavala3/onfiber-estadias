import React from 'react';
import { MONTH_NAMES } from '../../constants/calendar.constants';
import './MonthPicker.css';
interface MonthPickerProps {
  currentMonth: number; /*Índice del mes actualmente seleccionado (0 = Enero, 11 = Diciembre).*/
  onSelectMonth: (index: number) => void;
}

/*
 Componente selector desplegable con una cuadrícula de botones con los 12 meses del año para la navegación rápida en el minicalendario.
 */
export const MonthPicker: React.FC<MonthPickerProps> = ({ currentMonth, onSelectMonth }) => (
  <div className="mini-calendar-picker mini-calendar-month-picker">
    {MONTH_NAMES.map((month, index) => (
      <button
        key={month}
        type="button"
        className={`mini-calendar-picker-item ${index === currentMonth ? 'active' : ''}`}
        onClick={() => onSelectMonth(index)}
      >
        {month}
      </button>
    ))}
  </div>
);