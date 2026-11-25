import React from 'react';
import { type Ticket } from '../../types/calendar.types';
import './UpcomingList.css';

interface UpcomingListProps {
  tickets: Ticket[]; /*tickets a procesar*/ 
  count?: number;
}

/*
 lista resumida de las próximas citas pendientes.
Filtra los tickets completados/cancelados, los ordena de forma cronológica
ascendente y los limita al número especificado por la propiedad `count`.
 */
export const UpcomingList: React.FC<UpcomingListProps> = ({ tickets, count = 4 }) => {
  // Procesamiento y ordenamiento cronológico de tickets
  const upcoming = [...tickets]
    .filter((t) => !!t.scheduledDate)
    .filter((t) => t.status !== 'DONE' && t.status !== 'CANCELLED' && t.status !== 'CANCELADO')
    .sort((a, b) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime())
    .slice(0, count);

  // Función para formatear Día + Hora leyendo directamente el string para evitar conversiones UTC
  const formatDateTime = (dateString: string) => {
    if (!dateString) return '';

    // Manejo de parseo directo si es formato ISO ("YYYY-MM-DDTHH:mm:ss")
    if (typeof dateString === 'string' && dateString.includes('T')) {
      const [datePart, timePart] = dateString.split('T');
      const [, monthNum, dayNum] = datePart.split('-');
      const timeClean = timePart.substring(0, 5); // Toma "HH:mm"

      // Meses abreviados para mantener la coherencia visual de la UI
      const months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sept', 'oct', 'nov', 'dic'];
      const monthName = months[parseInt(monthNum, 10) - 1] || '';

      return `${parseInt(dayNum, 10)} ${monthName}, ${timeClean}`;
    }

    // Fallback estándar si el formato no incluye la 'T'
    const date = new Date(dateString);
    const dayMonth = date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
    const time = date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', hour12: false });
    return `${dayMonth}, ${time}`;
  };

  return (
    <div className="upcoming-card">
      <h4>Próximas Citas</h4>
      <ul>
        {upcoming.length === 0 && <li className="empty">No hay citas programadas</li>}
        {upcoming.map((t) => {
          const customerName =
            t.customer?.fullName ||
            (t as any).contract?.customer?.fullName ||
            'Cliente desconocido';

          return (
            <li key={t.id} className="upcoming-item">
              {/* Muestra el día y la hora */}
              <div className="time">{formatDateTime(t.scheduledDate)}</div>
              <div className="info">
                <div className="title">{t.title}</div>
                <div className="meta">{customerName}</div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default UpcomingList;