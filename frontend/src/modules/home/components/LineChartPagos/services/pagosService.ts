import type { PointData, PointCoord } from '../types';

// Orden cronológico estandarizado
export const MONTH_ORDER = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

// Función auxiliar para obtener el mes sin importar cómo venga del Backend/Frontend
function getMonthName(item: PointData | any): string {
  return item?.month || item?.label || item?.mes || '';
}

// Ordena la lista de datos por mes de forma segura
export function sortDataByMonth(data: PointData[]): PointData[] {
  if (!data || !Array.isArray(data)) return [];
  
  return [...data].sort((a, b) => {
    const monthA = getMonthName(a);
    const monthB = getMonthName(b);
    return MONTH_ORDER.indexOf(monthA) - MONTH_ORDER.indexOf(monthB);
  });
}

// Suma el total recaudado de todos los meses
export function calculateTotalAmount(data: PointData[]): number {
  if (!data || !Array.isArray(data)) return 0;
  return data.reduce((total, item) => total + (item.value || 0), 0);
}

// Calcula las posiciones X e Y para el gráfico SVG
export function calculateChartPoints(
  data: PointData[], 
  width = 500, 
  height = 200, 
  padding = 40
): PointCoord[] {
  if (!data || !Array.isArray(data) || data.length === 0) return [];

  const maxValue = Math.max(...data.map((d) => d.value || 0), 1);
  const minValue = 0;

  return data.map((item: any, index) => {
    const x = (index / Math.max(data.length - 1, 1)) * (width - padding * 2) + padding;
    const chartHeight = height - padding * 2;
    const y = (height - padding - 20) - (((item.value || 0) - minValue) / Math.max(maxValue - minValue, 1)) * (chartHeight - 20);

    // Extraemos de forma flexible la lista de detalles
    const details = item.details || item.detalles || item.pagos || [];

    return {
      ...item,                               // Conserva cualquier otra propiedad de la BD
      month: getMonthName(item),             // Normaliza siempre como 'month'
      label: getMonthName(item),             // Mantiene compatibilidad con 'label'
      value: item.value || 0,
      details: details,                      // Garantiza que la lista de detalles no se pierda
      x,
      y
    };
  });
}