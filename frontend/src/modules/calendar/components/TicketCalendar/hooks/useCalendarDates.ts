import { useState, useMemo } from 'react';
import { formatMonthYear } from '../utils/date.utils';

export const useCalendarDates = () => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const handlePrevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const handleNextMonth = () => setCurrentDate(new Date(year, month + 1, 1));
  const handleToday = () => setCurrentDate(new Date());

  const daysInMonth = useMemo(() => {
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    const days: (Date | null)[] = [];

    // Celdas vacías para alinear el primer día de la semana
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(null);
    }

    // Días reales pertenecientes al mes actual
    for (let day = 1; day <= totalDays; day++) {
      days.push(new Date(year, month, day));
    }

    return days;
  }, [year, month]);

  return {
    currentDate,
    daysInMonth,
    monthLabel: formatMonthYear(currentDate),
    handlePrevMonth,
    handleNextMonth,
    handleToday,
  };
};