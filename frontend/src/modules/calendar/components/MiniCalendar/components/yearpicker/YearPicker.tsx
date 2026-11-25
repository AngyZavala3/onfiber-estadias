import React from 'react';
import { YEAR_OPTIONS } from '../../constants/calendar.constants';
import './YearPicker.css';
interface YearPickerProps {
  currentYear: number; /*El año que está actualmente activo*/ 
  onSelectYear: (year: number) => void;
}

/*
 Componente desplegable que renderiza una rejilla de botones 
 para seleccionar un año específico dentro del minicalendario.
 */
export const YearPicker: React.FC<YearPickerProps> = ({ currentYear, onSelectYear }) => (
  <div className="mini-calendar-picker mini-calendar-year-picker">
    {YEAR_OPTIONS.map((year) => (
      <button
        key={year}
        type="button"
        className={`mini-calendar-picker-item ${year === currentYear ? 'active' : ''}`}
        onClick={() => onSelectYear(year)}
      >
        {year}
      </button>
    ))}
  </div>
);