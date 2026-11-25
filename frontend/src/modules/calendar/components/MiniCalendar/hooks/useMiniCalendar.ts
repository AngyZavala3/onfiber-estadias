import { useState, useMemo } from 'react';
import { MONTH_NAMES } from '../constants/calendar.constants'; 

export const useMiniCalendar = (
  selectedDate: Date | null, /*Fecha actualmente seleccionada en la aplicación.*/ 
  onSelectDate: (date: Date) => void
) => {
  // Estado para rastrear el mes/año
  const [currentMonth, setCurrentMonth] = useState(
    () => new Date(new Date().getFullYear(), new Date().getMonth(), 1)
  );
  // Estados booleanos para controlar la visibilidad de los paneles selectores
  const [showMonthPicker, setShowMonthPicker] = useState(false);
  const [showYearPicker, setShowYearPicker] = useState(false);
/*
Cálculo memorizado que genera la matriz de días y metadatos del mes visible.

Se recalcula únicamente cuando cambia `currentMonth`.
   */
  const calendarData = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    // Día de la semana en que inicia el mes (0 = Domingo, 1 = Lunes...)
    const firstDay = new Date(year, month, 1).getDay();
    // Cantidad total de días en el mes actual
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    // Relleno de casillas vacías previas al día 1 del mes
    const leadingNulls = new Array(firstDay).fill(null);
    // Secuencia numérica de días [1, 2, 3, ..., daysInMonth]
    const dayNumbers = Array.from({ length: daysInMonth }, (_, i) => i + 1);

    return {
      year,
      month,
      monthLabel: MONTH_NAMES[month],
      days: [...leadingNulls, ...dayNumbers],
    };
  }, [currentMonth]);

  // Comprueba si un día específico coincide con la fecha seleccionada (`selectedDate`).
  const isSelectedDate = (day: number | null) => {
    if (!day || !selectedDate) return false;
    return (
      selectedDate.getFullYear() === calendarData.year &&
      selectedDate.getMonth() === calendarData.month &&
      selectedDate.getDate() === day
    );
  };

  const handleDayClick = (day: number | null) => {
    if (!day) return;
    onSelectDate(new Date(calendarData.year, calendarData.month, day));
  };

  const selectMonth = (monthIndex: number) => {
    setCurrentMonth(new Date(calendarData.year, monthIndex, 1));
    setShowMonthPicker(false);
  };

  const selectYear = (year: number) => {
    setCurrentMonth(new Date(year, calendarData.month, 1));
    setShowYearPicker(false);
  };

  /*
  Alterna la visibilidad del selector de meses.
   */
  const toggleMonthPicker = () => {
    setShowMonthPicker((prev) => !prev);
    setShowYearPicker(false);
  };

  /**
   * Alterna la visibilidad del selector de años.
   */
  const toggleYearPicker = () => {
    setShowYearPicker((prev) => !prev);
    setShowMonthPicker(false);
  };

  return {
    calendarData,
    showMonthPicker,
    showYearPicker,
    toggleMonthPicker,
    toggleYearPicker,
    selectMonth,
    selectYear,
    handleDayClick,
    isSelectedDate,
  };
};