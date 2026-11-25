
/*
 * Días de la semana abreviados para los encabezados del calendario.
 */
export const WEEK_DAYS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

/*
 Opciones de filtrado por estado para la vista de tickets y calendario.
 Estructuradas en pares `value` (clave técnica para consultas o API) y `label` (texto visible en selectores de UI).
 */
export const STATUS_OPTIONS = [
  { value: 'ALL', label: 'Todos los Estados' },
  { value: 'OPEN', label: 'Abiertos' },
  { value: 'IN_PROGRESS', label: 'En Proceso' },
  { value: 'RESOLVED', label: 'Resueltos' },
];