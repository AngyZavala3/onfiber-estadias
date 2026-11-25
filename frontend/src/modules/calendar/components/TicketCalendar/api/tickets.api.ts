import { type Ticket, type CompleteTicketDTO } from '../../../types/calendar.types';
import { httpClient } from './httpClient';

export const getTicketsApi = (): Promise<Ticket[]> => {
  return httpClient<Ticket[]>('/tickets');
};

export const createTicketApi = (payload: {
  customerId: string;
  assignedTechId?: string;
  title: string;
  description: string;
  scheduledDate: string;
}): Promise<Ticket> => {
  return httpClient<Ticket>('/tickets', {
    method: 'POST',
    body: payload,
  });
};

export const completeTicketApi = async (
  ticketId: string | number,
  payload: CompleteTicketDTO
): Promise<boolean> => {
  const cleanId = String(ticketId).split(':')[0];

  const cleanPayload = {
    ...payload,
    technicianId: payload.technicianId ? String(payload.technicianId).split(':')[0] : undefined,
    closingReport: payload.closingReport || 'Ticket completado desde la interfaz',
  };

  await httpClient(`/tickets/${cleanId}/complete`, {
    method: 'PATCH',
    body: cleanPayload,
  });

  return true;
};

export const cancelTicketApi = async (
  ticketId: string | number,
  reason?: string
): Promise<boolean> => {
  const cleanId = String(ticketId).split(':')[0];

  await httpClient(`/tickets/${cleanId}`, {
    method: 'PATCH',
    body: {
      status: 'CANCELLED',
      closingReport: reason || 'Cita cancelada',
    },
  });

  return true;
};