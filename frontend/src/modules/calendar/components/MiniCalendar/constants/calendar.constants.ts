/*
 Días de la semana abreviados para los encabezados del calendario
 */
export const WEEK_DAYS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

/*
 Nombres de los meses en español alineados con los índices del objeto Date de JavaScript.
 */
export const MONTH_NAMES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
];

/*
 Rango dinámico de años generados para los desplegables de selección (Cubre desde el año 2000 hasta el 2035).
 */
export const YEAR_OPTIONS = Array.from(
  { length: 2035 - 2000 + 1 },
  (_, i) => 2000 + i
);