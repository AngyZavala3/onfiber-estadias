import { useState, useEffect } from 'react';
import { type Ticket } from '../../../types/calendar.types';

/**
 * Hook personalizado para manejar el estado del formulario de edición del modal.
 */
export const useTicketModalForm = (
  ticket: Ticket | null,
  onUpdateStatus: (ticketId: string | number, status: string, notes: string) => Promise<void>,
  onClose: () => void
) => {
  const [selectedStatus, setSelectedStatus] = useState<string>('PENDING');
  const [notes, setNotes] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  useEffect(() => {
    if (ticket) {
      setSelectedStatus(ticket.status || 'PENDING');
      setNotes('');
    }
  }, [ticket]);

  const handleSave = async () => {
    if (!ticket) return;
    try {
      setIsSubmitting(true);
      await onUpdateStatus(ticket.id, selectedStatus, notes);
      onClose();
    } catch (error) {
      console.error('Error actualizando el estado del ticket:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    selectedStatus,
    setSelectedStatus,
    notes,
    setNotes,
    isSubmitting,
    handleSave,
  };
};