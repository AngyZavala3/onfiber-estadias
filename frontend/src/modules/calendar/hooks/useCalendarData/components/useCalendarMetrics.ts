import { useMemo } from 'react';
import { type Ticket } from '../../../types/calendar.types';

/**
 * Custom hook para calcular las métricas de estado de los tickets.
 */
export const useCalendarMetrics = (tickets: Ticket[]) => {
  const metrics = useMemo(() => {
    let pendingCount = 0;
    let completedCount = 0;
    let cancelledCount = 0;

    tickets.forEach((t: Ticket) => {
      const status = String(t.status || '').toUpperCase().trim();

      if (['CANCELLED', 'CANCELED', 'CANCELADO', 'CANCELADA', 'REJECTED', 'ANULADO'].includes(status)) {
        cancelledCount++;
      } else if (['COMPLETED', 'COMPLETADO', 'COMPLETADA', 'DONE', 'RESOLVED', 'CLOSED'].includes(status)) {
        completedCount++;
      } else {
        pendingCount++;
      }
    });

    return {
      total: tickets.length,
      pending: pendingCount,
      completed: completedCount,
      cancelled: cancelledCount,
    };
  }, [tickets]);

  return { metrics };
};