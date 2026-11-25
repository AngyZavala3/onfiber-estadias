/*Comprueba si una variable está vacía o sin contenido.*/
export const isEmpty = (value: any): boolean => {
  if (value === null || value === undefined) return true;
  if (typeof value === 'string') return value.trim().length === 0;
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === 'object') return Object.keys(value).length === 0;
  return false;
};
/*Valida si un texto cumple con el formato de correo electrónico.*/
export const validateEmail = (email: string): boolean => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};
/*Valida un número telefónico*/
export const validatePhone = (phone: string): boolean => {
  const regex = /^\+?[\d\s-]{10,}$/;
  return regex.test(phone);
};