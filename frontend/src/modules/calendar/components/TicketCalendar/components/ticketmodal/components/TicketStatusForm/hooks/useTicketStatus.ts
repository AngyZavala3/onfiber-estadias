import { completeTicketApi } from '../../../../../api/tickets.api';
import { type Ticket } from '../../../../../types/calendar.types';

interface UseTicketStatusProps {
  onRefresh?: () => void;
  onSuccessCloseModal: () => void;
}

/**
 * Hook para gestionar la actualización y cancelación de tickets en la API.
 */
export const useTicketStatus = ({ onRefresh, onSuccessCloseModal }: UseTicketStatusProps) => {
  const updateStatus = async (
    ticket: Ticket | null,
    ticketId: string | number,
    status: string,
    notes: string
  ) => {
    try {
      const cleanTicketId = String(ticketId).split(':')[0];
      const isCancellation = status === 'CANCELLED' || status === 'CANCELADO';

      const techId =
        (ticket as any)?.technicianId ??
        (ticket as any)?.assignedTech?.id ??
        (ticket as any)?.technician?.id ??
        (ticket as any)?.assignedToId;

      await completeTicketApi(cleanTicketId, {
        technicianId: techId ? String(techId).split(':')[0] : undefined,
        closingReport: notes || (isCancellation ? 'Cita cancelada.' : 'Trabajo realizado exitosamente.'),
        status: isCancellation ? 'CANCELLED' : status,
      } as any);

      if (ticket) {
        ticket.status = isCancellation ? 'CANCELLED' : status;
      }

      window.dispatchEvent(new Event('ticketCreated'));
      window.dispatchEvent(new Event('ticketUpdated'));

      if (typeof onRefresh === 'function') {
        onRefresh();
      }

      onSuccessCloseModal();
    } catch (err) {
      console.error(`Error al actualizar estado del ticket (${status}):`, err);
    }
  };

  return { updateStatus };
};