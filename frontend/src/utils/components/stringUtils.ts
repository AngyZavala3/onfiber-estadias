/*Corta una cadena si supera la longitud especificada y agrega elipses.*/
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
};
/*Genera un ID único alfanumérico.*/
export const generateId = (): string => {
  return Math.random().toString(36).substring(2, 11);
};