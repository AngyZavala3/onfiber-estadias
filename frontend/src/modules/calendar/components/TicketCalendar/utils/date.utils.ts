/**
 * Formatea una fecha dada para obtener la etiqueta de mes/día en español.
 */
export const formatMonthLabel = (date: Date | null): string | undefined => {
  return date?.toLocaleDateString('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
};

export const formatMonthYear = (date: Date): string => {
  return date.toLocaleDateString('es-ES', {
    month: 'long',
    year: 'numeric',
  });
};

export const isToday = (date: Date): boolean => {
  const today = new Date();

  return (
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate()
  );
};